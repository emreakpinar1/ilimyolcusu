// Yasal sayfalar: tarayıcı/uygulama dili Türkçe ise TR, değilse EN gösterilir. ?lang=tr|en ile zorlanabilir.
(function(){
  var l = (location.search.match(/[?&]lang=(tr|en)\b/) || [])[1];
  if(!l) l = (navigator.language || '').toLowerCase().indexOf('tr') === 0 ? 'tr' : 'en';
  function set(x){
    document.documentElement.lang = x;
    document.querySelectorAll('[data-l]').forEach(function(el){ el.hidden = el.getAttribute('data-l') !== x });
    document.querySelectorAll('.langs button').forEach(function(b){ b.setAttribute('aria-pressed', b.dataset.set === x) });
    var t = document.querySelector('article[data-l="' + x + '"] h1');
    if(t) document.title = t.textContent + ' · ' + (x === 'tr' ? 'Kim İlim Yolcusu Olmak İster?' : 'Who Wants to Be a Seeker of Knowledge?');
  }
  document.addEventListener('DOMContentLoaded', function(){
    set(l);
    document.querySelectorAll('.langs button').forEach(function(b){ b.addEventListener('click', function(){ set(b.dataset.set) }) });
  });
})();
