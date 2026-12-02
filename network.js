var connecting=false, networkTimeout, reconnectUntil=0,retryT,joinKey;
function networkFail(message){clearTimeout(networkTimeout);connecting=false;toast(message);if(!V)render();}
function tryPeer(attempt=0){
 if(typeof Peer!=="function"){networkFail("Multiplayer library unavailable. Refresh and check internet.");return}
 connecting=true;render();
 if(peer)peer.destroy();
 const alphabet="ABCDEFGHJKMNPQRSTUVWXYZ23456789";room=Array.from({length:5},()=>alphabet[rand(alphabet.length)]).join("");
 const p=peer=new Peer("century-"+room);setupVoice();
 clearTimeout(networkTimeout);networkTimeout=setTimeout(()=>{if(peer===p&&connecting){p.destroy();networkFail("Room server did not respond. Try again.")}},20000);
 p.on("open",()=>{if(peer!==p)return;clearTimeout(networkTimeout);connecting=false;push()});
 p.on("error",e=>{if(peer!==p)return;if(e.type==="unavailable-id"&&attempt<4){tryPeer(attempt+1);return}if(connecting){p.destroy();networkFail("Room creation failed: "+e.type)}else toast("Network error: "+e.type)});
 p.on("disconnected",()=>{if(peer===p&&!p.destroyed)try{p.reconnect()}catch(e){toast("Room server disconnected")}});
 p.on("connection",cn=>{cn.on("data",m=>onData(cn,m));cn.on("close",()=>onClose(cn));cn.on("error",()=>onClose(cn))});
}
function joinRoom(code){
 if(typeof Peer!=="function"){networkFail("Multiplayer library unavailable. Refresh and check internet.");return}
 host=false;room=code.toUpperCase().trim();if(!/^[A-Z2-9]{5}$/.test(room)){toast("Enter a valid room code");return}
 let storageKey="century-rejoin-"+room;joinKey=Array.from({length:4},()=>rand(4294967296).toString(16).padStart(8,'0')).join('');
 try{joinKey=sessionStorage.getItem(storageKey)||joinKey;sessionStorage.setItem(storageKey,joinKey)}catch(e){}
 if(peer)peer.destroy();connecting=true;render();const p=peer=new Peer();setupVoice();
 clearTimeout(networkTimeout);networkTimeout=setTimeout(()=>{if(connecting){p.destroy();networkFail("Could not join room. Check code and host connection.")}},20000);
 let inFlight=false;
 function connect(){if(peer!==p||p.destroyed||p.disconnected||conn?.open||inFlight)return;inFlight=true;let c=p.connect("century-"+room,{reliable:true});conn=c;
 c.on("open",()=>{inFlight=false;c.send({t:"join",name,avatar,key:joinKey})});
 c.on("data",m=>{if(conn!==c)return;if(m.t==="state"){connecting=false;clearTimeout(networkTimeout);reconnectUntil=0;clearTimeout(retryT);V=m;render()}else if(m.t==="chat"){receiveChat(m)}else if(m.t==="err"){if(connecting){c.close();p.destroy();networkFail(m.m)}else toast(m.m)}});
 c.on("close",()=>{inFlight=false;if(conn!==c||!V)return;if(!reconnectUntil)reconnectUntil=Date.now()+60000;render();retry()});c.on("error",()=>{inFlight=false;if(V){if(!reconnectUntil)reconnectUntil=Date.now()+60000;render();retry()}});}
 function retry(){clearTimeout(retryT);if(reconnectUntil&&Date.now()<reconnectUntil)retryT=setTimeout(()=>{if(p.disconnected)p.reconnect();else connect()},2000)}
 p.on("error",e=>{if(connecting){p.destroy();networkFail("Join failed: "+e.type)}else{toast("Network error: "+e.type);retry()}});p.on("open",connect);p.on("disconnected",()=>{if(reconnectUntil)retry()});
}
function copyRoom(){let code=V?.room;if(!code)return;if(navigator.clipboard?.writeText)navigator.clipboard.writeText(code).then(()=>toast("Room code copied: "+code)).catch(()=>prompt("Copy room code",code));else prompt("Copy room code",code)}
