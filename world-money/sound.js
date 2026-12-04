/* Short, locally synthesized game cues: no downloads, autoplay or microphone. */
(() => {
  let ctx, master, muted=false;
  try { muted=localStorage.getItem('ltu-sfx-muted')==='1'; } catch (_) {}
  const voices=new Set();
  function unlock(){
    if(!ctx){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ctx=new A();master=ctx.createGain();master.gain.value=muted?0:0.16;master.connect(ctx.destination);}
    if(ctx.state==='suspended'&&!document.hidden)ctx.resume().catch(()=>{});
  }
  function stop(){for(const o of voices){try{o.stop();}catch(_){} }voices.clear();}
  function note(hz,delay=0,length=.12,type='sine',strength=.7){
    if(!ctx||muted||document.hidden)return;
    const t=ctx.currentTime+delay,o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=hz;
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(strength,t+.008);g.gain.exponentialRampToValueAtTime(.001,t+length);
    o.connect(g);g.connect(master);voices.add(o);o.onended=()=>{voices.delete(o);o.disconnect();g.disconnect();};o.start(t);o.stop(t+length+.02);
  }
  function play(kind){
    if(!ctx||muted)return;stop();
    const tune=(ns,step=.12)=>ns.forEach((f,i)=>note(f,i*step,step+.07));
    if(kind==='tap')note(620,0,.055,'sine',.4);
    else if(kind==='start')tune([392,523,659,784]);
    else if(kind==='correct')tune([659,880],.13);
    else if(kind==='wrong')tune([330,262,196],.14);
    else if(kind==='reveal')tune([392,466,587],.13);
    else if(kind==='spin')for(let i=0;i<12;i++)note(480+i*35,i*.11,.055,'triangle',.45);
    else if(kind==='win')tune([523,659,784,1047,784,1047],.15);
    else if(kind==='finish')tune([392,523,659,784],.16);
  }
  const button=document.createElement('button');button.type='button';button.id='sound-toggle';
  button.style.cssText='position:fixed;right:12px;bottom:12px;z-index:1000;min-height:44px;border:2px solid #30264e;border-radius:999px;background:#fffdf6;color:#30264e;padding:8px 14px;font:700 16px system-ui;box-shadow:0 2px 8px #30264e25;cursor:pointer';
  function label(){button.textContent=muted?'🔇 音效：關':'🔊 音效：開';button.setAttribute('aria-pressed',String(!muted));button.setAttribute('aria-label',muted?'開啟遊戲音效':'關閉遊戲音效');}
  label();document.body.append(button);
  button.addEventListener('click',()=>{unlock();muted=!muted;stop();if(master)master.gain.setValueAtTime(muted?0:.16,ctx.currentTime);try{localStorage.setItem('ltu-sfx-muted',muted?'1':'0');}catch(_){}label();if(!muted)play('correct');});
  document.addEventListener('pointerdown',unlock,{capture:true,passive:true});
  document.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')unlock();},{capture:true});
  document.addEventListener('click',e=>{const b=e.target.closest('button,a,summary');if(b&&b!==button){unlock();play('tap');}},{capture:true});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){stop();if(ctx)ctx.suspend().catch(()=>{});}});
  window.GameSound={play,stop};
})();
