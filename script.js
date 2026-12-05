(function(){
  var t=document.getElementById('t'),bar=document.getElementById('bar'),
      story=document.getElementById('story'),beats=[].slice.call(document.querySelectorAll('.beat'));
  function upd(){
    var r=story.getBoundingClientRect(),vh=window.innerHeight;
    var p=(vh*0.55-r.top)/(r.height-vh*0.4);
    p=Math.max(0,Math.min(1,p));
    var s=Math.round(p*60);
    t.textContent='00:'+(s<10?'0':'')+s;
    if(s>=60)t.textContent='01:00';
    bar.style.width=(p*100)+'%';
    beats.forEach(function(b){
      var br=b.getBoundingClientRect();
      if(br.top<vh*0.78)b.classList.add('on');
    });
  }
  window.addEventListener('scroll',upd,{passive:true});
  window.addEventListener('resize',upd);
  upd();
})();
