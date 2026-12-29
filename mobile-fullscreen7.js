(function(){
 var mobile=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)||(navigator.maxTouchPoints>1&&matchMedia('(pointer:coarse)').matches);
 if(!mobile)return;
 var button,notice,wasPortrait=innerHeight>innerWidth,rotated=false,requested=false,noticeTimer;
 function fullscreen(){return document.fullscreenElement||document.webkitFullscreenElement;}
 function lockLandscape(){try{if(screen.orientation&&screen.orientation.lock)screen.orientation.lock('landscape').catch(function(){});}catch(e){}}
 function message(){
  if(!notice)return;
  notice.textContent='無法進入全螢幕，請嘗試使用系統瀏覽器開啟。';
  notice.hidden=false;clearTimeout(noticeTimer);noticeTimer=setTimeout(function(){notice.hidden=true;},4000);
 }
 function enter(){
  var el=document.documentElement;
  if(fullscreen()){lockLandscape();return;}
  var request=el.requestFullscreen||el.webkitRequestFullscreen;
  if(!request){message();return;}
  requested=true;
  try{
   var result=request.call(el);
   if(result&&result.then)result.then(function(){lockLandscape();update();}).catch(function(){requested=false;message();update();});
   else {lockLandscape();update();}
  }catch(e){requested=false;message();update();}
 }
 function update(){
  var portrait=innerHeight>innerWidth;
  if(wasPortrait&&!portrait)rotated=true;
  wasPortrait=portrait;
  if(button)button.hidden=portrait||!!fullscreen();
  if(fullscreen()&&requested){requested=false;lockLandscape();}
  if(rotated&&!portrait&&!fullscreen()&&navigator.userActivation&&navigator.userActivation.isActive&&!requested){
   rotated=false;enter();
  }
 }
 window.LiezuFullscreen={enter:enter};
 function init(){
  var style=document.createElement('style');
  style.textContent='#mobile-fullscreen{position:fixed;left:max(8px,env(safe-area-inset-left));bottom:max(8px,env(safe-area-inset-bottom));z-index:900;background:#392219;color:#fff0c4;border:1px solid #ba8b4b;border-radius:6px;padding:7px 12px;font:16px serif;opacity:.9}#mobile-fullscreen[hidden],#mobile-fullscreen-notice[hidden]{display:none}#mobile-fullscreen-notice{position:fixed;bottom:52px;left:10px;z-index:1001;background:#291b14;color:#fff0c4;padding:8px 12px;border-radius:6px;font:15px serif}';
  document.head.appendChild(style);
  button=document.createElement('button');button.id='mobile-fullscreen';button.type='button';button.textContent='全螢幕';button.onclick=enter;
  notice=document.createElement('div');notice.id='mobile-fullscreen-notice';notice.hidden=true;notice.setAttribute('role','status');
  document.body.appendChild(button);document.body.appendChild(notice);
  addEventListener('resize',update);addEventListener('orientationchange',update);
  document.addEventListener('fullscreenchange',update);document.addEventListener('webkitfullscreenchange',update);
  update();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();