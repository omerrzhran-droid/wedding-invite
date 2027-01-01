/* دعوات فرح — فيديو الدعوة السينمائي
   يولّد في المتصفح مقطعاً عمودياً (720×1280) بثيم القالب المختار وأسماء
   العرسان وتاريخ ومكان المناسبة: بوابة تنفتح، مشهد القالب، خواتم،
   تقويم بيوم محاط بدائرة متوهجة، وختام بالأسماء والتاريخ والمكان.
   التسجيل بـ MediaRecorder (MP4 إن توفر، وإلا WebM) مع موسيقى القالب. */
(function(){
'use strict';
var W=720,H=1280,DUR=11.5;
var THEMES={
 ivory:{a:'#b8912f',a2:'#d9bc6a',deep:'#556b2f',bg:'#fdfaf2',petal:'#ecd9ae'},
 saudi:{a:'#a97c2f',a2:'#d9b96a',deep:'#6e5220',bg:'#f7efe0',petal:'#f6ead0'},
 'saudi-c':{a:'#a97c2f',a2:'#d9b96a',deep:'#6e5220',bg:'#f7efe0',petal:'#f2e6c8'},
 crystal:{a:'#9a7b2d',a2:'#d9c48a',deep:'#6e5a20',bg:'#f8f6f1',petal:'#efe6cf'},
 aqd:{a:'#8a6d2f',a2:'#c9a86a',deep:'#5e4a1e',bg:'#f7f1e3',petal:'#ecd9ae'},
 'aqd-sd':{a:'#b3231b',a2:'#e0a32e',deep:'#7d130d',bg:'#fdf3e4',petal:'#e0a32e'},
 engagement:{a:'#c46a7a',a2:'#e7a6b7',deep:'#8e4457',bg:'#fdf4f6',petal:'#f6c6d4'},
 'engagement-burgundy':{a:'#7b1e2b',a2:'#c46a7a',deep:'#4d0f1a',bg:'#fbf0f1',petal:'#e7a6b7'},
 burgundy:{a:'#7b1e2b',a2:'#c46a7a',deep:'#7b1e2b',bg:'#fdf6f4',petal:'#f3b8c4'},
 jirtig:{a:'#b3231b',a2:'#e0a32e',deep:'#8f1d16',bg:'#fff8ec',petal:'#e0a32e'},
 henna:{a:'#7b1e3a',a2:'#c99a3c',deep:'#5c1229',bg:'#fdf4ec',petal:'#d98aa5'},
 bakhoor:{a:'#a85b14',a2:'#e0a32e',deep:'#6e3a0c',bg:'#fdf3e4',petal:'#f0c98a'},
 sudan:{a:'#c05621',a2:'#d9a441',deep:'#7a3b12',bg:'#fdf3e7',petal:'#f3c98a'},
 sudanese:{a:'#c05621',a2:'#d9a441',deep:'#7a3b12',bg:'#fdf3e7',petal:'#e8a34c'},
 olive:{a:'#6b7f3e',a2:'#a9bd7a',deep:'#45552a',bg:'#f7f8ef',petal:'#c9d69a'},
 moroccan:{a:'#1e6e52',a2:'#c9a227',deep:'#123f30',bg:'#f2f7f2',petal:'#cfe3d4'},
 garden:{a:'#5d8a4e',a2:'#e7a6b7',deep:'#3d5c34',bg:'#f6faf1',petal:'#f6c6d4'},
 'rose-garden':{a:'#c46a7a',a2:'#e7a6b7',deep:'#7d3a4a',bg:'#fdf4f6',petal:'#f6c6d4'},
 men:{a:'#a97c2f',a2:'#e8cf8a',deep:'#2b2418',bg:'#f7f2e6',petal:'#e8cf8a'},
 women:{a:'#c46a7a',a2:'#f0b7c8',deep:'#8e4457',bg:'#fdf4f6',petal:'#f6c6d4'},
 egyptian:{a:'#b8860b',a2:'#c0392b',deep:'#1f3a93',bg:'#fdf6e3',petal:'#f2c94c'},
 casual:{a:'#2b2926',a2:'#c9b896',deep:'#2b2926',bg:'#faf8f4',petal:'#e7e0d2'},
 'eternal-ar':{a:'#a97c2f',a2:'#d9b96a',deep:'#6e5220',bg:'#f9f4ec',petal:'#f3d9c8'},
 'eternal-en':{a:'#a97c2f',a2:'#d9b96a',deep:'#6e5220',bg:'#f9f4ec',petal:'#f3d9c8'},
 'grad-m':{a:'#1f3a93',a2:'#c9a227',deep:'#16295e',bg:'#f2f5fb',petal:'#d9e2f5'},
 'grad-f':{a:'#8e4457',a2:'#e7a6b7',deep:'#5c2a38',bg:'#fdf4f6',petal:'#f6c6d4'},
 events:{a:'#a97c2f',a2:'#d9b96a',deep:'#1c2a4a',bg:'#f4f6fb',petal:'#e8cf8a'}
};
var IMG={jirtig:'assets/jirtig.jpg',henna:'assets/henna.jpg',casual:'assets/casual.jpg',
 garden:'assets/garden.jpg',egyptian:'assets/egyptian.jpg',sudanese:'assets/sudanese.jpg',
 saudi:'assets/saudi-hall.jpg',sudan:'assets/sudan.jpg','saudi-c':'assets/saudi-classic.jpg',
 crystal:'assets/crystal.jpg',aqd:'assets/aqd.jpg','aqd-sd':'assets/aqd-sudanese.jpg',
 engagement:'assets/engagement.jpg','engagement-burgundy':'assets/engagement-burgundy.jpg',
 'eternal-ar':'assets/eternal-ar.jpg','eternal-en':'assets/eternal-en.jpg',men:'assets/men.jpg',
 women:'assets/women.jpg',moroccan:'assets/moroccan.jpg',bakhoor:'assets/bakhoor.jpg',
 'rose-garden':'assets/rose-garden.jpg',ivory:'assets/rings.jpg',burgundy:'assets/bouquet.jpg',
 olive:'assets/hall.jpg','grad-m':'assets/grad-m.jpg','grad-f':'assets/grad-f.jpg',
 events:'assets/events.jpg'};
var GATES=Object.keys(THEMES);
var MUSIC={sudanese:'assets/music/sudanese.mp3',daluka:'assets/music/daluka.mp3',
 saudi:'assets/music/saudi.mp3',zaffa:'assets/music/zaffa.mp3',romantic:'assets/music/romantic.mp3',romantic2:'assets/music/romantic2.mp3',zaffa2:'assets/music/zaffa2.mp3',
 graduation:'assets/music/graduation.mp3',events:'assets/music/events.mp3'};
var MONTHS=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
var DAYS=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];

function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
function ease(t){t=clamp(t,0,1);return t*t*(3-2*t);}
function seg(t,a,b){return ease((t-a)/(b-a));}
function kindOf(d){
  if(['wedding','engagement','grad','events'].indexOf(d.kind)>-1)return d.kind;
  var id=String(d.template||d.theme||'');
  if(id.indexOf('grad')===0)return 'grad';
  if(id==='events')return 'events';
  if(id.indexOf('engagement')===0)return 'engagement';
  return 'wedding';
}
function titleOf(d){
  var k=kindOf(d);
  if(k==='grad')return d.graduateName||d.groom||'الخريج';
  if(k==='events')return d.eventTitle||d.groom||'عنوان الفعالية';
  return (d.groom||'العريس')+' و'+(d.bride||'العروس');
}
function loadImg(src){return new Promise(function(res){
  if(!src){res(null);return;}
  var im=new Image();im.onload=function(){res(im);};im.onerror=function(){res(null);};
  im.src=src;});}
function cover(ctx,media,zoom,panY){
  if(!media)return false;
  var mw=media.videoWidth||media.naturalWidth||media.width,
      mh=media.videoHeight||media.naturalHeight||media.height;
  if(!mw||!mh)return false;
  var s=Math.max(W/mw,H/mh)*(zoom||1),dw=mw*s,dh=mh*s;
  ctx.drawImage(media,(W-dw)/2,(H-dh)/2+(panY||0),dw,dh);
  return true;
}
function shade(ctx,top,bot){
  var g=ctx.createLinearGradient(0,0,0,H);
  g.addColorStop(0,top);g.addColorStop(.45,'rgba(0,0,0,0)');g.addColorStop(1,bot);
  ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
}
function fitFont(ctx,text,weight,size,family,maxW){
  var s=size;
  ctx.font=weight+' '+s+'px '+family;
  while(ctx.measureText(text).width>maxW&&s>20){s-=4;ctx.font=weight+' '+s+'px '+family;}
  return s;
}
function text(ctx,str,x,y,weight,size,family,color,alpha,maxW){
  ctx.save();ctx.globalAlpha=alpha==null?1:alpha;ctx.textAlign='center';
  ctx.textBaseline='middle';ctx.direction='rtl';
  fitFont(ctx,str,weight,size,family,maxW||W-90);
  ctx.shadowColor='rgba(0,0,0,.55)';ctx.shadowBlur=16;ctx.shadowOffsetY=3;
  ctx.fillStyle=color;ctx.fillText(str,x,y);ctx.restore();
}
function petals(ctx,t,th,n,alpha){
  ctx.save();
  for(var i=0;i<(n||40);i++){
    var seed=Math.sin(i*127.1)*43758.5453, r=seed-Math.floor(seed);
    var seed2=Math.sin(i*311.7)*12543.123, r2=seed2-Math.floor(seed2);
    var speed=46+r*70, y=((r2*H+t*speed)%(H+70))-35;
    var x=r*W+Math.sin(t*1.4+i)*34, s=7+r*11, rot=t*(.7+r)+i;
    ctx.save();ctx.translate(x,y);ctx.rotate(rot);
    ctx.globalAlpha=(alpha==null?.85:alpha)*(.45+r*.55);
    ctx.fillStyle=i%3?th.petal:'#fff7ea';
    ctx.beginPath();ctx.moveTo(0,-s);
    ctx.bezierCurveTo(s*.9,-s*.4,s*.7,s*.7,0,s);
    ctx.bezierCurveTo(-s*.7,s*.7,-s*.9,-s*.4,0,-s);ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}
function sparkles(ctx,t,th,cx,cy,rad){
  ctx.save();
  for(var i=0;i<26;i++){
    var a=i/26*Math.PI*2+t*.25, rr=rad*(.75+.25*Math.sin(i*3.7+t*2));
    var x=cx+Math.cos(a)*rr,y=cy+Math.sin(a)*rr*.72;
    var s=3+4*Math.abs(Math.sin(t*3+i*1.7));
    ctx.globalAlpha=.35+.65*Math.abs(Math.sin(t*2.4+i));
    ctx.fillStyle=i%2?th.a2:'#fff3cf';
    ctx.beginPath();
    ctx.moveTo(x,y-s*2);ctx.lineTo(x+s*.5,y-s*.5);ctx.lineTo(x+s*2,y);
    ctx.lineTo(x+s*.5,y+s*.5);ctx.lineTo(x,y+s*2);ctx.lineTo(x-s*.5,y+s*.5);
    ctx.lineTo(x-s*2,y);ctx.lineTo(x-s*.5,y-s*.5);ctx.closePath();ctx.fill();
  }
  ctx.restore();
}
function dateObj(d){
  if(!d.date)return null;
  var dt=new Date(d.date+'T'+(d.time||'12:00'));
  return isNaN(dt)?null:dt;
}
function dateLine(d){
  var dt=dateObj(d);if(!dt)return '';
  return DAYS[dt.getDay()]+' '+dt.getDate()+' '+MONTHS[dt.getMonth()]+' '+dt.getFullYear();
}
function venueLine(d){return ((d.hall||'')+(d.city?' — '+d.city:'')).trim();}
function occasionOf(d){
  if(d.occasion)return d.occasion;
  return {wedding:'دعوة زفاف',engagement:'دعوة خطوبة',grad:'دعوة تخرج',events:'دعوة فعالية'}[kindOf(d)];
}

function makeScene(d,assets){
  var tpl=d.template||d.theme||'ivory';
  var th=THEMES[tpl]||THEMES[d.theme]||THEMES.ivory;
  var kind=kindOf(d),title=titleOf(d),occ=occasionOf(d);
  var dt=dateObj(d);
  function bgGrad(){
    var g=assets.ctx.createLinearGradient(0,0,0,H);
    g.addColorStop(0,th.bg);g.addColorStop(.55,'#fffaf2');g.addColorStop(1,th.bg);
    assets.ctx.fillStyle=g;assets.ctx.fillRect(0,0,W,H);
  }
  function doors(t){ /* 0 → 2.6 */
    var ctx=assets.ctx,open=seg(t,.75,2.45);
    cover(ctx,assets.hero,1.12-.1*open,0);
    var beam=ctx.createRadialGradient(W/2,H*.46,10,W/2,H*.46,W*.85);
    beam.addColorStop(0,'rgba(255,246,214,'+(.25+.6*open)+')');
    beam.addColorStop(1,'rgba(255,246,214,0)');
    ctx.fillStyle=beam;ctx.fillRect(0,0,W,H);
    if(assets.gate){
      var gw=assets.gate.naturalWidth,gh=assets.gate.naturalHeight;
      var s=Math.max(W/gw,H/gh),dw=gw*s,dh=gh*s,ox=(W-dw)/2,oy=(H-dh)/2;
      var shift=open*(W/2+40);
      /* left door */
      ctx.save();ctx.beginPath();ctx.rect(0,0,W/2-shift,H);ctx.clip();
      ctx.drawImage(assets.gate,ox,oy,dw,dh);ctx.restore();
      /* right door */
      ctx.save();ctx.beginPath();ctx.rect(W/2+shift,0,W/2-shift,H);ctx.clip();
      ctx.drawImage(assets.gate,ox,oy,dw,dh);ctx.restore();
      /* door edge glow */
      ctx.save();ctx.globalAlpha=open*(1-open)*4*.8;
      ctx.fillStyle='#ffeec2';
      ctx.fillRect(W/2-shift-3,0,6,H);ctx.fillRect(W/2+shift-3,0,6,H);
      ctx.restore();
    }
    shade(ctx,'rgba(20,10,5,.28)','rgba(20,10,5,.55)');
    text(ctx,occ,W/2,H*.13,'700',54,"'Aref Ruqaa',Amiri,serif",'#fff',seg(t,.15,.8));
    text(ctx,'اضغط على القلب',W/2,H*.86,'700',46,"'Aref Ruqaa',Amiri,serif",'#fff',
      (1-seg(t,.7,1.3))*(.75+.25*Math.sin(t*5)));
    petals(ctx,t,th,34,.9);
  }
  function hero(t){ /* 2.6 → 5.0 */
    var ctx=assets.ctx,lt=t-2.6;
    var vid=assets.heroVideo;
    if(!(vid&&vid.readyState>=2&&cover(ctx,vid,1.06+.05*seg(lt,0,2.4),0)))
      cover(ctx,assets.hero,1.1+.07*seg(lt,0,2.4),-14*seg(lt,0,2.4));
    shade(ctx,'rgba(20,10,5,.30)','rgba(20,10,5,.78)');
    text(ctx,occ,W/2,H*.60,'700',46,"'Aref Ruqaa',Amiri,serif",th.a2,seg(lt,.1,.7));
    if(kind==='wedding'||kind==='engagement'){
      text(ctx,d.groom||'العريس',W/2,H*.685,'700',88,"'Aref Ruqaa',Amiri,serif",'#fff',seg(lt,.35,1));
      text(ctx,'♥',W/2,H*.755,'700',44,'Amiri,serif',th.a2,seg(lt,.6,1.2));
      text(ctx,d.bride||'العروس',W/2,H*.83,'700',88,"'Aref Ruqaa',Amiri,serif",'#fff',seg(lt,.8,1.45));
    }else{
      text(ctx,title,W/2,H*.72,'700',80,"'Aref Ruqaa',Amiri,serif",'#fff',seg(lt,.35,1));
      var sub=kind==='grad'?[d.degree,d.college].filter(Boolean).join(' — '):(d.organizer||'');
      if(sub)text(ctx,sub,W/2,H*.81,'600',40,'Tajawal,sans-serif','#fff',seg(lt,.8,1.4));
    }
    petals(ctx,t,th,30,.85);
  }
  function rings(t){ /* 5.0 → 7.1 */
    var ctx=assets.ctx,lt=t-5;
    cover(ctx,assets.hero,1.18,0);
    ctx.fillStyle='rgba(24,12,8,.62)';ctx.fillRect(0,0,W,H);
    var g=ctx.createRadialGradient(W/2,H*.52,20,W/2,H*.52,W*.8);
    g.addColorStop(0,'rgba(255,238,196,.5)');g.addColorStop(1,'rgba(255,238,196,0)');
    ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
    text(ctx,title,W/2,H*.20,'700',66,"'Aref Ruqaa',Amiri,serif",'#fff',seg(lt,.05,.6));
    var cy=H*.52,r=118*seg(lt,.15,.9)+.001,off=86;
    function ring(cx,cy2,rr,phase){
      var grad=ctx.createLinearGradient(cx-rr,cy2-rr,cx+rr,cy2+rr);
      grad.addColorStop(0,'#f7e08a');grad.addColorStop(.5,th.a2);grad.addColorStop(1,'#9a7414');
      ctx.save();ctx.strokeStyle=grad;ctx.lineWidth=17;
      ctx.shadowColor='rgba(255,214,110,.85)';ctx.shadowBlur=26;
      ctx.beginPath();ctx.arc(cx,cy2,rr,phase,phase+Math.PI*2*seg(lt,.2,1.15));ctx.stroke();
      ctx.restore();
    }
    if(kind==='wedding'||kind==='engagement'){
      ring(W/2-off,cy,r,-Math.PI/2);
      ring(W/2+off,cy,r,-Math.PI/2);
      /* diamond */
      var dx=W/2+off,dy=cy-r-16,ds=30*seg(lt,.9,1.3);
      ctx.save();ctx.translate(dx,dy);ctx.rotate(Math.PI/4);
      ctx.fillStyle='#eaf6ff';ctx.shadowColor='#bfe3ff';ctx.shadowBlur=24;
      ctx.fillRect(-ds/2,-ds/2,ds,ds);ctx.restore();
    }else{
      ring(W/2,cy,r*1.25,-Math.PI/2);
      text(ctx,'✦',W/2,cy,'700',110,'Amiri,serif',th.a2,seg(lt,.7,1.2));
    }
    sparkles(ctx,t,th,W/2,cy,215);
    if(dt)text(ctx,dateLine(d),W/2,H*.80,'700',46,'Tajawal,sans-serif','#fff',seg(lt,1,1.6));
    petals(ctx,t,th,22,.7);
  }
  function calendar(t){ /* 7.1 → 9.2 */
    var ctx=assets.ctx,lt=t-7.1;
    bgGrad();
    cover(ctx,assets.hero,1.25,0);
    ctx.fillStyle='rgba(255,250,242,.84)';ctx.fillRect(0,0,W,H);
    text(ctx,'يومنا المميز',W/2,H*.11,'700',58,"'Aref Ruqaa',Amiri,serif",th.deep,seg(lt,0,.5));
    var cw=560,ch=620,x=(W-cw)/2,y=H*.20+26*(1-seg(lt,0,.7));
    ctx.save();ctx.globalAlpha=seg(lt,0,.5);
    ctx.shadowColor='rgba(60,30,10,.35)';ctx.shadowBlur=44;ctx.shadowOffsetY=18;
    ctx.fillStyle='#fffdf8';
    ctx.beginPath();ctx.roundRect(x,y,cw,ch,34);ctx.fill();ctx.restore();
    ctx.save();ctx.globalAlpha=seg(lt,0,.5);
    ctx.fillStyle=th.a;ctx.beginPath();ctx.roundRect(x,y,cw,104,[34,34,0,0]);ctx.fill();
    ctx.restore();
    if(dt){
      text(ctx,MONTHS[dt.getMonth()]+' '+dt.getFullYear(),W/2,y+54,'800',46,'Cairo,sans-serif','#fff',seg(lt,.15,.6));
      var first=new Date(dt.getFullYear(),dt.getMonth(),1).getDay();
      var days=new Date(dt.getFullYear(),dt.getMonth()+1,0).getDate();
      var gx=x+44,gw=(cw-88)/7,gy=y+150,gh=66;
      ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';
      for(var w=0;w<7;w++){
        ctx.font='700 25px Tajawal,sans-serif';ctx.fillStyle=th.a;
        ctx.globalAlpha=seg(lt,.25,.6);
        ctx.fillText(['أحد','اثنين','ثلاثاء','أربعاء','خميس','جمعة','سبت'][w],gx+gw*(6-w)+gw/2,gy);
      }
      for(var day=1;day<=days;day++){
        var idx=first+day-1,col=idx%7,row=Math.floor(idx/7);
        var cx=gx+gw*(6-col)+gw/2,cy2=gy+52+row*gh;
        var isDay=day===dt.getDate();
        ctx.globalAlpha=seg(lt,.3+day*.012,.65+day*.012);
        ctx.font=(isDay?'800':'600')+' '+(isDay?40:30)+'px Cairo,sans-serif';
        ctx.fillStyle=isDay?th.a:'#6b5a4a';
        ctx.fillText(String(day),cx,cy2);
        if(isDay){
          var p=seg(lt,1.05,1.75);
          ctx.save();ctx.globalAlpha=1;
          ctx.strokeStyle=th.a;ctx.lineWidth=6;ctx.lineCap='round';
          ctx.shadowColor=th.a2;ctx.shadowBlur=22;
          ctx.beginPath();
          ctx.ellipse(cx,cy2,34,30,-.25,-Math.PI/2,-Math.PI/2+Math.PI*2*p);
          ctx.stroke();ctx.restore();
          sparkles(ctx,t,th,cx,cy2,86);
        }
      }
      ctx.restore();
    }
    text(ctx,title,W/2,H*.885,'700',54,"'Aref Ruqaa',Amiri,serif",th.deep,seg(lt,1.2,1.8));
    petals(ctx,t,th,26,.8);
  }
  function finale(t){ /* 9.2 → 11.5 */
    var ctx=assets.ctx,lt=t-9.2;
    var vid=assets.heroVideo;
    if(!(vid&&vid.readyState>=2&&cover(ctx,vid,1.14-.06*seg(lt,0,2.3),0)))
      cover(ctx,assets.hero,1.16-.07*seg(lt,0,2.3),0);
    shade(ctx,'rgba(20,10,5,.42)','rgba(20,10,5,.85)');
    text(ctx,occ,W/2,H*.17,'700',58,"'Aref Ruqaa',Amiri,serif",th.a2,seg(lt,.05,.6));
    if(kind==='wedding'||kind==='engagement'){
      text(ctx,d.groom||'العريس',W/2,H*.60,'700',92,"'Aref Ruqaa',Amiri,serif",'#fff',seg(lt,.25,.85));
      text(ctx,'♥',W/2,H*.675,'700',42,'Amiri,serif',th.a2,seg(lt,.5,1.05));
      text(ctx,d.bride||'العروس',W/2,H*.755,'700',92,"'Aref Ruqaa',Amiri,serif",'#fff',seg(lt,.7,1.3));
    }else{
      text(ctx,title,W/2,H*.66,'700',84,"'Aref Ruqaa',Amiri,serif",'#fff',seg(lt,.25,.85));
    }
    if(dt)text(ctx,dateLine(d)+(d.time?' — '+d.time:''),W/2,H*.845,'700',42,'Tajawal,sans-serif','#fff',seg(lt,1,1.55));
    var v=venueLine(d);
    if(v)text(ctx,v,W/2,H*.90,'600',38,'Tajawal,sans-serif',th.a2,seg(lt,1.2,1.75));
    petals(ctx,t,th,44,.95);
    var fade=seg(t,DUR-.45,DUR);
    if(fade>0){ctx.fillStyle='rgba(255,248,238,'+fade+')';ctx.fillRect(0,0,W,H);}
  }
  return function(t){
    if(t<2.6)doors(t);
    else if(t<5)hero(t);
    else if(t<7.1)rings(t);
    else if(t<9.2)calendar(t);
    else finale(t);
    /* soft light dip at scene boundaries */
    [2.6,5,7.1,9.2].forEach(function(b){
      var dd=Math.abs(t-b);
      if(dd<.22){
        assets.ctx.fillStyle='rgba(255,244,214,'+(.55*(1-dd/.22))+')';
        assets.ctx.fillRect(0,0,W,H);
      }
    });
  };
}

function musicUrl(d){
  if(d.music)return d.music;
  var mid=d.musicChoice||'default',tpl=d.template||d.theme||'';
  if(mid==='default'){
    mid=kindOf(d)==='grad'?'graduation':kindOf(d)==='events'?'events':
      tpl==='henna'?'daluka':
      ['jirtig','bakhoor','aqd-sd','sudan','sudanese'].indexOf(tpl)>-1?'sudanese':
      ['saudi','saudi-c'].indexOf(tpl)>-1?'saudi':'zaffa';
  }
  var alias={mawkaf:'zaffa','zaffa-sd':'sudanese','zaffa-eg':'zaffa',canon:'zaffa',
    piano:'romantic',strings:'romantic',oud:'saudi'};
  return MUSIC[alias[mid]||mid]||MUSIC.zaffa;
}

async function generate(d,ui){
  ui=ui||{};
  var canvas=ui.canvas,video=ui.video,status=ui.status,download=ui.download;
  var tpl=d.template||d.theme||'ivory';
  var gateId=GATES.indexOf(tpl)>-1?tpl:(GATES.indexOf(d.theme)>-1?d.theme:'ivory');
  var heroSrc=d.coverPhoto||d.themeImg||IMG[tpl]||IMG[d.theme]||'assets/couple.jpg';
  var heroVidSrc='assets/videos/'+String(heroSrc).split('/').pop()
    .replace(/\.(jpe?g|png|webp)$/i,'')+'.mp4';
  canvas.width=W;canvas.height=H;
  canvas.classList.remove('hidden');
  if(video)video.classList.add('hidden');
  if(download)download.classList.add('hidden');
  if(status)status.textContent='جارٍ تجهيز فيديو دعوتك...';
  var actx=null;
  try{actx=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}
  try{
    await Promise.race([
      Promise.all([
        document.fonts.load("700 80px 'Aref Ruqaa'"),
        document.fonts.load('700 80px Amiri'),
        document.fonts.load('800 46px Cairo'),
        document.fonts.load('700 42px Tajawal')
      ]),new Promise(function(r){setTimeout(r,2500);})]);
  }catch(e){}
  var gate=await loadImg('assets/gates/gate-'+gateId+'.jpg');
  var hero=await loadImg(heroSrc);
  if(!hero)hero=await loadImg('assets/couple.jpg');
  var heroVideo=null;
  try{
    heroVideo=document.createElement('video');
    heroVideo.muted=true;heroVideo.loop=true;heroVideo.playsInline=true;
    heroVideo.preload='auto';heroVideo.src=heroVidSrc;
    await Promise.race([
      new Promise(function(r){heroVideo.oncanplay=r;heroVideo.onerror=r;}),
      new Promise(function(r){setTimeout(r,2600);})]);
    if(heroVideo.readyState<2)heroVideo=null;
  }catch(e){heroVideo=null;}
  var ctx=canvas.getContext('2d');
  var draw=makeScene(d,{ctx:ctx,gate:gate,hero:hero,heroVideo:heroVideo});
  draw(0);
  var supported=!!(canvas.captureStream&&typeof MediaRecorder!=='undefined');
  if(!supported){
    draw(10.4);
    var png=canvas.toDataURL('image/png');
    if(download){
      download.href=png;
      download.download='فيديو-دعوة-'+titleOf(d).replace(/[\\/:*?"<>|]/g,'-')+'.png';
      download.textContent='تنزيل ملصق الدعوة';
      download.classList.remove('hidden');
    }
    if(status)status.innerHTML='<span class="warn">المتصفح دا ما بيدعم تسجيل فيديو — جهّزنا ليك ملصق الدعوة صورة بدلاً عنه. جرّب كروم عشان الفيديو الكامل.</span>';
    return{poster:true};
  }
  var stream=canvas.captureStream(30),audioNote='';
  /* music mixed in via WebAudio, graceful silent fallback */
  var srcNode=null,gain=null;
  if(actx){
    try{
      await actx.resume();
      var buf=await (await fetch(musicUrl(d))).arrayBuffer();
      var audioBuf=await actx.decodeAudioData(buf);
      var dest=actx.createMediaStreamDestination();
      gain=actx.createGain();gain.gain.value=0;
      srcNode=actx.createBufferSource();srcNode.buffer=audioBuf;srcNode.loop=true;
      srcNode.connect(gain);gain.connect(dest);
      dest.stream.getAudioTracks().forEach(function(tr){stream.addTrack(tr);});
    }catch(e){srcNode=null;audioNote=' (بدون موسيقى — تعذّر تحميلها)';}
  }
  var mime='',ext='webm';
  ['video/mp4;codecs=avc1.640028,mp4a.40.2','video/mp4;codecs=avc1','video/mp4',
   'video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm']
  .forEach(function(m){
    if(!mime&&MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(m)){
      mime=m;ext=m.indexOf('mp4')>-1?'mp4':'webm';}});
  var rec;
  try{rec=new MediaRecorder(stream,{mimeType:mime||undefined,videoBitsPerSecond:6000000});}
  catch(e){rec=new MediaRecorder(stream);}
  var chunks=[];
  rec.ondataavailable=function(e){if(e.data&&e.data.size)chunks.push(e.data);};
  var done=new Promise(function(res){rec.onstop=res;});
  if(heroVideo){try{heroVideo.currentTime=0;await heroVideo.play();}catch(e){}}
  if(srcNode){
    try{
      srcNode.start(0,4);
      gain.gain.linearRampToValueAtTime(.55,actx.currentTime+1.1);
      gain.gain.setValueAtTime(.55,actx.currentTime+DUR-1.4);
      gain.gain.linearRampToValueAtTime(0,actx.currentTime+DUR-.15);
    }catch(e){}
  }
  rec.start(250);
  var start=performance.now();
  await new Promise(function(res){
    (function frame(now){
      var t=(now-start)/1000;
      if(t>=DUR){draw(DUR-.01);res();return;}
      draw(t);
      if(status)status.textContent='جارٍ صناعة فيديو دعوتك... '+Math.round(t/DUR*100)+'%';
      requestAnimationFrame(frame);
    })(start);
  });
  rec.stop();await done;
  if(heroVideo)try{heroVideo.pause();}catch(e){}
  if(srcNode)try{srcNode.stop();}catch(e){}
  if(actx)try{actx.close();}catch(e){}
  var blob=new Blob(chunks,{type:mime?mime.split(';')[0]:'video/webm'});
  var url=URL.createObjectURL(blob);
  canvas.classList.add('hidden');
  if(video){
    video.src=url;video.controls=true;video.playsInline=true;
    video.classList.remove('hidden');
    try{await video.play();}catch(e){}
  }
  if(download){
    download.href=url;
    download.download='فيديو-دعوة-'+titleOf(d).replace(/[\\/:*?"<>|]/g,'-')+'.'+ext;
    download.textContent='تنزيل فيديو الدعوة ('+ext.toUpperCase()+')';
    download.classList.remove('hidden');
  }
  if(status)status.innerHTML='<span class="ok">فيديو دعوتك جاهز ✓ شغّله من هنا أو نزّله وشاركه واتساب.'+audioNote+'</span>';
  return{blob:blob,ext:ext,url:url};
}

window.DFFilm={generate:generate,titleOf:titleOf,duration:DUR};
})();
