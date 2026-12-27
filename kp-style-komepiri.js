// kp-style-komepiri.js : 掲示板を komepiri.net 風にする版
(function(){
  if(window.__kpSimple)return; window.__kpSimple=1;
  var D=document,mo=null;
  var CSS=[
    ':root{--kp-bg:#0c0c0d;--kp-text:#f1f1f1;--kp-sub:#b5b5b5;--kp-muted:#a3a3a3;--kp-dim:#8c8c8c;--kp-line:#333336;--kp-accent:#e5484d}',
    'html{color-scheme:dark!important;background-color:var(--kp-bg)!important;scroll-behavior:smooth}',
    'body{max-width:576px!important;margin:0 auto!important;padding:56px 24px 80px!important;background:transparent!important;color:var(--kp-text)!important;font-family:Lexend,"Kosugi Maru",system-ui,"Hiragino Sans","Noto Sans JP",sans-serif!important;font-weight:300;font-size:15px!important;line-height:1.9!important}',
    '#kp-bg{position:fixed;inset:0;z-index:-1;overflow:hidden;pointer-events:none;background:linear-gradient(to bottom,#0e1118,#08090c)}',
    '#kp-bg:after{content:"";position:absolute;top:-20vmin;left:-10vmin;width:80vmin;height:80vmin;border-radius:50%;background:radial-gradient(circle,rgba(48,78,145,.15),transparent 65%);animation:kp-drift 18s ease-in-out infinite alternate}',
    '#kp-bar{position:fixed;top:0;left:0;right:0;height:2px;background:var(--kp-accent);transform:scaleX(0);transform-origin:0 50%;z-index:2147483647;pointer-events:none}',
    '@keyframes kp-drift{to{transform:translate(40vw,45vh)}}',
    '@keyframes kp-rise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}',
    'body font{font-size:inherit!important;color:inherit!important}',
    'div[style*="color:#000"]{color:inherit!important;font-size:inherit!important}',
    'body hr{display:none!important}',
    'body a,body a:visited{color:var(--kp-text)!important;text-decoration:none!important}',
    'body a:hover{text-decoration:underline!important;text-decoration-color:var(--kp-accent)!important;text-underline-offset:4px}',
    '.kp-top{display:flex;justify-content:space-between;align-items:baseline;gap:6px 14px;flex-wrap:wrap;padding-bottom:12px;border-bottom:1px solid var(--kp-line);font-size:13px;animation:kp-rise .8s both}',
    '.kp-top font:nth-child(2){font-size:12px!important;color:var(--kp-dim)!important}',
    '.kp-top+br{display:none}',
    '.kp-title{display:block;margin:48px 0 16px;font-size:clamp(28px,7vw,44px);line-height:1.35;font-weight:400;letter-spacing:-.02em;text-shadow:0 4px 24px rgba(0,0,0,.6);color:var(--kp-text)}',
    '.kp-title:after{content:"";display:block;width:0;height:1px;margin-top:14px;background:var(--kp-accent);transition:width 1s cubic-bezier(.2,.7,.2,1) .3s}',
    '.kp-title.in:after{width:100%}',
    '.kp-w{display:inline-block;white-space:nowrap}',
    '.kp-c{display:inline-block;opacity:0;transform:translateY(14px);filter:blur(4px);transition:opacity .6s,transform .6s cubic-bezier(.2,.7,.2,1),filter .6s}',
    '.kp-title.in .kp-c{opacity:1;transform:none;filter:none}',
    '.kp-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}',
    '.btn-spacing{display:flex!important;flex-wrap:wrap;align-items:center;gap:8px;margin:20px 0!important;font-size:13px;animation:kp-rise .8s .15s both}',
    '.btn-spacing a{display:inline-block;padding:7px 18px;border:1px solid var(--kp-line);border-radius:999px;font-size:13px;transition:transform .25s,border-color .25s}',
    '.btn-spacing a:hover{border-color:var(--kp-accent);transform:translateY(-2px);text-decoration:none!important}',
    '.btn-spacing a.kp-primary{border-color:var(--kp-accent)}',
    '.kp-nt{color:var(--kp-dim)}',
    '.kp-post{display:block;box-sizing:border-box;margin:0;padding:22px 0;border-top:1px solid var(--kp-line);color:var(--kp-text);transition:opacity .9s cubic-bezier(.2,.7,.2,1) var(--d,0ms),transform .9s cubic-bezier(.2,.7,.2,1) var(--d,0ms),filter .9s cubic-bezier(.2,.7,.2,1) var(--d,0ms),translate .25s}',
    '.kp-post.rv{opacity:0;transform:translateY(24px);filter:blur(6px)}',
    '.kp-post.rv.in{opacity:1;transform:none;filter:none}',
    '@media (hover:hover){.kp-post:hover{translate:6px 0}}',
    '.kp-head{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 10px}',
    '.kp-head a{color:var(--kp-dim)!important;font-size:13px}',
    '.kp-head .cap{font-size:17px;font-weight:400;color:var(--kp-accent)!important}',
    '.kp-head .name{font-size:17px;font-weight:400;color:var(--kp-text)!important}',
    '.kp-sub{margin-left:auto;font-size:12px;color:var(--kp-dim)}',
    '.kp-sub font{color:var(--kp-dim)!important;font-size:12px!important}',
    '.kp-sub font+font{margin-left:10px}',
    '.kp-sub font+font:before{content:"ID "}',
    '.kp-sub a{font-size:12px}',
    '.kp-body{margin:8px 0 0;font-size:15px;line-height:1.9;color:var(--kp-sub);overflow-wrap:anywhere}',
    '.kp-body p.line-text{margin:0!important;font-size:inherit!important;color:inherit!important}',
    '.kp-body p:empty{display:none}',
    '.kp-body h1,.kp-body h2,.kp-body h3{margin:.3em 0;font-weight:400;line-height:1.4;color:var(--kp-text)}',
    '.kp-body img{max-width:100%;height:auto;border-radius:8px}',
    '.kp-body a{text-decoration:underline!important;text-decoration-color:var(--kp-accent)!important;text-underline-offset:4px}',
    '.kp-foot{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 14px;margin-top:12px;font-size:13px;color:var(--kp-dim)}',
    '.kp-foot a{color:var(--kp-dim)!important}',
    '.kp-foot a:hover{color:var(--kp-text)!important}',
    '.kp-foot br{display:none}',
    '.kp-foot details[open]{flex-basis:100%}',
    '.kp-foot summary{display:inline-block;list-style:none;cursor:pointer}',
    '.kp-foot summary::-webkit-details-marker{display:none}',
    '.kp-foot summary:hover{color:var(--kp-text);text-decoration:underline;text-decoration-color:var(--kp-accent)}',
    '.kp-foot details[open] summary{margin-bottom:4px}',
    '.kp-foot details>a,.kp-foot details>.vote-btn{display:inline-block;margin:0 12px 4px 0}',
    '.kp-foot .vote-btn{color:var(--kp-dim);cursor:pointer}',
    '.kp-foot .vote-btn:hover{color:var(--kp-text)}',
    '.kp-foot .vote-btn img{display:none!important}',
    '.kp-foot .vote-btn.is-voted-1{color:var(--kp-accent)}',
    '.kp-foot details>a:last-of-type{margin-left:12px}',
    '.kp-rc{margin-left:auto}',
    '.kp-end{margin:0;padding-top:24px;border-top:1px solid var(--kp-line);text-align:center;font-size:12px;color:var(--kp-dim)}',
    '.kp-end a,.kp-end font{color:var(--kp-dim)!important;font-size:12px!important}',
    '#board-footer,#board-footer a{color:var(--kp-dim)!important;font-size:12px!important}',
    '#board-footer{margin-top:64px!important;padding-top:18px;border-top:1px solid var(--kp-line)}',
    '#board-footer ul{display:flex!important;flex-wrap:wrap;justify-content:center;gap:4px 16px;margin:4px 0!important;padding:0!important;list-style:none}',
    '#board-footer li{margin:0!important}',
    '#board-footer li:has(>span){display:none!important}',
    '@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*:before,*:after{animation:none!important;transition:none!important}.kp-post.rv,.kp-c{opacity:1!important;transform:none!important;filter:none!important}.kp-title:after{width:100%}}'
  ].join('');
  function inject(){ if(D.getElementById('kp-simple-style'))return; var s=D.createElement('style'); s.id='kp-simple-style'; s.textContent=CSS; (D.head||D.documentElement).appendChild(s); }

  // ここから整形処理(kp-style.js と同じ)
function safe(f){try{f()}catch(e){}}
function after(a,b){return !!(a.compareDocumentPosition(b)&4)}
function firstAfter(sel,ref){ var r=null; Array.prototype.some.call(D.querySelectorAll(sel),function(x){ if(after(ref,x)&&!ref.contains(x)){r=x;return true} return false; }); return r; }
function topbar(){ var f1=D.querySelector('font[size="+1"]'); if(!f1||f1.parentNode.classList.contains('kp-top'))return; var f2=f1.nextElementSibling,tb=D.createElement('div'); tb.className='kp-top'; f1.parentNode.insertBefore(tb,f1); tb.appendChild(f1); if(f2&&f2.tagName==='FONT')tb.appendChild(f2); }
function endbar(){ var f=D.querySelector('font[size="2"][color="#808080"]'); if(!f||f.parentNode.classList.contains('kp-end'))return; var a=f.previousElementSibling; if(!a||a.tagName!=='A')return; var st=a.previousSibling&&a.previousSibling.nodeType===3?a.previousSibling:a; var w=D.createElement('div'),n=st,x; w.className='kp-end'; st.parentNode.insertBefore(w,st); while(n){x=n.nextSibling;if(n.nodeType===3)n.nodeValue=n.nodeValue.replace(/[\[\]]/g,'');w.appendChild(n);if(n===f)break;n=x} }
function title(){ var t=D.querySelector('font > b'); if(!t||t.classList.contains('kp-title')||t.closest('.kp-post'))return; t.classList.add('kp-title'); t.textContent=t.textContent.replace(/^\s*[┗└]\s*/,''); }
function nav(){ Array.prototype.forEach.call(D.querySelectorAll('.btn-spacing'),function(b){ if(b.getAttribute('data-kp'))return; b.setAttribute('data-kp','1'); Array.prototype.slice.call(b.childNodes).forEach(function(n){ if(n.nodeType===3){ n.nodeValue.split('|').forEach(function(v){ v=v.trim(); if(!v)return; var s=D.createElement('span'); s.className='kp-nt'; s.textContent=v; b.insertBefore(s,n); }); b.removeChild(n); }else if(n.tagName==='A'&&/\/write$/.test(n.getAttribute('href')||'')){ n.className+=' kp-primary'; } }); }); }
function card(sp,next){ var d=firstAfter('details',sp); var h=d&&firstAfter('hr',d); if(!d||!h)return; if(next&&!after(h,next))return; var st=null,pv=sp.previousElementSibling; if(sp.parentNode.tagName==='FONT')st=sp.parentNode; else if(pv&&pv.tagName==='A')st=pv; if(!st)return; var r=D.createRange(); r.setStartBefore(st); r.setEndAfter(h); var f=r.extractContents(); var art=D.createElement('article'),head=D.createElement('div'),sub=D.createElement('span'); var body=D.createElement('div'),foot=D.createElement('div'); art.className='kp-post'; head.className='kp-head'; sub.className='kp-sub'; body.className='kp-body'; foot.className='kp-foot'; var num=f.querySelector('a[href*="reply="]'),nm=f.querySelector('span.name,span.cap'); var df=f.querySelector('font[color="#ff0000"]'),idf=f.querySelector('font[color="#808080"]'); if(num)head.appendChild(num); if(nm)head.appendChild(nm); if(df)sub.appendChild(df); if(idf)sub.appendChild(idf); head.appendChild(sub); var lt=f.querySelector('.line-text'),rp=f.querySelector('a.reply'),end=null; if(rp){end=rp;if(rp.previousSibling&&rp.previousSibling.nodeType===3)end=rp.previousSibling} if(lt&&rp&&lt.parentNode===rp.parentNode){ var n=lt,x; while(n&&n!==end){x=n.nextSibling;body.appendChild(n);n=x} }else if(lt){ body.appendChild(lt); } if(end&&end.parentNode){ var m=end,y; while(m){y=m.nextSibling;foot.appendChild(m);m=y} } var dts=f.querySelectorAll('details'); if(dts.length&&!foot.querySelector('details'))foot.appendChild(dts[dts.length-1]); var w=D.createTreeWalker(foot,NodeFilter.SHOW_TEXT),t,L=[]; while((t=w.nextNode()))L.push(t); L.forEach(function(t){ var v=t.nodeValue.replace(/%BAD_BUTTON/g,'').replace(/[\[\]]/g,''); if(t.parentNode===foot&&/^\s*\/\s*\S/.test(v)){ var s=D.createElement('span'); s.className='kp-rc'; s.textContent=v.replace(/^\s*\/\s*/,'').trim(); foot.replaceChild(s,t); }else{ t.nodeValue=v; } }); art.appendChild(head); art.appendChild(body); art.appendChild(foot); r.insertNode(art); }
function posts(){ var all=Array.prototype.slice.call(D.querySelectorAll('span.name,span.cap')); all.forEach(function(sp,i){ if(sp.closest('.kp-post'))return; safe(function(){card(sp,all[i+1])}); }); }

  // ここから演出
  var io=null;
  function fonts(){ if(D.getElementById('kp-fonts'))return; var l=D.createElement('link'); l.id='kp-fonts'; l.rel='stylesheet';
    l.href='https://fonts.googleapis.com/css2?family=Kosugi+Maru&family=Lexend:wght@300;400;500&display=swap'; (D.head||D.documentElement).appendChild(l); }
  function chrome(){
    if(D.getElementById('kp-bg'))return;
    var bg=D.createElement('div'),bar=D.createElement('div'); bg.id='kp-bg'; bar.id='kp-bar';
    bg.setAttribute('aria-hidden','true'); bar.setAttribute('aria-hidden','true');
    D.body.appendChild(bg); D.body.appendChild(bar);
    function prog(){ var e=D.documentElement,m=e.scrollHeight-e.clientHeight; bar.style.transform='scaleX('+(m>0?Math.min(1,e.scrollTop/m):0)+')'; }
    window.addEventListener('scroll',prog,{passive:true}); window.addEventListener('resize',prog); prog();
  }
  function split(){
    var t=D.querySelector('.kp-title'); if(!t||t.getAttribute('data-kp-split'))return; t.setAttribute('data-kp-split','1');
    var text=t.textContent,i=0,sr=D.createElement('span'),box=D.createElement('span');
    sr.className='kp-sr'; sr.textContent=text; box.setAttribute('aria-hidden','true');
    (text.match(/[A-Za-z0-9]+|\s+|[\s\S]/gu)||[]).forEach(function(word){
      if(/^\s+$/.test(word)){ box.appendChild(D.createTextNode(' ')); return; }
      var w=D.createElement('span'); w.className='kp-w';
      Array.from(word).forEach(function(ch){ var c=D.createElement('span'); c.className='kp-c'; c.textContent=ch; c.style.transitionDelay=Math.min(i++*30,1000)+'ms'; w.appendChild(c); });
      box.appendChild(w);
    });
    t.textContent=''; t.appendChild(sr); t.appendChild(box);
    requestAnimationFrame(function(){ requestAnimationFrame(function(){ t.classList.add('in'); }); });
  }
  function reveal(){
    if(!('IntersectionObserver' in window))return;
    if(!io)io=new IntersectionObserver(function(es){ var n=0; es.forEach(function(e){ if(!e.isIntersecting)return;
      e.target.style.setProperty('--d',(n++*90)+'ms'); e.target.classList.add('in'); io.unobserve(e.target); }); },{threshold:0,rootMargin:'0px 0px -6% 0px'});
    Array.prototype.forEach.call(D.querySelectorAll('.kp-post:not(.rv)'),function(p){ p.classList.add('rv'); io.observe(p); });
  }
  function decorate(){ if(mo)mo.disconnect(); safe(topbar); safe(nav); safe(posts); safe(endbar); safe(title); safe(split); safe(reveal); if(mo)mo.observe(D.body,{childList:true,subtree:true}); }
  function run(){ inject(); fonts(); safe(chrome); mo=new MutationObserver(decorate); decorate(); }
  inject();
  if(D.readyState==='loading'){D.addEventListener('DOMContentLoaded',run)}else{run()}
})();
