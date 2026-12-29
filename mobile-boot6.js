(function(){
 var screen=document.getElementById('boot-screen'),message=document.getElementById('boot-message'),bar=document.getElementById('boot-progress'),actions=document.getElementById('boot-actions'),started=false;
 var timer=setTimeout(function(){if(!started){message.textContent='載入時間較長。可繼續等候，或使用相容模式重試。';actions.hidden=false;}},45000);
 function fail(){clearTimeout(timer);screen.hidden=false;message.textContent='遊戲無法啟動。請重新載入或嘗試相容模式。';bar.hidden=true;actions.hidden=false;}
 window.LiezuBoot={
  progress:function(current,total){if(total>0){bar.max=total;bar.value=current;}},
  ready:function(){started=true;clearTimeout(timer);screen.hidden=true;},
  fail:fail
 };
 document.getElementById('boot-retry').onclick=function(){location.reload();};
 document.getElementById('boot-safe').onclick=function(){var u=new URL(location.href);u.searchParams.set('safe','1');location.href=u.href;};
 window.addEventListener('error',function(){if(!started)fail();},true);
 document.addEventListener('DOMContentLoaded',function(){
  var canvas=document.getElementById('canvas');
  if(canvas)canvas.addEventListener('webglcontextlost',function(e){e.preventDefault();started=false;fail();});
 });
})();