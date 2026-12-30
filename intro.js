/* Home page opening: Skip, and the slowly changing pictures behind the headline */
(function(){
 var root=document.documentElement,hero=document.querySelector('.hero'),box=hero.querySelector('.scenes'),pause=hero.querySelector('.pause'),skip=document.querySelector('.skip');
 function end(){root.classList.remove('opening');window.removeEventListener('scroll',end);}
 if(root.classList.contains('opening')){
  setTimeout(end,4800);
  skip.addEventListener('click',end);
  window.addEventListener('scroll',end,{passive:true});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')end();});
 }
 var still=matchMedia('(prefers-reduced-motion:reduce)').matches,save=navigator.connection&&navigator.connection.saveData;
 if(still||save)return;
 /* ask for exactly as many pixels as this screen shows, so the pictures stay sharp at full screen */
 var dpr=Math.min(window.devicePixelRatio||1,innerWidth<900?3:2),up=function(n,max){return Math.min(max,Math.ceil(n/160)*160);},
  size='?w='+up(hero.offsetWidth*dpr,3840)+'&h='+up(hero.offsetHeight*dpr,2400),at=-1,off=false,timer,
  shape=innerWidth/innerHeight<=.8?'-tall':'-wide',
  /* coffee, jewellery and the ship are our own copies, cropped for wide and upright screens (the ship is turned upright on phones);
     the others give the point to keep in view: across,down on wide screens, then across,down on upright ones */
  list=[
   ['coffee'],
   ['1689157582456-2e17233e97f4',.6,.5,.75,.5],   /* cinnamon */
   ['1653227907877-e097195908fb',.5,.5,.35,.5],   /* jhumkas */
   ['1789073530017-88fec8134aca',.5,.5,.5,.5],    /* nutmeg */
   ['1728614669329-29e10a0698ea'],                /* bed linen */
   ['jewellery'],
   ['1669171975811-d16da87ecd20',.6,.4,.65,.4],   /* clove buds */
   ['1744822220368-c380740bfc7f',.5,.6,.5,.6],    /* emerald-green crystal necklace */
   ['1667327859487-4bd38c929a73',.5,.5,.5,.5],    /* sparkling berry water */
   ['1771626966023-4a45987bac2b',.6,.5,.65,.5],   /* stone-set ring */
   ['ship']
  ].map(function(p){
   var id=p[0],k=shape==='-tall'?3:1;
   return /^\d/.test(id)?'https://images.unsplash.com/photo-'+id+size+'&q=60&auto=format&fit=crop'+(p[k]?'&crop=focalpoint&fp-x='+p[k]+'&fp-y='+p[k+1]:''):'video/'+id+shape+'.jpg';}),els=[];
 /* each picture is fetched only when it is nearly its turn; -1 is the tea hills film underneath */
 function get(i,done){
  if(els[i])return done&&done();
  var im=new Image();im.onload=function(){var d=document.createElement('div');d.style.backgroundImage='url("'+list[i]+'")';box.appendChild(d);els[i]=d;if(done)requestAnimationFrame(function(){requestAnimationFrame(done);});};im.src=list[i];
 }
 /* the film runs for 11 seconds, so it stays longer than the pictures */
 function turn(ms){clearTimeout(timer);timer=setTimeout(show,ms||(at<0?9000:6000));}
 function show(){
  if(off||document.hidden||hero.getBoundingClientRect().bottom<0)return turn(1000);
  var n=at+1;if(n>=list.length)n=-1;
  function swap(){els.forEach(function(d,i){d.classList.toggle('on',i===n);});at=n;if(n<0){if(film.src){film.currentTime=0;play();}}else setTimeout(function(){if(at>=0)film.pause();},1900);if(n+1<list.length)get(n+1);turn();}
  if(n<0)swap();else{turn(8000);get(n,swap);}
 }
 /* the tea hills film: its first frame is the still picture underneath, so it takes over unnoticed */
 var film=hero.querySelector('.film'),slow=navigator.connection&&/2g|3g/.test(navigator.connection.effectiveType||'');
 function play(){if(film.src&&!off){var p=film.play();if(p)p.catch(function(){});}}
 function roll(){
  /* upright screens show a sharp photograph instead (intro.css) */
  if(slow||innerWidth/innerHeight<=.8)return;
  var sharp=film.canPlayType('video/mp4; codecs="hvc1.1.6.L150.B0"')&&innerWidth*dpr>2000,small='video/tea-wide-small.mp4';
  film.addEventListener('playing',function(){film.classList.add('on');});
  film.addEventListener('error',function(){if(film.src.indexOf('-small')<0){film.src=small;play();}});
  film.src=sharp?small.replace('-small',''):small;play();
 }
 pause.addEventListener('click',function(){off=!off;if(off)film.pause();else if(at<0)play();pause.classList.toggle('off',off);pause.setAttribute('aria-label',off?'Play the moving pictures':'Pause the moving pictures');});
 window.addEventListener('load',function(){pause.hidden=false;roll();get(0);turn();});
})();
