(function(){
  // Menu mobile
  var tg=document.querySelector('.nav-toggle'),nav=document.getElementById('nav');
  if(tg){tg.addEventListener('click',function(){var o=nav.classList.toggle('open');tg.setAttribute('aria-expanded',o)});
    nav.addEventListener('click',function(e){if(e.target.closest('a')){nav.classList.remove('open');tg.setAttribute('aria-expanded','false')}})}

  // Pré-sélection de la prestation depuis les packs
  document.querySelectorAll('[data-service]').forEach(function(a){
    a.addEventListener('click',function(){var s=document.getElementById('service');if(s)s.value=a.dataset.service})});

  // Comparateur avant / après
  var P=window.BA_PAIRS,stage=document.getElementById('stage');
  if(P&&stage){
    var range=document.getElementById('range'),before=stage.querySelector('.before'),after=stage.querySelector('.after'),
        title=document.getElementById('ba-title'),count=document.getElementById('ba-count'),thumbs=document.getElementById('thumbs'),cur=0,hinted=false,raf;
    var pad=function(n){return (n<10?'0':'')+n};
    function setPos(v){stage.style.setProperty('--pos',v+'%');range.value=v}
    function show(i){
      cur=(i+P.length)%P.length;var p=P[cur],k=pad(cur+1);
      stage.style.setProperty('--ar',p.o==='p'?0.75:1.6);
      before.src='img/ba/'+k+'-avant.jpg';after.src='img/ba/'+k+'-apres.jpg';
      before.alt='Avant : '+p.c;after.alt='Après : '+p.c;
      stage.querySelectorAll('img').forEach(function(im){im.width=p.o==='p'?840:1120;im.height=p.o==='p'?1120:700});
      title.textContent=p.c;count.textContent='Photo '+(cur+1)+' sur '+P.length;
      thumbs.querySelectorAll('button').forEach(function(b,j){b.setAttribute('aria-current',j===cur)});
      setPos(50);
    }
    P.forEach(function(p,i){
      var li=document.createElement('li'),b=document.createElement('button');b.type='button';b.setAttribute('aria-label',p.c);
      b.innerHTML='<img src="img/ba/'+pad(i+1)+'-thumb.jpg" alt="" width="168" height="168">';
      b.addEventListener('click',function(){show(i)});li.appendChild(b);thumbs.appendChild(li)});
    document.getElementById('prev').addEventListener('click',function(){show(cur-1)});
    document.getElementById('next').addEventListener('click',function(){show(cur+1)});
    range.addEventListener('input',function(){cancelAnimationFrame(raf);hinted=true;setPos(range.value)});
    show(0);

    // Un seul balayage d'indication quand le comparateur apparaît
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window){
      new IntersectionObserver(function(es,ob){
        if(!es[0].isIntersecting||hinted)return;ob.disconnect();hinted=true;
        var t0=performance.now(),D=1800;
        (function step(t){var x=Math.min((t-t0)/D,1),v=50+Math.sin(x*Math.PI*2)*26*(1-x*.3);setPos(Math.round(v*10)/10);if(x<1)raf=requestAnimationFrame(step);else setPos(50)})(t0);
      },{threshold:.6}).observe(stage);
    }
  }

  // Formulaire (Netlify Forms) avec message de repli
  var f=document.getElementById('contact-form'),st=document.getElementById('status');
  if(f){f.addEventListener('submit',function(e){
    e.preventDefault();st.textContent='Envoi en cours…';
    fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(f)).toString()})
      .then(function(r){if(!r.ok)throw 0;f.reset();st.textContent='Merci ! Votre demande est bien envoyée, nous revenons vers vous très vite.'})
      .catch(function(){st.innerHTML='L’envoi a échoué. Écrivez-nous à <a href="mailto:eclatnautique@gmail.com">eclatnautique@gmail.com</a> ou appelez le <a href="tel:+33646768182">06 46 76 81 82</a>.'});
  })}
})();
