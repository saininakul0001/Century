/* ---------- State sync ---------- */
function view(i){
  return{pause:G.pause||null,ended:G.ended||null,t:"state",token:G.moveToken,you:i,room:room,cfg:G.cfg,match:G.match,standings:G.standings,matchId:G.matchId,aggregate:G.aggregate||[],deadline:G.deadline,phase:G.phase,round:G.round,turn:G.turn,deckN:(G.deck||[]).length,last:G.last||[],log:G.log,result:G.result,
    players:G.players.map((p,j)=>({name:p.name,offline:!!p.offline,voiceId:p.bot?null:(j===0?peer?.id:p.conn?.peer),avatar:p.avatar||"♠",stats:p.stats||{},bot:p.bot,score:p.score,n:p.hand.length,hand:j===i?p.hand:[]}))}
}
function push(){
  G.moveToken=rand(4294967296);
  var dk=G.phase+":"+G.serial+":"+G.round+":"+G.turn+":"+G.log;if(G.deadlineKey!==dk){G.deadlineKey=dk;G.deadline=G.phase==="play"&&!G.pause&&G.cfg.timer?Date.now()+G.cfg.timer*1000:0;}
  G.players.forEach((p,i)=>{if(i===0)V=view(0);else if(p.conn&&p.conn.open)try{p.conn.send(view(i))}catch(e){console.warn("State delivery failed",e)}});
  render();clearTimeout(botT);if(G.pause||G.ended){clearTimeout(timerT);timerKey="";return}var k=G.phase+":"+G.serial+":"+G.round+":"+G.turn+":"+G.log;if(k!==timerKey){timerKey=k;clearTimeout(timerT);if(G.phase==="play"&&G.cfg.timer&&!G.players[G.turn].bot)timerT=setTimeout(()=>{botMove();push()},G.cfg.timer*1000)}
  if(G.phase==="play"&&G.players[G.turn].bot)botT=setTimeout(()=>{botMove();push()},1200)
}
