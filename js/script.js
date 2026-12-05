(function(){
  document.documentElement.classList.add('js');
  var RESUME = 'assets/Arbaj_Shaikh_Resume.pdf';

  // Resume buttons: stay disabled until the real PDF exists on the server
  var rb = document.querySelectorAll('[data-resume]');
  var rn = document.querySelectorAll('[data-resume-note]');
  function enable(){
    rb.forEach(function(b){
      b.setAttribute('href', RESUME); b.setAttribute('download','Arbaj_Shaikh_Resume.pdf');
      b.removeAttribute('aria-disabled'); b.removeAttribute('tabindex');
    });
    rn.forEach(function(n){ n.hidden = true; });
  }
  if (location.protocol !== 'file:' && window.fetch) {
    fetch(RESUME, {method:'HEAD'}).then(function(r){
      var t = r.headers.get('content-type') || '';
      if (r.ok && t.indexOf('text/html') === -1) enable();
    }).catch(function(){});
  }

  // Mobile menu
  var links = document.getElementById('links'), burger = document.getElementById('burger');
  burger.addEventListener('click', function(){
    var o = links.classList.toggle('open');
    burger.setAttribute('aria-expanded', o);
  });
  links.addEventListener('click', function(e){
    if (e.target.tagName === 'A') { links.classList.remove('open'); burger.setAttribute('aria-expanded','false'); }
  });

  document.getElementById('yr').textContent = new Date().getFullYear();

  // Reveal on scroll
  var els = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function(es){
      es.forEach(function(e){ if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, {threshold:.12});
    els.forEach(function(x){ io.observe(x); });
  } else { els.forEach(function(x){ x.classList.add('in'); }); }

  // Active nav link
  var secs = document.querySelectorAll('section[id]'), as = document.querySelectorAll('.links a');
  window.addEventListener('scroll', function(){
    var y = window.scrollY + 120, cur = '';
    secs.forEach(function(s){ if (y >= s.offsetTop) cur = s.id; });
    as.forEach(function(a){ a.classList.toggle('on', a.getAttribute('href') === '#' + cur); });
  }, {passive:true});
})();
