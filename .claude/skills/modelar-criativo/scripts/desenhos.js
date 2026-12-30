const {chromium}=require('playwright'),{spawn}=require('child_process'),fs=require('fs');
// Uso: node desenhos.js <pasta> (a pasta tem tl.json [{s,e,x}], voz.wav, img/sk_eye.png e img/sk_man.png)
// Exemplo pronto (anúncio de 46 s): troque títulos, cenas, cores e tempos pela copy nova.
const N=process.argv[2]||'.';
function page(tl,IMG){const g=c.getContext('2d'),PI=Math.PI;
const cl=x=>x<0?0:x>1?1:x,back=k=>{k=cl(k);const s=1.7;return 1+(s+1)*Math.pow(k-1,3)+s*Math.pow(k-1,2)},io=x=>{x=cl(x);return x*x*(3-2*x)};
const Y='#ffd34d',P='#ff6f9c',V='#8ef0c0';
function txt(s,x,y,size,col='#fff',w=800){g.font=w+' '+size+'px "DejaVu Sans"';g.textAlign='center';g.textBaseline='middle';g.fillStyle=col;g.fillText(s,x,y)}
function head(a,b,u){const k=back(u/.45);g.save();g.translate(540,290);g.scale(k,k);let s=76;g.font='800 '+s+'px "DejaVu Sans"';while(Math.max(g.measureText(a).width,g.measureText(b).width)>960){s-=2;g.font='800 '+s+'px "DejaVu Sans"'}txt(a,0,-50,s);txt(b,0,50,s,Y);g.restore()}
function card(x,y,w,h,col,u,f){const k=back(u/.5);if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=40;g.shadowOffsetY=16;g.beginPath();g.roundRect(-w/2,-h/2,w,h,40);g.fillStyle='#24124a';g.fill();g.shadowColor='transparent';g.lineWidth=8;g.strokeStyle=col;g.stroke();f();g.restore()}
// traço que se desenha
function line(d,len,p,col,lw){if(p<=0)return;g.save();g.lineCap=g.lineJoin='round';g.strokeStyle=col;g.lineWidth=lw;g.setLineDash([len*cl(p),len*2]);g.stroke(new Path2D(d));g.restore()}
const heart='M0 90 C-170 -10 -120 -130 -50 -110 C-15 -100 0 -65 0 -50 C0 -65 15 -100 50 -110 C120 -130 170 -10 0 90 Z';
const clock=u=>{g.save();g.translate(0,-70);line('M0 -130 A130 130 0 1 1 -0.1 -130 Z',820,u/.9,'#fff',14);line('M0 0 L-42 -68',90,(u-.7)/.3,Y,16);line('M0 0 L48 -92',110,(u-.9)/.3,Y,11);for(let i=0;i<12;i++){if(u<i*.06)break;g.save();g.rotate(i*PI/6);g.fillStyle='#fff';g.fillRect(-4,-112,8,18);g.restore()}g.restore();txt('11:11',0,160,86,Y)};
const love=(u,t)=>{g.save();g.translate(0,-50);const b=1+.06*Math.max(0,Math.sin(t*7));g.scale(1.25*b,1.25*b);if(u>.9){g.globalAlpha=cl((u-.9)/.4);g.fillStyle=P;g.fill(new Path2D(heart));g.globalAlpha=1}line(heart,800,u/1,'#fff',11);g.restore();txt('LOVE',0,160,72,P)};
function face(u){g.save();g.translate(0,0);g.scale(1.5,1.5);
 line('M-120 -30 C-125 -170 125 -170 120 -30 C118 90 55 160 0 165 C-55 160 -118 90 -120 -30 Z',950,u/1,'#fff',8);
 line('M-135 20 C-190 -170 -60 -225 10 -215 C130 -220 185 -110 140 30 C150 -60 110 -100 70 -125 C20 -80 -60 -90 -100 -80 C-120 -55 -130 -20 -135 20',1150,(u-.5)/1,Y,9);
 line('M-78 -28 Q-52 -48 -24 -30 M24 -30 Q52 -48 78 -28',130,(u-1.2)/.4,'#fff',8);
 line('M-72 5 Q-50 -16 -28 5 Q-50 20 -72 5 M28 5 Q50 -16 72 5 Q50 20 28 5',260,(u-1.4)/.6,'#fff',7);
 line('M2 5 Q-4 50 -14 62 Q0 74 16 64',120,(u-1.8)/.4,'#fff',7);line('M-42 100 Q0 128 42 100',100,(u-2)/.4,P,11);g.restore()}
function eye(u,t){g.save();g.scale(2.3,2.3);line('M-150 0 Q0 -115 150 0 Q0 105 -150 0 Z',700,u/.8,'#fff',7);const k=back((u-.6)/.5);if(k>0){const dx=Math.sin(t*2)*12;g.fillStyle=Y;g.beginPath();g.arc(dx,0,52*k,0,2*PI);g.fill();g.fillStyle='#140a2c';g.beginPath();g.arc(dx,0,26*k,0,2*PI);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(dx+17,-17,11*k,0,2*PI);g.fill()}
 for(let i=-3;i<=3;i++)line(`M${i*38} ${-57+i*i*5} l${i*9} -38`,45,(u-.9-(i+3)*.05)/.25,'#fff',6);g.restore()}
function two(u,t){const person=(x,col,d)=>{g.save();g.translate(x,0);line('M0 -250 A75 75 0 1 1 -0.1 -250 Z',480,(u-d)/.6,col,12);line('M-140 210 C-140 -40 140 -40 140 210',700,(u-d-.3)/.7,col,12);g.restore()};const k=io((u-1)/1.2);person(-250+80*k,'#fff',0);person(250-80*k,Y,.2);const h=back((u-1.6)/.5);if(h>0){g.save();g.translate(0,-300-Math.sin(t*5)*10);g.scale(h*.8,h*.8);g.fillStyle=P;g.fill(new Path2D(heart));g.restore()}}
function caption(t){const i=tl.findIndex((l,i)=>t>=l.s&&t<(tl[i+1]?tl[i+1].s:l.e+.6));if(i<0)return;const l=tl[i],w=l.x.split(' '),len=w.map(q=>q.length+2+(/[.,!?]$/.test(q)?5:0)),tot=len.reduce((a,b)=>a+b),at=cl((t-l.s)/(l.e-l.s))*tot;let k=0,s=len[0];while(s<at&&k<w.length-1)s+=len[++k];
 const a=Math.floor(k/3)*3,gr=w.slice(a,a+3);g.save();g.font='800 68px "DejaVu Sans"';g.textAlign='left';g.textBaseline='middle';g.lineJoin='round';let x=540-g.measureText(gr.join(' ')).width/2;gr.forEach((q,j)=>{g.lineWidth=14;g.strokeStyle='#0d0620';g.strokeText(q,x,1560);g.fillStyle=a+j==k?Y:'#fff';g.fillText(q,x,1560);x+=g.measureText(q+' ').width});g.restore()}

const I={};window.load=async()=>{for(const k in IMG){const im=new Image();im.src=IMG[k];await im.decode();I[k]=im}};
function rr(x,y,w,h,r,f,st,lw=6){g.beginPath();g.roundRect(x,y,w,h,r);if(f){g.fillStyle=f;g.fill()}if(st){g.strokeStyle=st;g.lineWidth=lw;g.stroke()}}
// desenho revelado em faixas, com o lápis na ponta
function reveal(im,x,y,w,h,p){rr(x,y,w,h,20,'#efe9df');const rows=14,q=cl(p)*rows,full=Math.floor(q),frac=q-full,rh=h/rows,s=Math.max(w/im.width,h/im.height),sx=(im.width-w/s)/2,sy=(im.height-h/s)/2;
 const draw1=()=>g.drawImage(im,sx,sy,w/s,h/s,x,y,w,h);g.save();g.beginPath();g.roundRect(x,y,w,h,20);g.clip();g.globalAlpha=.1;draw1();g.globalAlpha=1;g.beginPath();g.rect(x,y,w,full*rh);const odd=full%2;if(full<rows)g.rect(odd?x+w*(1-frac):x,y+full*rh,w*frac,rh+1);g.clip();draw1();g.restore();
 if(p>0&&p<1){const px=odd?x+w*(1-frac):x+w*frac,py=y+full*rh+rh/2+Math.sin(p*260)*14;g.save();g.translate(px,py);g.rotate(PI*.22);g.fillStyle='#2b2b2b';g.beginPath();g.moveTo(0,0);g.lineTo(9,-22);g.lineTo(-9,-22);g.fill();g.fillStyle='#e8c49a';g.beginPath();g.moveTo(9,-22);g.lineTo(24,-66);g.lineTo(-24,-66);g.lineTo(-9,-22);g.fill();g.fillStyle=Y;g.fillRect(-24,-300,48,235);g.fillStyle=P;g.fillRect(-24,-340,48,40);g.restore()}}
function phone(u,q,slide){g.save();g.translate(540,1000+(slide?(1-io(u/.6))*1400:0));rr(-300,-560,600,1040,80,'#0b0815','#8ef0c0');rr(-274,-534,548,988,60,'#fbf7f2');txt('Auraly ✦',0,-440,56,'#2a1c40');rr(-200,-375,400,16,8,'#e6ddee');rr(-200,-375,400*(q?.5+.35*cl(u/3):.15+.2*cl(u/3)),16,8,'#8a5cd6');
 txt(q?'What you want':'About yourself',0,-270,48,'#2a1c40');txt(q?'in love':'a few questions',0,-208,48,'#2a1c40');const sel=Math.floor((u-.6)/1.1);
 for(let i=0;i<4;i++){const y=-120+i*125,on=i==[1,2,0,3][Math.max(0,sel)%4]&&(u-.6)%1.1>.45;rr(-215,y,430,95,30,on?'#8a5cd6':'#efe8f4');g.beginPath();g.arc(-160,y+47,18,0,2*PI);g.fillStyle=on?'#fff':'#cdbfdd';g.fill();rr(-115,y+37,[240,190,265,215][(i+(q?1:0))%4],20,10,on?'#fff':'#d9cde6');if(on)txt('✓',175,y+50,48)}
 txt('illustrative screen',0,415,26,'#8a7f99',400);g.restore()}
const ICON={Personality:u=>{g.save();g.scale(.8,.8);line(heart,800,u/.6,'#fff',12);g.restore()},'Sun sign':u=>{line('M0 -60 A60 60 0 1 1 -0.1 -60 Z',390,u/.6,Y,12);for(let i=0;i<8;i++){g.save();g.rotate(i*PI/4+u*.4);line('M0 -82 L0 -112',30,(u-.4)/.3,Y,12);g.restore()}},'Moon sign':u=>line('M40 -90 C-120 -80 -120 90 40 90 C-30 50 -30 -50 40 -90 Z',560,u/.8,'#fff',12),'Rising sign':u=>{line('M0 90 L0 -90 M-55 -35 L0 -90 L55 -35',340,u/.6,V,14);line('M-100 100 L100 100',200,(u-.4)/.3,Y,12)}};
function signs(u){Object.keys(ICON).forEach((n,i)=>{const d=i*.55,x=300+(i%2)*480,y=700+Math.floor(i/2)*500;card(x,y,420,440,[P,Y,'#fff',V][i],u-d,()=>{g.save();g.translate(0,-50);ICON[n](u-d-.2);g.restore();txt(n,0,150,44,'#fff')})})}
function cross(u){line('M-150 -150 L150 150',430,u/.25,P,30);line('M150 -150 L-150 150',430,(u-.25)/.25,P,30)}
function nodate(u){card(290,930,440,640,Y,u,()=>{g.save();g.translate(0,-60);line('M-130 -90 H130 V130 H-130 Z M-130 -30 H130 M-70 -130 V-60 M70 -130 V-60',1700,u/.9,'#fff',12);txt('?',0,50,120,Y);cross(u-1.1);g.restore();txt('A DATE',0,220,54,'#fff')});
 card(790,930,440,640,V,u-.6,()=>{g.save();g.translate(0,-60);line('M-40 -50 A85 85 0 1 1 -40.1 -50 Z',540,(u-.8)/.7,Y,14);line('M50 -30 A85 85 0 1 1 49.9 -30 Z',540,(u-1.1)/.7,'#fff',14);g.translate(0,35);cross(u-1.9);g.restore();txt('A WEDDING',0,220,54,'#fff')})}
function mirror(u,t){line('M0 -330 C190 -330 230 -150 230 -40 C230 120 130 230 0 230 C-130 230 -230 120 -230 -40 C-230 -150 -190 -330 0 -330 Z',1700,u/1,Y,14);line('M0 230 V330 M-110 330 H110',320,(u-.8)/.4,Y,14);line('M-150 -150 Q-120 -240 -50 -270',170,(u-1)/.4,'#fff',10);const k=back((u-1.3)/.6);if(k>0){const b=1+.08*Math.max(0,Math.sin(t*6));g.save();g.translate(0,-30);g.scale(k*b,k*b);g.fillStyle=P;g.fill(new Path2D(heart));g.restore()}}
function button(label,y,t,u){const k=back(u/.5);if(k<=0)return;const b=k*(1+.04*Math.sin(t*7));g.save();g.translate(540,y);g.scale(b,b);rr(-340,-70,680,140,70,'#2f7bff');txt(label,0,4,62,'#fff');g.restore()}
window.draw=t=>{const r=g.createRadialGradient(540,850,100,540,950,1300);r.addColorStop(0,'#3b2078');r.addColorStop(1,'#0e0722');g.fillStyle=r;g.fillRect(0,0,1080,1920);
 for(let i=0;i<50;i++){g.fillStyle=`rgba(255,235,190,${.15+.35*Math.abs(Math.sin(t*1.4+i))})`;g.fillRect((i*397)%1080,(i*613+t*14)%1920,5,5)}
 if(t<4){head('SEEING 11:11?','THINKING ABOUT LOVE?',t);card(285,930,450,640,Y,t-.3,()=>clock(t-.5));card(795,930,450,640,P,t-1.1,()=>love(t-1.3,t))}
 else if(t<6.6){const u=t-4;head("YOU'VE IMAGINED",'THIS PERSON',u);card(540,930,860,860,Y,u,()=>face(u*1.35))}
 else if(t<8.2){const u=t-6.6;head('THE WAY THEY','LOOK AT YOU',u);card(540,930,940,700,V,u,()=>eye(u,t))}
 else if(t<10){const u=t-8.2;head('THE WAY IT FEELS','NEXT TO THEM',u);card(540,960,940,800,P,u,()=>{g.translate(0,60);two(u*1.6,t)})}
 else if(t<15){const u=t-10;head('BUT HAVE YOU EVER','PUT A FACE TO IT?',u);card(540,950,860,860,Y,u,()=>reveal(I.sk_eye,-400,-400,800,800,(u-.4)/4.2))}
 else if(t<19){const u=t-15;head("THERE'S AN APP",'CALLED AURALY',u);phone(u,0,1)}
 else if(t<23){const u=t-19;head('ANSWER A FEW','QUESTIONS',u);phone(u,u>1.8?1:0)}
 else if(t<27.2){const u=t-23;head('YOUR PENCIL-STYLE','SOULMATE SKETCH',u);card(540,960,800,1000,V,u,()=>reveal(I.sk_man,-370,-470,740,940,u/4))}
 else if(t<31){const u=t-27.2;head('WITH THEIR','PERSONALITY & SIGNS',u);signs(u)}
 else if(t<35.2){const u=t-31;head("IT WON'T PROMISE YOU",'A DATE OR A WEDDING',u);nodate(u)}
 else if(t<39){const u=t-35.2;head('SOMETHING TO','REFLECT ON',u);card(540,960,820,900,P,u,()=>mirror(u,t))}
 else if(t<42.2){const u=t-39;head('TAKE THE QUIZ','MEET YOUR SKETCH',u);card(540,850,600,760,Y,u,()=>reveal(I.sk_man,-270,-350,540,700,1));button('Take the quiz',1370,t,u-.6)}
 else {const u=t-42.2;head('YOUR SOULMATE,','SKETCHED ✦',u);card(540,830,600,760,Y,1,()=>reveal(I.sk_man,-270,-350,540,700,1));button('Take the quiz',1340,t,u);txt('↓',540,1455+Math.sin(t*8)*10,70,Y);txt('For entertainment and self-reflection.',540,1710,36,'#ddd4ea',400);txt('No outcome is guaranteed.',540,1760,36,'#ddd4ea',400)}
 caption(t);const last=[4,6.6,8.2,10,15,19,23,27.2,31,35.2,39,42.2].find(c=>t>=c&&t<c+.18);if(last!==undefined){g.fillStyle=`rgba(255,246,232,${.6*(1-(t-last)/.18)})`;g.fillRect(0,0,1080,1920)}
 return c.toDataURL('image/jpeg',.93).split(',')[1]}}
(async()=>{const tl=JSON.parse(fs.readFileSync(N+'/tl.json'));const IMG={};for(const k of ['sk_eye','sk_man'])IMG[k]='data:image/png;base64,'+fs.readFileSync(N+'/img/'+k+'.png').toString('base64');const b=await chromium.launch(),p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.setContent('<canvas id=c width=1080 height=1920></canvas>');await p.addScriptTag({content:'('+page.toString()+')('+JSON.stringify(tl)+','+JSON.stringify(IMG)+')'});if(errs.length)throw errs;await p.evaluate(()=>load());
const f=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-i','-','-i',N+'/voz.wav','-t','46','-c:v','libx264','-crf','20','-pix_fmt','yuv420p','-c:a','aac','-movflags','+faststart',N+'/video.mp4'],{stdio:['pipe','inherit','inherit']});
for(let n=0;n<1380;n++){const s=await p.evaluate(t=>draw(t),n/30);if(!f.stdin.write(Buffer.from(s,'base64')))await new Promise(r=>f.stdin.once('drain',r))}
f.stdin.end();f.on('close',async()=>{if(errs.length)console.log(errs);await b.close()})})();
