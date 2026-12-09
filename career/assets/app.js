/* 116年青年職涯輔導中區召集學校｜展示網站 共用程式
   - 簡易密碼門（只擋一般瀏覽，不是真正的加密）
   - 鍵盤快速鍵：1–8 各區、H 首頁、← → 上一頁／下一頁
   - 數字動畫、進場動畫、分頁籤、手機選單 */
(function(){
  var KEY='ltu-career-ok';
  // 密碼的 SHA-256；要換密碼，把新密碼的 SHA-256 貼到這裡
  var HASH='d6e5eb67d8270bcc8e27e81f692a9ac05abe3364465448282545363ad24bef1e';
  var b=document.body;

  async function sha(t){
    var d=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));
    return Array.from(new Uint8Array(d)).map(function(x){return x.toString(16).padStart(2,'0')}).join('');
  }
  function unlock(){document.documentElement.classList.remove('locked');var g=document.getElementById('gate');if(g)g.remove();}
  if(localStorage.getItem(KEY)==='1'){unlock();}
  else{
    var g=document.createElement('div');g.id='gate';
    g.innerHTML='<form><div class="gl">🔒</div><h2>116年青年職涯輔導中區召集學校</h2><p>請輸入密碼進入展示網站</p><input type="password" autocomplete="current-password" aria-label="密碼" placeholder="密碼" required><button>進入</button><p class="err" hidden>密碼不正確，請再試一次</p></form>';
    document.documentElement.appendChild(g);
    var f=g.querySelector('form'),inp=g.querySelector('input'),err=g.querySelector('.err');
    setTimeout(function(){inp.focus()},50);
    f.addEventListener('submit',async function(e){
      e.preventDefault();
      var h=await sha(inp.value.trim());
      if(h===HASH){localStorage.setItem(KEY,'1');unlock();}
      else{err.hidden=false;inp.select();}
    });
  }

  // 手機選單
  var bg=document.querySelector('.burger'),menu=document.querySelector('.menu');
  if(bg)bg.addEventListener('click',function(){menu.classList.toggle('open');bg.setAttribute('aria-expanded',menu.classList.contains('open'))});

  // 鍵盤快速鍵
  document.addEventListener('keydown',function(e){
    if(document.getElementById('gate')||document.getElementById('lb'))return;
    if(e.ctrlKey||e.metaKey||e.altKey)return;
    var t=e.target.tagName;if(t==='INPUT'||t==='TEXTAREA'||t==='SELECT')return;
    var go=null;
    if(/^[1-8]$/.test(e.key)){var a=document.querySelector('.menu>li:nth-child('+e.key+')>a');if(a)go=a.href;}
    else if(e.key==='h'||e.key==='H'||e.key==='0'){go=b.dataset.home;}
    else if(e.key==='ArrowRight'&&b.dataset.next){go=b.dataset.next;}
    else if(e.key==='ArrowLeft'&&b.dataset.prev){go=b.dataset.prev;}
    if(go){e.preventDefault();location.href=go;}
  });

  // 分頁籤
  document.querySelectorAll('.tabs').forEach(function(tb){
    var btns=tb.querySelectorAll('button');
    btns.forEach(function(btn){btn.addEventListener('click',function(){
      btns.forEach(function(x){x.setAttribute('aria-selected','false');document.getElementById(x.dataset.p).hidden=true});
      btn.setAttribute('aria-selected','true');document.getElementById(btn.dataset.p).hidden=false;
    })});
  });

  // 圖片放大
  function closeLb(){var l=document.getElementById('lb');if(l)l.remove();}
  document.addEventListener('click',function(e){
    var a=e.target.closest('a.zoom');if(!a)return;e.preventDefault();
    var cap=a.parentNode.querySelector('figcaption');
    var l=document.createElement('div');l.id='lb';l.setAttribute('role','dialog');
    l.innerHTML='<button aria-label="關閉">×</button><div><img alt=""><p></p></div>';
    l.querySelector('img').src=a.href;l.querySelector('p').textContent=cap?cap.textContent:'';
    l.addEventListener('click',closeLb);document.body.appendChild(l);
  });
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeLb();},true);

  // 進場動畫與數字動畫
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function count(el){
    var end=parseFloat(el.dataset.n),dec=(el.dataset.n.split('.')[1]||'').length,t0=null,dur=1200;
    if(reduce){el.textContent=end.toLocaleString('zh-TW',{minimumFractionDigits:dec});return}
    function step(ts){if(!t0)t0=ts;var p=Math.min((ts-t0)/dur,1),v=end*(1-Math.pow(1-p,3));
      el.textContent=v.toLocaleString('zh-TW',{minimumFractionDigits:dec,maximumFractionDigits:dec});if(p<1)requestAnimationFrame(step)}
    requestAnimationFrame(step);
  }
  var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(en){
    if(!en.isIntersecting)return;var el=en.target;io.unobserve(el);
    if(el.classList.contains('rv'))el.classList.add('in');
    if(el.dataset.n)count(el);
    if(el.dataset.w)el.style.width=el.dataset.w;
  })},{threshold:.15}):null;
  document.querySelectorAll('.rv,[data-n],[data-w]').forEach(function(el){
    if(io)io.observe(el);else{el.classList.add('in');if(el.dataset.w)el.style.width=el.dataset.w;}
  });
})();
