// Yasal sayfalar ve destek: sayfadaki diller (article[data-l]) içinden tarayıcı/uygulama dili seçilir;
// o dil sayfada yoksa EN gösterilir. ?lang=tr ile zorlanabilir.
(function(){
  var NAMES = {tr:'Kim İlim Yolcusu Olmak İster?', en:'Who Wants to Be a Seeker of Knowledge?', ar:'مَن يريد أن يصبح طالبَ علم؟',
    id:'Siapa Mau Jadi Penuntut Ilmu?', ur:'کون طالبِ علم بننا چاہتا ہے؟', ru:'Искатель знаний: викторина'};
  function set(x){
    document.documentElement.lang = x;
    document.querySelectorAll('[data-l]').forEach(function(el){ el.hidden = el.getAttribute('data-l') !== x });
    document.querySelectorAll('.langs button').forEach(function(b){ b.setAttribute('aria-pressed', b.dataset.set === x) });
    var t = document.querySelector('article[data-l="' + x + '"] h1');
    if(t) document.title = t.textContent + ' · ' + NAMES[x];
  }
  document.addEventListener('DOMContentLoaded', function(){
    var have = [].map.call(document.querySelectorAll('article[data-l]'), function(a){ return a.getAttribute('data-l') });
    var asked = (location.search.match(/[?&]lang=([a-z]{2})\b/) || [])[1];
    var nav = (navigator.language || '').toLowerCase().slice(0, 2);
    if(nav === 'in') nav = 'id';
    set(have.indexOf(asked) >= 0 ? asked : (!asked && have.indexOf(nav) >= 0) ? nav : 'en');
    document.querySelectorAll('.langs button').forEach(function(b){ b.addEventListener('click', function(){ set(b.dataset.set) }) });
  });
})();
