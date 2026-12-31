import{a as Y,b as Jt,c as kt,d as fi,e as di,f as Zt,g as ys,h as Sd}from"./chunk-E5RELY7M.js";var Ia=Y.heavy,Jg=2*Math.PI,ii=Zt.substep,Zg=Zt.gravity,[$o,wd,Td]=Zt.edge,Qo=Math.max,ec=Math.min,Ad=Math.sqrt,Ch=.57,Ih=21,$g=29,Lh=Ih*$g,Qg=(i,e,t)=>Math.floor((i+5.7)/Ch)+Math.floor((t+7.98)/Ch)*Ih+Math.floor((e+1.14)/Ch)*Lh,Ph=[];for(let i=-1;i<2;i++)for(let e=-1;e<2;e++)for(let t=-1;t<2;t++)Ph.push(t+e*Ih+i*Lh);var Ed=Ia?[[0,.45,-1.03,1.035],[0,.78,-1.5,.81],[0,.26,-.6,.91]]:[[0,.6,-1.54,.81],[0,.46,-.57,.79],[.54,.36,-.21,.4],[-.54,.36,-.21,.4],[.96,.52,-1.1,.32],[-.96,.52,-1.1,.32]],rn=0,Pr=1,Rd=2,Dh=3,Cd=4,Gs=(i,e,t)=>Qo(e,ec(t,i));function Pd(i){let e=di[i-1],t=fi(Y.seed+i*74473),n=Array.from({length:e.n},(r,a)=>a%e.kinds);for(let r=e.n-1;r>0;r--){let a=Math.floor(t()*(r+1));[n[a],n[r]]=[n[r],n[a]]}let s=1-.075*(i-1)/3;return n.map((r,a)=>{let o=t(),c=Zt.heights[r]*(.928+.146*t())*s,l=c*Zt.radius[r],h=t()<(Ia?.7:.63),u=t()<(Ia?.46:.67),f=h?(t()-.5)*2.65:(t()-.5)*Jg,d=u?-.08-t()*.34:(-.3-t()*1.08)*(t()<.86?1:-1),x=(t()-.5)*(u?.76:3.85),v=l+(.48*c-l)*Math.abs(Math.cos(d)*Math.cos(x))**2,p=!!e.wrap&&a%e.wrap===2;return{i:a,k:r,h:c,r:l,floor:v,seed:o,ry:f,rx:d,rz:x,rare:!!e.rare&&a%e.rare===1&&!p,wrap:p,x:0,y:-20,z:0,vx:0,vy:0,vz:0,x0:0,y0:0,z0:0,st:Cd,sleep:0,alive:0,age:0,cell:0,touch:!1,squish:0,tumble:0,until:0,shade:1,open:!0,hot:!1}})}var tc=class{constructor(e){this.items=e,this.head=new Int32Array(Lh*34),this.link=new Int32Array(e.length),this.active=[],this.tick=0,this.extra=0,this.rebuild=!0,this.lastSurface=-999}grid(){this.head.fill(-1);for(let e of this.items)if(e.st===rn){let t=e.cell=Qg(e.x,e.y,e.z);this.link[e.i]=this.head[t],this.head[t]=e.i}}wake(e){e.st===rn&&(e.alive||(e.alive=1,e.age=0,this.active.push(e)),e.sleep=0)}remove(e,t=Pr){e.st=t;for(let n of this.items)if(n.st===rn){let s=n.x-e.x,r=n.z-e.z,a=n.y-e.y;a>-.34&&s*s+r*r<(.72+Qo(0,a)*.44)**2&&this.wake(n)}this.rebuild=!0}impulse(e=1,t=0){let n=0;for(let s of this.items)if(s.st===rn){let r=Math.hypot(s.x,s.z-Y.centerZ)||.01,a=e*(t?.66:Gs((4.3-r)*.37,.03,1));if(a<.1||t&&s.seed<.29)continue;this.wake(s),++n,s.vx+=ec(a,1.17)*(t?1.82*t:2.21*s.x/r),s.vy+=a*(2.85+s.seed*2.7),s.vz+=ec(a,1.17)*(t?.33:1.88*(s.z-Y.centerZ)/r)}return n}advance(e){if(this.active.length){this.extra+=e;let t=Math.min(Zt.maxSteps,Math.floor(this.extra/ii));this.extra%=ii;for(let n=0;n<t&&this.active.length;n++)this.step(!1)}else this.extra=0;this.rebuild&&(!this.active.length||this.tick-this.lastSurface>=12)&&this.surface()}step(e){this.tick++;let t=this.active,n=this.items;for(let a=0;a<t.length;a++){let o=t[a];o.st===rn&&(o.x0=o.x,o.y0=o.y,o.z0=o.z,o.x+=o.vx*ii,o.y+=(o.vy-=Zg*ii)*ii,o.z+=o.vz*ii,o.touch=!1)}this.grid();let s=Zt.contact;for(let a=0;a<(e?3:2);a++)for(let o=0;o<t.length;o++){let c=t[o];if(c.st!==rn)continue;let l=c.cell;for(let h=0;h<27;h++){let u=l+Ph[h];for(let f=this.head[u];f>=0;f=this.link[f]){let d=n[f];if(f===c.i||d.alive&&f<c.i)continue;let x=c.y-d.y,v=c.r+d.r;if(x>=v||x<=-v)continue;let p=c.x-d.x,m=c.z-d.z,b=p*p+x*x+m*m;if(b>=v*v||b<1e-10)continue;let _=Ad(b),g=v-_;!d.alive&&g>Zt.wakeMin&&(d.hot=!0);let y=s*g*(d.alive?.5:1)/_;c.x+=p*y,c.y+=x*y,c.z+=m*y,d.alive&&(d.x-=p*y,d.y-=x*y,d.z-=m*y),x>.11&&(c.touch=!0),x<-.11&&(d.touch=!0)}}if(Math.abs(c.x)<1.9&&c.z>-3&&c.z<1.17&&c.y<2)for(let h=0;h<Ed.length;h++){let u=Ed[h],f=c.x-u[0],d=c.y-u[1],x=c.z-u[2],v=u[3]+c.r,p=f*f+d*d+x*x;if(p<v*v){let m=Ad(p)||.001,b=(v-m)/m;c.x+=f*b,c.z+=x*b,c.y+=d*b,c.touch=!0}}c.x=Gs(c.x,-$o+c.r,$o-c.r),c.z=Gs(c.z,wd+c.r,Td-c.r),c.y<c.floor&&(c.touch=!0,c.y=c.floor)}let r=0;for(let a=0;a<t.length;a++){let o=t[a];if(o.st!==rn){o.alive=0;continue}let c=o.vy,l=o.y<=o.floor+8e-4,h=l?Ia?.833:.72:o.touch?Ia?.768:.657:.996,u=(o.x-o.x0)/ii,f=(o.z-o.z0)/ii,d=e?3.5:6.8;o.vx=Gs(u*h,-d,d),o.vz=Gs(f*h,-d,d),o.vy=Gs((o.y-o.y0)/ii,-12,e?6:9.25),l&&c<-.87&&(o.vy=-c*Zt.rebound,o.squish=ec(1,-c*.16)),(o.x<=-$o+o.r+1e-4||o.x>=$o-o.r-1e-4)&&(o.vx*=-.42),(o.z<=wd+o.r+1e-4||o.z>=Td-o.r-1e-4)&&(o.vz*=-.42),o.touch&&o.vy<.08&&o.vy>-.14&&(o.vy*=.8);let x=o.vx*o.vx+o.vy*o.vy+o.vz*o.vz;if(o.tumble+=ii*(o.vx+o.vz)*1.6,o.squish*=.872,!e&&(o.age+=ii,o.sleep=x<.01&&o.touch?o.sleep+ii:0,o.sleep>Zt.nap||o.age>2.65&&o.touch&&x<.09)){o.alive=0,o.squish=o.vx=o.vy=o.vz=0;continue}t[r++]=o}if(t.length=r,!e){for(let a of n)a.hot&&(a.hot=!1,this.wake(a));this.rebuild=!0}}surface(){this.grid();for(let e of this.items)if(e.st===rn){let t=0;e.open=!0;for(let n=0;n<27;n++)for(let s=this.head[e.cell+Ph[n]];s>=0;s=this.link[s]){if(s===e.i)continue;let r=this.items[s],a=r.y-e.y;if(a<-.17)continue;let o=r.x-e.x,c=r.z-e.z,l=o*o+c*c;l>.405||(a>.105&&l<.093&&(e.open=!1),t+=Qo(0,.41-l)*Qo(0,a+.17))}e.shade=Math.max(.56,1-.56*t)}this.rebuild=!1,this.lastSurface=this.tick}};function Hs(i,e,t=Zt.clipTime){let n=i.length,s=Gs(t*Zt.clipHz,0,Zt.clipTime*Zt.clipHz),r=Math.floor(s),a=Math.ceil(s),o=s-r;if(e.length!==n*3*(1+Zt.clipTime*Zt.clipHz))throw Error("Fall data does not match level");for(let c=0;c<n;c++){let l=i[c],h=(r*n+c)*3,u=(a*n+c)*3;l.st=e[h+1]<0?Cd:rn,l.x=(e[h]*(1-o)+e[u]*o)/2048,l.y=(e[h+1]*(1-o)+e[u+1]*o)/2048,l.z=(e[h+2]*(1-o)+e[u+2]*o)/2048}}var Uh=Math.min,ic=Math.max,Ws=Math.hypot,Fh=Math.PI,nc=i=>i-2*Fh*Math.floor((i+Fh)/(2*Fh)),Nn=(i,e,t)=>ic(e,Uh(t,i)),Nh=(i,e,t)=>i+Nn(e-i,-t,t),e0=(i,e)=>Math.atan2(-i,-e),t0=i=>i*i,n0=Y.heavy?.61:.52,i0=i=>Y.slots.map(e=>Math.ceil(i*e));function s0(i,e,t,n){let s=i.z-Y.centerZ,r=e-i.x,a=t-i.z,o=Y.baseRadius+.04,c=Ws(r,a)||1,l=r/c,h=a/c,u=Nn(-(i.x*l+s*h),0,c),f=i.x+u*l,d=s+u*h;if(u>.005&&f*f+d*d<o*o&&(e*e+t0(t-Y.centerZ)>o*o||c>Y.reach)){let x=ic(.001,Ws(i.x,s)),v=i.x/x,p=s/x,m=n.side||(n.side=Math.sign(v*h-p*l)||1),b=Nn((x-o)/.72,-.4,.86),_=Math.sqrt(1-b*b);return[-v*b-p*_*m,-p*b+v*_*m]}return[l,h]}var La=class{constructor(e,t,n){this.level=e,this.spec=di[e-1],this.n=this.spec.n,this.items=Pd(e),Hs(this.items,t),this.pile=new tc(this.items),this.events=[],this.queue=[],this.goal=null,this.move=null,this.time=0,this.slots=Y.startSlots,this.thresholds=i0(this.n),this.me={x:Y.home[0],z:Y.home[1],y:Y.eye,yaw:0,pitch:Y.home[2],v:0,walked:0},this.hand=[],this.selected=-1,this.flying=[],this.count=kt.map(()=>0),this.total=kt.map(()=>0),this.available=kt.map(()=>0),this.lock=kt.map(()=>0);for(let s of this.items)this.total[s.k]++,this.available[s.k]++;this.loose=this.n,this.sorted=0,this.ended=!1,this.momentAt=-1e3,this.burstAt=-1e3,this.nextWind=68,this.nextHop=6.4,this.hopIndex=0,this.readyAt=1/0,this.observe=null,this.auto=!1,this.turning=!1,this.dragUntil=0,this.lastPick=-1,this.lastStep=-.1,this.since=0,this.didRestore=!1,this.hint="",this.revision=0,n&&this.restore(n),this.pile.surface()}get held(){let e=this.items[this.selected];return e&&e.st===Pr?e.k:-1}get progress(){return this.sorted/this.n}get ready(){return this.sorted===this.n}get full(){return this.hand.length>=this.slots}get beat(){return this.time-this.momentAt}emit(e,t={}){this.events.push({name:e,t:this.time,...t})}clearInput(){this.auto=!1,this.observe=null,this.queue.length=0,this.goal=null,this.turning=!1}select(e){let t=this.hand[e];return t===void 0?!1:(this.selected=t,this.clearInput(),this.emit("select",{i:t,k:this.held}),!0)}look(e,t){let n=this.me;n.yaw=nc(n.yaw-e),n.pitch=Nn(n.pitch-t,-1.37,.91),this.dragUntil=this.time+.2,this.observe=null,this.goal&&this.goal.auto&&(this.goal=null)}find(e=-1,t="smart"){let n=this.me,s=-Math.sin(n.yaw),r=-Math.cos(n.yaw),a=null,o=1/0,c=null,l=1/0;for(let h of this.items)if(h.st===rn){let u=h.x-n.x,f=h.z-n.z,d=Math.sqrt(u*u+f*f),x=(s*u+r*f)/ic(.01,d),v=t==="near"?0:(1-x)*1.76+Math.abs(Math.atan2(h.y-n.y,d)-n.pitch)*.8,p=d+v+(h.open?0:3.9)+(d<.76?.83:0)-.46*h.y;h.k===e&&p<o&&(a=h,o=p),p<l&&(c=h,l=p)}return a&&(t==="sort"||o<l+3.45)?a:c}suggest(e=-1,t="smart"){if(this.ready)return{type:"wake"};if(this.full||!this.loose)return this.held>=0?{type:"bin",k:this.held}:null;let n=this.items[e],s=t==="near"?-1:this.held,r=n&&n.st===rn&&(s<0||s===n.k)?n:this.find(s,t);return r?{type:"take",i:r.i}:this.hand.length?{type:"bin",k:this.held}:null}command(e,t=!1){if(!e||this.ended)return!1;let n={...e,auto:t};if(n.type==="wake")return this.ready?(this.ended=!0,this.clearInput(),this.emit("outro"),!0):!1;if(this.move)return!t&&this.queue.length<3&&this.queue.push(n),!1;if(n.type==="take"){let s=this.items[n.i];if(!s||s.st!==rn)return!1;if(this.full)return this.emit("full"),this.command({type:"bin",k:this.held},t)}else if(n.type==="bin"){if(!this.total[n.k])return!1;let s=this.hand.find(r=>this.items[r].k===n.k);if(s===void 0)return this.hand.length?this.emit("wrong",{k:n.k}):this.command({type:"walk",x:kt[n.k].x*.67,z:kt[n.k].z}),!1;this.selected=s,n.series=0}else if(n.type==="walk"){n.x=Nn(n.x,-Y.limits[0],Y.limits[0]),n.z=Nn(n.z,Y.limits[1],Y.limits[2]);let s=Ws(n.x,n.z-Y.centerZ);if(s<Y.baseRadius+.1){let r=(Y.baseRadius+.1)/(s||1);n.x*=r,n.z=Y.centerZ+(s?(n.z-Y.centerZ)*r:Y.baseRadius+.1)}}else return!1;return this.observe=null,this.goal=n,this.since=this.time,!0}start(e,t,n){this.move={type:e,i:t.i,k:t.k,start:this.time,end:this.time+n,u:0,contact:!1,series:this.goal?.series||0},this.emit(e,{i:t.i,k:t.k})}grasp(e){let t=this.items[e.i];t.st!==rn||this.full||(this.pile.remove(t),this.hand.push(t.i),this.selected=t.i,this.loose--,this.available[t.k]--,this.lastPick=t.i,this.emit("grab",{i:t.i,k:t.k,rare:t.rare}),this.revision++,this.full&&this.emit("full"))}release(e){let t=this.items[e.i],n=t.k,s=this.hand.indexOf(t.i);if(s<0||t.st!==Pr)return;this.hand.splice(s,1),t.st=Rd;let r=this.count[n]+this.flying.filter(c=>c.k===n).length,a={i:t.i,k:n,series:e.series,seat:r%Y.car,start:this.time,end:this.time+n0+(t.seed-.5)*.064};this.flying.push(a);let o=this.hand.find(c=>this.items[c].k===n);this.selected=o??this.hand[this.hand.length-1]??-1,o===void 0&&(this.observe={k:n,land:a.end,end:a.end+Y.admire}),!Y.heavy&&(r+1)%Y.car===0&&(this.lock[n]=a.end+1.66,this.observe&&(this.observe.end=a.end+Y.sendoff)),this.goal?.type==="bin"&&this.goal.series++,this.emit("release",{...a}),this.revision++}land(e){let t=this.items[e.i],n=t.k;t.st=Dh,this.sorted++,this.count[n]++,this.revision++,this.emit("land",{...e,rare:t.rare,count:this.count[n]}),this.count[n]%Y.car===0&&this.emit("depart",{k:n,count:this.count[n]}),this.count[n]===this.total[n]&&this.emit("done",{k:n});let s=Y.startSlots+this.thresholds.filter(r=>this.sorted>=r).length;s>this.slots&&(this.slots=s,this.emit("slot",{slots:this.slots})),this.progress>=this.spec.beat&&this.momentAt<0&&(this.momentAt=this.time+.8,this.emit("moment")),this.ready&&(this.readyAt=this.time,this.emit("ready"),this.goal=null,this.queue.length=0)}animate(){let e=this.move;for(e&&(e.u=Nn((this.time-e.start)/(e.end-e.start),0,1),!e.contact&&e.u>=(e.type==="throw"?Y.release:Y.touch)&&(e.contact=!0,e.type==="take"?this.grasp(e):e.type==="throw"?this.release(e):(this.items[e.i].wrap=!1,this.emit("open",{i:e.i,k:e.k}),this.revision++)),e.u>=1&&(this.emit("end",{type:e.type,i:e.i}),this.move=null,e.type==="throw"&&this.held!==e.k&&this.goal?.type==="bin"&&(this.goal=null),e.type==="take"&&this.goal?.type==="take"&&(this.goal=null)));this.flying.length&&this.time>=this.flying[0].end;)this.land(this.flying.shift())}tick(e,{axisX:t=0,axisY:n=0,hold:s=this.auto,focus:r=-1,mode:a="smart"}={}){if(this.ended||!(e>0))return;this.time+=e,this.animate(),this.pile.advance(e),this.weather(),!this.move&&this.queue.length&&this.command(this.queue.shift());let o=this.beat>=-.26&&this.beat<Y.moment-.94;if(o&&this.goal?.auto&&!this.move&&(this.goal=null),this.observe&&this.time>=this.observe.end&&(this.observe=null),s&&!o&&!this.observe&&!this.goal&&!this.move&&this.time>=this.dragUntil&&(!this.ready||this.time-this.readyAt>1.55)&&this.command(this.suggest(r,a),!0),this.ended)return;let c=this.me,l=c.x,h=c.z;if(t!==0||n!==0){this.goal=null,this.observe=null,this.queue.length=0;let v=Y.walk*e,p=Math.cos(c.yaw),m=Math.sin(c.yaw);c.x+=(p*t+m*n)*v,c.z+=(p*n-m*t)*v}else if(this.goal)this.go(e);else if(!o&&this.observe&&!this.move&&Y.heavy){let v=kt[this.observe.k],p=Nn((this.time-this.observe.land-.09)*1.78,0,1);this.aim(e,v.x,1.52+.47*p,v.z,1.47)}else(o||this.ready)&&this.time>this.dragUntil+1.4&&!this.move&&this.aim(e,0,Y.heavy?1.4:1.18,Y.centerZ,2.67);c.x=Nn(c.x,-Y.limits[0],Y.limits[0]),c.z=Nn(c.z,Y.limits[1],Y.limits[2]);let f=Ws(c.x,c.z-Y.centerZ);f<Y.baseRadius&&(c.x=c.x*Y.baseRadius/(f||1),c.z=Y.centerZ+(f?(c.z-Y.centerZ)*Y.baseRadius/f:Y.baseRadius));let d=Ws(c.x-l,c.z-h);c.v=d/e,c.walked+=d,c.walked-this.lastStep>.91&&(this.emit("step"),this.lastStep=c.walked);let x=Y.eye;for(let v of this.items)if(v.st===rn){let p=v.x-c.x,m=v.z-c.z;p*p+m*m<.36&&(x=ic(x,v.y+v.r+.87))}c.y=Nh(c.y,x,e*2.7)}aim(e,t,n,s,r=Y.turn){let a=this.me,o=t-a.x,c=s-a.z,l=Ws(o,c),h=e0(o,c),u=Nn(Math.atan2(n-a.y,l),-1.19,.47),f=nc(h-a.yaw),d=1-Math.exp(-e*12.2);return a.yaw=nc(a.yaw+Nn(f*d,-e*r,e*r)),a.pitch=Nh(a.pitch,u,Uh(e*r*.66,Math.abs(u-a.pitch)*d)),Math.abs(nc(h-a.yaw))<.32&&Math.abs(u-a.pitch)<.29}go(e){let t=this.goal,n=this.me,s=t.type==="bin",r=t.type==="walk",a=r?t:s?kt[t.k]:this.items[t.i];if(!s&&!r&&a.st!==rn){this.goal=null;return}let o=a.x,c=a.z,l=o-n.x,h=c-n.z,u=Ws(l,h),f=r?.07:s?Y.dock:1.25,d=s?Y.dropRange:Y.reach,x=!0,v=this.time-this.since;if(!this.move&&this.time>=this.dragUntil&&!r){let p=s?Y.heavy?1.52:1.28:a.y+Nn((u-1.9)*.13,0,.43);x=this.aim(e,o,p,c)}else this.time<this.dragUntil&&(x=!1);if(s&&Math.abs(l)<1.64&&u<Y.dropRange){if(n.x=Nh(n.x,a.side*(Math.abs(o)-1.78),e*Y.walk*.76),!this.move&&Math.abs(l)<1.56)return}else if(u>f&&(!this.move||s)){let[p,m]=s0(n,o,c,t),b=(s&&this.move?2.36:Y.walk)*Nn((u-f)*3,.34,1),_=Uh(u-f,b*e);n.x+=p*_,n.z+=m*_}if(r){(u<.12||v>5.5)&&(this.goal=null);return}if(!(this.move||!x)&&!(u>d+.002))if(s){if(this.lock[t.k]>this.time)return;let p=this.hand.find(m=>this.items[m].k===t.k);if(p===void 0){this.goal=null;return}this.selected=p,this.start("throw",this.items[p],Y.toss)}else this.full?this.goal=null:this.start(a.wrap?"unwrap":"take",a,a.wrap?.38:Y.grab)}weather(){if(this.beat>=1.57&&this.burstAt<this.momentAt&&(this.burstAt=this.time,this.pile.impulse(Y.heavy?1.59:1.73),this.emit("burst")),this.time>=this.nextWind&&this.loose>24){let e=this.nextWind%2?1:-1;this.nextWind+=67,this.pile.impulse(this.level===4?.94:.54,e),this.emit("gust",{side:e})}if(!Y.heavy&&this.spec.rare&&this.time>=this.nextHop){this.nextHop=this.time+3.1;for(let e=0;e<this.n;e++){this.hopIndex=(this.hopIndex+17)%this.n;let t=this.items[this.hopIndex];if(!(!t.rare||!t.open||t.st!==rn||t.i===this.goal?.i)){this.pile.wake(t),t.vy=2.75,t.vx=t.x>0?-.63:.63,t.vz=.43,this.emit("hop",{i:t.i});break}}}}save(){return{level:this.level,n:this.n,time:this.time,me:{...this.me},selected:this.selected,hand:[...this.hand],nextHop:this.nextHop,nextWind:this.nextWind,momentAt:this.momentAt,burstAt:this.burstAt,a:this.items.map(e=>e.st===rn?[Math.round(e.x*2048),Math.round(e.y*2048),Math.round(e.z*2048),+e.wrap,Math.round(e.tumble*1024)]:e.st===Pr?1:2)}}restore(e){if(e.level!==this.level||e.n!==this.n||!Array.isArray(e.a)||e.a.length!==this.n||!Array.isArray(e.hand))return;let t=new Set(e.hand);if(!(t.size!==e.hand.length||e.hand.some(n=>e.a[n]!==1)||!e.a.every((n,s)=>n===1&&t.has(s)||n===2||Array.isArray(n)&&n.length===5&&n.every(Number.isFinite)))&&!(!e.me||!Number.isFinite(e.momentAt)||!Number.isFinite(e.burstAt)||t.size>Y.startSlots+Y.slots.length||!Object.keys(this.me).every(n=>Number.isFinite(e.me[n]))||!Number.isFinite(e.time))){this.time=e.time,this.me={...e.me,v:0},this.lastStep=this.me.walked,this.nextWind=e.nextWind||this.time+68,this.nextHop=e.nextHop||this.time+4,this.hand=e.hand.slice(),this.selected=t.has(e.selected)?e.selected:this.hand[0]??-1,this.momentAt=e.momentAt,this.burstAt=e.burstAt;for(let n=0;n<this.n;n++){let s=this.items[n],r=e.a[n];Array.isArray(r)?(s.x=r[0]/2048,s.y=r[1]/2048,s.z=r[2]/2048,s.wrap=!!r[3],s.tumble=r[4]/1024):(this.loose--,this.available[s.k]--,r===1?s.st=Pr:(s.st=Dh,this.count[s.k]++,this.sorted++))}this.progress>=this.spec.beat&&this.momentAt<0&&(this.momentAt=this.time+.7),this.slots=Y.startSlots+this.thresholds.filter(n=>this.sorted>=n).length,this.ready&&(this.readyAt=this.time),this.didRestore=!0}}};var yp=0,Pu=1,Mp=2;var mr=1,Sp=2,ca=3,vi=0,fn=1,en=2,Wi=0,Zs=1,qi=2,Iu=3,Lu=4,wp=5;var Rs=100,Tp=101,Ap=102,Ep=103,Rp=104,Cp=200,Pp=201,Ip=202,Lp=203,Uc=204,Oc=205,Dp=206,Fp=207,Np=208,Up=209,Op=210,kp=211,Bp=212,zp=213,Vp=214,kc=0,Bc=1,zc=2,$s=3,Vc=4,Gc=5,Hc=6,Wc=7,xl=0,Gp=1,Hp=2,Qn=0,Du=1,Fu=2,Nu=3,Uu=4,Eo=5,Ou=6,ku=7,du="attached",Wp="detached",Bu=300,Ds=301,gr=302,la=303,vl=304,Ro=306,Cs=1e3,ri=1001,oi=1002,Qt=1003,_l=1004;var br=1005;var Ft=1006,ha=1007;var yi=1008;var zn=1009,zu=1010,Vu=1011,ua=1012,yl=1013,Mi=1014,ei=1015,Vn=1016,Ml=1017,Sl=1018,fa=1020,Gu=35902,Hu=35899,Wu=1021,qu=1022,Pn=1023,Oi=1026,Fs=1027,wl=1028,Tl=1029,Ns=1030,Al=1031;var El=1033,Co=33776,Po=33777,Io=33778,Lo=33779,Rl=35840,Cl=35841,Pl=35842,Il=35843,Ll=36196,Dl=37492,Fl=37496,Nl=37488,Ul=37489,Do=37490,Ol=37491,kl=37808,Bl=37809,zl=37810,Vl=37811,Gl=37812,Hl=37813,Wl=37814,ql=37815,Xl=37816,jl=37817,Kl=37818,Yl=37819,Jl=37820,Zl=37821,$l=36492,Ql=36494,eh=36495,th=36283,nh=36284,Fo=36285,ih=36286;var Qs=2300,er=2301,Nc=2302,pu=2303,mu=2400,gu=2401,bu=2402,qp=2500;var Xu=0,No=1,da=2,Xp=3200;var Uo=0,jp=1,ps="",Ct="srgb",vn="srgb-linear",Ya="linear",vt="srgb";var Ys=7680;var xu=519,Kp=512,Yp=513,Jp=514,sh=515,Zp=516,$p=517,rh=518,Qp=519,qc=35044,pa=35048;var ju="300 es",xi=2e3,Jr=2001;function r0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function a0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function em(){let i=Zr("canvas");return i.style.display="block",i}var Id={},$r=null;function Ja(...i){let e="THREE."+i.shift();$r&&$r("log",e,...i)}function tm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ve(...i){i=tm(i);let e="THREE."+i.shift();if($r)$r("warn",e,...i);else{let t=i[0];t&&t.isStackTrace}}function Ke(...i){i=tm(i);let e="THREE."+i.shift();if($r)$r("error",e,...i);else{let t=i[0];t&&t.isStackTrace}}function Js(...i){let e=i.join(" ");e in Id||(Id[e]=!0,Ve(...i))}function nm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var im={[kc]:Bc,[zc]:Hc,[Vc]:Wc,[$s]:Gc,[Bc]:kc,[Hc]:zc,[Wc]:Vc,[Gc]:$s},ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ld=1234567,qa=Math.PI/180,tr=180/Math.PI;function ai(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function rt(i,e,t){return Math.max(e,Math.min(t,i))}function Ku(i,e){return(i%e+e)%e}function o0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function c0(i,e,t){return i!==e?(t-i)/(e-i):0}function Xa(i,e,t){return(1-t)*i+t*e}function l0(i,e,t,n){return Xa(i,e,1-Math.exp(-t*n))}function h0(i,e=1){return e-Math.abs(Ku(i,e*2)-e)}function u0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function f0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function d0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function p0(i,e){return i+Math.random()*(e-i)}function m0(i){return i*(.5-Math.random())}function g0(i){i!==void 0&&(Ld=i);let e=Ld+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function b0(i){return i*qa}function x0(i){return i*tr}function v0(i){return(i&i-1)===0&&i!==0}function _0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function y0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function M0(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),x=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*f,o*l);break;case"YZY":i.set(c*f,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*f,o*h,o*l);break;case"XZX":i.set(o*h,c*x,c*d,o*l);break;case"YXY":i.set(c*d,o*h,c*x,o*l);break;case"ZYZ":i.set(c*x,c*d,o*h,o*l);break;default:Ve("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function bi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Mt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Oo={DEG2RAD:qa,RAD2DEG:tr,generateUUID:ai,clamp:rt,euclideanModulo:Ku,mapLinear:o0,inverseLerp:c0,lerp:Xa,damp:l0,pingpong:h0,smoothstep:u0,smootherstep:f0,randInt:d0,randFloat:p0,randFloatSpread:m0,seededRandom:g0,degToRad:b0,radToDeg:x0,isPowerOfTwo:v0,ceilPowerOfTwo:_0,floorPowerOfTwo:y0,setQuaternionFromProperEuler:M0,normalize:Mt,denormalize:bi},ef=class ef{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ef.prototype.isVector2=!0;var de=ef,_t=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],x=r[a+2],v=r[a+3];if(u!==v||c!==f||l!==d||h!==x){let p=c*f+l*d+h*x+u*v;p<0&&(f=-f,d=-d,x=-x,v=-v,p=-p);let m=1-o;if(p<.9995){let b=Math.acos(p),_=Math.sin(b);m=Math.sin(m*b)/_,o=Math.sin(o*b)/_,c=c*m+f*o,l=l*m+d*o,h=h*m+x*o,u=u*m+v*o}else{c=c*m+f*o,l=l*m+d*o,h=h*m+x*o,u=u*m+v*o;let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],x=r[a+3];return e[t]=o*x+h*u+c*d-l*f,e[t+1]=c*x+h*f+l*u-o*d,e[t+2]=l*x+h*d+o*f-c*u,e[t+3]=h*x-o*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),d=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*x,this._y=l*d*u-f*h*x,this._z=l*h*x+f*d*u,this._w=l*h*u-f*d*x;break;case"YXZ":this._x=f*h*u+l*d*x,this._y=l*d*u-f*h*x,this._z=l*h*x-f*d*u,this._w=l*h*u+f*d*x;break;case"ZXY":this._x=f*h*u-l*d*x,this._y=l*d*u+f*h*x,this._z=l*h*x+f*d*u,this._w=l*h*u-f*d*x;break;case"ZYX":this._x=f*h*u-l*d*x,this._y=l*d*u+f*h*x,this._z=l*h*x-f*d*u,this._w=l*h*u+f*d*x;break;case"YZX":this._x=f*h*u+l*d*x,this._y=l*d*u+f*h*x,this._z=l*h*x-f*d*u,this._w=l*h*u-f*d*x;break;case"XZY":this._x=f*h*u-l*d*x,this._y=l*d*u-f*h*x,this._z=l*h*x+f*d*u,this._w=l*h*u+f*d*x;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},tf=class tf{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Oh.copy(this).projectOnVector(e),this.sub(Oh)}reflect(e){return this.sub(Oh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};tf.prototype.isVector3=!0;var D=tf,Oh=new D,Dd=new _t,nf=class nf{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],x=n[8],v=s[0],p=s[3],m=s[6],b=s[1],_=s[4],g=s[7],y=s[2],w=s[5],E=s[8];return r[0]=a*v+o*b+c*y,r[3]=a*p+o*_+c*w,r[6]=a*m+o*g+c*E,r[1]=l*v+h*b+u*y,r[4]=l*p+h*_+u*w,r[7]=l*m+h*g+u*E,r[2]=f*v+d*b+x*y,r[5]=f*p+d*_+x*w,r[8]=f*m+d*g+x*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,x=t*u+n*f+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return e[0]=u*v,e[1]=(s*l-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=f*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Js("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kh.makeScale(e,t)),this}rotate(e){return Js("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kh.makeRotation(-e)),this}translate(e,t){return Js("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};nf.prototype.isMatrix3=!0;var Qe=nf,kh=new Qe,Fd=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nd=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function S0(){let i={enabled:!0,workingColorSpace:vn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===vt&&(s.r=rs(s.r),s.g=rs(s.g),s.b=rs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===vt&&(s.r=Yr(s.r),s.g=Yr(s.g),s.b=Yr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ps?Ya:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Js("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Js("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[vn]:{primaries:e,whitePoint:n,transfer:Ya,toXYZ:Fd,fromXYZ:Nd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:Fd,fromXYZ:Nd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),i}var ct=S0();function rs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Yr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ir,Xc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ir===void 0&&(Ir=Zr("canvas")),Ir.width=e.width,Ir.height=e.height;let s=Ir.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ir}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Zr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=rs(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(rs(t[n]/255)*255):t[n]=rs(t[n]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},w0=0,Qr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=ai(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Bh(s[a].image)):r.push(Bh(s[a]))}else r=Bh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Bh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}var T0=0,zh=new D,hn=class i extends ki{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ri,s=ri,r=Ft,a=yi,o=Pn,c=zn,l=i.DEFAULT_ANISOTROPY,h=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=ai(),this.name="",this.source=new Qr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(zh).x}get height(){return this.source.getSize(zh).y}get depth(){return this.source.getSize(zh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Cs:e.x=e.x-Math.floor(e.x);break;case ri:e.x=e.x<0?0:1;break;case oi:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Cs:e.y=e.y-Math.floor(e.y);break;case ri:e.y=e.y<0?0:1;break;case oi:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Bu;hn.DEFAULT_ANISOTROPY=1;var sf=class sf{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],x=c[9],v=c[2],p=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(x+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,g=(d+1)/2,y=(m+1)/2,w=(h+f)/4,E=(u+v)/4,M=(x+p)/4;return _>g&&_>y?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=w/n,r=E/n):g>y?g<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(g),n=w/s,r=M/s):y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),n=E/r,s=M/r),this.set(n,s,r,t),this}let b=Math.sqrt((p-x)*(p-x)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(p-x)/b,this.y=(u-v)/b,this.z=(f-h)/b,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};sf.prototype.isVector4=!0;var mt=sf,jc=class extends ki{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ft,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new hn(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ft,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Qr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends jc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Za=class extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Kc=class extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bl=class bl{constructor(e,t,n,s,r,a,o,c,l,h,u,f,d,x,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,f,d,x,v,p)}set(e,t,n,s,r,a,o,c,l,h,u,f,d,x,v,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=x,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new bl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Lr.setFromMatrixColumn(e,0).length(),r=1/Lr.setFromMatrixColumn(e,1).length(),a=1/Lr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,x=o*h,v=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+x*l,t[5]=f-v*l,t[9]=-o*c,t[2]=v-f*l,t[6]=x+d*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,x=l*h,v=l*u;t[0]=f+v*o,t[4]=x*o-d,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-x,t[6]=v+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,x=l*h,v=l*u;t[0]=f-v*o,t[4]=-a*u,t[8]=x+d*o,t[1]=d+x*o,t[5]=a*h,t[9]=v-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,d=a*u,x=o*h,v=o*u;t[0]=c*h,t[4]=x*l-d,t[8]=f*l+v,t[1]=c*u,t[5]=v*l+f,t[9]=d*l-x,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,d=a*l,x=o*c,v=o*l;t[0]=c*h,t[4]=v-f*u,t[8]=x*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*u+x,t[10]=f-v*u}else if(e.order==="XZY"){let f=a*c,d=a*l,x=o*c,v=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+v,t[5]=a*h,t[9]=d*u-x,t[2]=x*u-d,t[6]=o*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(A0,e,E0)}lookAt(e,t,n){let s=this.elements;return Kn.subVectors(e,t),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),Ms.crossVectors(n,Kn),Ms.lengthSq()===0&&(Math.abs(n.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),Ms.crossVectors(n,Kn)),Ms.normalize(),sc.crossVectors(Kn,Ms),s[0]=Ms.x,s[4]=sc.x,s[8]=Kn.x,s[1]=Ms.y,s[5]=sc.y,s[9]=Kn.y,s[2]=Ms.z,s[6]=sc.z,s[10]=Kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],x=n[2],v=n[6],p=n[10],m=n[14],b=n[3],_=n[7],g=n[11],y=n[15],w=s[0],E=s[4],M=s[8],T=s[12],S=s[1],C=s[5],P=s[9],F=s[13],B=s[2],L=s[6],k=s[10],O=s[14],V=s[3],N=s[7],K=s[11],W=s[15];return r[0]=a*w+o*S+c*B+l*V,r[4]=a*E+o*C+c*L+l*N,r[8]=a*M+o*P+c*k+l*K,r[12]=a*T+o*F+c*O+l*W,r[1]=h*w+u*S+f*B+d*V,r[5]=h*E+u*C+f*L+d*N,r[9]=h*M+u*P+f*k+d*K,r[13]=h*T+u*F+f*O+d*W,r[2]=x*w+v*S+p*B+m*V,r[6]=x*E+v*C+p*L+m*N,r[10]=x*M+v*P+p*k+m*K,r[14]=x*T+v*F+p*O+m*W,r[3]=b*w+_*S+g*B+y*V,r[7]=b*E+_*C+g*L+y*N,r[11]=b*M+_*P+g*k+y*K,r[15]=b*T+_*F+g*O+y*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],x=e[3],v=e[7],p=e[11],m=e[15],b=c*d-l*f,_=o*d-l*u,g=o*f-c*u,y=a*d-l*h,w=a*f-c*h,E=a*u-o*h;return t*(v*b-p*_+m*g)-n*(x*b-p*y+m*w)+s*(x*_-v*y+m*E)-r*(x*g-v*w+p*E)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],x=e[12],v=e[13],p=e[14],m=e[15],b=t*o-n*a,_=t*c-s*a,g=t*l-r*a,y=n*c-s*o,w=n*l-r*o,E=s*l-r*c,M=h*v-u*x,T=h*p-f*x,S=h*m-d*x,C=u*p-f*v,P=u*m-d*v,F=f*m-d*p,B=b*F-_*P+g*C+y*S-w*T+E*M;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/B;return e[0]=(o*F-c*P+l*C)*L,e[1]=(s*P-n*F-r*C)*L,e[2]=(v*E-p*w+m*y)*L,e[3]=(f*w-u*E-d*y)*L,e[4]=(c*S-a*F-l*T)*L,e[5]=(t*F-s*S+r*T)*L,e[6]=(p*g-x*E-m*_)*L,e[7]=(h*E-f*g+d*_)*L,e[8]=(a*P-o*S+l*M)*L,e[9]=(n*S-t*P-r*M)*L,e[10]=(x*w-v*g+m*b)*L,e[11]=(u*g-h*w-d*b)*L,e[12]=(o*T-a*C-c*M)*L,e[13]=(t*C-n*T+s*M)*L,e[14]=(v*_-x*y-p*b)*L,e[15]=(h*y-u*_+f*b)*L,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,x=r*u,v=a*h,p=a*u,m=o*u,b=c*l,_=c*h,g=c*u,y=n.x,w=n.y,E=n.z;return s[0]=(1-(v+m))*y,s[1]=(d+g)*y,s[2]=(x-_)*y,s[3]=0,s[4]=(d-g)*w,s[5]=(1-(f+m))*w,s[6]=(p+b)*w,s[7]=0,s[8]=(x+_)*E,s[9]=(p-b)*E,s[10]=(1-(f+v))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Lr.set(s[0],s[1],s[2]).length(),o=Lr.set(s[4],s[5],s[6]).length(),c=Lr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),pi.copy(this);let l=1/a,h=1/o,u=1/c;return pi.elements[0]*=l,pi.elements[1]*=l,pi.elements[2]*=l,pi.elements[4]*=h,pi.elements[5]*=h,pi.elements[6]*=h,pi.elements[8]*=u,pi.elements[9]*=u,pi.elements[10]*=u,t.setFromRotationMatrix(pi),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=xi,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),x,v;if(c)x=r/(a-r),v=a*r/(a-r);else if(o===xi)x=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Jr)x=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=xi,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),x,v;if(c)x=1/(a-r),v=a/(a-r);else if(o===xi)x=-2/(a-r),v=-(a+r)/(a-r);else if(o===Jr)x=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=x,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};bl.prototype.isMatrix4=!0;var We=bl,Lr=new D,pi=new We,A0=new D(0,0,0),E0=new D(1,1,1),Ms=new D,sc=new D,Kn=new D,Ud=new We,Od=new _t,un=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(rt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ud.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ud,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Od.setFromEuler(this),this.setFromQuaternion(Od,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var $a=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},R0=0,kd=new D,Dr=new _t,Zi=new We,rc=new D,Da=new D,C0=new D,P0=new _t,Bd=new D(1,0,0),zd=new D(0,1,0),Vd=new D(0,0,1),Gd={type:"added"},I0={type:"removed"},Fr={type:"childadded",child:null},Vh={type:"childremoved",child:null},Nt=class i extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new un,n=new _t,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new We},normalMatrix:{value:new Qe}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Dr.setFromAxisAngle(e,t),this.quaternion.multiply(Dr),this}rotateOnWorldAxis(e,t){return Dr.setFromAxisAngle(e,t),this.quaternion.premultiply(Dr),this}rotateX(e){return this.rotateOnAxis(Bd,e)}rotateY(e){return this.rotateOnAxis(zd,e)}rotateZ(e){return this.rotateOnAxis(Vd,e)}translateOnAxis(e,t){return kd.copy(e).applyQuaternion(this.quaternion),this.position.add(kd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bd,e)}translateY(e){return this.translateOnAxis(zd,e)}translateZ(e){return this.translateOnAxis(Vd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?rc.copy(e):rc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(Da,rc,this.up):Zi.lookAt(rc,Da,this.up),this.quaternion.setFromRotationMatrix(Zi),s&&(Zi.extractRotation(s.matrixWorld),Dr.setFromRotationMatrix(Zi),this.quaternion.premultiply(Dr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gd),Fr.child=e,this.dispatchEvent(Fr),Fr.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(I0),Vh.child=e,this.dispatchEvent(Vh),Vh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gd),Fr.child=e,this.dispatchEvent(Fr),Fr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Da,e,C0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Da,P0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Nt.DEFAULT_UP=new D(0,1,0);Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var dt=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},L0={type:"move"},ea=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,n),m=this._getHandJoint(l,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,x=.005;l.inputState.pinching&&f>d+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(L0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},sm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ss={h:0,s:0,l:0},ac={h:0,s:0,l:0};function Gh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=Ku(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Gh(a,r,e+1/3),this.g=Gh(a,r,e),this.b=Gh(a,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=Ct){function n(r){r!==void 0&&parseFloat(r)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){let n=sm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rs(e.r),this.g=rs(e.g),this.b=rs(e.b),this}copyLinearToSRGB(e){return this.r=Yr(e.r),this.g=Yr(e.g),this.b=Yr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return ct.workingToColorSpace(Sn.copy(this),e),Math.round(rt(Sn.r*255,0,255))*65536+Math.round(rt(Sn.g*255,0,255))*256+Math.round(rt(Sn.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(Sn.copy(this),t);let n=Sn.r,s=Sn.g,r=Sn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(Sn.copy(this),t),e.r=Sn.r,e.g=Sn.g,e.b=Sn.b,e}getStyle(e=Ct){ct.workingToColorSpace(Sn.copy(this),e);let t=Sn.r,n=Sn.g,s=Sn.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ss),this.setHSL(Ss.h+e,Ss.s+t,Ss.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ss),e.getHSL(ac);let n=Xa(Ss.h,ac.h,t),s=Xa(Ss.s,ac.s,t),r=Xa(Ss.l,ac.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new ke;ke.NAMES=sm;var Qa=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ke(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var nr=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},mi=new D,$i=new D,Hh=new D,Qi=new D,Nr=new D,Ur=new D,Hd=new D,Wh=new D,qh=new D,Xh=new D,jh=new mt,Kh=new mt,Yh=new mt,is=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),mi.subVectors(e,t),s.cross(mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){mi.subVectors(s,t),$i.subVectors(n,t),Hh.subVectors(e,t);let a=mi.dot(mi),o=mi.dot($i),c=mi.dot(Hh),l=$i.dot($i),h=$i.dot(Hh),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-o*h)*f,x=(a*h-o*c)*f;return r.set(1-d-x,x,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Qi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Qi.x),c.addScaledVector(a,Qi.y),c.addScaledVector(o,Qi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return jh.setScalar(0),Kh.setScalar(0),Yh.setScalar(0),jh.fromBufferAttribute(e,t),Kh.fromBufferAttribute(e,n),Yh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(jh,r.x),a.addScaledVector(Kh,r.y),a.addScaledVector(Yh,r.z),a}static isFrontFacing(e,t,n,s){return mi.subVectors(n,t),$i.subVectors(e,t),mi.cross($i).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),mi.cross($i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Nr.subVectors(s,n),Ur.subVectors(r,n),Wh.subVectors(e,n);let c=Nr.dot(Wh),l=Ur.dot(Wh);if(c<=0&&l<=0)return t.copy(n);qh.subVectors(e,s);let h=Nr.dot(qh),u=Ur.dot(qh);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Nr,a);Xh.subVectors(e,r);let d=Nr.dot(Xh),x=Ur.dot(Xh);if(x>=0&&d<=x)return t.copy(r);let v=d*l-c*x;if(v<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(n).addScaledVector(Ur,o);let p=h*x-d*u;if(p<=0&&u-h>=0&&d-x>=0)return Hd.subVectors(r,s),o=(u-h)/(u-h+(d-x)),t.copy(s).addScaledVector(Hd,o);let m=1/(p+v+f);return a=v*m,o=f*m,t.copy(n).addScaledVector(Nr,a).addScaledVector(Ur,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Jn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,gi):gi.fromBufferAttribute(r,a),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),oc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),oc.copy(n.boundingBox)),oc.applyMatrix4(e.matrixWorld),this.union(oc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fa),cc.subVectors(this.max,Fa),Or.subVectors(e.a,Fa),kr.subVectors(e.b,Fa),Br.subVectors(e.c,Fa),ws.subVectors(kr,Or),Ts.subVectors(Br,kr),qs.subVectors(Or,Br);let t=[0,-ws.z,ws.y,0,-Ts.z,Ts.y,0,-qs.z,qs.y,ws.z,0,-ws.x,Ts.z,0,-Ts.x,qs.z,0,-qs.x,-ws.y,ws.x,0,-Ts.y,Ts.x,0,-qs.y,qs.x,0];return!Jh(t,Or,kr,Br,cc)||(t=[1,0,0,0,1,0,0,0,1],!Jh(t,Or,kr,Br,cc))?!1:(lc.crossVectors(ws,Ts),t=[lc.x,lc.y,lc.z],Jh(t,Or,kr,Br,cc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(es),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},es=[new D,new D,new D,new D,new D,new D,new D,new D],gi=new D,oc=new Jn,Or=new D,kr=new D,Br=new D,ws=new D,Ts=new D,qs=new D,Fa=new D,cc=new D,lc=new D,Xs=new D;function Jh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Xs.fromArray(i,r);let o=s.x*Math.abs(Xs.x)+s.y*Math.abs(Xs.y)+s.z*Math.abs(Xs.z),c=e.dot(Xs),l=t.dot(Xs),h=n.dot(Xs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var ss=D0();function D0(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function F0(i){Math.abs(i)>65504&&Ve("DataUtils.toHalfFloat(): Value out of range."),i=rt(i,-65504,65504),ss.floatView[0]=i;let e=ss.uint32View[0],t=e>>23&511;return ss.baseTable[t]+((e&8388607)>>ss.shiftTable[t])}function N0(i){let e=i>>10;return ss.uint32View[0]=ss.mantissaTable[ss.offsetTable[e]+(i&1023)]+ss.exponentTable[e],ss.floatView[0]}var eo=class{static toHalfFloat(e){return F0(e)}static fromHalfFloat(e){return N0(e)}},an=new D,hc=new de,U0=0,Dt=class extends ki{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:U0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=qc,this.updateRanges=[],this.gpuType=ei,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)hc.fromBufferAttribute(this,t),hc.applyMatrix3(e),this.setXY(t,hc.x,hc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=bi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=bi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=bi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=bi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=bi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array),r=Mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==qc&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}};var to=class extends Dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var no=class extends Dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var $e=class extends Dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},O0=new Jn,Na=new D,Zh=new D,Un=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):O0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Na.subVectors(e,this.center);let t=Na.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Na,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Na.copy(e.center).add(Zh)),this.expandByPoint(Na.copy(e.center).sub(Zh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},k0=0,si=new We,$h=new Nt,zr=new D,Yn=new Jn,Ua=new Jn,gn=new D,gt=class i extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(r0(e)?no:to)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return si.makeRotationFromQuaternion(e),this.applyMatrix4(si),this}rotateX(e){return si.makeRotationX(e),this.applyMatrix4(si),this}rotateY(e){return si.makeRotationY(e),this.applyMatrix4(si),this}rotateZ(e){return si.makeRotationZ(e),this.applyMatrix4(si),this}translate(e,t,n){return si.makeTranslation(e,t,n),this.applyMatrix4(si),this}scale(e,t,n){return si.makeScale(e,t,n),this.applyMatrix4(si),this}lookAt(e){return $h.lookAt(e),$h.updateMatrix(),this.applyMatrix4($h.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zr).negate(),this.translate(zr.x,zr.y,zr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $e(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(gn.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(gn),gn.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(gn)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Yn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ua.setFromBufferAttribute(o),this.morphTargetsRelative?(gn.addVectors(Yn.min,Ua.min),Yn.expandByPoint(gn),gn.addVectors(Yn.max,Ua.max),Yn.expandByPoint(gn)):(Yn.expandByPoint(Ua.min),Yn.expandByPoint(Ua.max))}Yn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)gn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(gn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)gn.fromBufferAttribute(o,l),c&&(zr.fromBufferAttribute(e,l),gn.add(zr)),s=Math.max(s,n.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Dt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[];for(let M=0;M<n.count;M++)o[M]=new D,c[M]=new D;let l=new D,h=new D,u=new D,f=new de,d=new de,x=new de,v=new D,p=new D;function m(M,T,S){l.fromBufferAttribute(n,M),h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,S),f.fromBufferAttribute(r,M),d.fromBufferAttribute(r,T),x.fromBufferAttribute(r,S),h.sub(l),u.sub(l),d.sub(f),x.sub(f);let C=1/(d.x*x.y-x.x*d.y);isFinite(C)&&(v.copy(h).multiplyScalar(x.y).addScaledVector(u,-d.y).multiplyScalar(C),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-x.x).multiplyScalar(C),o[M].add(v),o[T].add(v),o[S].add(v),c[M].add(p),c[T].add(p),c[S].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let M=0,T=b.length;M<T;++M){let S=b[M],C=S.start,P=S.count;for(let F=C,B=C+P;F<B;F+=3)m(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let _=new D,g=new D,y=new D,w=new D;function E(M){y.fromBufferAttribute(s,M),w.copy(y);let T=o[M];_.copy(T),_.sub(y.multiplyScalar(y.dot(T))).normalize(),g.crossVectors(w,T);let C=g.dot(c[M])<0?-1:1;a.setXYZW(M,_.x,_.y,_.z,C)}for(let M=0,T=b.length;M<T;++M){let S=b[M],C=S.start,P=S.count;for(let F=C,B=C+P;F<B;F+=3)E(e.getX(F+0)),E(e.getX(F+1)),E(e.getX(F+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new D,r=new D,a=new D,o=new D,c=new D,l=new D,h=new D,u=new D;if(e)for(let f=0,d=e.count;f<d;f+=3){let x=e.getX(f+0),v=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)gn.fromBufferAttribute(e,t),gn.normalize(),e.setXYZ(t,gn.x,gn.y,gn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),d=0,x=0;for(let v=0,p=c.length;v<p;v++){o.isInterleavedBufferAttribute?d=c[v]*o.data.stride+o.offset:d=c[v]*h;for(let m=0;m<h;m++)f[x++]=l[d++]}return new Dt(f,h,u)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},as=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=qc,this.updateRanges=[],this.version=0,this.uuid=ai()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Rn=new D,Bi=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix4(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyNormalMatrix(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.transformDirection(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=bi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=bi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=bi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=bi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=bi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array),r=Mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ja("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ja("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},B0=0,Tn=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=ai(),this.name="",this.type="Material",this.blending=Zs,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uc,this.blendDst=Oc,this.blendEquation=Rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=$s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ys,this.stencilZFail=Ys,this.stencilZPass=Ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zs&&(n.blending=this.blending),this.side!==vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Uc&&(n.blendSrc=this.blendSrc),this.blendDst!==Oc&&(n.blendDst=this.blendDst),this.blendEquation!==Rs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$s&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ys&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ys&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ys&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new de().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ps=class extends Tn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vr,Oa=new D,Gr=new D,Hr=new D,Wr=new de,ka=new de,rm=new We,uc=new D,Ba=new D,fc=new D,Wd=new de,Qh=new de,qd=new de,ir=class extends Nt{constructor(e=new Ps){if(super(),this.isSprite=!0,this.type="Sprite",Vr===void 0){Vr=new gt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new as(t,5);Vr.setIndex([0,1,2,0,2,3]),Vr.setAttribute("position",new Bi(n,3,0,!1)),Vr.setAttribute("uv",new Bi(n,2,3,!1))}this.geometry=Vr,this.material=e,this.center=new de(.5,.5),this.count=1}raycast(e,t){e.camera===null&&Ke('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gr.setFromMatrixScale(this.matrixWorld),rm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Hr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gr.multiplyScalar(-Hr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;dc(uc.set(-.5,-.5,0),Hr,a,Gr,s,r),dc(Ba.set(.5,-.5,0),Hr,a,Gr,s,r),dc(fc.set(.5,.5,0),Hr,a,Gr,s,r),Wd.set(0,0),Qh.set(1,0),qd.set(1,1);let o=e.ray.intersectTriangle(uc,Ba,fc,!1,Oa);if(o===null&&(dc(Ba.set(-.5,.5,0),Hr,a,Gr,s,r),Qh.set(0,1),o=e.ray.intersectTriangle(uc,fc,Ba,!1,Oa),o===null))return;let c=e.ray.origin.distanceTo(Oa);c<e.near||c>e.far||t.push({distance:c,point:Oa.clone(),uv:is.getInterpolation(Oa,uc,Ba,fc,Wd,Qh,qd,new de),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function dc(i,e,t,n,s,r){Wr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ka.x=r*Wr.x-s*Wr.y,ka.y=s*Wr.x+r*Wr.y):ka.copy(Wr),i.copy(e),i.x+=ka.x,i.y+=ka.y,i.applyMatrix4(rm)}var ts=new D,eu=new D,pc=new D,As=new D,tu=new D,mc=new D,nu=new D,sr=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ts)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ts.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ts.copy(this.origin).addScaledVector(this.direction,t),ts.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){eu.copy(e).add(t).multiplyScalar(.5),pc.copy(t).sub(e).normalize(),As.copy(this.origin).sub(eu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(pc),o=As.dot(this.direction),c=-As.dot(pc),l=As.lengthSq(),h=Math.abs(1-a*a),u,f,d,x;if(h>0)if(u=a*c-o,f=a*o-c,x=r*h,u>=0)if(f>=-x)if(f<=x){let v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-x?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=x?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(eu).addScaledVector(pc,f),d}intersectSphere(e,t){ts.subVectors(e.center,this.origin);let n=ts.dot(this.direction),s=ts.dot(ts)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ts)!==null}intersectTriangle(e,t,n,s,r){tu.subVectors(t,e),mc.subVectors(n,e),nu.crossVectors(tu,mc);let a=this.direction.dot(nu),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;As.subVectors(this.origin,e);let c=o*this.direction.dot(mc.crossVectors(As,mc));if(c<0)return null;let l=o*this.direction.dot(tu.cross(As));if(l<0||c+l>a)return null;let h=-o*As.dot(nu);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bt=class extends Tn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Xd=new We,js=new sr,gc=new Un,jd=new D,bc=new D,xc=new D,vc=new D,iu=new D,_c=new D,Kd=new D,yc=new D,yt=class extends Nt{constructor(e=new gt,t=new bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){_c.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(iu.fromBufferAttribute(u,e),a?_c.addScaledVector(iu,h):_c.addScaledVector(iu.sub(t),h))}t.add(_c)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gc.copy(n.boundingSphere),gc.applyMatrix4(r),js.copy(e.ray).recast(e.near),!(gc.containsPoint(js.origin)===!1&&(js.intersectSphere(gc,jd)===null||js.origin.distanceToSquared(jd)>(e.far-e.near)**2))&&(Xd.copy(r).invert(),js.copy(e.ray).applyMatrix4(Xd),!(n.boundingBox!==null&&js.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,js)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,v=f.length;x<v;x++){let p=f[x],m=a[p.materialIndex],b=Math.max(p.start,d.start),_=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let g=b,y=_;g<y;g+=3){let w=o.getX(g),E=o.getX(g+1),M=o.getX(g+2);s=Mc(this,m,e,n,l,h,u,w,E,M),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let x=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let p=x,m=v;p<m;p+=3){let b=o.getX(p),_=o.getX(p+1),g=o.getX(p+2);s=Mc(this,a,e,n,l,h,u,b,_,g),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,v=f.length;x<v;x++){let p=f[x],m=a[p.materialIndex],b=Math.max(p.start,d.start),_=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let g=b,y=_;g<y;g+=3){let w=g,E=g+1,M=g+2;s=Mc(this,m,e,n,l,h,u,w,E,M),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let x=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let p=x,m=v;p<m;p+=3){let b=p,_=p+1,g=p+2;s=Mc(this,a,e,n,l,h,u,b,_,g),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function z0(i,e,t,n,s,r,a,o){let c;if(e.side===fn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===vi,o),c===null)return null;yc.copy(o),yc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(yc);return l<t.near||l>t.far?null:{distance:l,point:yc.clone(),object:i}}function Mc(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,bc),i.getVertexPosition(c,xc),i.getVertexPosition(l,vc);let h=z0(i,e,t,n,bc,xc,vc,Kd);if(h){let u=new D;is.getBarycoord(Kd,bc,xc,vc,u),s&&(h.uv=is.getInterpolatedAttribute(s,o,c,l,u,new de)),r&&(h.uv1=is.getInterpolatedAttribute(r,o,c,l,u,new de)),a&&(h.normal=is.getInterpolatedAttribute(a,o,c,l,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new D,materialIndex:0};is.getNormal(bc,xc,vc,f.normal),h.face=f,h.barycoord=u}return h}var za=new mt,Yd=new mt,Jd=new mt,V0=new mt,Zd=new We,Sc=new D,su=new Un,$d=new We,ru=new sr,rr=class extends yt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=du,this.bindMatrix=new We,this.bindMatrixInverse=new We,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Jn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Sc),this.boundingBox.expandByPoint(Sc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Un),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Sc),this.boundingSphere.expandByPoint(Sc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),su.copy(this.boundingSphere),su.applyMatrix4(s),e.ray.intersectsSphere(su)!==!1&&($d.copy(s).invert(),ru.copy(e.ray).applyMatrix4($d),!(this.boundingBox!==null&&ru.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ru)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new mt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===du?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Wp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ve("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Yd.fromBufferAttribute(s.attributes.skinIndex,e),Jd.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(za.copy(t),t.set(0,0,0,0)):(za.set(...t,1),t.set(0,0,0)),za.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Jd.getComponent(r);if(a!==0){let o=Yd.getComponent(r);Zd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(V0.copy(za).applyMatrix4(Zd),a)}}return t.isVector4&&(t.w=za.w),t.applyMatrix4(this.bindMatrixInverse)}},Is=class extends Nt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ci=class extends hn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Qt,h=Qt,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Qd=new We,G0=new We,ar=class i{constructor(e=[],t=[]){this.uuid=ai(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ve("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new We)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new We;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:G0;Qd.multiplyMatrices(o,t[r]),Qd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ci(t,e,e,Pn,ei);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ve("Skeleton: No bone found with UUID:",r),a=new Is),this.bones.push(a),this.boneInverses.push(new We().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Ls=class extends Dt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},qr=new We,ep=new We,wc=[],tp=new Jn,H0=new We,Va=new yt,Ga=new Un,or=class extends yt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ls(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,H0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qr),tp.copy(e.boundingBox).applyMatrix4(qr),this.boundingBox.union(tp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Un),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qr),Ga.copy(e.boundingSphere).applyMatrix4(qr),this.boundingSphere.union(Ga)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Va.geometry=this.geometry,Va.material=this.material,Va.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ga.copy(this.boundingSphere),Ga.applyMatrix4(n),e.ray.intersectsSphere(Ga)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qr),ep.multiplyMatrices(n,qr),Va.matrixWorld=ep,Va.raycast(e,wc);for(let a=0,o=wc.length;a<o;a++){let c=wc[a];c.instanceId=r,c.object=this,t.push(c)}wc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ls(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ci(new Float32Array(s*this.count),s,this.count,wl,ei));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},au=new D,W0=new D,q0=new Qe,Fi=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=au.subVectors(n,t).cross(W0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(au),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||q0.getNormalMatrix(e),s=this.coplanarPoint(au).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ks=new Un,X0=new de(.5,.5),Tc=new D,ta=class{constructor(e=new Fi,t=new Fi,n=new Fi,s=new Fi,r=new Fi,a=new Fi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],x=r[8],v=r[9],p=r[10],m=r[11],b=r[12],_=r[13],g=r[14],y=r[15];if(s[0].setComponents(l-a,d-h,m-x,y-b).normalize(),s[1].setComponents(l+a,d+h,m+x,y+b).normalize(),s[2].setComponents(l+o,d+u,m+v,y+_).normalize(),s[3].setComponents(l-o,d-u,m-v,y-_).normalize(),n)s[4].setComponents(c,f,p,g).normalize(),s[5].setComponents(l-c,d-f,m-p,y-g).normalize();else if(s[4].setComponents(l-c,d-f,m-p,y-g).normalize(),t===xi)s[5].setComponents(l+c,d+f,m+p,y+g).normalize();else if(t===Jr)s[5].setComponents(c,f,p,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ks)}intersectsSprite(e){Ks.center.set(0,0,0);let t=X0.distanceTo(e.center);return Ks.radius=.7071067811865476+t,Ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ks)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Tc.x=s.normal.x>0?e.max.x:e.min.x,Tc.y=s.normal.y>0?e.max.y:e.min.y,Tc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Tc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var na=class extends Tn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Yc=new D,Jc=new D,np=new We,Ha=new sr,Ac=new Un,ou=new D,ip=new D,cr=class extends Nt{constructor(e=new gt,t=new na){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Yc.fromBufferAttribute(t,s-1),Jc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Yc.distanceTo(Jc);e.setAttribute("lineDistance",new $e(n,1))}else Ve("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ac.copy(n.boundingSphere),Ac.applyMatrix4(s),Ac.radius+=r,e.ray.intersectsSphere(Ac)===!1)return;np.copy(s).invert(),Ha.copy(e.ray).applyMatrix4(np);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let v=d,p=x-1;v<p;v+=l){let m=h.getX(v),b=h.getX(v+1),_=Ec(this,e,Ha,c,m,b,v);_&&t.push(_)}if(this.isLineLoop){let v=h.getX(x-1),p=h.getX(d),m=Ec(this,e,Ha,c,v,p,x-1);m&&t.push(m)}}else{let d=Math.max(0,a.start),x=Math.min(f.count,a.start+a.count);for(let v=d,p=x-1;v<p;v+=l){let m=Ec(this,e,Ha,c,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){let v=Ec(this,e,Ha,c,x-1,d,x-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ec(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Yc.fromBufferAttribute(o,s),Jc.fromBufferAttribute(o,r),t.distanceSqToSegment(Yc,Jc,ou,ip)>n)return;ou.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ou);if(!(l<e.near||l>e.far))return{distance:l,point:ip.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var sp=new D,rp=new D,io=class extends cr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)sp.fromBufferAttribute(t,s),rp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+sp.distanceTo(rp);e.setAttribute("lineDistance",new $e(n,1))}else Ve("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},so=class extends cr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ia=class extends Tn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ap=new We,vu=new sr,Rc=new Un,Cc=new D,lr=class extends Nt{constructor(e=new gt,t=new ia){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Rc.copy(n.boundingSphere),Rc.applyMatrix4(s),Rc.radius+=r,e.ray.intersectsSphere(Rc)===!1)return;ap.copy(s).invert(),vu.copy(e.ray).applyMatrix4(ap);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let x=f,v=d;x<v;x++){let p=l.getX(x);Cc.fromBufferAttribute(u,p),op(Cc,p,c,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let x=f,v=d;x<v;x++)Cc.fromBufferAttribute(u,x),op(Cc,x,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function op(i,e,t,n,s,r,a){let o=vu.distanceSqToPoint(i);if(o<t){let c=new D;vu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ro=class extends hn{constructor(e=[],t=Ds,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hr=class extends hn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var os=class extends hn{constructor(e,t,n=Mi,s,r,a,o=Qt,c=Qt,l,h=Oi,u=1){if(h!==Oi&&h!==Fs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Zc=class extends os{constructor(e,t=Mi,n=Ds,s,r,a=Qt,o=Qt,c,l=Oi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ao=class extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Zn=class i extends gt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,d=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(u,2));function x(v,p,m,b,_,g,y,w,E,M,T){let S=g/E,C=y/M,P=g/2,F=y/2,B=w/2,L=E+1,k=M+1,O=0,V=0,N=new D;for(let K=0;K<k;K++){let W=K*C-F;for(let ae=0;ae<L;ae++){let me=ae*S-P;N[v]=me*b,N[p]=W*_,N[m]=B,l.push(N.x,N.y,N.z),N[v]=0,N[p]=0,N[m]=w>0?1:-1,h.push(N.x,N.y,N.z),u.push(ae/E),u.push(1-K/M),O+=1}}for(let K=0;K<M;K++)for(let W=0;W<E;W++){let ae=f+W+L*K,me=f+W+L*(K+1),_e=f+(W+1)+L*(K+1),Ie=f+(W+1)+L*K;c.push(ae,me,Ie),c.push(me,_e,Ie),V+=6}o.addGroup(d,V,T),d+=V,f+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},oo=class i extends gt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,x=n*2+r,v=s+1,p=new D,m=new D;for(let b=0;b<=x;b++){let _=0,g=0,y=0,w=0;if(b<=n){let T=b/n,S=T*Math.PI/2;g=-h-e*Math.cos(S),y=e*Math.sin(S),w=-e*Math.cos(S),_=T*u}else if(b<=n+r){let T=(b-n)/r;g=-h+T*t,y=e,w=0,_=u+T*f}else{let T=(b-n-r)/n,S=T*Math.PI/2;g=h+e*Math.sin(S),y=e*Math.cos(S),w=e*Math.sin(S),_=u+f+T*u}let E=Math.max(0,Math.min(1,_/d)),M=0;b===0?M=.5/s:b===x&&(M=-.5/s);for(let T=0;T<=s;T++){let S=T/s,C=S*Math.PI*2,P=Math.sin(C),F=Math.cos(C);m.x=-y*F,m.y=g,m.z=y*P,o.push(m.x,m.y,m.z),p.set(-y*F,w,y*P),p.normalize(),c.push(p.x,p.y,p.z),l.push(S+M,E)}if(b>0){let T=(b-1)*v;for(let S=0;S<s;S++){let C=T+S,P=T+S+1,F=b*v+S,B=b*v+S+1;a.push(C,P,F),a.push(P,B,F)}}}this.setIndex(a),this.setAttribute("position",new $e(o,3)),this.setAttribute("normal",new $e(c,3)),this.setAttribute("uv",new $e(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var On=class i extends gt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],x=0,v=[],p=n/2,m=0;b(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new $e(u,3)),this.setAttribute("normal",new $e(f,3)),this.setAttribute("uv",new $e(d,2));function b(){let g=new D,y=new D,w=0,E=(t-e)/n;for(let M=0;M<=r;M++){let T=[],S=M/r,C=S*(t-e)+e;for(let P=0;P<=s;P++){let F=P/s,B=F*c+o,L=Math.sin(B),k=Math.cos(B);y.x=C*L,y.y=-S*n+p,y.z=C*k,u.push(y.x,y.y,y.z),g.set(L,E,k).normalize(),f.push(g.x,g.y,g.z),d.push(F,1-S),T.push(x++)}v.push(T)}for(let M=0;M<s;M++)for(let T=0;T<r;T++){let S=v[T][M],C=v[T+1][M],P=v[T+1][M+1],F=v[T][M+1];(e>0||T!==0)&&(h.push(S,C,F),w+=3),(t>0||T!==r-1)&&(h.push(C,P,F),w+=3)}l.addGroup(m,w,0),m+=w}function _(g){let y=x,w=new de,E=new D,M=0,T=g===!0?e:t,S=g===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,p*S,0),f.push(0,S,0),d.push(.5,.5),x++;let C=x;for(let P=0;P<=s;P++){let B=P/s*c+o,L=Math.cos(B),k=Math.sin(B);E.x=T*k,E.y=p*S,E.z=T*L,u.push(E.x,E.y,E.z),f.push(0,S,0),w.x=L*.5+.5,w.y=k*.5*S+.5,d.push(w.x,w.y),x++}for(let P=0;P<s;P++){let F=y+P,B=C+P;g===!0?h.push(B,B+1,F):h.push(B+1,B,F),M+=3}l.addGroup(m,M,g===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var $c=class i extends gt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new $e(r,3)),this.setAttribute("normal",new $e(r.slice(),3)),this.setAttribute("uv",new $e(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let _=new D,g=new D,y=new D;for(let w=0;w<t.length;w+=3)d(t[w+0],_),d(t[w+1],g),d(t[w+2],y),c(_,g,y,b)}function c(b,_,g,y){let w=y+1,E=[];for(let M=0;M<=w;M++){E[M]=[];let T=b.clone().lerp(g,M/w),S=_.clone().lerp(g,M/w),C=w-M;for(let P=0;P<=C;P++)P===0&&M===w?E[M][P]=T:E[M][P]=T.clone().lerp(S,P/C)}for(let M=0;M<w;M++)for(let T=0;T<2*(w-M)-1;T++){let S=Math.floor(T/2);T%2===0?(f(E[M][S+1]),f(E[M+1][S]),f(E[M][S])):(f(E[M][S+1]),f(E[M+1][S+1]),f(E[M+1][S]))}}function l(b){let _=new D;for(let g=0;g<r.length;g+=3)_.x=r[g+0],_.y=r[g+1],_.z=r[g+2],_.normalize().multiplyScalar(b),r[g+0]=_.x,r[g+1]=_.y,r[g+2]=_.z}function h(){let b=new D;for(let _=0;_<r.length;_+=3){b.x=r[_+0],b.y=r[_+1],b.z=r[_+2];let g=p(b)/2/Math.PI+.5,y=m(b)/Math.PI+.5;a.push(g,1-y)}x(),u()}function u(){for(let b=0;b<a.length;b+=6){let _=a[b+0],g=a[b+2],y=a[b+4],w=Math.max(_,g,y),E=Math.min(_,g,y);w>.9&&E<.1&&(_<.2&&(a[b+0]+=1),g<.2&&(a[b+2]+=1),y<.2&&(a[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function d(b,_){let g=b*3;_.x=e[g+0],_.y=e[g+1],_.z=e[g+2]}function x(){let b=new D,_=new D,g=new D,y=new D,w=new de,E=new de,M=new de;for(let T=0,S=0;T<r.length;T+=9,S+=6){b.set(r[T+0],r[T+1],r[T+2]),_.set(r[T+3],r[T+4],r[T+5]),g.set(r[T+6],r[T+7],r[T+8]),w.set(a[S+0],a[S+1]),E.set(a[S+2],a[S+3]),M.set(a[S+4],a[S+5]),y.copy(b).add(_).add(g).divideScalar(3);let C=p(y);v(w,S+0,b,C),v(E,S+2,_,C),v(M,S+4,g,C)}}function v(b,_,g,y){y<0&&b.x===1&&(a[_]=b.x-1),g.x===0&&g.z===0&&(a[_]=y/2/Math.PI+.5)}function p(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var $n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ve("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new de:new D);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,s=[],r=[],a=[],o=new D,c=new We;for(let d=0;d<=e;d++){let x=d/e;s[d]=this.getTangentAt(x,new D)}r[0]=new D,a[0]=new D;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(rt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,x))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(rt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let x=1;x<=e;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],d*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},sa=class extends $n{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new de){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Qc=class extends sa{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Yu(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var cp=new D,lp=new D,cu=new Yu,lu=new Yu,hu=new Yu,el=class extends $n{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(lp.subVectors(s[0],s[1]).add(s[0]),l=lp);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(cp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=cp),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),x<1e-4&&(x=v),p<1e-4&&(p=v),cu.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,x,v,p),lu.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,x,v,p),hu.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,x,v,p)}else this.curveType==="catmullrom"&&(cu.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),lu.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),hu.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(cu.calc(c),lu.calc(c),hu.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function hp(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function j0(i,e){let t=1-i;return t*t*e}function K0(i,e){return 2*(1-i)*i*e}function Y0(i,e){return i*i*e}function ja(i,e,t,n){return j0(i,e)+K0(i,t)+Y0(i,n)}function J0(i,e){let t=1-i;return t*t*t*e}function Z0(i,e){let t=1-i;return 3*t*t*i*e}function $0(i,e){return 3*(1-i)*i*i*e}function Q0(i,e){return i*i*i*e}function Ka(i,e,t,n,s){return J0(i,e)+Z0(i,t)+$0(i,n)+Q0(i,s)}var co=class extends $n{constructor(e=new de,t=new de,n=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ka(e,s.x,r.x,a.x,o.x),Ka(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},tl=class extends $n{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ka(e,s.x,r.x,a.x,o.x),Ka(e,s.y,r.y,a.y,o.y),Ka(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lo=class extends $n{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nl=class extends $n{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ho=class extends $n{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ja(e,s.x,r.x,a.x),ja(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},il=class extends $n{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ja(e,s.x,r.x,a.x),ja(e,s.y,r.y,a.y),ja(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uo=class extends $n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(hp(o,c.x,l.x,h.x,u.x),hp(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new de().fromArray(s))}return this}},_u=Object.freeze({__proto__:null,ArcCurve:Qc,CatmullRomCurve3:el,CubicBezierCurve:co,CubicBezierCurve3:tl,EllipseCurve:sa,LineCurve:lo,LineCurve3:nl,QuadraticBezierCurve:ho,QuadraticBezierCurve3:il,SplineCurve:uo}),sl=class extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _u[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new _u[s.type]().fromJSON(s))}return this}},fo=class extends sl{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new lo(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ho(this.currentPoint.clone(),new de(e,t),new de(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new co(this.currentPoint.clone(),new de(e,t),new de(n,s),new de(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new uo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new sa(e,t,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},_i=class extends fo{constructor(e){super(e),this.uuid=ai(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new fo().fromJSON(s))}return this}};function eb(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=am(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=rb(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let h=o,u=c;for(let f=t;f<s;f+=t){let d=i[f],x=i[f+1];d<o&&(o=d),x<c&&(c=x),d>h&&(h=d),x>u&&(u=x)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return po(r,a,t,o,c,l,0),a}function am(i,e,t,n,s){let r;if(s===gb(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=up(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=up(a/n|0,i[a],i[a+1],r);return r&&ra(r,r.next)&&(go(r),r=r.next),r}function ur(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ra(t,t.next)||Bt(t.prev,t,t.next)===0)){if(go(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function po(i,e,t,n,s,r,a){if(!i)return;!a&&r&&hb(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?nb(i,n,s,r):tb(i)){e.push(c.i,i.i,l.i),go(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=ib(ur(i),e),po(i,e,t,n,s,r,2)):a===2&&sb(i,e,t,n,s,r):po(ur(i),e,t,n,s,r,1);break}}}function tb(i){let e=i.prev,t=i,n=i.next;if(Bt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),f=Math.max(s,r,a),d=Math.max(o,c,l),x=n.next;for(;x!==e;){if(x.x>=h&&x.x<=f&&x.y>=u&&x.y<=d&&Wa(s,o,r,c,a,l,x.x,x.y)&&Bt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function nb(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Bt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,c,l),x=Math.min(h,u,f),v=Math.max(o,c,l),p=Math.max(h,u,f),m=yu(d,x,e,t,n),b=yu(v,p,e,t,n),_=i.prevZ,g=i.nextZ;for(;_&&_.z>=m&&g&&g.z<=b;){if(_.x>=d&&_.x<=v&&_.y>=x&&_.y<=p&&_!==s&&_!==a&&Wa(o,h,c,u,l,f,_.x,_.y)&&Bt(_.prev,_,_.next)>=0||(_=_.prevZ,g.x>=d&&g.x<=v&&g.y>=x&&g.y<=p&&g!==s&&g!==a&&Wa(o,h,c,u,l,f,g.x,g.y)&&Bt(g.prev,g,g.next)>=0))return!1;g=g.nextZ}for(;_&&_.z>=m;){if(_.x>=d&&_.x<=v&&_.y>=x&&_.y<=p&&_!==s&&_!==a&&Wa(o,h,c,u,l,f,_.x,_.y)&&Bt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;g&&g.z<=b;){if(g.x>=d&&g.x<=v&&g.y>=x&&g.y<=p&&g!==s&&g!==a&&Wa(o,h,c,u,l,f,g.x,g.y)&&Bt(g.prev,g,g.next)>=0)return!1;g=g.nextZ}return!0}function ib(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ra(n,s)&&cm(n,t,t.next,s)&&mo(n,s)&&mo(s,n)&&(e.push(n.i,t.i,s.i),go(t),go(t.next),t=i=s),t=t.next}while(t!==i);return ur(t)}function sb(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&db(a,o)){let c=lm(a,o);a=ur(a,a.next),c=ur(c,c.next),po(a,e,t,n,s,r,0),po(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function rb(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=am(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(fb(l))}s.sort(ab);for(let r=0;r<s.length;r++)t=ob(s[r],t);return t}function ab(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function ob(i,e){let t=cb(i,e);if(!t)return e;let n=lm(t,i);return ur(n,n.next),ur(t,t.next)}function cb(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(ra(i,t))return t;do{if(ra(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&om(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);mo(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&lb(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function lb(i,e){return Bt(i.prev,i,e.prev)<0&&Bt(e.next,i,i.next)<0}function hb(i,e,t,n){let s=i;do s.z===0&&(s.z=yu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ub(s)}function ub(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function yu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function fb(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function om(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Wa(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&om(i,e,t,n,s,r,a,o)}function db(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!pb(i,e)&&(mo(i,e)&&mo(e,i)&&mb(i,e)&&(Bt(i.prev,i,e.prev)||Bt(i,e.prev,e))||ra(i,e)&&Bt(i.prev,i,i.next)>0&&Bt(e.prev,e,e.next)>0)}function Bt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ra(i,e){return i.x===e.x&&i.y===e.y}function cm(i,e,t,n){let s=Ic(Bt(i,e,t)),r=Ic(Bt(i,e,n)),a=Ic(Bt(t,n,i)),o=Ic(Bt(t,n,e));return!!(s!==r&&a!==o||s===0&&Pc(i,t,e)||r===0&&Pc(i,n,e)||a===0&&Pc(t,i,n)||o===0&&Pc(t,e,n))}function Pc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ic(i){return i>0?1:i<0?-1:0}function pb(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&cm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function mo(i,e){return Bt(i.prev,i,i.next)<0?Bt(i,e,i.next)>=0&&Bt(i,i.prev,e)>=0:Bt(i,e,i.prev)<0||Bt(i,i.next,e)<0}function mb(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function lm(i,e){let t=Mu(i.i,i.x,i.y),n=Mu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function up(i,e,t,n){let s=Mu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function go(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Mu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function gb(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Su=class{static triangulate(e,t,n=2){return eb(e,t,n)}},Ni=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];fp(e),dp(n,e);let a=e.length;t.forEach(fp);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,dp(n,t[c]);let o=Su.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function fp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function dp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var fr=class i extends gt{constructor(e=new _i([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new $e(s,3)),this.setAttribute("uv",new $e(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:bb,_,g=!1,y,w,E,M;if(m){_=m.getSpacedPoints(h),g=!0,f=!1;let X=m.isCatmullRomCurve3?m.closed:!1;y=m.computeFrenetFrames(h,X),w=new D,E=new D,M=new D}f||(p=0,d=0,x=0,v=0);let T=o.extractPoints(l),S=T.shape,C=T.holes;if(!Ni.isClockWise(S)){S=S.reverse();for(let X=0,ie=C.length;X<ie;X++){let ee=C[X];Ni.isClockWise(ee)&&(C[X]=ee.reverse())}}function F(X){let ee=10000000000000001e-36,oe=X[0];for(let ue=1;ue<=X.length;ue++){let Pe=ue%X.length,be=X[Pe],Se=be.x-oe.x,Fe=be.y-oe.y,U=Se*Se+Fe*Fe,ot=Math.max(Math.abs(be.x),Math.abs(be.y),Math.abs(oe.x),Math.abs(oe.y)),et=ee*ot*ot;if(U<=et){X.splice(Pe,1),ue--;continue}oe=be}}F(S),C.forEach(F);let B=C.length,L=S;for(let X=0;X<B;X++){let ie=C[X];S=S.concat(ie)}function k(X,ie,ee){return ie||Ke("ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(ie,ee)}let O=S.length;function V(X,ie,ee){let oe,ue,Pe,be=X.x-ie.x,Se=X.y-ie.y,Fe=ee.x-X.x,U=ee.y-X.y,ot=be*be+Se*Se,et=be*U-Se*Fe;if(Math.abs(et)>Number.EPSILON){let I=Math.sqrt(ot),A=Math.sqrt(Fe*Fe+U*U),H=ie.x-Se/I,J=ie.y+be/I,se=ee.x-U/A,j=ee.y+Fe/A,he=((se-H)*U-(j-J)*Fe)/(be*U-Se*Fe);oe=H+be*he-X.x,ue=J+Se*he-X.y;let Z=oe*oe+ue*ue;if(Z<=2)return new de(oe,ue);Pe=Math.sqrt(Z/2)}else{let I=!1;be>Number.EPSILON?Fe>Number.EPSILON&&(I=!0):be<-Number.EPSILON?Fe<-Number.EPSILON&&(I=!0):Math.sign(Se)===Math.sign(U)&&(I=!0),I?(oe=-Se,ue=be,Pe=Math.sqrt(ot)):(oe=be,ue=Se,Pe=Math.sqrt(ot/2))}return new de(oe/Pe,ue/Pe)}let N=[];for(let X=0,ie=L.length,ee=ie-1,oe=X+1;X<ie;X++,ee++,oe++)ee===ie&&(ee=0),oe===ie&&(oe=0),N[X]=V(L[X],L[ee],L[oe]);let K=[],W,ae=N.concat();for(let X=0,ie=B;X<ie;X++){let ee=C[X];W=[];for(let oe=0,ue=ee.length,Pe=ue-1,be=oe+1;oe<ue;oe++,Pe++,be++)Pe===ue&&(Pe=0),be===ue&&(be=0),W[oe]=V(ee[oe],ee[Pe],ee[be]);K.push(W),ae=ae.concat(W)}let me;if(p===0)me=Ni.triangulateShape(L,C);else{let X=[],ie=[];for(let ee=0;ee<p;ee++){let oe=ee/p,ue=d*Math.cos(oe*Math.PI/2),Pe=x*Math.sin(oe*Math.PI/2)+v;for(let be=0,Se=L.length;be<Se;be++){let Fe=k(L[be],N[be],Pe);Te(Fe.x,Fe.y,-ue),oe===0&&X.push(Fe)}for(let be=0,Se=B;be<Se;be++){let Fe=C[be];W=K[be];let U=[];for(let ot=0,et=Fe.length;ot<et;ot++){let I=k(Fe[ot],W[ot],Pe);Te(I.x,I.y,-ue),oe===0&&U.push(I)}oe===0&&ie.push(U)}}me=Ni.triangulateShape(X,ie)}let _e=me.length,Ie=x+v;for(let X=0;X<O;X++){let ie=f?k(S[X],ae[X],Ie):S[X];g?(E.copy(y.normals[0]).multiplyScalar(ie.x),w.copy(y.binormals[0]).multiplyScalar(ie.y),M.copy(_[0]).add(E).add(w),Te(M.x,M.y,M.z)):Te(ie.x,ie.y,0)}for(let X=1;X<=h;X++)for(let ie=0;ie<O;ie++){let ee=f?k(S[ie],ae[ie],Ie):S[ie];g?(E.copy(y.normals[X]).multiplyScalar(ee.x),w.copy(y.binormals[X]).multiplyScalar(ee.y),M.copy(_[X]).add(E).add(w),Te(M.x,M.y,M.z)):Te(ee.x,ee.y,u/h*X)}for(let X=p-1;X>=0;X--){let ie=X/p,ee=d*Math.cos(ie*Math.PI/2),oe=x*Math.sin(ie*Math.PI/2)+v;for(let ue=0,Pe=L.length;ue<Pe;ue++){let be=k(L[ue],N[ue],oe);Te(be.x,be.y,u+ee)}for(let ue=0,Pe=C.length;ue<Pe;ue++){let be=C[ue];W=K[ue];for(let Se=0,Fe=be.length;Se<Fe;Se++){let U=k(be[Se],W[Se],oe);g?Te(U.x,U.y+_[h-1].y,_[h-1].x+ee):Te(U.x,U.y,u+ee)}}}q(),pe();function q(){let X=s.length/3;if(f){let ie=0,ee=O*ie;for(let oe=0;oe<_e;oe++){let ue=me[oe];Ge(ue[2]+ee,ue[1]+ee,ue[0]+ee)}ie=h+p*2,ee=O*ie;for(let oe=0;oe<_e;oe++){let ue=me[oe];Ge(ue[0]+ee,ue[1]+ee,ue[2]+ee)}}else{for(let ie=0;ie<_e;ie++){let ee=me[ie];Ge(ee[2],ee[1],ee[0])}for(let ie=0;ie<_e;ie++){let ee=me[ie];Ge(ee[0]+O*h,ee[1]+O*h,ee[2]+O*h)}}n.addGroup(X,s.length/3-X,0)}function pe(){let X=s.length/3,ie=0;ce(L,ie),ie+=L.length;for(let ee=0,oe=C.length;ee<oe;ee++){let ue=C[ee];ce(ue,ie),ie+=ue.length}n.addGroup(X,s.length/3-X,1)}function ce(X,ie){let ee=X.length;for(;--ee>=0;){let oe=ee,ue=ee-1;ue<0&&(ue=X.length-1);for(let Pe=0,be=h+p*2;Pe<be;Pe++){let Se=O*Pe,Fe=O*(Pe+1),U=ie+oe+Se,ot=ie+ue+Se,et=ie+ue+Fe,I=ie+oe+Fe;Ce(U,ot,et,I)}}}function Te(X,ie,ee){c.push(X),c.push(ie),c.push(ee)}function Ge(X,ie,ee){Ye(X),Ye(ie),Ye(ee);let oe=s.length/3,ue=b.generateTopUV(n,s,oe-3,oe-2,oe-1);re(ue[0]),re(ue[1]),re(ue[2])}function Ce(X,ie,ee,oe){Ye(X),Ye(ie),Ye(oe),Ye(ie),Ye(ee),Ye(oe);let ue=s.length/3,Pe=b.generateSideWallUV(n,s,ue-6,ue-3,ue-2,ue-1);re(Pe[0]),re(Pe[1]),re(Pe[3]),re(Pe[1]),re(Pe[2]),re(Pe[3])}function Ye(X){s.push(c[X*3+0]),s.push(c[X*3+1]),s.push(c[X*3+2])}function re(X){r.push(X.x),r.push(X.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return xb(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new _u[s.type]().fromJSON(s)),new i(n,e.options)}},bb={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new de(r,a),new de(o,c),new de(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],x=e[s*3+2],v=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new de(a,1-c),new de(l,1-u),new de(f,1-x),new de(v,1-m)]:[new de(o,1-c),new de(h,1-u),new de(d,1-x),new de(p,1-m)]}};function xb(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var bo=class i extends $c{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var zt=class i extends gt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,f=t/c,d=[],x=[],v=[],p=[];for(let m=0;m<h;m++){let b=m*f-a;for(let _=0;_<l;_++){let g=_*u-r;x.push(g,-b,0),v.push(0,0,1),p.push(_/o),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let b=0;b<o;b++){let _=b+l*m,g=b+l*(m+1),y=b+1+l*(m+1),w=b+1+l*m;d.push(_,g,w),d.push(g,y,w)}this.setIndex(d),this.setAttribute("position",new $e(x,3)),this.setAttribute("normal",new $e(v,3)),this.setAttribute("uv",new $e(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},xo=class i extends gt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],u=e,f=(t-e)/s,d=new D,x=new de;for(let v=0;v<=s;v++){for(let p=0;p<=n;p++){let m=r+p/n*a;d.x=u*Math.cos(m),d.y=u*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),x.x=(d.x/t+1)/2,x.y=(d.y/t+1)/2,h.push(x.x,x.y)}u+=f}for(let v=0;v<s;v++){let p=v*(n+1);for(let m=0;m<n;m++){let b=m+p,_=b,g=b+n+1,y=b+n+2,w=b+1;o.push(_,g,w),o.push(g,y,w)}}this.setIndex(o),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(l,3)),this.setAttribute("uv",new $e(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},vo=class i extends gt{constructor(e=new _i([new de(0,.5),new de(-.5,-.5),new de(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new $e(s,3)),this.setAttribute("normal",new $e(r,3)),this.setAttribute("uv",new $e(a,2));function l(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,x=f.holes;Ni.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=x.length;p<m;p++){let b=x[p];Ni.isClockWise(b)===!0&&(x[p]=b.reverse())}let v=Ni.triangulateShape(d,x);for(let p=0,m=x.length;p<m;p++){let b=x[p];d=d.concat(b)}for(let p=0,m=d.length;p<m;p++){let b=d[p];s.push(b.x,b.y,0),r.push(0,0,1),a.push(b.x,b.y)}for(let p=0,m=v.length;p<m;p++){let b=v[p],_=b[0]+u,g=b[1]+u,y=b[2]+u;n.push(_,g,y),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return vb(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function vb(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Cn=class i extends gt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new D,f=new D,d=[],x=[],v=[],p=[];for(let m=0;m<=n;m++){let b=[],_=m/n,g=a+_*o,y=e*Math.cos(g),w=Math.sqrt(e*e-y*y),E=0;m===0&&a===0?E=.5/t:m===n&&c===Math.PI&&(E=-.5/t);for(let M=0;M<=t;M++){let T=M/t,S=s+T*r;u.x=-w*Math.cos(S),u.y=y,u.z=w*Math.sin(S),x.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),p.push(T+E,1-_),b.push(l++)}h.push(b)}for(let m=0;m<n;m++)for(let b=0;b<t;b++){let _=h[m][b+1],g=h[m][b],y=h[m+1][b],w=h[m+1][b+1];(m!==0||a>0)&&d.push(_,g,w),(m!==n-1||c<Math.PI)&&d.push(g,y,w)}this.setIndex(d),this.setAttribute("position",new $e(x,3)),this.setAttribute("normal",new $e(v,3)),this.setAttribute("uv",new $e(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var An=class i extends gt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],f=new D,d=new D,x=new D;for(let v=0;v<=n;v++){let p=a+v/n*o;for(let m=0;m<=s;m++){let b=m/s*r;d.x=(e+t*Math.cos(p))*Math.cos(b),d.y=(e+t*Math.cos(p))*Math.sin(b),d.z=t*Math.sin(p),l.push(d.x,d.y,d.z),f.x=e*Math.cos(b),f.y=e*Math.sin(b),x.subVectors(d,f).normalize(),h.push(x.x,x.y,x.z),u.push(m/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let p=1;p<=s;p++){let m=(s+1)*v+p-1,b=(s+1)*(v-1)+p-1,_=(s+1)*(v-1)+p,g=(s+1)*v+p;c.push(m,b,g),c.push(b,_,g)}this.setIndex(c),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};function xr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(pp(s))s.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(pp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function En(i){let e={};for(let t=0;t<i.length;t++){let n=xr(i[t]);for(let s in n)e[s]=n[s]}return e}function pp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function _b(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ju(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var hm={clone:xr,merge:En},yb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends Tn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yb,this.fragmentShader=Mb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xr(e.uniforms),this.uniformsGroups=_b(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ke().setHex(s.value);break;case"v2":this.uniforms[n].value=new de().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new mt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new We().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},rl=class extends on{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Xt=class extends Tn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uo,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},kn=class extends Xt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new de(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return rt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var _o=class extends Tn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uo,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=xl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},al=class extends Tn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ol=class extends Tn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Lc(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Sb(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function mp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function wb(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var zi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},cl=class extends zi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mu,endingEnd:mu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case gu:r=e,o=2*t-n;break;case bu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case gu:a=e,c=2*n-t;break;case bu:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,x=(n-t)/(s-t),v=x*x,p=v*x,m=-f*p+2*f*v-f*x,b=(1+f)*p+(-1.5-2*f)*v+(-.5+f)*x+1,_=(-1-d)*p+(1.5+d)*v+.5*x,g=d*p-d*v;for(let y=0;y!==o;++y)r[y]=m*a[h+y]+b*a[l+y]+_*a[c+y]+g*a[u+y];return r}},ll=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},hl=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ul=class extends zi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let x=(n-t)/(s-t),v=1-x;for(let p=0;p!==o;++p)r[p]=a[l+p]*v+a[c+p]*x;return r}let f=o*2,d=e-1;for(let x=0;x!==o;++x){let v=a[l+x],p=a[c+x],m=d*f+x*2,b=u[m],_=u[m+1],g=e*f+x*2,y=h[g],w=h[g+1],E=(n-t)/(s-t),M,T,S,C,P;for(let F=0;F<8;F++){M=E*E,T=M*E,S=1-E,C=S*S,P=C*S;let L=P*t+3*C*E*b+3*S*M*y+T*s-n;if(Math.abs(L)<1e-10)break;let k=3*C*(b-t)+6*S*E*(y-b)+3*M*(s-y);if(Math.abs(k)<1e-10)break;E=E-L/k,E=Math.max(0,Math.min(1,E))}r[x]=P*v+3*C*E*_+3*S*M*w+T*p}return r}},Bn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Lc(t,this.TimeBufferType),this.values=Lc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Lc(e.times,Array),values:Lc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ul(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Qs:t=this.InterpolantFactoryMethodDiscrete;break;case er:t=this.InterpolantFactoryMethodLinear;break;case Nc:t=this.InterpolantFactoryMethodSmooth;break;case pu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ve("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qs;case this.InterpolantFactoryMethodLinear:return er;case this.InterpolantFactoryMethodSmooth:return Nc;case this.InterpolantFactoryMethodBezier:return pu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Ke("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Ke("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&a0(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Ke("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Nc,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,f=u-n,d=u+n;for(let x=0;x!==n;++x){let v=t[u+x];if(v!==t[f+x]||v!==t[d+x]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=er;var cs=class extends Bn{constructor(e,t,n){super(e,t,n)}};cs.prototype.ValueTypeName="bool";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Qs;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var yo=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};yo.prototype.ValueTypeName="color";var ls=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};ls.prototype.ValueTypeName="number";var fl=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)_t.slerpFlat(r,0,a,l-o,a,l,c);return r}},Vi=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new fl(this.times,this.values,this.getValueSize(),e)}};Vi.prototype.ValueTypeName="quaternion";Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends Bn{constructor(e,t,n){super(e,t,n)}};hs.prototype.ValueTypeName="string";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=Qs;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};us.prototype.ValueTypeName="vector";var aa=class{constructor(e="",t=-1,n=[],s=qp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ai(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Ab(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Bn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=Sb(c);c=mp(c,1,h),l=mp(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new ls(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Tb(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ls;case"vector":case"vector2":case"vector3":case"vector4":return us;case"color":return yo;case"quaternion":return Vi;case"bool":case"boolean":return cs;case"string":return hs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Ab(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Tb(i.type);if(i.times===void 0){let t=[],n=[];wb(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Ui={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(gp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!gp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function gp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var dl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],x=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},um=new dl,Gi=class{constructor(e){this.manager=e!==void 0?e:um,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Gi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ns={},wu=class extends Error{constructor(e,t){super(e),this.response=t}},oa=class extends Gi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ui.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ns[e]!==void 0){ns[e].push({onLoad:t,onProgress:n,onError:s});return}ns[e]=[],ns[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ve("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=ns[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,x=d!==0,v=0,p=new ReadableStream({start(m){b();function b(){u.read().then(({done:_,value:g})=>{if(_)m.close();else{v+=g.byteLength;let y=new ProgressEvent("progress",{lengthComputable:x,loaded:v,total:d});for(let w=0,E=h.length;w<E;w++){let M=h[w];M.onProgress&&M.onProgress(y)}m.enqueue(g),b()}},_=>{m.error(_)})}}});return new Response(p)}else throw new wu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(x=>d.decode(x))}}}).then(l=>{Ui.add(`file:${e}`,l);let h=ns[e];delete ns[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=ns[e];if(h===void 0)throw this.manager.itemError(e),l;delete ns[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Xr=new WeakMap,pl=class extends Gi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ui.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Xr.get(a);u===void 0&&(u=[],Xr.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=Zr("img");function c(){h(),t&&t(this);let u=Xr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Xr.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),Ui.remove(`image:${e}`);let f=Xr.get(this)||[];for(let d=0;d<f.length;d++){let x=f[d];x.onError&&x.onError(u)}Xr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ui.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var fs=class extends Gi{constructor(e){super(e)}load(e,t,n,s){let r=new hn,a=new pl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},dr=class extends Nt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},pr=class extends dr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},uu=new We,bp=new D,xp=new D,Mo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ta,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;bp.setFromMatrixPosition(e.matrixWorld),t.position.copy(bp),xp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xp),t.updateMatrixWorld(),uu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uu,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===Jr||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(uu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Dc=new D,Fc=new _t,Di=new D,So=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Dc,Fc,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dc,Fc,Di.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Dc,Fc,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dc,Fc,Di.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Es=new D,vp=new de,_p=new de,$t=class extends So{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(qa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tr*2*Math.atan(Math.tan(qa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Es.x,Es.y).multiplyScalar(-e/Es.z),Es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Es.x,Es.y).multiplyScalar(-e/Es.z)}getViewSize(e,t){return this.getViewBounds(e,vp,_p),t.subVectors(_p,vp)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(qa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Tu=class extends Mo{constructor(){super(new $t(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=tr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},wo=class extends dr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Tu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Au=class extends Mo{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0}},To=class extends dr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Au}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Hi=class extends So{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Eu=class extends Mo{constructor(){super(new Hi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},li=class extends dr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new Eu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ds=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var fu=new WeakMap,Ao=class extends Gi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ve("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ve("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ui.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{fu.has(a)===!0?(s&&s(fu.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){Ui.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e)}).catch(function(l){s&&s(l),fu.set(c,l),Ui.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ui.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var jr=-90,Kr=1,ml=class extends Nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $t(jr,Kr,e,t);s.layers=this.layers,this.add(s);let r=new $t(jr,Kr,e,t);r.layers=this.layers,this.add(r);let a=new $t(jr,Kr,e,t);a.layers=this.layers,this.add(a);let o=new $t(jr,Kr,e,t);o.layers=this.layers,this.add(o);let c=new $t(jr,Kr,e,t);c.layers=this.layers,this.add(c);let l=new $t(jr,Kr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===xi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},gl=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Zu="\\[\\]\\.:\\/",Eb=new RegExp("["+Zu+"]","g"),$u="[^"+Zu+"]",Rb="[^"+Zu.replace("\\.","")+"]",Cb=/((?:WC+[\/:])*)/.source.replace("WC",$u),Pb=/(WCOD+)?/.source.replace("WCOD",Rb),Ib=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$u),Lb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$u),Db=new RegExp("^"+Cb+Pb+Ib+Lb+"$"),Fb=["material","materials","bones","map"],Ru=class{constructor(e,t,n){let s=n||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Eb,"")}static parseTrackName(e){let t=Db.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Fb.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Ke("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=Ru;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var BM=new Float32Array(1);var rf=class rf{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};rf.prototype.isMatrix2=!0;var Cu=rf;function Qu(i,e,t,n){let s=Nb(n);switch(t){case Wu:return i*e;case wl:return i*e/s.components*s.byteLength;case Tl:return i*e/s.components*s.byteLength;case Ns:return i*e*2/s.components*s.byteLength;case Al:return i*e*2/s.components*s.byteLength;case qu:return i*e*3/s.components*s.byteLength;case Pn:return i*e*4/s.components*s.byteLength;case El:return i*e*4/s.components*s.byteLength;case Co:case Po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Io:case Lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cl:case Il:return Math.max(i,16)*Math.max(e,8)/4;case Rl:case Pl:return Math.max(i,8)*Math.max(e,8)/2;case Ll:case Dl:case Nl:case Ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fl:case Do:case Ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case zl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Hl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ql:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case jl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Jl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Zl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case $l:case Ql:case eh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case th:case nh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Fo:case ih:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Nb(i){switch(i){case zn:case zu:return{byteLength:1,components:1};case ua:case Vu:case Vn:return{byteLength:2,components:1};case Ml:case Sl:return{byteLength:2,components:4};case Mi:case yl:case ei:return{byteLength:4,components:1};case Gu:case Hu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"185"}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="185");function Fm(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Bb(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,x)=>d.start-x.start);let f=0;for(let d=1;d<u.length;d++){let x=u[f],v=u[d];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,x=u.length;d<x;d++){let v=u[d];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var zb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vb=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Gb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xb=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,jb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kb=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Yb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$b=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Qb=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ex=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,tx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ix=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,lx=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,hx=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,ux=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,fx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,px=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gx="gl_FragColor = linearToOutputTexel( gl_FragColor );",bx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,vx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,_x=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,yx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Sx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ax=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ex=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Rx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Px=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ix=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Lx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Dx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ux=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ox=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,kx=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Bx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,zx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Vx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gx=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Hx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Jx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$x=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ev=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,iv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,rv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,av=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ov=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lv=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,hv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,uv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mv=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,gv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_v=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Sv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,wv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Tv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Av=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ev=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Rv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cv=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Pv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Iv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fv=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Nv=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,kv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Bv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,jv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Kv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Yv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$v=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Qv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,e_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,t_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,n_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,i_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,s_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,r_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,a_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,o_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,c_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,l_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,h_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,u_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,f_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,d_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,p_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,m_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,g_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,b_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,x_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,v_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,it={alphahash_fragment:zb,alphahash_pars_fragment:Vb,alphamap_fragment:Gb,alphamap_pars_fragment:Hb,alphatest_fragment:Wb,alphatest_pars_fragment:qb,aomap_fragment:Xb,aomap_pars_fragment:jb,batching_pars_vertex:Kb,batching_vertex:Yb,begin_vertex:Jb,beginnormal_vertex:Zb,bsdfs:$b,iridescence_fragment:Qb,bumpmap_pars_fragment:ex,clipping_planes_fragment:tx,clipping_planes_pars_fragment:nx,clipping_planes_pars_vertex:ix,clipping_planes_vertex:sx,color_fragment:rx,color_pars_fragment:ax,color_pars_vertex:ox,color_vertex:cx,common:lx,cube_uv_reflection_fragment:hx,defaultnormal_vertex:ux,displacementmap_pars_vertex:fx,displacementmap_vertex:dx,emissivemap_fragment:px,emissivemap_pars_fragment:mx,colorspace_fragment:gx,colorspace_pars_fragment:bx,envmap_fragment:xx,envmap_common_pars_fragment:vx,envmap_pars_fragment:_x,envmap_pars_vertex:yx,envmap_physical_pars_fragment:Lx,envmap_vertex:Mx,fog_vertex:Sx,fog_pars_vertex:wx,fog_fragment:Tx,fog_pars_fragment:Ax,gradientmap_pars_fragment:Ex,lightmap_pars_fragment:Rx,lights_lambert_fragment:Cx,lights_lambert_pars_fragment:Px,lights_pars_begin:Ix,lights_toon_fragment:Dx,lights_toon_pars_fragment:Fx,lights_phong_fragment:Nx,lights_phong_pars_fragment:Ux,lights_physical_fragment:Ox,lights_physical_pars_fragment:kx,lights_fragment_begin:Bx,lights_fragment_maps:zx,lights_fragment_end:Vx,lightprobes_pars_fragment:Gx,logdepthbuf_fragment:Hx,logdepthbuf_pars_fragment:Wx,logdepthbuf_pars_vertex:qx,logdepthbuf_vertex:Xx,map_fragment:jx,map_pars_fragment:Kx,map_particle_fragment:Yx,map_particle_pars_fragment:Jx,metalnessmap_fragment:Zx,metalnessmap_pars_fragment:$x,morphinstance_vertex:Qx,morphcolor_vertex:ev,morphnormal_vertex:tv,morphtarget_pars_vertex:nv,morphtarget_vertex:iv,normal_fragment_begin:sv,normal_fragment_maps:rv,normal_pars_fragment:av,normal_pars_vertex:ov,normal_vertex:cv,normalmap_pars_fragment:lv,clearcoat_normal_fragment_begin:hv,clearcoat_normal_fragment_maps:uv,clearcoat_pars_fragment:fv,iridescence_pars_fragment:dv,opaque_fragment:pv,packing:mv,premultiplied_alpha_fragment:gv,project_vertex:bv,dithering_fragment:xv,dithering_pars_fragment:vv,roughnessmap_fragment:_v,roughnessmap_pars_fragment:yv,shadowmap_pars_fragment:Mv,shadowmap_pars_vertex:Sv,shadowmap_vertex:wv,shadowmask_pars_fragment:Tv,skinbase_vertex:Av,skinning_pars_vertex:Ev,skinning_vertex:Rv,skinnormal_vertex:Cv,specularmap_fragment:Pv,specularmap_pars_fragment:Iv,tonemapping_fragment:Lv,tonemapping_pars_fragment:Dv,transmission_fragment:Fv,transmission_pars_fragment:Nv,uv_pars_fragment:Uv,uv_pars_vertex:Ov,uv_vertex:kv,worldpos_vertex:Bv,background_vert:zv,background_frag:Vv,backgroundCube_vert:Gv,backgroundCube_frag:Hv,cube_vert:Wv,cube_frag:qv,depth_vert:Xv,depth_frag:jv,distance_vert:Kv,distance_frag:Yv,equirect_vert:Jv,equirect_frag:Zv,linedashed_vert:$v,linedashed_frag:Qv,meshbasic_vert:e_,meshbasic_frag:t_,meshlambert_vert:n_,meshlambert_frag:i_,meshmatcap_vert:s_,meshmatcap_frag:r_,meshnormal_vert:a_,meshnormal_frag:o_,meshphong_vert:c_,meshphong_frag:l_,meshphysical_vert:h_,meshphysical_frag:u_,meshtoon_vert:f_,meshtoon_frag:d_,points_vert:p_,points_frag:m_,shadow_vert:g_,shadow_frag:b_,sprite_vert:x_,sprite_frag:v_},we={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new D},probesMax:{value:new D},probesResolution:{value:new D}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},ji={basic:{uniforms:En([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:En([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:En([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:En([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:En([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new ke(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:En([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:En([we.points,we.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:En([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:En([we.common,we.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:En([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:En([we.sprite,we.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:En([we.common,we.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:En([we.lights,we.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};ji.physical={uniforms:En([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var ah={r:0,b:0,g:0},__=new We,Nm=new Qe;Nm.set(-1,0,0,0,1,0,0,0,1);function y_(i,e,t,n,s,r){let a=new ke(0),o=s===!0?0:1,c,l,h=null,u=0,f=null;function d(b){let _=b.isScene===!0?b.background:null;if(_&&_.isTexture){let g=b.backgroundBlurriness>0;_=e.get(_,g)}return _}function x(b){let _=!1,g=d(b);g===null?p(a,o):g&&g.isColor&&(p(g,1),_=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(b,_){let g=d(_);g&&(g.isCubeTexture||g.mapping===Ro)?(l===void 0&&(l=new yt(new Zn(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:xr(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(y,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=g,l.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(__.makeRotationFromEuler(_.backgroundRotation)).transpose(),g.isCubeTexture&&g.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Nm),l.material.toneMapped=ct.getTransfer(g.colorSpace)!==vt,(h!==g||u!==g.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,u=g.version,f=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new yt(new zt(2,2),new on({name:"BackgroundMaterial",uniforms:xr(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ct.getTransfer(g.colorSpace)!==vt,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||u!==g.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,u=g.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,_){b.getRGB(ah,Ju(i)),t.buffers.color.setClear(ah.r,ah.g,ah.b,_,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),o=_,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,p(a,o)},render:x,addToRenderList:v,dispose:m}}function M_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(C,P,F,B,L){let k=!1,O=u(C,B,F,P);r!==O&&(r=O,l(r.object)),k=d(C,B,F,L),k&&x(C,B,F,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,g(C,P,F,B),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function c(){return i.createVertexArray()}function l(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function u(C,P,F,B){let L=B.wireframe===!0,k=n[P.id];k===void 0&&(k={},n[P.id]=k);let O=C.isInstancedMesh===!0?C.id:0,V=k[O];V===void 0&&(V={},k[O]=V);let N=V[F.id];N===void 0&&(N={},V[F.id]=N);let K=N[L];return K===void 0&&(K=f(c()),N[L]=K),K}function f(C){let P=[],F=[],B=[];for(let L=0;L<t;L++)P[L]=0,F[L]=0,B[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:B,object:C,attributes:{},index:null}}function d(C,P,F,B){let L=r.attributes,k=P.attributes,O=0,V=F.getAttributes();for(let N in V)if(V[N].location>=0){let W=L[N],ae=k[N];if(ae===void 0&&(N==="instanceMatrix"&&C.instanceMatrix&&(ae=C.instanceMatrix),N==="instanceColor"&&C.instanceColor&&(ae=C.instanceColor)),W===void 0||W.attribute!==ae||ae&&W.data!==ae.data)return!0;O++}return r.attributesNum!==O||r.index!==B}function x(C,P,F,B){let L={},k=P.attributes,O=0,V=F.getAttributes();for(let N in V)if(V[N].location>=0){let W=k[N];W===void 0&&(N==="instanceMatrix"&&C.instanceMatrix&&(W=C.instanceMatrix),N==="instanceColor"&&C.instanceColor&&(W=C.instanceColor));let ae={};ae.attribute=W,W&&W.data&&(ae.data=W.data),L[N]=ae,O++}r.attributes=L,r.attributesNum=O,r.index=B}function v(){let C=r.newAttributes;for(let P=0,F=C.length;P<F;P++)C[P]=0}function p(C){m(C,0)}function m(C,P){let F=r.newAttributes,B=r.enabledAttributes,L=r.attributeDivisors;F[C]=1,B[C]===0&&(i.enableVertexAttribArray(C),B[C]=1),L[C]!==P&&(i.vertexAttribDivisor(C,P),L[C]=P)}function b(){let C=r.newAttributes,P=r.enabledAttributes;for(let F=0,B=P.length;F<B;F++)P[F]!==C[F]&&(i.disableVertexAttribArray(F),P[F]=0)}function _(C,P,F,B,L,k,O){O===!0?i.vertexAttribIPointer(C,P,F,L,k):i.vertexAttribPointer(C,P,F,B,L,k)}function g(C,P,F,B){v();let L=B.attributes,k=F.getAttributes(),O=P.defaultAttributeValues;for(let V in k){let N=k[V];if(N.location>=0){let K=L[V];if(K===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(K=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(K=C.instanceColor)),K!==void 0){let W=K.normalized,ae=K.itemSize,me=e.get(K);if(me===void 0)continue;let _e=me.buffer,Ie=me.type,q=me.bytesPerElement,pe=Ie===i.INT||Ie===i.UNSIGNED_INT||K.gpuType===yl;if(K.isInterleavedBufferAttribute){let ce=K.data,Te=ce.stride,Ge=K.offset;if(ce.isInstancedInterleavedBuffer){for(let Ce=0;Ce<N.locationSize;Ce++)m(N.location+Ce,ce.meshPerAttribute);C.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Ce=0;Ce<N.locationSize;Ce++)p(N.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let Ce=0;Ce<N.locationSize;Ce++)_(N.location+Ce,ae/N.locationSize,Ie,W,Te*q,(Ge+ae/N.locationSize*Ce)*q,pe)}else{if(K.isInstancedBufferAttribute){for(let ce=0;ce<N.locationSize;ce++)m(N.location+ce,K.meshPerAttribute);C.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ce=0;ce<N.locationSize;ce++)p(N.location+ce);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let ce=0;ce<N.locationSize;ce++)_(N.location+ce,ae/N.locationSize,Ie,W,ae*q,ae/N.locationSize*ce*q,pe)}}else if(O!==void 0){let W=O[V];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(N.location,W);break;case 3:i.vertexAttrib3fv(N.location,W);break;case 4:i.vertexAttrib4fv(N.location,W);break;default:i.vertexAttrib1fv(N.location,W)}}}}b()}function y(){T();for(let C in n){let P=n[C];for(let F in P){let B=P[F];for(let L in B){let k=B[L];for(let O in k)h(k[O].object),delete k[O];delete B[L]}}delete n[C]}}function w(C){if(n[C.id]===void 0)return;let P=n[C.id];for(let F in P){let B=P[F];for(let L in B){let k=B[L];for(let O in k)h(k[O].object),delete k[O];delete B[L]}}delete n[C.id]}function E(C){for(let P in n){let F=n[P];for(let B in F){let L=F[B];if(L[C.id]===void 0)continue;let k=L[C.id];for(let O in k)h(k[O].object),delete k[O];delete L[C.id]}}}function M(C){for(let P in n){let F=n[P],B=C.isInstancedMesh===!0?C.id:0,L=F[B];if(L!==void 0){for(let k in L){let O=L[k];for(let V in O)h(O[V].object),delete O[V];delete L[k]}delete F[B],Object.keys(F).length===0&&delete n[P]}}}function T(){S(),a=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:S,dispose:y,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:p,disableUnusedAttributes:b}}function S_(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function w_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==Pn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let M=E===Vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==zn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==ei&&!M)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Ve("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&f===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:g,maxSamples:y,samples:w}}function T_(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Fi,o=new Qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let x=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||x===null||x.length===0||r&&!p)r?h(null):l();else{let b=r?0:n,_=b*4,g=m.clippingState||null;c.value=g,g=h(x,f,_,d);for(let y=0;y!==_;++y)g[y]=t[y];m.clippingState=g,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,x){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=c.value,x!==!0||p===null){let m=d+v*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(p===null||p.length<m)&&(p=new Float32Array(m));for(let _=0,g=d;_!==v;++_,g+=4)a.copy(u[_]).applyMatrix4(b,o),a.normal.toArray(p,g),p[g+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}var Us=4,fm=[.125,.215,.35,.446,.526,.582],vr=20,A_=256,ko=new Hi,dm=new ke,af=null,of=0,cf=0,lf=!1,E_=new D,ch=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=E_}=r;af=this._renderer.getRenderTarget(),of=this._renderer.getActiveCubeFace(),cf=this._renderer.getActiveMipmapLevel(),lf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(af,of,cf),this._renderer.xr.enabled=lf,e.scissorTest=!1,ma(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ds||e.mapping===gr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),af=this._renderer.getRenderTarget(),of=this._renderer.getActiveCubeFace(),cf=this._renderer.getActiveMipmapLevel(),lf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ft,minFilter:Ft,generateMipmaps:!1,type:Vn,format:Pn,colorSpace:vn,depthBuffer:!1},s=pm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pm(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=R_(r)),this._blurMaterial=P_(r,e,t),this._ggxMaterial=C_(r,e,t)}return s}_compileMaterial(e){let t=new yt(new gt,e);this._renderer.compile(t,ko)}_sceneToCubeUV(e,t,n,s,r){let c=new $t(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(dm),u.toneMapping=Qn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new yt(new Zn,new bt({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1})));let v=this._backgroundBox,p=v.material,m=!1,b=e.background;b?b.isColor&&(p.color.copy(b),e.background=null,m=!0):(p.color.copy(dm),m=!0);for(let _=0;_<6;_++){let g=_%3;g===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[_],r.y,r.z)):g===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[_]));let y=this._cubeSize;ma(s,g*y,_>2?y:0,y,y),u.setRenderTarget(s),m&&u.render(v,c),u.render(e,c)}u.toneMapping=d,u.autoClear=f,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ds||e.mapping===gr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mm());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;ma(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,ko)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let c=a.uniforms,l=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(l*l-h*h),f=0+l*1.25,d=u*f,{_lodMax:x}=this,v=this._sizeLods[n],p=3*v*(n>x-Us?n-x+Us:0),m=4*(this._cubeSize-v);c.envMap.value=e.texture,c.roughness.value=d,c.mipInt.value=x-t,ma(r,p,m,3*v,2*v),s.setRenderTarget(r),s.render(o,ko),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=x-n,ma(e,p,m,3*v,2*v),s.setRenderTarget(e),s.render(o,ko)}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Ke("blur direction must be either latitudinal or longitudinal!");let h=3,u=this._lodMeshes[s];u.material=l;let f=l.uniforms,d=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*vr-1),v=r/x,p=isFinite(r)?1+Math.floor(h*v):vr;p>vr&&Ve(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${vr}`);let m=[],b=0;for(let E=0;E<vr;++E){let M=E/v,T=Math.exp(-M*M/2);m.push(T),E===0?b+=T:E<p&&(b+=2*T)}for(let E=0;E<m.length;E++)m[E]=m[E]/b;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:_}=this;f.dTheta.value=x,f.mipInt.value=_-n;let g=this._sizeLods[s],y=3*g*(s>_-Us?s-_+Us:0),w=4*(this._cubeSize-g);ma(t,y,w,3*g,2*g),c.setRenderTarget(t),c.render(u,ko)}};function R_(i){let e=[],t=[],n=[],s=i,r=i-Us+1+fm.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Us?c=fm[a-i+Us-1]:a===0&&(c=0),t.push(c);let l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,x=6,v=3,p=2,m=1,b=new Float32Array(v*x*d),_=new Float32Array(p*x*d),g=new Float32Array(m*x*d);for(let w=0;w<d;w++){let E=w%3*2/3-1,M=w>2?0:-1,T=[E,M,0,E+2/3,M,0,E+2/3,M+1,0,E,M,0,E+2/3,M+1,0,E,M+1,0];b.set(T,v*x*w),_.set(f,p*x*w);let S=[w,w,w,w,w,w];g.set(S,m*x*w)}let y=new gt;y.setAttribute("position",new Dt(b,v)),y.setAttribute("uv",new Dt(_,p)),y.setAttribute("faceIndex",new Dt(g,m)),n.push(new yt(y,null)),s>Us&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function pm(i,e,t){let n=new wn(i,e,t);return n.texture.mapping=Ro,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ma(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function C_(i,e,t){return new on({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:A_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:uh(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function P_(i,e,t){let n=new Float32Array(vr),s=new D(0,1,0);return new on({name:"SphericalGaussianBlur",defines:{n:vr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function mm(){return new on({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function gm(){return new on({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function uh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}var lh=class extends wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ro(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Zn(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:Wi});r.uniforms.tEquirect.value=t;let a=new yt(s,r),o=t.minFilter;return t.minFilter===yi&&(t.minFilter=Ft),new ml(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};function I_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===la||d===vl)if(e.has(f)){let x=e.get(f).texture;return o(x,f.mapping)}else{let x=f.image;if(x&&x.height>0){let v=new lh(x.height);return v.fromEquirectangularTexture(i,f),e.set(f,v),f.addEventListener("dispose",l),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture){let d=f.mapping,x=d===la||d===vl,v=d===Ds||d===gr;if(x||v){let p=t.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new ch(i)),p=x?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let b=f.image;return x&&b&&b.height>0||v&&b&&c(b)?(n===null&&(n=new ch(i)),p=x?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function o(f,d){return d===la?f.mapping=Ds:d===vl&&(f.mapping=gr),f}function c(f){let d=0,x=6;for(let v=0;v<x;v++)f[v]!==void 0&&d++;return d===x}function l(f){let d=f.target;d.removeEventListener("dispose",l);let x=e.get(d);x!==void 0&&(e.delete(d),x.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let x=t.get(d);x!==void 0&&(t.delete(d),x.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function L_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Js("WebGLRenderer: "+n+" extension not supported."),s}}}function D_(i,e,t,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let x in f.attributes)e.remove(f.attributes[x]);f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,x=u.attributes.position,v=0;if(x===void 0)return;if(d!==null){let b=d.array;v=d.version;for(let _=0,g=b.length;_<g;_+=3){let y=b[_+0],w=b[_+1],E=b[_+2];f.push(y,w,w,E,E,y)}}else{let b=x.array;v=x.version;for(let _=0,g=b.length/3-1;_<g;_+=3){let y=_+0,w=_+1,E=_+2;f.push(y,w,w,E,E,y)}}let p=new(x.count>=65535?no:to)(f,1);p.version=v;let m=r.get(u);m&&e.remove(m),r.set(u,p)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function F_(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*a),t.update(f,n,1)}function l(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let v=0;for(let p=0;p<d;p++)v+=f[p];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function N_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ke("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function U_(i,e,t){let n=new WeakMap,s=new mt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let T=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],_=0;d===!0&&(_=1),x===!0&&(_=2),v===!0&&(_=3);let g=o.attributes.position.count*_,y=1;g>e.maxTextureSize&&(y=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let w=new Float32Array(g*y*4*u),E=new Za(w,g,y,u);E.type=ei,E.needsUpdate=!0;let M=_*4;for(let S=0;S<u;S++){let C=p[S],P=m[S],F=b[S],B=g*y*4*S;for(let L=0;L<C.count;L++){let k=L*M;d===!0&&(s.fromBufferAttribute(C,L),w[B+k+0]=s.x,w[B+k+1]=s.y,w[B+k+2]=s.z,w[B+k+3]=0),x===!0&&(s.fromBufferAttribute(P,L),w[B+k+4]=s.x,w[B+k+5]=s.y,w[B+k+6]=s.z,w[B+k+7]=0),v===!0&&(s.fromBufferAttribute(F,L),w[B+k+8]=s.x,w[B+k+9]=s.y,w[B+k+10]=s.z,w[B+k+11]=F.itemSize===4?s.w:1)}}f={count:u,texture:E,size:new de(g,y)},n.set(o,f),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let x=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function O_(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var k_={[Du]:"LINEAR_TONE_MAPPING",[Fu]:"REINHARD_TONE_MAPPING",[Nu]:"CINEON_TONE_MAPPING",[Uu]:"ACES_FILMIC_TONE_MAPPING",[Ou]:"AGX_TONE_MAPPING",[ku]:"NEUTRAL_TONE_MAPPING",[Eo]:"CUSTOM_TONE_MAPPING"};function B_(i,e,t,n,s,r){let a=new wn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,depthTexture:s?new os(e,t):void 0}),o=new wn(e,t,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),c=new gt;c.setAttribute("position",new $e([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new $e([0,2,0,0,2,0],2));let l=new rl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new yt(c,l),u=new Hi(-1,1,1,-1,0,1),f=null,d=null,x=!1,v,p=null,m=[],b=!1;this.setSize=function(_,g){a.setSize(_,g),o.setSize(_,g);for(let y=0;y<m.length;y++){let w=m[y];w.setSize&&w.setSize(_,g)}},this.setEffects=function(_){m=_,b=m.length>0&&m[0].isRenderPass===!0;let g=a.width,y=a.height;for(let w=0;w<m.length;w++){let E=m[w];E.setSize&&E.setSize(g,y)}},this.begin=function(_,g){if(x||_.toneMapping===Qn&&m.length===0)return!1;if(p=g,g!==null){let y=g.width,w=g.height;(a.width!==y||a.height!==w)&&this.setSize(y,w)}return b===!1&&_.setRenderTarget(a),v=_.toneMapping,_.toneMapping=Qn,!0},this.hasRenderPass=function(){return b},this.end=function(_,g){_.toneMapping=v,x=!0;let y=a,w=o;for(let E=0;E<m.length;E++){let M=m[E];if(M.enabled!==!1&&(M.render(_,w,y,g),M.needsSwap!==!1)){let T=y;y=w,w=T}}if(f!==_.outputColorSpace||d!==_.toneMapping){f=_.outputColorSpace,d=_.toneMapping,l.defines={},ct.getTransfer(f)===vt&&(l.defines.SRGB_TRANSFER="");let E=k_[d];E&&(l.defines[E]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=y.texture,_.setRenderTarget(p),_.render(h,u),p=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.depthTexture&&a.depthTexture.dispose(),a.dispose(),o.dispose(),c.dispose(),l.dispose()}}var Um=new hn,ff=new os(1,1),Om=new Za,km=new Kc,Bm=new ro,bm=[],xm=[],vm=new Float32Array(16),_m=new Float32Array(9),ym=new Float32Array(4);function ba(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=bm[s];if(r===void 0&&(r=new Float32Array(s),bm[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function dn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function pn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function fh(i,e){let t=xm[e];t===void 0&&(t=new Int32Array(e),xm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function z_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function V_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2fv(this.addr,e),pn(t,e)}}function G_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dn(t,e))return;i.uniform3fv(this.addr,e),pn(t,e)}}function H_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4fv(this.addr,e),pn(t,e)}}function W_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,n))return;ym.set(n),i.uniformMatrix2fv(this.addr,!1,ym),pn(t,n)}}function q_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,n))return;_m.set(n),i.uniformMatrix3fv(this.addr,!1,_m),pn(t,n)}}function X_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,n))return;vm.set(n),i.uniformMatrix4fv(this.addr,!1,vm),pn(t,n)}}function j_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function K_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2iv(this.addr,e),pn(t,e)}}function Y_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;i.uniform3iv(this.addr,e),pn(t,e)}}function J_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4iv(this.addr,e),pn(t,e)}}function Z_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function $_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2uiv(this.addr,e),pn(t,e)}}function Q_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;i.uniform3uiv(this.addr,e),pn(t,e)}}function ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4uiv(this.addr,e),pn(t,e)}}function ty(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ff.compareFunction=t.isReversedDepthBuffer()?rh:sh,r=ff):r=Um,t.setTexture2D(e||r,s)}function ny(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||km,s)}function iy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Bm,s)}function sy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Om,s)}function ry(i){switch(i){case 5126:return z_;case 35664:return V_;case 35665:return G_;case 35666:return H_;case 35674:return W_;case 35675:return q_;case 35676:return X_;case 5124:case 35670:return j_;case 35667:case 35671:return K_;case 35668:case 35672:return Y_;case 35669:case 35673:return J_;case 5125:return Z_;case 36294:return $_;case 36295:return Q_;case 36296:return ey;case 35678:case 36198:case 36298:case 36306:case 35682:return ty;case 35679:case 36299:case 36307:return ny;case 35680:case 36300:case 36308:case 36293:return iy;case 36289:case 36303:case 36311:case 36292:return sy}}function ay(i,e){i.uniform1fv(this.addr,e)}function oy(i,e){let t=ba(e,this.size,2);i.uniform2fv(this.addr,t)}function cy(i,e){let t=ba(e,this.size,3);i.uniform3fv(this.addr,t)}function ly(i,e){let t=ba(e,this.size,4);i.uniform4fv(this.addr,t)}function hy(i,e){let t=ba(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function uy(i,e){let t=ba(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function fy(i,e){let t=ba(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function dy(i,e){i.uniform1iv(this.addr,e)}function py(i,e){i.uniform2iv(this.addr,e)}function my(i,e){i.uniform3iv(this.addr,e)}function gy(i,e){i.uniform4iv(this.addr,e)}function by(i,e){i.uniform1uiv(this.addr,e)}function xy(i,e){i.uniform2uiv(this.addr,e)}function vy(i,e){i.uniform3uiv(this.addr,e)}function _y(i,e){i.uniform4uiv(this.addr,e)}function yy(i,e,t){let n=this.cache,s=e.length,r=fh(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ff:a=Um;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function My(i,e,t){let n=this.cache,s=e.length,r=fh(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||km,r[a])}function Sy(i,e,t){let n=this.cache,s=e.length,r=fh(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Bm,r[a])}function wy(i,e,t){let n=this.cache,s=e.length,r=fh(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Om,r[a])}function Ty(i){switch(i){case 5126:return ay;case 35664:return oy;case 35665:return cy;case 35666:return ly;case 35674:return hy;case 35675:return uy;case 35676:return fy;case 5124:case 35670:return dy;case 35667:case 35671:return py;case 35668:case 35672:return my;case 35669:case 35673:return gy;case 5125:return by;case 36294:return xy;case 36295:return vy;case 36296:return _y;case 35678:case 36198:case 36298:case 36306:case 35682:return yy;case 35679:case 36299:case 36307:return My;case 35680:case 36300:case 36308:case 36293:return Sy;case 36289:case 36303:case 36311:case 36292:return wy}}var df=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ry(t.type)}},pf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ty(t.type)}},mf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},hf=/(\w+)(\])?(\[|\.)?/g;function Mm(i,e){i.seq.push(e),i.map[e.id]=e}function Ay(i,e,t){let n=i.name,s=n.length;for(hf.lastIndex=0;;){let r=hf.exec(n),a=hf.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Mm(t,l===void 0?new df(o,i,e):new pf(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new mf(o),Mm(t,u)),t=u}}}var ga=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Ay(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Sm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ey=37297,Ry=0;function Cy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var wm=new Qe;function Py(i){ct._getMatrix(wm,ct.workingColorSpace,i);let e=`mat3( ${wm.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case Ya:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Tm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Cy(i.getShaderSource(e),o)}else return r}function Iy(i,e){let t=Py(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var Ly={[Du]:"Linear",[Fu]:"Reinhard",[Nu]:"Cineon",[Uu]:"ACESFilmic",[Ou]:"AgX",[ku]:"Neutral",[Eo]:"Custom"};function Dy(i,e){let t=Ly[e];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var oh=new D;function Fy(){ct.getLuminanceCoefficients(oh);let i=oh.x.toFixed(4),e=oh.y.toFixed(4),t=oh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ny(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zo).join(`
`)}function Uy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Oy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function zo(i){return i!==""}function Am(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Em(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ky=/^[ \t]*#include +<([\w\d./]+)>/gm;function gf(i){return i.replace(ky,zy)}var By=new Map;function zy(i,e){let t=it[e];if(t===void 0){let n=By.get(e);if(n!==void 0)t=it[n],Ve('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return gf(t)}var Vy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rm(i){return i.replace(Vy,Gy)}function Gy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cm(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Hy={[mr]:"SHADOWMAP_TYPE_PCF",[ca]:"SHADOWMAP_TYPE_VSM"};function Wy(i){return Hy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var qy={[Ds]:"ENVMAP_TYPE_CUBE",[gr]:"ENVMAP_TYPE_CUBE",[Ro]:"ENVMAP_TYPE_CUBE_UV"};function Xy(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":qy[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var jy={[gr]:"ENVMAP_MODE_REFRACTION"};function Ky(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":jy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Yy={[xl]:"ENVMAP_BLENDING_MULTIPLY",[Gp]:"ENVMAP_BLENDING_MIX",[Hp]:"ENVMAP_BLENDING_ADD"};function Jy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Yy[i.combine]||"ENVMAP_BLENDING_NONE"}function Zy(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function $y(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Wy(t),l=Xy(t),h=Ky(t),u=Jy(t),f=Zy(t),d=Ny(t),x=Uy(r),v=s.createProgram(),p,m,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(zo).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(zo).join(`
`),m.length>0&&(m+=`
`)):(p=[Cm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zo).join(`
`),m=[Cm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qn?"#define TONE_MAPPING":"",t.toneMapping!==Qn?it.tonemapping_pars_fragment:"",t.toneMapping!==Qn?Dy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,Iy("linearToOutputTexel",t.outputColorSpace),Fy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zo).join(`
`)),a=gf(a),a=Am(a,t),a=Em(a,t),o=gf(o),o=Am(o,t),o=Em(o,t),a=Rm(a),o=Rm(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===ju?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ju?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=b+p+a,g=b+m+o,y=Sm(s,s.VERTEX_SHADER,_),w=Sm(s,s.FRAGMENT_SHADER,g);s.attachShader(v,y),s.attachShader(v,w),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function E(C){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(v)||"",F=s.getShaderInfoLog(y)||"",B=s.getShaderInfoLog(w)||"",L=P.trim(),k=F.trim(),O=B.trim(),V=!0,N=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,y,w);else{let K=Tm(s,y,"vertex"),W=Tm(s,w,"fragment");Ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+K+`
`+W)}else L!==""?Ve("WebGLProgram: Program Info Log:",L):(k===""||O==="")&&(N=!1);N&&(C.diagnostics={runnable:V,programLog:L,vertexShader:{log:k,prefix:p},fragmentShader:{log:O,prefix:m}})}s.deleteShader(y),s.deleteShader(w),M=new ga(s,v),T=Oy(s,v)}let M;this.getUniforms=function(){return M===void 0&&E(this),M};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,Ey)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ry++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=y,this.fragmentShader=w,this}var Qy=0,bf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new xf(e),t.set(e,n)),n}},xf=class{constructor(e){this.id=Qy++,this.code=e,this.usedTimes=0}};function e1(i){return i===Ns||i===Do||i===Fo}function t1(i,e,t,n,s,r){let a=new $a,o=new bf,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,f=n.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function v(M,T,S,C,P,F){let B=C.fog,L=P.geometry,k=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?C.environment:null,O=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,V=e.get(M.envMap||k,O),N=V&&V.mapping===Ro?V.image.height:null,K=d[M.type];M.precision!==null&&(f=n.getMaxPrecision(M.precision),f!==M.precision&&Ve("WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let W=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ae=W!==void 0?W.length:0,me=0;L.morphAttributes.position!==void 0&&(me=1),L.morphAttributes.normal!==void 0&&(me=2),L.morphAttributes.color!==void 0&&(me=3);let _e,Ie,q,pe;if(K){let ze=ji[K];_e=ze.vertexShader,Ie=ze.fragmentShader}else{_e=M.vertexShader,Ie=M.fragmentShader;let ze=o.getVertexShaderStage(M),Wt=o.getFragmentShaderStage(M);o.update(M,ze,Wt),q=ze.id,pe=Wt.id}let ce=i.getRenderTarget(),Te=i.state.buffers.depth.getReversed(),Ge=P.isInstancedMesh===!0,Ce=P.isBatchedMesh===!0,Ye=!!M.map,re=!!M.matcap,X=!!V,ie=!!M.aoMap,ee=!!M.lightMap,oe=!!M.bumpMap&&M.wireframe===!1,ue=!!M.normalMap,Pe=!!M.displacementMap,be=!!M.emissiveMap,Se=!!M.metalnessMap,Fe=!!M.roughnessMap,U=M.anisotropy>0,ot=M.clearcoat>0,et=M.dispersion>0,I=M.iridescence>0,A=M.sheen>0,H=M.transmission>0,J=U&&!!M.anisotropyMap,se=ot&&!!M.clearcoatMap,j=ot&&!!M.clearcoatNormalMap,he=ot&&!!M.clearcoatRoughnessMap,Z=I&&!!M.iridescenceMap,te=I&&!!M.iridescenceThicknessMap,ge=A&&!!M.sheenColorMap,Oe=A&&!!M.sheenRoughnessMap,xe=!!M.specularMap,ve=!!M.specularColorMap,Be=!!M.specularIntensityMap,Je=H&&!!M.transmissionMap,tt=H&&!!M.thicknessMap,z=!!M.gradientMap,ye=!!M.alphaMap,le=M.alphaTest>0,Me=!!M.alphaHash,Re=!!M.extensions,fe=Qn;M.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(fe=i.toneMapping);let qe={shaderID:K,shaderType:M.type,shaderName:M.name,vertexShader:_e,fragmentShader:Ie,defines:M.defines,customVertexShaderID:q,customFragmentShaderID:pe,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Ce,batchingColor:Ce&&P._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&P.instanceColor!==null,instancingMorph:Ge&&P.morphTexture!==null,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Ye,matcap:re,envMap:X,envMapMode:X&&V.mapping,envMapCubeUVHeight:N,aoMap:ie,lightMap:ee,bumpMap:oe,normalMap:ue,displacementMap:Pe,emissiveMap:be,normalMapObjectSpace:ue&&M.normalMapType===jp,normalMapTangentSpace:ue&&M.normalMapType===Uo,packedNormalMap:ue&&M.normalMapType===Uo&&e1(M.normalMap.format),metalnessMap:Se,roughnessMap:Fe,anisotropy:U,anisotropyMap:J,clearcoat:ot,clearcoatMap:se,clearcoatNormalMap:j,clearcoatRoughnessMap:he,dispersion:et,iridescence:I,iridescenceMap:Z,iridescenceThicknessMap:te,sheen:A,sheenColorMap:ge,sheenRoughnessMap:Oe,specularMap:xe,specularColorMap:ve,specularIntensityMap:Be,transmission:H,transmissionMap:Je,thicknessMap:tt,gradientMap:z,opaque:M.transparent===!1&&M.blending===Zs&&M.alphaToCoverage===!1,alphaMap:ye,alphaTest:le,alphaHash:Me,combine:M.combine,mapUv:Ye&&x(M.map.channel),aoMapUv:ie&&x(M.aoMap.channel),lightMapUv:ee&&x(M.lightMap.channel),bumpMapUv:oe&&x(M.bumpMap.channel),normalMapUv:ue&&x(M.normalMap.channel),displacementMapUv:Pe&&x(M.displacementMap.channel),emissiveMapUv:be&&x(M.emissiveMap.channel),metalnessMapUv:Se&&x(M.metalnessMap.channel),roughnessMapUv:Fe&&x(M.roughnessMap.channel),anisotropyMapUv:J&&x(M.anisotropyMap.channel),clearcoatMapUv:se&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:j&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Z&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:te&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&x(M.sheenRoughnessMap.channel),specularMapUv:xe&&x(M.specularMap.channel),specularColorMapUv:ve&&x(M.specularColorMap.channel),specularIntensityMapUv:Be&&x(M.specularIntensityMap.channel),transmissionMapUv:Je&&x(M.transmissionMap.channel),thicknessMapUv:tt&&x(M.thicknessMap.channel),alphaMapUv:ye&&x(M.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ue||U),vertexNormals:!!L.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!L.attributes.uv&&(Ye||ye),fog:!!B,useFog:M.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||L.attributes.normal===void 0&&ue===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Te,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:me,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:F.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&S.length>0,shadowMapType:i.shadowMap.type,toneMapping:fe,decodeVideoTexture:Ye&&M.map.isVideoTexture===!0&&ct.getTransfer(M.map.colorSpace)===vt,decodeVideoTextureEmissive:be&&M.emissiveMap.isVideoTexture===!0&&ct.getTransfer(M.emissiveMap.colorSpace)===vt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===en,flipSided:M.side===fn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Re&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&M.extensions.multiDraw===!0||Ce)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return qe.vertexUv1s=c.has(1),qe.vertexUv2s=c.has(2),qe.vertexUv3s=c.has(3),c.clear(),qe}function p(M){let T=[];if(M.shaderID?T.push(M.shaderID):(T.push(M.customVertexShaderID),T.push(M.customFragmentShaderID)),M.defines!==void 0)for(let S in M.defines)T.push(S),T.push(M.defines[S]);return M.isRawShaderMaterial===!1&&(m(T,M),b(T,M),T.push(i.outputColorSpace)),T.push(M.customProgramCacheKey),T.join()}function m(M,T){M.push(T.precision),M.push(T.outputColorSpace),M.push(T.envMapMode),M.push(T.envMapCubeUVHeight),M.push(T.mapUv),M.push(T.alphaMapUv),M.push(T.lightMapUv),M.push(T.aoMapUv),M.push(T.bumpMapUv),M.push(T.normalMapUv),M.push(T.displacementMapUv),M.push(T.emissiveMapUv),M.push(T.metalnessMapUv),M.push(T.roughnessMapUv),M.push(T.anisotropyMapUv),M.push(T.clearcoatMapUv),M.push(T.clearcoatNormalMapUv),M.push(T.clearcoatRoughnessMapUv),M.push(T.iridescenceMapUv),M.push(T.iridescenceThicknessMapUv),M.push(T.sheenColorMapUv),M.push(T.sheenRoughnessMapUv),M.push(T.specularMapUv),M.push(T.specularColorMapUv),M.push(T.specularIntensityMapUv),M.push(T.transmissionMapUv),M.push(T.thicknessMapUv),M.push(T.combine),M.push(T.fogExp2),M.push(T.sizeAttenuation),M.push(T.morphTargetsCount),M.push(T.morphAttributeCount),M.push(T.numDirLights),M.push(T.numPointLights),M.push(T.numSpotLights),M.push(T.numSpotLightMaps),M.push(T.numHemiLights),M.push(T.numRectAreaLights),M.push(T.numDirLightShadows),M.push(T.numPointLightShadows),M.push(T.numSpotLightShadows),M.push(T.numSpotLightShadowsWithMaps),M.push(T.numLightProbes),M.push(T.shadowMapType),M.push(T.toneMapping),M.push(T.numClippingPlanes),M.push(T.numClipIntersection),M.push(T.depthPacking)}function b(M,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),M.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),M.push(a.mask)}function _(M){let T=d[M.type],S;if(T){let C=ji[T];S=hm.clone(C.uniforms)}else S=M.uniforms;return S}function g(M,T){let S=h.get(T);return S!==void 0?++S.usedTimes:(S=new $y(i,T,M,s),l.push(S),h.set(T,S)),S}function y(M){if(--M.usedTimes===0){let T=l.indexOf(M);l[T]=l[l.length-1],l.pop(),h.delete(M.cacheKey),M.destroy()}}function w(M){o.remove(M)}function E(){o.dispose()}return{getParameters:v,getProgramCacheKey:p,getUniforms:_,acquireProgram:g,releaseProgram:y,releaseShaderCache:w,programs:l,dispose:E}}function n1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function i1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Pm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Im(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,x,v,p,m){let b=i[e];return b===void 0?(b={id:f.id,object:f,geometry:d,material:x,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:p,group:m},i[e]=b):(b.id=f.id,b.object=f,b.geometry=d,b.material=x,b.materialVariant=a(f),b.groupOrder=v,b.renderOrder=f.renderOrder,b.z=p,b.group=m),e++,b}function c(f,d,x,v,p,m){let b=o(f,d,x,v,p,m);x.transmission>0?n.push(b):x.transparent===!0?s.push(b):t.push(b)}function l(f,d,x,v,p,m){let b=o(f,d,x,v,p,m);x.transmission>0?n.unshift(b):x.transparent===!0?s.unshift(b):t.unshift(b)}function h(f,d,x){t.length>1&&t.sort(f||i1),n.length>1&&n.sort(d||Pm),s.length>1&&s.sort(d||Pm),x&&(t.reverse(),n.reverse(),s.reverse())}function u(){for(let f=e,d=i.length;f<d;f++){let x=i[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function s1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Im,i.set(n,[a])):s>=r.length?(a=new Im,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function r1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new ke};break;case"SpotLight":t={position:new D,direction:new D,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function a1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var o1=0;function c1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function l1(i){let e=new r1,t=a1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);let s=new D,r=new We,a=new We;function o(l){let h=0,u=0,f=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let d=0,x=0,v=0,p=0,m=0,b=0,_=0,g=0,y=0,w=0,E=0;l.sort(c1);for(let T=0,S=l.length;T<S;T++){let C=l[T],P=C.color,F=C.intensity,B=C.distance,L=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Ns?L=C.shadow.map.texture:L=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=P.r*F,u+=P.g*F,f+=P.b*F;else if(C.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(C.sh.coefficients[k],F);E++}else if(C.isDirectionalLight){let k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let O=C.shadow,V=t.get(C);V.shadowIntensity=O.intensity,V.shadowBias=O.bias,V.shadowNormalBias=O.normalBias,V.shadowRadius=O.radius,V.shadowMapSize=O.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=L,n.directionalShadowMatrix[d]=C.shadow.matrix,b++}n.directional[d]=k,d++}else if(C.isSpotLight){let k=e.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(P).multiplyScalar(F),k.distance=B,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,n.spot[v]=k;let O=C.shadow;if(C.map&&(n.spotLightMap[y]=C.map,y++,O.updateMatrices(C),C.castShadow&&w++),n.spotLightMatrix[v]=O.matrix,C.castShadow){let V=t.get(C);V.shadowIntensity=O.intensity,V.shadowBias=O.bias,V.shadowNormalBias=O.normalBias,V.shadowRadius=O.radius,V.shadowMapSize=O.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=L,g++}v++}else if(C.isRectAreaLight){let k=e.get(C);k.color.copy(P).multiplyScalar(F),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),n.rectArea[p]=k,p++}else if(C.isPointLight){let k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){let O=C.shadow,V=t.get(C);V.shadowIntensity=O.intensity,V.shadowBias=O.bias,V.shadowNormalBias=O.normalBias,V.shadowRadius=O.radius,V.shadowMapSize=O.mapSize,V.shadowCameraNear=O.camera.near,V.shadowCameraFar=O.camera.far,n.pointShadow[x]=V,n.pointShadowMap[x]=L,n.pointShadowMatrix[x]=C.shadow.matrix,_++}n.point[x]=k,x++}else if(C.isHemisphereLight){let k=e.get(C);k.skyColor.copy(C.color).multiplyScalar(F),k.groundColor.copy(C.groundColor).multiplyScalar(F),n.hemi[m]=k,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let M=n.hash;(M.directionalLength!==d||M.pointLength!==x||M.spotLength!==v||M.rectAreaLength!==p||M.hemiLength!==m||M.numDirectionalShadows!==b||M.numPointShadows!==_||M.numSpotShadows!==g||M.numSpotMaps!==y||M.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=p,n.point.length=x,n.hemi.length=m,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=g+y-w,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,M.directionalLength=d,M.pointLength=x,M.spotLength=v,M.rectAreaLength=p,M.hemiLength=m,M.numDirectionalShadows=b,M.numPointShadows=_,M.numSpotShadows=g,M.numSpotMaps=y,M.numLightProbes=E,n.version=o1++)}function c(l,h){let u=0,f=0,d=0,x=0,v=0,p=h.matrixWorldInverse;for(let m=0,b=l.length;m<b;m++){let _=l[m];if(_.isDirectionalLight){let g=n.directional[u];g.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(p),u++}else if(_.isSpotLight){let g=n.spot[d];g.position.setFromMatrixPosition(_.matrixWorld),g.position.applyMatrix4(p),g.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(p),d++}else if(_.isRectAreaLight){let g=n.rectArea[x];g.position.setFromMatrixPosition(_.matrixWorld),g.position.applyMatrix4(p),a.identity(),r.copy(_.matrixWorld),r.premultiply(p),a.extractRotation(r),g.halfWidth.set(_.width*.5,0,0),g.halfHeight.set(0,_.height*.5,0),g.halfWidth.applyMatrix4(a),g.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let g=n.point[f];g.position.setFromMatrixPosition(_.matrixWorld),g.position.applyMatrix4(p),f++}else if(_.isHemisphereLight){let g=n.hemi[v];g.direction.setFromMatrixPosition(_.matrixWorld),g.direction.transformDirection(p),v++}}}return{setup:o,setupView:c,state:n}}function Lm(i){let e=new l1(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function a(f){t.push(f)}function o(f){n.push(f)}function c(f){s.push(f)}function l(){e.setup(t)}function h(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o,pushLightProbeGrid:c}}function h1(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Lm(i),e.set(s,[o])):r>=a.length?(o=new Lm(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var u1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,d1=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],p1=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Dm=new We,Bo=new D,uf=new D;function m1(i,e,t){let n=new ta,s=new de,r=new de,a=new mt,o=new al,c=new ol,l={},h=t.maxTextureSize,u={[vi]:fn,[fn]:vi,[en]:en},f=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:u1,fragmentShader:f1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let x=new gt;x.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new yt(x,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mr;let m=this.type;this.render=function(w,E,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Sp&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=mr);let T=i.getRenderTarget(),S=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Wi),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let F=m!==this.type;F&&E.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(L=>L.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,L=w.length;B<L;B++){let k=w[B],O=k.shadow;if(O===void 0){Ve("WebGLShadowMap:",k,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let V=O.getFrameExtents();s.multiply(V),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,O.mapSize.y=r.y));let N=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=N,O.map===null||F===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===ca){if(k.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new wn(s.x,s.y,{format:Ns,type:Vn,minFilter:Ft,magFilter:Ft,generateMipmaps:!1}),O.map.texture.name=k.name+".shadowMap",O.map.depthTexture=new os(s.x,s.y,ei),O.map.depthTexture.name=k.name+".shadowMapDepth",O.map.depthTexture.format=Oi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Qt,O.map.depthTexture.magFilter=Qt}else k.isPointLight?(O.map=new lh(s.x),O.map.depthTexture=new Zc(s.x,Mi)):(O.map=new wn(s.x,s.y),O.map.depthTexture=new os(s.x,s.y,Mi)),O.map.depthTexture.name=k.name+".shadowMap",O.map.depthTexture.format=Oi,this.type===mr?(O.map.depthTexture.compareFunction=N?rh:sh,O.map.depthTexture.minFilter=Ft,O.map.depthTexture.magFilter=Ft):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Qt,O.map.depthTexture.magFilter=Qt);O.camera.updateProjectionMatrix()}let K=O.map.isWebGLCubeRenderTarget?6:1;for(let W=0;W<K;W++){if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,W),i.clear();else{W===0&&(i.setRenderTarget(O.map),i.clear());let ae=O.getViewport(W);a.set(r.x*ae.x,r.y*ae.y,r.x*ae.z,r.y*ae.w),P.viewport(a)}if(k.isPointLight){let ae=O.camera,me=O.matrix,_e=k.distance||ae.far;_e!==ae.far&&(ae.far=_e,ae.updateProjectionMatrix()),Bo.setFromMatrixPosition(k.matrixWorld),ae.position.copy(Bo),uf.copy(ae.position),uf.add(d1[W]),ae.up.copy(p1[W]),ae.lookAt(uf),ae.updateMatrixWorld(),me.makeTranslation(-Bo.x,-Bo.y,-Bo.z),Dm.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Dm,ae.coordinateSystem,ae.reversedDepth)}else O.updateMatrices(k);n=O.getFrustum(),g(E,M,O.camera,k,this.type)}O.isPointLightShadow!==!0&&this.type===ca&&b(O,M),O.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(T,S,C)};function b(w,E){let M=e.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new wn(s.x,s.y,{format:Ns,type:Vn})),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(E,null,M,f,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(E,null,M,d,v,null)}function _(w,E,M,T){let S=null,C=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)S=C;else if(S=M.isPointLight===!0?c:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let P=S.uuid,F=E.uuid,B=l[P];B===void 0&&(B={},l[P]=B);let L=B[F];L===void 0&&(L=S.clone(),B[F]=L,E.addEventListener("dispose",y)),S=L}if(S.visible=E.visible,S.wireframe=E.wireframe,T===ca?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:u[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,M.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let P=i.properties.get(S);P.light=M}return S}function g(w,E,M,T,S){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===ca)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let F=e.update(w),B=w.material;if(Array.isArray(B)){let L=F.groups;for(let k=0,O=L.length;k<O;k++){let V=L[k],N=B[V.materialIndex];if(N&&N.visible){let K=_(w,N,T,S);w.onBeforeShadow(i,w,E,M,F,K,V),i.renderBufferDirect(M,null,F,K,w,V),w.onAfterShadow(i,w,E,M,F,K,V)}}}else if(B.visible){let L=_(w,B,T,S);w.onBeforeShadow(i,w,E,M,F,L,null),i.renderBufferDirect(M,null,F,L,w,null),w.onAfterShadow(i,w,E,M,F,L,null)}}let P=w.children;for(let F=0,B=P.length;F<B;F++)g(P[F],E,M,T,S)}function y(w){w.target.removeEventListener("dispose",y);for(let M in l){let T=l[M],S=w.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}}function g1(i,e){function t(){let z=!1,ye=new mt,le=null,Me=new mt(0,0,0,0);return{setMask:function(Re){le!==Re&&!z&&(i.colorMask(Re,Re,Re,Re),le=Re)},setLocked:function(Re){z=Re},setClear:function(Re,fe,qe,ze,Wt){Wt===!0&&(Re*=ze,fe*=ze,qe*=ze),ye.set(Re,fe,qe,ze),Me.equals(ye)===!1&&(i.clearColor(Re,fe,qe,ze),Me.copy(ye))},reset:function(){z=!1,le=null,Me.set(-1,0,0,0)}}}function n(){let z=!1,ye=!1,le=null,Me=null,Re=null;return{setReversed:function(fe){if(ye!==fe){let qe=e.get("EXT_clip_control");fe?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),ye=fe;let ze=Re;Re=null,this.setClear(ze)}},getReversed:function(){return ye},setTest:function(fe){fe?ce(i.DEPTH_TEST):Te(i.DEPTH_TEST)},setMask:function(fe){le!==fe&&!z&&(i.depthMask(fe),le=fe)},setFunc:function(fe){if(ye&&(fe=im[fe]),Me!==fe){switch(fe){case kc:i.depthFunc(i.NEVER);break;case Bc:i.depthFunc(i.ALWAYS);break;case zc:i.depthFunc(i.LESS);break;case $s:i.depthFunc(i.LEQUAL);break;case Vc:i.depthFunc(i.EQUAL);break;case Gc:i.depthFunc(i.GEQUAL);break;case Hc:i.depthFunc(i.GREATER);break;case Wc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Me=fe}},setLocked:function(fe){z=fe},setClear:function(fe){Re!==fe&&(Re=fe,ye&&(fe=1-fe),i.clearDepth(fe))},reset:function(){z=!1,le=null,Me=null,Re=null,ye=!1}}}function s(){let z=!1,ye=null,le=null,Me=null,Re=null,fe=null,qe=null,ze=null,Wt=null;return{setTest:function(It){z||(It?ce(i.STENCIL_TEST):Te(i.STENCIL_TEST))},setMask:function(It){ye!==It&&!z&&(i.stencilMask(It),ye=It)},setFunc:function(It,Pi,Ii){(le!==It||Me!==Pi||Re!==Ii)&&(i.stencilFunc(It,Pi,Ii),le=It,Me=Pi,Re=Ii)},setOp:function(It,Pi,Ii){(fe!==It||qe!==Pi||ze!==Ii)&&(i.stencilOp(It,Pi,Ii),fe=It,qe=Pi,ze=Ii)},setLocked:function(It){z=It},setClear:function(It){Wt!==It&&(i.clearStencil(It),Wt=It)},reset:function(){z=!1,ye=null,le=null,Me=null,Re=null,fe=null,qe=null,ze=null,Wt=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},f={},d=new WeakMap,x=[],v=null,p=!1,m=null,b=null,_=null,g=null,y=null,w=null,E=null,M=new ke(0,0,0),T=0,S=!1,C=null,P=null,F=null,B=null,L=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,V=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(N)[1]),O=V>=1):N.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),O=V>=2);let K=null,W={},ae=i.getParameter(i.SCISSOR_BOX),me=i.getParameter(i.VIEWPORT),_e=new mt().fromArray(ae),Ie=new mt().fromArray(me);function q(z,ye,le,Me){let Re=new Uint8Array(4),fe=i.createTexture();i.bindTexture(z,fe),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<le;qe++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(ye,0,i.RGBA,1,1,Me,0,i.RGBA,i.UNSIGNED_BYTE,Re):i.texImage2D(ye+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Re);return fe}let pe={};pe[i.TEXTURE_2D]=q(i.TEXTURE_2D,i.TEXTURE_2D,1),pe[i.TEXTURE_CUBE_MAP]=q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[i.TEXTURE_2D_ARRAY]=q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),pe[i.TEXTURE_3D]=q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(i.DEPTH_TEST),a.setFunc($s),oe(!1),ue(Pu),ce(i.CULL_FACE),ie(Wi);function ce(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function Te(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function Ge(z,ye){return f[z]!==ye?(i.bindFramebuffer(z,ye),f[z]=ye,z===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ye),z===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ye),!0):!1}function Ce(z,ye){let le=x,Me=!1;if(z){le=d.get(ye),le===void 0&&(le=[],d.set(ye,le));let Re=z.textures;if(le.length!==Re.length||le[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,qe=Re.length;fe<qe;fe++)le[fe]=i.COLOR_ATTACHMENT0+fe;le.length=Re.length,Me=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,Me=!0);Me&&i.drawBuffers(le)}function Ye(z){return v!==z?(i.useProgram(z),v=z,!0):!1}let re={[Rs]:i.FUNC_ADD,[Tp]:i.FUNC_SUBTRACT,[Ap]:i.FUNC_REVERSE_SUBTRACT};re[Ep]=i.MIN,re[Rp]=i.MAX;let X={[Cp]:i.ZERO,[Pp]:i.ONE,[Ip]:i.SRC_COLOR,[Uc]:i.SRC_ALPHA,[Op]:i.SRC_ALPHA_SATURATE,[Np]:i.DST_COLOR,[Dp]:i.DST_ALPHA,[Lp]:i.ONE_MINUS_SRC_COLOR,[Oc]:i.ONE_MINUS_SRC_ALPHA,[Up]:i.ONE_MINUS_DST_COLOR,[Fp]:i.ONE_MINUS_DST_ALPHA,[kp]:i.CONSTANT_COLOR,[Bp]:i.ONE_MINUS_CONSTANT_COLOR,[zp]:i.CONSTANT_ALPHA,[Vp]:i.ONE_MINUS_CONSTANT_ALPHA};function ie(z,ye,le,Me,Re,fe,qe,ze,Wt,It){if(z===Wi){p===!0&&(Te(i.BLEND),p=!1);return}if(p===!1&&(ce(i.BLEND),p=!0),z!==wp){if(z!==m||It!==S){if((b!==Rs||y!==Rs)&&(i.blendEquation(i.FUNC_ADD),b=Rs,y=Rs),It)switch(z){case Zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qi:i.blendFunc(i.ONE,i.ONE);break;case Iu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ke("WebGLState: Invalid blending: ",z);break}else switch(z){case Zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Iu:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lu:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",z);break}_=null,g=null,w=null,E=null,M.set(0,0,0),T=0,m=z,S=It}return}Re=Re||ye,fe=fe||le,qe=qe||Me,(ye!==b||Re!==y)&&(i.blendEquationSeparate(re[ye],re[Re]),b=ye,y=Re),(le!==_||Me!==g||fe!==w||qe!==E)&&(i.blendFuncSeparate(X[le],X[Me],X[fe],X[qe]),_=le,g=Me,w=fe,E=qe),(ze.equals(M)===!1||Wt!==T)&&(i.blendColor(ze.r,ze.g,ze.b,Wt),M.copy(ze),T=Wt),m=z,S=!1}function ee(z,ye){z.side===en?Te(i.CULL_FACE):ce(i.CULL_FACE);let le=z.side===fn;ye&&(le=!le),oe(le),z.blending===Zs&&z.transparent===!1?ie(Wi):ie(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let Me=z.stencilWrite;o.setTest(Me),Me&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),be(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):Te(i.SAMPLE_ALPHA_TO_COVERAGE)}function oe(z){C!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),C=z)}function ue(z){z!==yp?(ce(i.CULL_FACE),z!==P&&(z===Pu?i.cullFace(i.BACK):z===Mp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Te(i.CULL_FACE),P=z}function Pe(z){z!==F&&(O&&i.lineWidth(z),F=z)}function be(z,ye,le){z?(ce(i.POLYGON_OFFSET_FILL),(B!==ye||L!==le)&&(B=ye,L=le,a.getReversed()&&(ye=-ye),i.polygonOffset(ye,le))):Te(i.POLYGON_OFFSET_FILL)}function Se(z){z?ce(i.SCISSOR_TEST):Te(i.SCISSOR_TEST)}function Fe(z){z===void 0&&(z=i.TEXTURE0+k-1),K!==z&&(i.activeTexture(z),K=z)}function U(z,ye,le){le===void 0&&(K===null?le=i.TEXTURE0+k-1:le=K);let Me=W[le];Me===void 0&&(Me={type:void 0,texture:void 0},W[le]=Me),(Me.type!==z||Me.texture!==ye)&&(K!==le&&(i.activeTexture(le),K=le),i.bindTexture(z,ye||pe[z]),Me.type=z,Me.texture=ye)}function ot(){let z=W[K];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function et(){try{i.compressedTexImage2D(...arguments)}catch(z){Ke("WebGLState:",z)}}function I(){try{i.compressedTexImage3D(...arguments)}catch(z){Ke("WebGLState:",z)}}function A(){try{i.texSubImage2D(...arguments)}catch(z){Ke("WebGLState:",z)}}function H(){try{i.texSubImage3D(...arguments)}catch(z){Ke("WebGLState:",z)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(z){Ke("WebGLState:",z)}}function se(){try{i.compressedTexSubImage3D(...arguments)}catch(z){Ke("WebGLState:",z)}}function j(){try{i.texStorage2D(...arguments)}catch(z){Ke("WebGLState:",z)}}function he(){try{i.texStorage3D(...arguments)}catch(z){Ke("WebGLState:",z)}}function Z(){try{i.texImage2D(...arguments)}catch(z){Ke("WebGLState:",z)}}function te(){try{i.texImage3D(...arguments)}catch(z){Ke("WebGLState:",z)}}function ge(z){return u[z]!==void 0?u[z]:i.getParameter(z)}function Oe(z,ye){u[z]!==ye&&(i.pixelStorei(z,ye),u[z]=ye)}function xe(z){_e.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),_e.copy(z))}function ve(z){Ie.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Ie.copy(z))}function Be(z,ye){let le=l.get(ye);le===void 0&&(le=new WeakMap,l.set(ye,le));let Me=le.get(z);Me===void 0&&(Me=i.getUniformBlockIndex(ye,z.name),le.set(z,Me))}function Je(z,ye){let Me=l.get(ye).get(z);c.get(ye)!==Me&&(i.uniformBlockBinding(ye,Me,z.__bindingPointIndex),c.set(ye,Me))}function tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},K=null,W={},f={},d=new WeakMap,x=[],v=null,p=!1,m=null,b=null,_=null,g=null,y=null,w=null,E=null,M=new ke(0,0,0),T=0,S=!1,C=null,P=null,F=null,B=null,L=null,_e.set(0,0,i.canvas.width,i.canvas.height),Ie.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ce,disable:Te,bindFramebuffer:Ge,drawBuffers:Ce,useProgram:Ye,setBlending:ie,setMaterial:ee,setFlipSided:oe,setCullFace:ue,setLineWidth:Pe,setPolygonOffset:be,setScissorTest:Se,activeTexture:Fe,bindTexture:U,unbindTexture:ot,compressedTexImage2D:et,compressedTexImage3D:I,texImage2D:Z,texImage3D:te,pixelStorei:Oe,getParameter:ge,updateUBOMapping:Be,uniformBlockBinding:Je,texStorage2D:j,texStorage3D:he,texSubImage2D:A,texSubImage3D:H,compressedTexSubImage2D:J,compressedTexSubImage3D:se,scissor:xe,viewport:ve,reset:tt}}function b1(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new de,h=new WeakMap,u=new Set,f,d=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(I,A){return x?new OffscreenCanvas(I,A):Zr("canvas")}function p(I,A,H){let J=1,se=et(I);if((se.width>H||se.height>H)&&(J=H/Math.max(se.width,se.height)),J<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let j=Math.floor(J*se.width),he=Math.floor(J*se.height);f===void 0&&(f=v(j,he));let Z=A?v(j,he):f;return Z.width=j,Z.height=he,Z.getContext("2d").drawImage(I,0,0,j,he),Ve("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+j+"x"+he+")."),Z}else return"data"in I&&Ve("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),I;return I}function m(I){return I.generateMipmaps}function b(I){i.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function g(I,A,H,J,se,j=!1){if(I!==null){if(i[I]!==void 0)return i[I];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let he;J&&(he=e.get("EXT_texture_norm16"),he||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=A;if(A===i.RED&&(H===i.FLOAT&&(Z=i.R32F),H===i.HALF_FLOAT&&(Z=i.R16F),H===i.UNSIGNED_BYTE&&(Z=i.R8),H===i.UNSIGNED_SHORT&&he&&(Z=he.R16_EXT),H===i.SHORT&&he&&(Z=he.R16_SNORM_EXT)),A===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.R8UI),H===i.UNSIGNED_SHORT&&(Z=i.R16UI),H===i.UNSIGNED_INT&&(Z=i.R32UI),H===i.BYTE&&(Z=i.R8I),H===i.SHORT&&(Z=i.R16I),H===i.INT&&(Z=i.R32I)),A===i.RG&&(H===i.FLOAT&&(Z=i.RG32F),H===i.HALF_FLOAT&&(Z=i.RG16F),H===i.UNSIGNED_BYTE&&(Z=i.RG8),H===i.UNSIGNED_SHORT&&he&&(Z=he.RG16_EXT),H===i.SHORT&&he&&(Z=he.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RG8UI),H===i.UNSIGNED_SHORT&&(Z=i.RG16UI),H===i.UNSIGNED_INT&&(Z=i.RG32UI),H===i.BYTE&&(Z=i.RG8I),H===i.SHORT&&(Z=i.RG16I),H===i.INT&&(Z=i.RG32I)),A===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),H===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),H===i.UNSIGNED_INT&&(Z=i.RGB32UI),H===i.BYTE&&(Z=i.RGB8I),H===i.SHORT&&(Z=i.RGB16I),H===i.INT&&(Z=i.RGB32I)),A===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),H===i.UNSIGNED_INT&&(Z=i.RGBA32UI),H===i.BYTE&&(Z=i.RGBA8I),H===i.SHORT&&(Z=i.RGBA16I),H===i.INT&&(Z=i.RGBA32I)),A===i.RGB&&(H===i.UNSIGNED_SHORT&&he&&(Z=he.RGB16_EXT),H===i.SHORT&&he&&(Z=he.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),A===i.RGBA){let te=j?Ya:ct.getTransfer(se);H===i.FLOAT&&(Z=i.RGBA32F),H===i.HALF_FLOAT&&(Z=i.RGBA16F),H===i.UNSIGNED_BYTE&&(Z=te===vt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&he&&(Z=he.RGBA16_EXT),H===i.SHORT&&he&&(Z=he.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function y(I,A){let H;return I?A===null||A===Mi||A===fa?H=i.DEPTH24_STENCIL8:A===ei?H=i.DEPTH32F_STENCIL8:A===ua&&(H=i.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Mi||A===fa?H=i.DEPTH_COMPONENT24:A===ei?H=i.DEPTH_COMPONENT32F:A===ua&&(H=i.DEPTH_COMPONENT16),H}function w(I,A){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Qt&&I.minFilter!==Ft?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function E(I){let A=I.target;A.removeEventListener("dispose",E),T(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function M(I){let A=I.target;A.removeEventListener("dispose",M),C(A)}function T(I){let A=n.get(I);if(A.__webglInit===void 0)return;let H=I.source,J=d.get(H);if(J){let se=J[A.__cacheKey];se.usedTimes--,se.usedTimes===0&&S(I),Object.keys(J).length===0&&d.delete(H)}n.remove(I)}function S(I){let A=n.get(I);i.deleteTexture(A.__webglTexture);let H=I.source,J=d.get(H);delete J[A.__cacheKey],a.memory.textures--}function C(I){let A=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(A.__webglFramebuffer[J]))for(let se=0;se<A.__webglFramebuffer[J].length;se++)i.deleteFramebuffer(A.__webglFramebuffer[J][se]);else i.deleteFramebuffer(A.__webglFramebuffer[J]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[J])}else{if(Array.isArray(A.__webglFramebuffer))for(let J=0;J<A.__webglFramebuffer.length;J++)i.deleteFramebuffer(A.__webglFramebuffer[J]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let J=0;J<A.__webglColorRenderbuffer.length;J++)A.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[J]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let H=I.textures;for(let J=0,se=H.length;J<se;J++){let j=n.get(H[J]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(H[J])}n.remove(I)}let P=0;function F(){P=0}function B(){return P}function L(I){P=I}function k(){let I=P;return I>=s.maxTextures&&Ve("WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),P+=1,I}function O(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function V(I,A){let H=n.get(I);if(I.isVideoTexture&&U(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&H.__version!==I.version){let J=I.image;if(J===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{Te(H,I,A);return}}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+A)}function N(I,A){let H=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){Te(H,I,A);return}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+A)}function K(I,A){let H=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){Te(H,I,A);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+A)}function W(I,A){let H=n.get(I);if(I.isCubeDepthTexture!==!0&&I.version>0&&H.__version!==I.version){Ge(H,I,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+A)}let ae={[Cs]:i.REPEAT,[ri]:i.CLAMP_TO_EDGE,[oi]:i.MIRRORED_REPEAT},me={[Qt]:i.NEAREST,[_l]:i.NEAREST_MIPMAP_NEAREST,[br]:i.NEAREST_MIPMAP_LINEAR,[Ft]:i.LINEAR,[ha]:i.LINEAR_MIPMAP_NEAREST,[yi]:i.LINEAR_MIPMAP_LINEAR},_e={[Kp]:i.NEVER,[Qp]:i.ALWAYS,[Yp]:i.LESS,[sh]:i.LEQUAL,[Jp]:i.EQUAL,[rh]:i.GEQUAL,[Zp]:i.GREATER,[$p]:i.NOTEQUAL};function Ie(I,A){if(A.type===ei&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Ft||A.magFilter===ha||A.magFilter===br||A.magFilter===yi||A.minFilter===Ft||A.minFilter===ha||A.minFilter===br||A.minFilter===yi)&&Ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,ae[A.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,ae[A.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,ae[A.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,me[A.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,me[A.minFilter]),A.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,_e[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Qt||A.minFilter!==br&&A.minFilter!==yi||A.type===ei&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function q(I,A){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",E));let J=A.source,se=d.get(J);se===void 0&&(se={},d.set(J,se));let j=O(A);if(j!==I.__cacheKey){se[j]===void 0&&(se[j]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),se[j].usedTimes++;let he=se[I.__cacheKey];he!==void 0&&(se[I.__cacheKey].usedTimes--,he.usedTimes===0&&S(A)),I.__cacheKey=j,I.__webglTexture=se[j].texture}return H}function pe(I,A,H){return Math.floor(Math.floor(I/H)/A)}function ce(I,A,H,J){let j=I.updateRanges;if(j.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,H,J,A.data);else{j.sort((Oe,xe)=>Oe.start-xe.start);let he=0;for(let Oe=1;Oe<j.length;Oe++){let xe=j[he],ve=j[Oe],Be=xe.start+xe.count,Je=pe(ve.start,A.width,4),tt=pe(xe.start,A.width,4);ve.start<=Be+1&&Je===tt&&pe(ve.start+ve.count-1,A.width,4)===Je?xe.count=Math.max(xe.count,ve.start+ve.count-xe.start):(++he,j[he]=ve)}j.length=he+1;let Z=t.getParameter(i.UNPACK_ROW_LENGTH),te=t.getParameter(i.UNPACK_SKIP_PIXELS),ge=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let Oe=0,xe=j.length;Oe<xe;Oe++){let ve=j[Oe],Be=Math.floor(ve.start/4),Je=Math.ceil(ve.count/4),tt=Be%A.width,z=Math.floor(Be/A.width),ye=Je,le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),t.pixelStorei(i.UNPACK_SKIP_ROWS,z),t.texSubImage2D(i.TEXTURE_2D,0,tt,z,ye,le,H,J,A.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Z),t.pixelStorei(i.UNPACK_SKIP_PIXELS,te),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge)}}function Te(I,A,H){let J=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(J=i.TEXTURE_3D);let se=q(I,A),j=A.source;t.bindTexture(J,I.__webglTexture,i.TEXTURE0+H);let he=n.get(j);if(j.version!==he.__version||se===!0){if(t.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let le=ct.getPrimaries(ct.workingColorSpace),Me=A.colorSpace===ps?null:ct.getPrimaries(A.colorSpace),Re=A.colorSpace===ps||le===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let te=p(A.image,!1,s.maxTextureSize);te=ot(A,te);let ge=r.convert(A.format,A.colorSpace),Oe=r.convert(A.type),xe=g(A.internalFormat,ge,Oe,A.normalized,A.colorSpace,A.isVideoTexture);Ie(J,A);let ve,Be=A.mipmaps,Je=A.isVideoTexture!==!0,tt=he.__version===void 0||se===!0,z=j.dataReady,ye=w(A,te);if(A.isDepthTexture)xe=y(A.format===Fs,A.type),tt&&(Je?t.texStorage2D(i.TEXTURE_2D,1,xe,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,xe,te.width,te.height,0,ge,Oe,null));else if(A.isDataTexture)if(Be.length>0){Je&&tt&&t.texStorage2D(i.TEXTURE_2D,ye,xe,Be[0].width,Be[0].height);for(let le=0,Me=Be.length;le<Me;le++)ve=Be[le],Je?z&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,ve.width,ve.height,ge,Oe,ve.data):t.texImage2D(i.TEXTURE_2D,le,xe,ve.width,ve.height,0,ge,Oe,ve.data);A.generateMipmaps=!1}else Je?(tt&&t.texStorage2D(i.TEXTURE_2D,ye,xe,te.width,te.height),z&&ce(A,te,ge,Oe)):t.texImage2D(i.TEXTURE_2D,0,xe,te.width,te.height,0,ge,Oe,te.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Je&&tt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,xe,Be[0].width,Be[0].height,te.depth);for(let le=0,Me=Be.length;le<Me;le++)if(ve=Be[le],A.format!==Pn)if(ge!==null)if(Je){if(z)if(A.layerUpdates.size>0){let Re=Qu(ve.width,ve.height,A.format,A.type);for(let fe of A.layerUpdates){let qe=ve.data.subarray(fe*Re/ve.data.BYTES_PER_ELEMENT,(fe+1)*Re/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,fe,ve.width,ve.height,1,ge,qe)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,ve.width,ve.height,te.depth,ge,ve.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,xe,ve.width,ve.height,te.depth,0,ve.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Je?z&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,ve.width,ve.height,te.depth,ge,Oe,ve.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,xe,ve.width,ve.height,te.depth,0,ge,Oe,ve.data)}else{Je&&tt&&t.texStorage2D(i.TEXTURE_2D,ye,xe,Be[0].width,Be[0].height);for(let le=0,Me=Be.length;le<Me;le++)ve=Be[le],A.format!==Pn?ge!==null?Je?z&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,ve.width,ve.height,ge,ve.data):t.compressedTexImage2D(i.TEXTURE_2D,le,xe,ve.width,ve.height,0,ve.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Je?z&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,ve.width,ve.height,ge,Oe,ve.data):t.texImage2D(i.TEXTURE_2D,le,xe,ve.width,ve.height,0,ge,Oe,ve.data)}else if(A.isDataArrayTexture)if(Je){if(tt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,xe,te.width,te.height,te.depth),z)if(A.layerUpdates.size>0){let le=Qu(te.width,te.height,A.format,A.type);for(let Me of A.layerUpdates){let Re=te.data.subarray(Me*le/te.data.BYTES_PER_ELEMENT,(Me+1)*le/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Me,te.width,te.height,1,ge,Oe,Re)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ge,Oe,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,xe,te.width,te.height,te.depth,0,ge,Oe,te.data);else if(A.isData3DTexture)Je?(tt&&t.texStorage3D(i.TEXTURE_3D,ye,xe,te.width,te.height,te.depth),z&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ge,Oe,te.data)):t.texImage3D(i.TEXTURE_3D,0,xe,te.width,te.height,te.depth,0,ge,Oe,te.data);else if(A.isFramebufferTexture){if(tt)if(Je)t.texStorage2D(i.TEXTURE_2D,ye,xe,te.width,te.height);else{let le=te.width,Me=te.height;for(let Re=0;Re<ye;Re++)t.texImage2D(i.TEXTURE_2D,Re,xe,le,Me,0,ge,Oe,null),le>>=1,Me>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){let le=i.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),te.parentNode!==le){le.appendChild(te),u.add(A),le.onpaint=Me=>{let Re=Me.changedElements;for(let fe of u)Re.includes(fe.image)&&(fe.needsUpdate=!0)},le.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,te);else{let Re=i.RGBA,fe=i.RGBA,qe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Re,fe,qe,te)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Be.length>0){if(Je&&tt){let le=et(Be[0]);t.texStorage2D(i.TEXTURE_2D,ye,xe,le.width,le.height)}for(let le=0,Me=Be.length;le<Me;le++)ve=Be[le],Je?z&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,ge,Oe,ve):t.texImage2D(i.TEXTURE_2D,le,xe,ge,Oe,ve);A.generateMipmaps=!1}else if(Je){if(tt){let le=et(te);t.texStorage2D(i.TEXTURE_2D,ye,xe,le.width,le.height)}z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,Oe,te)}else t.texImage2D(i.TEXTURE_2D,0,xe,ge,Oe,te);m(A)&&b(J),he.__version=j.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Ge(I,A,H){if(A.image.length!==6)return;let J=q(I,A),se=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+H);let j=n.get(se);if(se.version!==j.__version||J===!0){t.activeTexture(i.TEXTURE0+H);let he=ct.getPrimaries(ct.workingColorSpace),Z=A.colorSpace===ps?null:ct.getPrimaries(A.colorSpace),te=A.colorSpace===ps||he===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ge=A.isCompressedTexture||A.image[0].isCompressedTexture,Oe=A.image[0]&&A.image[0].isDataTexture,xe=[];for(let fe=0;fe<6;fe++)!ge&&!Oe?xe[fe]=p(A.image[fe],!0,s.maxCubemapSize):xe[fe]=Oe?A.image[fe].image:A.image[fe],xe[fe]=ot(A,xe[fe]);let ve=xe[0],Be=r.convert(A.format,A.colorSpace),Je=r.convert(A.type),tt=g(A.internalFormat,Be,Je,A.normalized,A.colorSpace),z=A.isVideoTexture!==!0,ye=j.__version===void 0||J===!0,le=se.dataReady,Me=w(A,ve);Ie(i.TEXTURE_CUBE_MAP,A);let Re;if(ge){z&&ye&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,tt,ve.width,ve.height);for(let fe=0;fe<6;fe++){Re=xe[fe].mipmaps;for(let qe=0;qe<Re.length;qe++){let ze=Re[qe];A.format!==Pn?Be!==null?z?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,qe,0,0,ze.width,ze.height,Be,ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,qe,tt,ze.width,ze.height,0,ze.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,qe,0,0,ze.width,ze.height,Be,Je,ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,qe,tt,ze.width,ze.height,0,Be,Je,ze.data)}}}else{if(Re=A.mipmaps,z&&ye){Re.length>0&&Me++;let fe=et(xe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,tt,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(Oe){z?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,xe[fe].width,xe[fe].height,Be,Je,xe[fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,tt,xe[fe].width,xe[fe].height,0,Be,Je,xe[fe].data);for(let qe=0;qe<Re.length;qe++){let Wt=Re[qe].image[fe].image;z?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,qe+1,0,0,Wt.width,Wt.height,Be,Je,Wt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,qe+1,tt,Wt.width,Wt.height,0,Be,Je,Wt.data)}}else{z?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Be,Je,xe[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,tt,Be,Je,xe[fe]);for(let qe=0;qe<Re.length;qe++){let ze=Re[qe];z?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,qe+1,0,0,Be,Je,ze.image[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,qe+1,tt,Be,Je,ze.image[fe])}}}m(A)&&b(i.TEXTURE_CUBE_MAP),j.__version=se.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Ce(I,A,H,J,se,j){let he=r.convert(H.format,H.colorSpace),Z=r.convert(H.type),te=g(H.internalFormat,he,Z,H.normalized,H.colorSpace),ge=n.get(A),Oe=n.get(H);if(Oe.__renderTarget=A,!ge.__hasExternalTextures){let xe=Math.max(1,A.width>>j),ve=Math.max(1,A.height>>j);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,j,te,xe,ve,A.depth,0,he,Z,null):t.texImage2D(se,j,te,xe,ve,0,he,Z,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),Fe(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,se,Oe.__webglTexture,0,Se(A)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,se,Oe.__webglTexture,j),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ye(I,A,H){if(i.bindRenderbuffer(i.RENDERBUFFER,I),A.depthBuffer){let J=A.depthTexture,se=J&&J.isDepthTexture?J.type:null,j=y(A.stencilBuffer,se),he=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Fe(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se(A),j,A.width,A.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se(A),j,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,j,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,I)}else{let J=A.textures;for(let se=0;se<J.length;se++){let j=J[se],he=r.convert(j.format,j.colorSpace),Z=r.convert(j.type),te=g(j.internalFormat,he,Z,j.normalized,j.colorSpace);Fe(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se(A),te,A.width,A.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se(A),te,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,te,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function re(I,A,H){let J=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=n.get(A.depthTexture);if(se.__renderTarget=A,(!se.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),J){if(se.__webglInit===void 0&&(se.__webglInit=!0,A.depthTexture.addEventListener("dispose",E)),se.__webglTexture===void 0){se.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),Ie(i.TEXTURE_CUBE_MAP,A.depthTexture);let ge=r.convert(A.depthTexture.format),Oe=r.convert(A.depthTexture.type),xe;A.depthTexture.format===Oi?xe=i.DEPTH_COMPONENT24:A.depthTexture.format===Fs&&(xe=i.DEPTH24_STENCIL8);for(let ve=0;ve<6;ve++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,xe,A.width,A.height,0,ge,Oe,null)}}else V(A.depthTexture,0);let j=se.__webglTexture,he=Se(A),Z=J?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,te=A.depthTexture.format===Fs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===Oi)Fe(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,Z,j,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,te,Z,j,0);else if(A.depthTexture.format===Fs)Fe(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,Z,j,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,te,Z,j,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function X(I){let A=n.get(I),H=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let J=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),J){let se=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,J.removeEventListener("dispose",se)};J.addEventListener("dispose",se),A.__depthDisposeCallback=se}A.__boundDepthTexture=J}if(I.depthTexture&&!A.__autoAllocateDepthBuffer)if(H)for(let J=0;J<6;J++)re(A.__webglFramebuffer[J],I,J);else{let J=I.texture.mipmaps;J&&J.length>0?re(A.__webglFramebuffer[0],I,0):re(A.__webglFramebuffer,I,0)}else if(H){A.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[J]),A.__webglDepthbuffer[J]===void 0)A.__webglDepthbuffer[J]=i.createRenderbuffer(),Ye(A.__webglDepthbuffer[J],I,!1);else{let se=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=A.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,j)}}else{let J=I.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Ye(A.__webglDepthbuffer,I,!1);else{let se=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,j)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(I,A,H){let J=n.get(I);A!==void 0&&Ce(J.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&X(I)}function ee(I){let A=I.texture,H=n.get(I),J=n.get(A);I.addEventListener("dispose",M);let se=I.textures,j=I.isWebGLCubeRenderTarget===!0,he=se.length>1;if(he||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=A.version,a.memory.textures++),j){H.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(A.mipmaps&&A.mipmaps.length>0){H.__webglFramebuffer[Z]=[];for(let te=0;te<A.mipmaps.length;te++)H.__webglFramebuffer[Z][te]=i.createFramebuffer()}else H.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){H.__webglFramebuffer=[];for(let Z=0;Z<A.mipmaps.length;Z++)H.__webglFramebuffer[Z]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(he)for(let Z=0,te=se.length;Z<te;Z++){let ge=n.get(se[Z]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&Fe(I)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Z=0;Z<se.length;Z++){let te=se[Z];H.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[Z]);let ge=r.convert(te.format,te.colorSpace),Oe=r.convert(te.type),xe=g(te.internalFormat,ge,Oe,te.normalized,te.colorSpace,I.isXRRenderTarget===!0),ve=Se(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,xe,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,H.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Ye(H.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Ie(i.TEXTURE_CUBE_MAP,A);for(let Z=0;Z<6;Z++)if(A.mipmaps&&A.mipmaps.length>0)for(let te=0;te<A.mipmaps.length;te++)Ce(H.__webglFramebuffer[Z][te],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,te);else Ce(H.__webglFramebuffer[Z],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);m(A)&&b(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(he){for(let Z=0,te=se.length;Z<te;Z++){let ge=se[Z],Oe=n.get(ge),xe=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(xe=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,Oe.__webglTexture),Ie(xe,ge),Ce(H.__webglFramebuffer,I,ge,i.COLOR_ATTACHMENT0+Z,xe,0),m(ge)&&b(xe)}t.unbindTexture()}else{let Z=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Z=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,J.__webglTexture),Ie(Z,A),A.mipmaps&&A.mipmaps.length>0)for(let te=0;te<A.mipmaps.length;te++)Ce(H.__webglFramebuffer[te],I,A,i.COLOR_ATTACHMENT0,Z,te);else Ce(H.__webglFramebuffer,I,A,i.COLOR_ATTACHMENT0,Z,0);m(A)&&b(Z),t.unbindTexture()}I.depthBuffer&&X(I)}function oe(I){let A=I.textures;for(let H=0,J=A.length;H<J;H++){let se=A[H];if(m(se)){let j=_(I),he=n.get(se).__webglTexture;t.bindTexture(j,he),b(j),t.unbindTexture()}}}let ue=[],Pe=[];function be(I){if(I.samples>0){if(Fe(I)===!1){let A=I.textures,H=I.width,J=I.height,se=i.COLOR_BUFFER_BIT,j=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=n.get(I),Z=A.length>1;if(Z)for(let ge=0;ge<A.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer);let te=I.texture.mipmaps;te&&te.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let ge=0;ge<A.length;ge++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,he.__webglColorRenderbuffer[ge]);let Oe=n.get(A[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Oe,0)}i.blitFramebuffer(0,0,H,J,0,0,H,J,se,i.NEAREST),c===!0&&(ue.length=0,Pe.length=0,ue.push(i.COLOR_ATTACHMENT0+ge),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ue.push(j),Pe.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Pe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ue))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let ge=0;ge<A.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,he.__webglColorRenderbuffer[ge]);let Oe=n.get(A[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,Oe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let A=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Se(I){return Math.min(s.maxSamples,I.samples)}function Fe(I){let A=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function U(I){let A=a.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function ot(I,A){let H=I.colorSpace,J=I.format,se=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==vn&&H!==ps&&(ct.getTransfer(H)===vt?(J!==Pn||se!==zn)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",H)),A}function et(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=F,this.getTextureUnits=B,this.setTextureUnits=L,this.setTexture2D=V,this.setTexture2DArray=N,this.setTexture3D=K,this.setTextureCube=W,this.rebindTextures=ie,this.setupRenderTarget=ee,this.updateRenderTargetMipmap=oe,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=X,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=Fe,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function x1(i,e){function t(n,s=ps){let r,a=ct.getTransfer(s);if(n===zn)return i.UNSIGNED_BYTE;if(n===Ml)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Gu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===zu)return i.BYTE;if(n===Vu)return i.SHORT;if(n===ua)return i.UNSIGNED_SHORT;if(n===yl)return i.INT;if(n===Mi)return i.UNSIGNED_INT;if(n===ei)return i.FLOAT;if(n===Vn)return i.HALF_FLOAT;if(n===Wu)return i.ALPHA;if(n===qu)return i.RGB;if(n===Pn)return i.RGBA;if(n===Oi)return i.DEPTH_COMPONENT;if(n===Fs)return i.DEPTH_STENCIL;if(n===wl)return i.RED;if(n===Tl)return i.RED_INTEGER;if(n===Ns)return i.RG;if(n===Al)return i.RG_INTEGER;if(n===El)return i.RGBA_INTEGER;if(n===Co||n===Po||n===Io||n===Lo)if(a===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Rl||n===Cl||n===Pl||n===Il)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ll||n===Dl||n===Fl||n===Nl||n===Ul||n===Do||n===Ol)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ll||n===Dl)return a===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Nl)return r.COMPRESSED_R11_EAC;if(n===Ul)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Do)return r.COMPRESSED_RG11_EAC;if(n===Ol)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===kl||n===Bl||n===zl||n===Vl||n===Gl||n===Hl||n===Wl||n===ql||n===Xl||n===jl||n===Kl||n===Yl||n===Jl||n===Zl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===kl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ql)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Kl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$l||n===Ql||n===eh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===$l)return a===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ql)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===eh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===th||n===nh||n===Fo||n===ih)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===th)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ih)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fa?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var v1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,vf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ao(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new on({vertexShader:v1,fragmentShader:_1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yt(new zt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_f=class extends ki{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,x=null,v=typeof XRWebGLBinding<"u",p=new vf,m={},b=t.getContextAttributes(),_=null,g=null,y=[],w=[],E=new de,M=null,T=new $t;T.viewport=new mt;let S=new $t;S.viewport=new mt;let C=[T,S],P=new gl,F=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let pe=y[q];return pe===void 0&&(pe=new ea,y[q]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(q){let pe=y[q];return pe===void 0&&(pe=new ea,y[q]=pe),pe.getGripSpace()},this.getHand=function(q){let pe=y[q];return pe===void 0&&(pe=new ea,y[q]=pe),pe.getHandSpace()};function L(q){let pe=w.indexOf(q.inputSource);if(pe===-1)return;let ce=y[pe];ce!==void 0&&(ce.update(q.inputSource,q.frame,l||a),ce.dispatchEvent({type:q.type,data:q.inputSource}))}function k(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",O);for(let q=0;q<y.length;q++){let pe=w[q];pe!==null&&(w[q]=null,y[q].disconnect(pe))}F=null,B=null,p.reset();for(let q in m)delete m[q];e.setRenderTarget(_),d=null,f=null,u=null,s=null,g=null,Ie.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",k),s.addEventListener("inputsourceschange",O),b.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(E),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,Te=null,Ge=null;b.depth&&(Ge=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=b.stencil?Fs:Oi,Te=b.stencil?fa:Mi);let Ce={colorFormat:t.RGBA8,depthFormat:Ge,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ce),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),g=new wn(f.textureWidth,f.textureHeight,{format:Pn,type:zn,depthTexture:new os(f.textureWidth,f.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ce={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ce),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),g=new wn(d.framebufferWidth,d.framebufferHeight,{format:Pn,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ie.setContext(s),Ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function O(q){for(let pe=0;pe<q.removed.length;pe++){let ce=q.removed[pe],Te=w.indexOf(ce);Te>=0&&(w[Te]=null,y[Te].disconnect(ce))}for(let pe=0;pe<q.added.length;pe++){let ce=q.added[pe],Te=w.indexOf(ce);if(Te===-1){for(let Ce=0;Ce<y.length;Ce++)if(Ce>=w.length){w.push(ce),Te=Ce;break}else if(w[Ce]===null){w[Ce]=ce,Te=Ce;break}if(Te===-1)break}let Ge=y[Te];Ge&&Ge.connect(ce)}}let V=new D,N=new D;function K(q,pe,ce){V.setFromMatrixPosition(pe.matrixWorld),N.setFromMatrixPosition(ce.matrixWorld);let Te=V.distanceTo(N),Ge=pe.projectionMatrix.elements,Ce=ce.projectionMatrix.elements,Ye=Ge[14]/(Ge[10]-1),re=Ge[14]/(Ge[10]+1),X=(Ge[9]+1)/Ge[5],ie=(Ge[9]-1)/Ge[5],ee=(Ge[8]-1)/Ge[0],oe=(Ce[8]+1)/Ce[0],ue=Ye*ee,Pe=Ye*oe,be=Te/(-ee+oe),Se=be*-ee;if(pe.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Se),q.translateZ(be),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ge[10]===-1)q.projectionMatrix.copy(pe.projectionMatrix),q.projectionMatrixInverse.copy(pe.projectionMatrixInverse);else{let Fe=Ye+be,U=re+be,ot=ue-Se,et=Pe+(Te-Se),I=X*re/U*Fe,A=ie*re/U*Fe;q.projectionMatrix.makePerspective(ot,et,I,A,Fe,U),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function W(q,pe){pe===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(pe.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let pe=q.near,ce=q.far;p.texture!==null&&(p.depthNear>0&&(pe=p.depthNear),p.depthFar>0&&(ce=p.depthFar)),P.near=S.near=T.near=pe,P.far=S.far=T.far=ce,(F!==P.near||B!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,B=P.far),P.layers.mask=q.layers.mask|6,T.layers.mask=P.layers.mask&-5,S.layers.mask=P.layers.mask&-3;let Te=q.parent,Ge=P.cameras;W(P,Te);for(let Ce=0;Ce<Ge.length;Ce++)W(Ge[Ce],Te);Ge.length===2?K(P,T,S):P.projectionMatrix.copy(T.projectionMatrix),ae(q,P,Te)};function ae(q,pe,ce){ce===null?q.matrix.copy(pe.matrixWorld):(q.matrix.copy(ce.matrixWorld),q.matrix.invert(),q.matrix.multiply(pe.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(pe.projectionMatrix),q.projectionMatrixInverse.copy(pe.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=tr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(q){c=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(q){return m[q]};let me=null;function _e(q,pe){if(h=pe.getViewerPose(l||a),x=pe,h!==null){let ce=h.views;d!==null&&(e.setRenderTargetFramebuffer(g,d.framebuffer),e.setRenderTarget(g));let Te=!1;ce.length!==P.cameras.length&&(P.cameras.length=0,Te=!0);for(let re=0;re<ce.length;re++){let X=ce[re],ie=null;if(d!==null)ie=d.getViewport(X);else{let oe=u.getViewSubImage(f,X);ie=oe.viewport,re===0&&(e.setRenderTargetTextures(g,oe.colorTexture,oe.depthStencilTexture),e.setRenderTarget(g))}let ee=C[re];ee===void 0&&(ee=new $t,ee.layers.enable(re),ee.viewport=new mt,C[re]=ee),ee.matrix.fromArray(X.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(X.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(ie.x,ie.y,ie.width,ie.height),re===0&&(P.matrix.copy(ee.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Te===!0&&P.cameras.push(ee)}let Ge=s.enabledFeatures;if(Ge&&Ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let re=u.getDepthInformation(ce[0]);re&&re.isValid&&re.texture&&p.init(re,s.renderState)}if(Ge&&Ge.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let re=0;re<ce.length;re++){let X=ce[re].camera;if(X){let ie=m[X];ie||(ie=new ao,m[X]=ie);let ee=u.getCameraImage(X);ie.sourceTexture=ee}}}}for(let ce=0;ce<y.length;ce++){let Te=w[ce],Ge=y[ce];Te!==null&&Ge!==void 0&&Ge.update(Te,pe,l||a)}me&&me(q,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),x=null}let Ie=new Fm;Ie.setAnimationLoop(_e),this.setAnimationLoop=function(q){me=q},this.dispose=function(){}}},y1=new We,zm=new Qe;zm.set(-1,0,0,0,1,0,0,0,1);function M1(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Ju(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,b,_,g){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,g)):m.isMeshMatcapMaterial?(r(p,m),x(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?c(p,m,b,_):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===fn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===fn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let b=e.get(m),_=b.envMap,g=b.envMapRotation;_&&(p.envMap.value=_,p.envMapRotation.value.setFromMatrix4(y1.makeRotationFromEuler(g)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(zm),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,b,_){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*b,p.scale.value=_*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,b){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===fn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let b=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function S1(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(g,y){let w=y.program;n.uniformBlockBinding(g,w)}function l(g,y){let w=s[g.id];w===void 0&&(p(g),w=h(g),s[g.id]=w,g.addEventListener("dispose",b));let E=y.program;n.updateUBOMapping(g,E);let M=e.render.frame;r[g.id]!==M&&(f(g),r[g.id]=M)}function h(g){let y=u();g.__bindingPointIndex=y;let w=i.createBuffer(),E=g.__size,M=g.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,E,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,w),w}function u(){for(let g=0;g<o;g++)if(a.indexOf(g)===-1)return a.push(g),g;return Ke("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(g){let y=s[g.id],w=g.uniforms,E=g.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let M=0,T=w.length;M<T;M++){let S=w[M];if(Array.isArray(S))for(let C=0,P=S.length;C<P;C++)d(S[C],M,C,E);else d(S,M,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(g,y,w,E){if(v(g,y,w,E)===!0){let M=g.__offset,T=g.value;if(Array.isArray(T)){let S=0;for(let C=0;C<T.length;C++){let P=T[C],F=m(P);x(P,g.__data,S),typeof P!="number"&&typeof P!="boolean"&&!P.isMatrix3&&!ArrayBuffer.isView(P)&&(S+=F.storage/Float32Array.BYTES_PER_ELEMENT)}}else x(T,g.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,g.__data)}}function x(g,y,w){typeof g=="number"||typeof g=="boolean"?y[0]=g:g.isMatrix3?(y[0]=g.elements[0],y[1]=g.elements[1],y[2]=g.elements[2],y[3]=0,y[4]=g.elements[3],y[5]=g.elements[4],y[6]=g.elements[5],y[7]=0,y[8]=g.elements[6],y[9]=g.elements[7],y[10]=g.elements[8],y[11]=0):ArrayBuffer.isView(g)?y.set(new g.constructor(g.buffer,g.byteOffset,y.length)):g.toArray(y,w)}function v(g,y,w,E){let M=g.value,T=y+"_"+w;if(E[T]===void 0)return typeof M=="number"||typeof M=="boolean"?E[T]=M:ArrayBuffer.isView(M)?E[T]=M.slice():E[T]=M.clone(),!0;{let S=E[T];if(typeof M=="number"||typeof M=="boolean"){if(S!==M)return E[T]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(S.equals(M)===!1)return S.copy(M),!0}}return!1}function p(g){let y=g.uniforms,w=0,E=16;for(let T=0,S=y.length;T<S;T++){let C=Array.isArray(y[T])?y[T]:[y[T]];for(let P=0,F=C.length;P<F;P++){let B=C[P],L=Array.isArray(B.value)?B.value:[B.value];for(let k=0,O=L.length;k<O;k++){let V=L[k],N=m(V),K=w%E,W=K%N.boundary,ae=K+W;w+=W,ae!==0&&E-ae<N.storage&&(w+=E-ae),B.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=w,w+=N.storage}}}let M=w%E;return M>0&&(w+=E-M),g.__size=w,g.__cache={},this}function m(g){let y={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(y.boundary=4,y.storage=4):g.isVector2?(y.boundary=8,y.storage=8):g.isVector3||g.isColor?(y.boundary=16,y.storage=12):g.isVector4?(y.boundary=16,y.storage=16):g.isMatrix3?(y.boundary=48,y.storage=48):g.isMatrix4?(y.boundary=64,y.storage=64):g.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(y.boundary=16,y.storage=g.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",g),y}function b(g){let y=g.target;y.removeEventListener("dispose",b);let w=a.indexOf(y.__bindingPointIndex);a.splice(w,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function _(){for(let g in s)i.deleteBuffer(s[g]);a=[],s={},r={}}return{bind:c,update:l,dispose:_}}var w1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xi=null;function T1(){return Xi===null&&(Xi=new ci(w1,16,16,Ns,Vn),Xi.name="DFG_LUT",Xi.minFilter=Ft,Xi.magFilter=Ft,Xi.wrapS=ri,Xi.wrapT=ri,Xi.generateMipmaps=!1,Xi.needsUpdate=!0),Xi}var hh=class{constructor(e={}){let{canvas:t=em(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=zn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let v=d,p=new Set([El,Al,Tl]),m=new Set([zn,Mi,ua,fa,Ml,Sl]),b=new Uint32Array(4),_=new Int32Array(4),g=new D,y=null,w=null,E=[],M=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,C=!1,P=null,F=null,B=null,L=null;this._outputColorSpace=Ct;let k=0,O=0,V=null,N=-1,K=null,W=new mt,ae=new mt,me=null,_e=new ke(0),Ie=0,q=t.width,pe=t.height,ce=1,Te=null,Ge=null,Ce=new mt(0,0,q,pe),Ye=new mt(0,0,q,pe),re=!1,X=new ta,ie=!1,ee=!1,oe=new We,ue=new D,Pe=new mt,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function Fe(){return V===null?ce:1}let U=n;function ot(R,G){return t.getContext(R,G)}try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"185"}`),t.addEventListener("webglcontextlost",Wt,!1),t.addEventListener("webglcontextrestored",It,!1),t.addEventListener("webglcontextcreationerror",Pi,!1),U===null){let G="webgl2";if(U=ot(G,R),U===null)throw ot(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(R){throw Ke("WebGLRenderer: "+R.message),R}let et,I,A,H,J,se,j,he,Z,te,ge,Oe,xe,ve,Be,Je,tt,z,ye,le,Me,Re,fe;function qe(){et=new L_(U),et.init(),Me=new x1(U,et),I=new w_(U,et,e,Me),A=new g1(U,et),I.reversedDepthBuffer&&f&&A.buffers.depth.setReversed(!0),F=U.createFramebuffer(),B=U.createFramebuffer(),L=U.createFramebuffer(),H=new N_(U),J=new n1,se=new b1(U,et,A,J,I,Me,H),j=new I_(S),he=new Bb(U),Re=new M_(U,he),Z=new D_(U,he,H,Re),te=new O_(U,Z,he,Re,H),z=new U_(U,I,se),Be=new T_(J),ge=new t1(S,j,et,I,Re,Be),Oe=new M1(S,J),xe=new s1,ve=new h1(et),tt=new y_(S,j,A,te,x,c),Je=new m1(S,te,I),fe=new S1(U,H,I,A),ye=new S_(U,et,H),le=new F_(U,et,H),H.programs=ge.programs,S.capabilities=I,S.extensions=et,S.properties=J,S.renderLists=xe,S.shadowMap=Je,S.state=A,S.info=H}qe(),v!==zn&&(T=new B_(v,t.width,t.height,o,s,r));let ze=new _f(S,U);this.xr=ze,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let R=et.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=et.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(R){R!==void 0&&(ce=R,this.setSize(q,pe,!1))},this.getSize=function(R){return R.set(q,pe)},this.setSize=function(R,G,ne=!0){if(ze.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}q=R,pe=G,t.width=Math.floor(R*ce),t.height=Math.floor(G*ce),ne===!0&&(t.style.width=R+"px",t.style.height=G+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(q*ce,pe*ce).floor()},this.setDrawingBufferSize=function(R,G,ne){q=R,pe=G,ce=ne,t.width=Math.floor(R*ne),t.height=Math.floor(G*ne),this.setViewport(0,0,R,G)},this.setEffects=function(R){if(v===zn){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let G=0;G<R.length;G++)if(R[G].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(W)},this.getViewport=function(R){return R.copy(Ce)},this.setViewport=function(R,G,ne,$){R.isVector4?Ce.set(R.x,R.y,R.z,R.w):Ce.set(R,G,ne,$),A.viewport(W.copy(Ce).multiplyScalar(ce).round())},this.getScissor=function(R){return R.copy(Ye)},this.setScissor=function(R,G,ne,$){R.isVector4?Ye.set(R.x,R.y,R.z,R.w):Ye.set(R,G,ne,$),A.scissor(ae.copy(Ye).multiplyScalar(ce).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(R){A.setScissorTest(re=R)},this.setOpaqueSort=function(R){Te=R},this.setTransparentSort=function(R){Ge=R},this.getClearColor=function(R){return R.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor(...arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha(...arguments)},this.clear=function(R=!0,G=!0,ne=!0){let $=0;if(R){let Q=!1;if(V!==null){let Ee=V.texture.format;Q=p.has(Ee)}if(Q){let Ee=V.texture.type,Ne=m.has(Ee),Ae=tt.getClearColor(),He=tt.getClearAlpha(),Xe=Ae.r,nt=Ae.g,at=Ae.b;Ne?(b[0]=Xe,b[1]=nt,b[2]=at,b[3]=He,U.clearBufferuiv(U.COLOR,0,b)):(_[0]=Xe,_[1]=nt,_[2]=at,_[3]=He,U.clearBufferiv(U.COLOR,0,_))}else $|=U.COLOR_BUFFER_BIT}G&&($|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&($|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&U.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),P=R},this.dispose=function(){t.removeEventListener("webglcontextlost",Wt,!1),t.removeEventListener("webglcontextrestored",It,!1),t.removeEventListener("webglcontextcreationerror",Pi,!1),tt.dispose(),xe.dispose(),ve.dispose(),J.dispose(),j.dispose(),te.dispose(),Re.dispose(),fe.dispose(),ge.dispose(),ze.dispose(),ze.removeEventListener("sessionstart",md),ze.removeEventListener("sessionend",gd),Vs.stop()};function Wt(R){R.preventDefault(),Ja("WebGLRenderer: Context Lost."),C=!0}function It(){Ja("WebGLRenderer: Context Restored."),C=!1;let R=H.autoReset,G=Je.enabled,ne=Je.autoUpdate,$=Je.needsUpdate,Q=Je.type;qe(),H.autoReset=R,Je.enabled=G,Je.autoUpdate=ne,Je.needsUpdate=$,Je.type=Q}function Pi(R){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ii(R){let G=R.target;G.removeEventListener("dispose",Ii),Hg(G)}function Hg(R){Wg(R),J.remove(R)}function Wg(R){let G=J.get(R).programs;G!==void 0&&(G.forEach(function(ne){ge.releaseProgram(ne)}),R.isShaderMaterial&&ge.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,ne,$,Q,Ee){G===null&&(G=be);let Ne=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Ae=jg(R,G,ne,$,Q);A.setMaterial($,Ne);let He=ne.index,Xe=1;if($.wireframe===!0){if(He=Z.getWireframeAttribute(ne),He===void 0)return;Xe=2}let nt=ne.drawRange,at=ne.attributes.position,je=nt.start*Xe,wt=(nt.start+nt.count)*Xe;Ee!==null&&(je=Math.max(je,Ee.start*Xe),wt=Math.min(wt,(Ee.start+Ee.count)*Xe)),He!==null?(je=Math.max(je,0),wt=Math.min(wt,He.count)):at!=null&&(je=Math.max(je,0),wt=Math.min(wt,at.count));let Kt=wt-je;if(Kt<0||Kt===1/0)return;Re.setup(Q,$,Ae,ne,He);let qt,At=ye;if(He!==null&&(qt=he.get(He),At=le,At.setIndex(qt)),Q.isMesh)$.wireframe===!0?(A.setLineWidth($.wireframeLinewidth*Fe()),At.setMode(U.LINES)):At.setMode(U.TRIANGLES);else if(Q.isLine){let yn=$.linewidth;yn===void 0&&(yn=1),A.setLineWidth(yn*Fe()),Q.isLineSegments?At.setMode(U.LINES):Q.isLineLoop?At.setMode(U.LINE_LOOP):At.setMode(U.LINE_STRIP)}else Q.isPoints?At.setMode(U.POINTS):Q.isSprite&&At.setMode(U.TRIANGLES);if(Q.isBatchedMesh)if(et.get("WEBGL_multi_draw"))At.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let yn=Q._multiDrawStarts,De=Q._multiDrawCounts,jn=Q._multiDrawCount,pt=He?he.get(He).bytesPerElement:1,ni=J.get($).currentProgram.getUniforms();for(let Li=0;Li<jn;Li++)ni.setValue(U,"_gl_DrawID",Li),At.render(yn[Li]/pt,De[Li])}else if(Q.isInstancedMesh)At.renderInstances(je,Kt,Q.count);else if(ne.isInstancedBufferGeometry){let yn=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,De=Math.min(ne.instanceCount,yn);At.renderInstances(je,Kt,De)}else At.render(je,Kt)};function pd(R,G,ne){R.transparent===!0&&R.side===en&&R.forceSinglePass===!1?(R.side=fn,R.needsUpdate=!0,Zo(R,G,ne),R.side=vi,R.needsUpdate=!0,Zo(R,G,ne),R.side=en):Zo(R,G,ne)}this.compile=function(R,G,ne=null){ne===null&&(ne=R),w=ve.get(ne),w.init(G),M.push(w),ne.traverseVisible(function(Q){Q.isLight&&Q.layers.test(G.layers)&&(w.pushLight(Q),Q.castShadow&&w.pushShadow(Q))}),R!==ne&&R.traverseVisible(function(Q){Q.isLight&&Q.layers.test(G.layers)&&(w.pushLight(Q),Q.castShadow&&w.pushShadow(Q))}),w.setupLights();let $=new Set;return R.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Ee=Q.material;if(Ee)if(Array.isArray(Ee))for(let Ne=0;Ne<Ee.length;Ne++){let Ae=Ee[Ne];pd(Ae,ne,Q),$.add(Ae)}else pd(Ee,ne,Q),$.add(Ee)}),w=M.pop(),$},this.compileAsync=function(R,G,ne=null){let $=this.compile(R,G,ne);return new Promise(Q=>{function Ee(){if($.forEach(function(Ne){J.get(Ne).currentProgram.isReady()&&$.delete(Ne)}),$.size===0){Q(R);return}setTimeout(Ee,10)}et.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Eh=null;function qg(R){Eh&&Eh(R)}function md(){Vs.stop()}function gd(){Vs.start()}let Vs=new Fm;Vs.setAnimationLoop(qg),typeof self<"u"&&Vs.setContext(self),this.setAnimationLoop=function(R){Eh=R,ze.setAnimationLoop(R),R===null?Vs.stop():Vs.start()},ze.addEventListener("sessionstart",md),ze.addEventListener("sessionend",gd),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;P!==null&&P.renderStart(R,G);let ne=ze.enabled===!0&&ze.isPresenting===!0,$=T!==null&&(V===null||ne)&&T.begin(S,V);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ze.enabled===!0&&ze.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(ze.cameraAutoUpdate===!0&&ze.updateCamera(G),G=ze.getCamera()),R.isScene===!0&&R.onBeforeRender(S,R,G,V),w=ve.get(R,M.length),w.init(G),w.state.textureUnits=se.getTextureUnits(),M.push(w),oe.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),X.setFromProjectionMatrix(oe,xi,G.reversedDepth),ee=this.localClippingEnabled,ie=Be.init(this.clippingPlanes,ee),y=xe.get(R,E.length),y.init(),E.push(y),ze.enabled===!0&&ze.isPresenting===!0){let Ne=S.xr.getDepthSensingMesh();Ne!==null&&Rh(Ne,G,-1/0,S.sortObjects)}Rh(R,G,0,S.sortObjects),y.finish(),S.sortObjects===!0&&y.sort(Te,Ge,G.reversedDepth),Se=ze.enabled===!1||ze.isPresenting===!1||ze.hasDepthSensing()===!1,Se&&tt.addToRenderList(y,R),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ie===!0&&Be.beginShadows();let Q=w.state.shadowsArray;if(Je.render(Q,R,G),ie===!0&&Be.endShadows(),($&&T.hasRenderPass())===!1){let Ne=y.opaque,Ae=y.transmissive;if(w.setupLights(),G.isArrayCamera){let He=G.cameras;if(Ae.length>0)for(let Xe=0,nt=He.length;Xe<nt;Xe++){let at=He[Xe];xd(Ne,Ae,R,at)}Se&&tt.render(R);for(let Xe=0,nt=He.length;Xe<nt;Xe++){let at=He[Xe];bd(y,R,at,at.viewport)}}else Ae.length>0&&xd(Ne,Ae,R,G),Se&&tt.render(R),bd(y,R,G)}V!==null&&O===0&&(se.updateMultisampleRenderTarget(V),se.updateRenderTargetMipmap(V)),$&&T.end(S),R.isScene===!0&&R.onAfterRender(S,R,G),Re.resetDefaultState(),N=-1,K=null,M.pop(),M.length>0?(w=M[M.length-1],se.setTextureUnits(w.state.textureUnits),ie===!0&&Be.setGlobalState(S.clippingPlanes,w.state.camera)):w=null,E.pop(),E.length>0?y=E[E.length-1]:y=null,P!==null&&P.renderEnd()};function Rh(R,G,ne,$){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)ne=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLightProbeGrid)w.pushLightProbeGrid(R);else if(R.isLight)w.pushLight(R),R.castShadow&&w.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||X.intersectsSprite(R)){$&&Pe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(oe);let Ne=te.update(R),Ae=R.material;Ae.visible&&y.push(R,Ne,Ae,ne,Pe.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||X.intersectsObject(R))){let Ne=te.update(R),Ae=R.material;if($&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Pe.copy(R.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),Pe.copy(Ne.boundingSphere.center)),Pe.applyMatrix4(R.matrixWorld).applyMatrix4(oe)),Array.isArray(Ae)){let He=Ne.groups;for(let Xe=0,nt=He.length;Xe<nt;Xe++){let at=He[Xe],je=Ae[at.materialIndex];je&&je.visible&&y.push(R,Ne,je,ne,Pe.z,at)}}else Ae.visible&&y.push(R,Ne,Ae,ne,Pe.z,null)}}let Ee=R.children;for(let Ne=0,Ae=Ee.length;Ne<Ae;Ne++)Rh(Ee[Ne],G,ne,$)}function bd(R,G,ne,$){let{opaque:Q,transmissive:Ee,transparent:Ne}=R;w.setupLightsView(ne),ie===!0&&Be.setGlobalState(S.clippingPlanes,ne),$&&A.viewport(W.copy($)),Q.length>0&&Jo(Q,G,ne),Ee.length>0&&Jo(Ee,G,ne),Ne.length>0&&Jo(Ne,G,ne),A.buffers.depth.setTest(!0),A.buffers.depth.setMask(!0),A.buffers.color.setMask(!0),A.setPolygonOffset(!1)}function xd(R,G,ne,$){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[$.id]===void 0){let je=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[$.id]=new wn(1,1,{generateMipmaps:!0,type:je?Vn:zn,minFilter:yi,samples:Math.max(4,I.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace})}let Ee=w.state.transmissionRenderTarget[$.id],Ne=$.viewport||W;Ee.setSize(Ne.z*S.transmissionResolutionScale,Ne.w*S.transmissionResolutionScale);let Ae=S.getRenderTarget(),He=S.getActiveCubeFace(),Xe=S.getActiveMipmapLevel();S.setRenderTarget(Ee),S.getClearColor(_e),Ie=S.getClearAlpha(),Ie<1&&S.setClearColor(16777215,.5),S.clear(),Se&&tt.render(ne);let nt=S.toneMapping;S.toneMapping=Qn;let at=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),w.setupLightsView($),ie===!0&&Be.setGlobalState(S.clippingPlanes,$),Jo(R,ne,$),se.updateMultisampleRenderTarget(Ee),se.updateRenderTargetMipmap(Ee),et.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let wt=0,Kt=G.length;wt<Kt;wt++){let qt=G[wt],{object:At,geometry:yn,material:De,group:jn}=qt;if(De.side===en&&At.layers.test($.layers)){let pt=De.side;De.side=fn,De.needsUpdate=!0,vd(At,ne,$,yn,De,jn),De.side=pt,De.needsUpdate=!0,je=!0}}je===!0&&(se.updateMultisampleRenderTarget(Ee),se.updateRenderTargetMipmap(Ee))}S.setRenderTarget(Ae,He,Xe),S.setClearColor(_e,Ie),at!==void 0&&($.viewport=at),S.toneMapping=nt}function Jo(R,G,ne){let $=G.isScene===!0?G.overrideMaterial:null;for(let Q=0,Ee=R.length;Q<Ee;Q++){let Ne=R[Q],{object:Ae,geometry:He,group:Xe}=Ne,nt=Ne.material;nt.allowOverride===!0&&$!==null&&(nt=$),Ae.layers.test(ne.layers)&&vd(Ae,G,ne,He,nt,Xe)}}function vd(R,G,ne,$,Q,Ee){R.onBeforeRender(S,G,ne,$,Q,Ee),R.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Q.onBeforeRender(S,G,ne,$,R,Ee),Q.transparent===!0&&Q.side===en&&Q.forceSinglePass===!1?(Q.side=fn,Q.needsUpdate=!0,S.renderBufferDirect(ne,G,$,Q,R,Ee),Q.side=vi,Q.needsUpdate=!0,S.renderBufferDirect(ne,G,$,Q,R,Ee),Q.side=en):S.renderBufferDirect(ne,G,$,Q,R,Ee),R.onAfterRender(S,G,ne,$,Q,Ee)}function Zo(R,G,ne){G.isScene!==!0&&(G=be);let $=J.get(R),Q=w.state.lights,Ee=w.state.shadowsArray,Ne=Q.state.version,Ae=ge.getParameters(R,Q.state,Ee,G,ne,w.state.lightProbeGridArray),He=ge.getProgramCacheKey(Ae),Xe=$.programs;$.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?G.environment:null,$.fog=G.fog;let nt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;$.envMap=j.get(R.envMap||$.environment,nt),$.envMapRotation=$.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,Xe===void 0&&(R.addEventListener("dispose",Ii),Xe=new Map,$.programs=Xe);let at=Xe.get(He);if(at!==void 0){if($.currentProgram===at&&$.lightsStateVersion===Ne)return yd(R,Ae),at}else Ae.uniforms=ge.getUniforms(R),P!==null&&R.isNodeMaterial&&P.build(R,ne,Ae),R.onBeforeCompile(Ae,S),at=ge.acquireProgram(Ae,He),Xe.set(He,at),$.uniforms=Ae.uniforms;let je=$.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(je.clippingPlanes=Be.uniform),yd(R,Ae),$.needsLights=Yg(R),$.lightsStateVersion=Ne,$.needsLights&&(je.ambientLightColor.value=Q.state.ambient,je.lightProbe.value=Q.state.probe,je.directionalLights.value=Q.state.directional,je.directionalLightShadows.value=Q.state.directionalShadow,je.spotLights.value=Q.state.spot,je.spotLightShadows.value=Q.state.spotShadow,je.rectAreaLights.value=Q.state.rectArea,je.ltc_1.value=Q.state.rectAreaLTC1,je.ltc_2.value=Q.state.rectAreaLTC2,je.pointLights.value=Q.state.point,je.pointLightShadows.value=Q.state.pointShadow,je.hemisphereLights.value=Q.state.hemi,je.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,je.spotLightMatrix.value=Q.state.spotLightMatrix,je.spotLightMap.value=Q.state.spotLightMap,je.pointShadowMatrix.value=Q.state.pointShadowMatrix),$.lightProbeGrid=w.state.lightProbeGridArray.length>0,$.currentProgram=at,$.uniformsList=null,at}function _d(R){if(R.uniformsList===null){let G=R.currentProgram.getUniforms();R.uniformsList=ga.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function yd(R,G){let ne=J.get(R);ne.outputColorSpace=G.outputColorSpace,ne.batching=G.batching,ne.batchingColor=G.batchingColor,ne.instancing=G.instancing,ne.instancingColor=G.instancingColor,ne.instancingMorph=G.instancingMorph,ne.skinning=G.skinning,ne.morphTargets=G.morphTargets,ne.morphNormals=G.morphNormals,ne.morphColors=G.morphColors,ne.morphTargetsCount=G.morphTargetsCount,ne.numClippingPlanes=G.numClippingPlanes,ne.numIntersection=G.numClipIntersection,ne.vertexAlphas=G.vertexAlphas,ne.vertexTangents=G.vertexTangents,ne.toneMapping=G.toneMapping}function Xg(R,G){if(R.length===0)return null;if(R.length===1)return R[0].texture!==null?R[0]:null;g.setFromMatrixPosition(G.matrixWorld);for(let ne=0,$=R.length;ne<$;ne++){let Q=R[ne];if(Q.texture!==null&&Q.boundingBox.containsPoint(g))return Q}return null}function jg(R,G,ne,$,Q){G.isScene!==!0&&(G=be),se.resetTextureUnits();let Ee=G.fog,Ne=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?G.environment:null,Ae=V===null?S.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ct.workingColorSpace,He=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Xe=j.get($.envMap||Ne,He),nt=$.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,at=!!ne.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),je=!!ne.morphAttributes.position,wt=!!ne.morphAttributes.normal,Kt=!!ne.morphAttributes.color,qt=Qn;$.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(qt=S.toneMapping);let At=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,yn=At!==void 0?At.length:0,De=J.get($),jn=w.state.lights;if(ie===!0&&(ee===!0||R!==K)){let Lt=R===K&&$.id===N;Be.setState($,R,Lt)}let pt=!1;$.version===De.__version?(De.needsLights&&De.lightsStateVersion!==jn.state.version||De.outputColorSpace!==Ae||Q.isBatchedMesh&&De.batching===!1||!Q.isBatchedMesh&&De.batching===!0||Q.isBatchedMesh&&De.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&De.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&De.instancing===!1||!Q.isInstancedMesh&&De.instancing===!0||Q.isSkinnedMesh&&De.skinning===!1||!Q.isSkinnedMesh&&De.skinning===!0||Q.isInstancedMesh&&De.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&De.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&De.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&De.instancingMorph===!1&&Q.morphTexture!==null||De.envMap!==Xe||$.fog===!0&&De.fog!==Ee||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==Be.numPlanes||De.numIntersection!==Be.numIntersection)||De.vertexAlphas!==nt||De.vertexTangents!==at||De.morphTargets!==je||De.morphNormals!==wt||De.morphColors!==Kt||De.toneMapping!==qt||De.morphTargetsCount!==yn||!!De.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(pt=!0):(pt=!0,De.__version=$.version);let ni=De.currentProgram;pt===!0&&(ni=Zo($,G,Q),P&&$.isNodeMaterial&&P.onUpdateProgram($,ni,De));let Li=!1,xs=!1,Rr=!1,Et=ni.getUniforms(),Yt=De.uniforms;if(A.useProgram(ni.program)&&(Li=!0,xs=!0,Rr=!0),$.id!==N&&(N=$.id,xs=!0),De.needsLights){let Lt=Xg(w.state.lightProbeGridArray,Q);De.lightProbeGrid!==Lt&&(De.lightProbeGrid=Lt,xs=!0)}if(Li||K!==R){A.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Et.setValue(U,"projectionMatrix",R.projectionMatrix),Et.setValue(U,"viewMatrix",R.matrixWorldInverse);let _s=Et.map.cameraPosition;_s!==void 0&&_s.setValue(U,ue.setFromMatrixPosition(R.matrixWorld)),I.logarithmicDepthBuffer&&Et.setValue(U,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Et.setValue(U,"isOrthographic",R.isOrthographicCamera===!0),K!==R&&(K=R,xs=!0,Rr=!0)}if(De.needsLights&&(jn.state.directionalShadowMap.length>0&&Et.setValue(U,"directionalShadowMap",jn.state.directionalShadowMap,se),jn.state.spotShadowMap.length>0&&Et.setValue(U,"spotShadowMap",jn.state.spotShadowMap,se),jn.state.pointShadowMap.length>0&&Et.setValue(U,"pointShadowMap",jn.state.pointShadowMap,se)),Q.isSkinnedMesh){Et.setOptional(U,Q,"bindMatrix"),Et.setOptional(U,Q,"bindMatrixInverse");let Lt=Q.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),Et.setValue(U,"boneTexture",Lt.boneTexture,se))}Q.isBatchedMesh&&(Et.setOptional(U,Q,"batchingTexture"),Et.setValue(U,"batchingTexture",Q._matricesTexture,se),Et.setOptional(U,Q,"batchingIdTexture"),Et.setValue(U,"batchingIdTexture",Q._indirectTexture,se),Et.setOptional(U,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Et.setValue(U,"batchingColorTexture",Q._colorsTexture,se));let vs=ne.morphAttributes;if((vs.position!==void 0||vs.normal!==void 0||vs.color!==void 0)&&z.update(Q,ne,ni),(xs||De.receiveShadow!==Q.receiveShadow)&&(De.receiveShadow=Q.receiveShadow,Et.setValue(U,"receiveShadow",Q.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&G.environment!==null&&(Yt.envMapIntensity.value=G.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=T1()),xs){if(Et.setValue(U,"toneMappingExposure",S.toneMappingExposure),De.needsLights&&Kg(Yt,Rr),Ee&&$.fog===!0&&Oe.refreshFogUniforms(Yt,Ee),Oe.refreshMaterialUniforms(Yt,$,ce,pe,w.state.transmissionRenderTarget[R.id]),De.needsLights&&De.lightProbeGrid){let Lt=De.lightProbeGrid;Yt.probesSH.value=Lt.texture,Yt.probesMin.value.copy(Lt.boundingBox.min),Yt.probesMax.value.copy(Lt.boundingBox.max),Yt.probesResolution.value.copy(Lt.resolution)}ga.upload(U,_d(De),Yt,se)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(ga.upload(U,_d(De),Yt,se),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Et.setValue(U,"center",Q.center),Et.setValue(U,"modelViewMatrix",Q.modelViewMatrix),Et.setValue(U,"normalMatrix",Q.normalMatrix),Et.setValue(U,"modelMatrix",Q.matrixWorld),$.uniformsGroups!==void 0){let Lt=$.uniformsGroups;for(let _s=0,Cr=Lt.length;_s<Cr;_s++){let Md=Lt[_s];fe.update(Md,ni),fe.bind(Md,ni)}}return ni}function Kg(R,G){R.ambientLightColor.needsUpdate=G,R.lightProbe.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function Yg(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(R,G,ne){let $=J.get(R);$.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),J.get(R.texture).__webglTexture=G,J.get(R.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:ne,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,G){let ne=J.get(R);ne.__webglFramebuffer=G,ne.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(R,G=0,ne=0){V=R,k=G,O=ne;let $=null,Q=!1,Ee=!1;if(R){let Ae=J.get(R);if(Ae.__useDefaultFramebuffer!==void 0){A.bindFramebuffer(U.FRAMEBUFFER,Ae.__webglFramebuffer),W.copy(R.viewport),ae.copy(R.scissor),me=R.scissorTest,A.viewport(W),A.scissor(ae),A.setScissorTest(me),N=-1;return}else if(Ae.__webglFramebuffer===void 0)se.setupRenderTarget(R);else if(Ae.__hasExternalTextures)se.rebindTextures(R,J.get(R.texture).__webglTexture,J.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let nt=R.depthTexture;if(Ae.__boundDepthTexture!==nt){if(nt!==null&&J.has(nt)&&(R.width!==nt.image.width||R.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(R)}}let He=R.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Ee=!0);let Xe=J.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Xe[G])?$=Xe[G][ne]:$=Xe[G],Q=!0):R.samples>0&&se.useMultisampledRTT(R)===!1?$=J.get(R).__webglMultisampledFramebuffer:Array.isArray(Xe)?$=Xe[ne]:$=Xe,W.copy(R.viewport),ae.copy(R.scissor),me=R.scissorTest}else W.copy(Ce).multiplyScalar(ce).floor(),ae.copy(Ye).multiplyScalar(ce).floor(),me=re;if(ne!==0&&($=F),A.bindFramebuffer(U.FRAMEBUFFER,$)&&A.drawBuffers(R,$),A.viewport(W),A.scissor(ae),A.setScissorTest(me),Q){let Ae=J.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ae.__webglTexture,ne)}else if(Ee){let Ae=G;for(let He=0;He<R.textures.length;He++){let Xe=J.get(R.textures[He]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+He,Xe.__webglTexture,ne,Ae)}}else if(R!==null&&ne!==0){let Ae=J.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ae.__webglTexture,ne)}N=-1},this.readRenderTargetPixels=function(R,G,ne,$,Q,Ee,Ne,Ae=0){if(!(R&&R.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=J.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ne!==void 0&&(He=He[Ne]),He){A.bindFramebuffer(U.FRAMEBUFFER,He);try{let Xe=R.textures[Ae],nt=Xe.format,at=Xe.type;if(R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ae),!I.textureFormatReadable(nt)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!I.textureTypeReadable(at)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-$&&ne>=0&&ne<=R.height-Q&&U.readPixels(G,ne,$,Q,Me.convert(nt),Me.convert(at),Ee)}finally{let Xe=V!==null?J.get(V).__webglFramebuffer:null;A.bindFramebuffer(U.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(R,G,ne,$,Q,Ee,Ne,Ae=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=J.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ne!==void 0&&(He=He[Ne]),He)if(G>=0&&G<=R.width-$&&ne>=0&&ne<=R.height-Q){A.bindFramebuffer(U.FRAMEBUFFER,He);let Xe=R.textures[Ae],nt=Xe.format,at=Xe.type;if(R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ae),!I.textureFormatReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!I.textureTypeReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,je),U.bufferData(U.PIXEL_PACK_BUFFER,Ee.byteLength,U.STREAM_READ),U.readPixels(G,ne,$,Q,Me.convert(nt),Me.convert(at),0);let wt=V!==null?J.get(V).__webglFramebuffer:null;A.bindFramebuffer(U.FRAMEBUFFER,wt);let Kt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await nm(U,Kt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,je),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Ee),U.deleteBuffer(je),U.deleteSync(Kt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,G=null,ne=0){let $=Math.pow(2,-ne),Q=Math.floor(R.image.width*$),Ee=Math.floor(R.image.height*$),Ne=G!==null?G.x:0,Ae=G!==null?G.y:0;se.setTexture2D(R,0),U.copyTexSubImage2D(U.TEXTURE_2D,ne,0,0,Ne,Ae,Q,Ee),A.unbindTexture()},this.copyTextureToTexture=function(R,G,ne=null,$=null,Q=0,Ee=0){let Ne,Ae,He,Xe,nt,at,je,wt,Kt,qt=R.isCompressedTexture?R.mipmaps[Ee]:R.image;if(ne!==null)Ne=ne.max.x-ne.min.x,Ae=ne.max.y-ne.min.y,He=ne.isBox3?ne.max.z-ne.min.z:1,Xe=ne.min.x,nt=ne.min.y,at=ne.isBox3?ne.min.z:0;else{let Yt=Math.pow(2,-Q);Ne=Math.floor(qt.width*Yt),Ae=Math.floor(qt.height*Yt),R.isDataArrayTexture?He=qt.depth:R.isData3DTexture?He=Math.floor(qt.depth*Yt):He=1,Xe=0,nt=0,at=0}$!==null?(je=$.x,wt=$.y,Kt=$.z):(je=0,wt=0,Kt=0);let At=Me.convert(G.format),yn=Me.convert(G.type),De;G.isData3DTexture?(se.setTexture3D(G,0),De=U.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(se.setTexture2DArray(G,0),De=U.TEXTURE_2D_ARRAY):(se.setTexture2D(G,0),De=U.TEXTURE_2D),A.activeTexture(U.TEXTURE0),A.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,G.flipY),A.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),A.pixelStorei(U.UNPACK_ALIGNMENT,G.unpackAlignment);let jn=A.getParameter(U.UNPACK_ROW_LENGTH),pt=A.getParameter(U.UNPACK_IMAGE_HEIGHT),ni=A.getParameter(U.UNPACK_SKIP_PIXELS),Li=A.getParameter(U.UNPACK_SKIP_ROWS),xs=A.getParameter(U.UNPACK_SKIP_IMAGES);A.pixelStorei(U.UNPACK_ROW_LENGTH,qt.width),A.pixelStorei(U.UNPACK_IMAGE_HEIGHT,qt.height),A.pixelStorei(U.UNPACK_SKIP_PIXELS,Xe),A.pixelStorei(U.UNPACK_SKIP_ROWS,nt),A.pixelStorei(U.UNPACK_SKIP_IMAGES,at);let Rr=R.isDataArrayTexture||R.isData3DTexture,Et=G.isDataArrayTexture||G.isData3DTexture;if(R.isDepthTexture){let Yt=J.get(R),vs=J.get(G),Lt=J.get(Yt.__renderTarget),_s=J.get(vs.__renderTarget);A.bindFramebuffer(U.READ_FRAMEBUFFER,Lt.__webglFramebuffer),A.bindFramebuffer(U.DRAW_FRAMEBUFFER,_s.__webglFramebuffer);for(let Cr=0;Cr<He;Cr++)Rr&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,J.get(R).__webglTexture,Q,at+Cr),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,J.get(G).__webglTexture,Ee,Kt+Cr)),U.blitFramebuffer(Xe,nt,Ne,Ae,je,wt,Ne,Ae,U.DEPTH_BUFFER_BIT,U.NEAREST);A.bindFramebuffer(U.READ_FRAMEBUFFER,null),A.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Q!==0||R.isRenderTargetTexture||J.has(R)){let Yt=J.get(R),vs=J.get(G);A.bindFramebuffer(U.READ_FRAMEBUFFER,B),A.bindFramebuffer(U.DRAW_FRAMEBUFFER,L);for(let Lt=0;Lt<He;Lt++)Rr?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Yt.__webglTexture,Q,at+Lt):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Yt.__webglTexture,Q),Et?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,vs.__webglTexture,Ee,Kt+Lt):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,vs.__webglTexture,Ee),Q!==0?U.blitFramebuffer(Xe,nt,Ne,Ae,je,wt,Ne,Ae,U.COLOR_BUFFER_BIT,U.NEAREST):Et?U.copyTexSubImage3D(De,Ee,je,wt,Kt+Lt,Xe,nt,Ne,Ae):U.copyTexSubImage2D(De,Ee,je,wt,Xe,nt,Ne,Ae);A.bindFramebuffer(U.READ_FRAMEBUFFER,null),A.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Et?R.isDataTexture||R.isData3DTexture?U.texSubImage3D(De,Ee,je,wt,Kt,Ne,Ae,He,At,yn,qt.data):G.isCompressedArrayTexture?U.compressedTexSubImage3D(De,Ee,je,wt,Kt,Ne,Ae,He,At,qt.data):U.texSubImage3D(De,Ee,je,wt,Kt,Ne,Ae,He,At,yn,qt):R.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Ee,je,wt,Ne,Ae,At,yn,qt.data):R.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Ee,je,wt,qt.width,qt.height,At,qt.data):U.texSubImage2D(U.TEXTURE_2D,Ee,je,wt,Ne,Ae,At,yn,qt);A.pixelStorei(U.UNPACK_ROW_LENGTH,jn),A.pixelStorei(U.UNPACK_IMAGE_HEIGHT,pt),A.pixelStorei(U.UNPACK_SKIP_PIXELS,ni),A.pixelStorei(U.UNPACK_SKIP_ROWS,Li),A.pixelStorei(U.UNPACK_SKIP_IMAGES,xs),Ee===0&&G.generateMipmaps&&U.generateMipmap(De),A.unbindTexture()},this.initRenderTarget=function(R){J.get(R).__webglFramebuffer===void 0&&se.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?se.setTextureCube(R,0):R.isData3DTexture?se.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?se.setTexture2DArray(R,0):se.setTexture2D(R,0),A.unbindTexture()},this.resetState=function(){k=0,O=0,V=null,A.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var In=[{dpr:2,ms:2,sh:1,bl:5,tris:220},{dpr:1.6,ms:2,sh:1,bl:5,tris:190},{dpr:1.4,ms:0,sh:2,bl:5,tris:160},{dpr:1.2,ms:0,sh:2,bl:4,tris:130},{dpr:1.05,ms:0,sh:3,bl:3,tris:100},{dpr:.85,ms:0,sh:0,bl:0,tris:75}],A1="vec3 CustomToneMapping( vec3 color ) { color *= toneMappingExposure; float p = max( color.r, max( color.g, color.b ) ); color = mix( color, vec3( p ), smoothstep( 1.1, 9., p ) * .6 ) * .74; color = clamp( ( color * ( 2.51 * color + .03 ) ) / ( color * ( 2.43 * color + .59 ) + .14 ), 0., 1. ); return mix( color, color * color * ( 3. - 2. * color ), .12 ); }",E1=new zt(2,2),R1="varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0., 1.); }",yf=(i,e,t={})=>new yt(E1,new on({vertexShader:R1,fragmentShader:i,uniforms:e,depthTest:!1,depthWrite:!1,...t})),C1="vec3 lensApply(sampler2D s, sampler2D l, vec2 u){ return texture2D(s, u).rgb; }";function Vm(i,e,{rung:t=0,safe:n=!1}={}){let s=new hh({canvas:i,antialias:n,powerPreference:"high-performance",stencil:!1}),r=s.getContext(),a=r.getExtension("EXT_color_buffer_float")||r.getExtension("EXT_color_buffer_half_float")?Vn:0;if(a||(n=!0),n){let N=it;N.tonemapping_pars_fragment=N.tonemapping_pars_fragment.replace(/vec3 CustomToneMapping\( vec3 color \) \{[^}]*\}/,A1),on.prototype.onBeforeCompile=K=>{/colorspace_fragment|tonemapping_fragment/.test(K.fragmentShader)||(K.fragmentShader=K.fragmentShader.replace(/\}\s*$/,`
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`))}}s.outputColorSpace=n?Ct:vn,s.toneMapping=n?Eo:Qn,s.shadowMap.enabled=!n,s.shadowMap.autoUpdate=!1,s.shadowMap.type=mr,s.info.autoReset=!1;let o=new nr;o.background=new ke("#223a46");let c=new $t(56,2,.12,900);c.rotation.order="YXZ";let l=new nr,h=new $t(56,2,.03,12);h.layers.enable(3);let u={R:s,scene:o,cam:c,handScene:l,handCam:h,hands:!1,W:844,H:390,dpr:1,rung:Math.min(In.length-1,t),safe:n,rot:!1,time:0,frame:0,sun:null,lens:null,grade:{exposure:1,vignette:.22,bloom:.24,warm:0,sat:1.05,fade:0,fadeCol:new ke("#05090c"),contrast:.12,mist:0}};u.half=n?null:a;let f=0;if(!n)try{f=Math.max(0,...r.getInternalformatParameter(r.RENDERBUFFER,r.RGBA16F,r.SAMPLES))}catch{}let d={type:a,minFilter:Ft,magFilter:Ft,depthBuffer:!1},x=null,v=[],p=new Hi(-1,1,1,-1,0,1),m=new nr,b=yf(`uniform sampler2D t; uniform vec2 px; uniform float first; varying vec2 u;
    vec3 s(vec2 o){ vec3 c = min(texture2D(t, u + o * px).rgb, vec3(24.)); if (first > .5) { float l = max(c.r, max(c.g, c.b)); c *= smoothstep(1.1, 2.8, l); c /= 1. + l * .12; } return c; }
    void main(){ vec3 c = s(vec2(0.)) * .25 + (s(vec2(-1.,-1.)) + s(vec2(1.,-1.)) + s(vec2(-1.,1.)) + s(vec2(1.,1.))) * .125 + (s(vec2(-2.,0.)) + s(vec2(2.,0.)) + s(vec2(0.,-2.)) + s(vec2(0.,2.))) * .0625; gl_FragColor = vec4(c, 1.); }`,{t:{value:null},px:{value:new de},first:{value:0}}),_=yf(`uniform sampler2D t; uniform vec2 px; uniform float k; varying vec2 u;
    void main(){ vec3 c = texture2D(t, u).rgb * .25 + (texture2D(t, u + px * vec2(1.,0.)).rgb + texture2D(t, u - px * vec2(1.,0.)).rgb + texture2D(t, u + px * vec2(0.,1.)).rgb + texture2D(t, u - px * vec2(0.,1.)).rgb) * .125
      + (texture2D(t, u + px).rgb + texture2D(t, u - px).rgb + texture2D(t, u + px * vec2(1.,-1.)).rgb + texture2D(t, u + px * vec2(-1.,1.)).rgb) * .0625; gl_FragColor = vec4(c * k, 1.); }`,{t:{value:null},px:{value:new de},k:{value:1}},{blending:qi,transparent:!0}),g=N=>`uniform sampler2D t, b, L; uniform float ex, vig, bl, warm, sat, fade, time, lensOn, ct, mist; uniform vec3 fc; uniform vec2 px; varying vec2 u;
    ${N}
    vec3 film(vec3 x){ float p = max(x.r, max(x.g, x.b)); x = mix(x, vec3(p), smoothstep(1.1, 9., p) * .6); x *= .74; return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.); }
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.99, 78.23))) * 43758.5); }
    void main(){
      vec3 c = lensOn > .5 ? lensApply(t, L, u) : texture2D(t, u).rgb, g = texture2D(b, u).rgb;
      c += g * bl; c = mix(c, vec3(.62, .74, .78), mist * .5); vec2 q = u - .5; float v = dot(q * vec2(.9, 1.), q * vec2(.9, 1.)); c *= 1. - vig * smoothstep(.06, .5, v) * 1.4;
      c *= ex; c *= mix(vec3(1.), vec3(1.07, 1., .88), warm);
      c = film(c); float l = dot(c, vec3(.2126, .7152, .0722)); c = max(vec3(0.), mix(vec3(l), c, sat)); c = mix(c, c * c * (3. - 2. * c), ct);
      c = mix(c, fc, fade);
      gl_FragColor = vec4(mix(c * 12.92, 1.055 * pow(max(c, vec3(0.)), vec3(1. / 2.4)) - .055, step(.0031308, c)) + (h(u * 731. + time) - .5) * .010, 1.);
    }`,y=new ci(new Uint8Array([128,128,0,0]),1,1);y.needsUpdate=!0;let w=yf(g(C1),{t:{value:null},b:{value:null},L:{value:y},lensOn:{value:0},ex:{value:1},vig:{value:.3},bl:{value:.6},warm:{value:0},sat:{value:1},fade:{value:0},ct:{value:.1},mist:{value:0},fc:{value:null},time:{value:0},px:{value:new de}});u.setLens=N=>{u.lens=N,N&&N.glsl&&(w.material.fragmentShader=g(N.glsl),Object.assign(w.material.uniforms,N.uniforms||{}),w.material.needsUpdate=!0)};let E=(N,K)=>{m.children.length=0,m.children.push(N),s.setRenderTarget(K),s.render(m,p)};function M(){if(n)return;let N=In[u.rung],K=Math.max(2,Math.round(u.W*u.dpr)),W=Math.max(2,Math.round(u.H*u.dpr));x&&x.dispose(),v.forEach(_e=>_e.dispose()),v.length=0,x=new wn(K,W,{...d,depthBuffer:!0,samples:Math.min(f,N.ms*(u.touch?1:2))});let ae=K>>1,me=W>>1;for(let _e=0;_e<Math.max(1,N.bl)&&me>6;_e++)v.push(new wn(ae,me,d)),ae>>=1,me>>=1}u.touch=ys.touch;let T=-1;u.resize=N=>{Sd(e);let K=T!==ys.n,W=ys.W,ae=ys.H,me=Math.sqrt(19e5/(W*ae)),_e=Math.min(devicePixelRatio||1,2,In[u.rung].dpr,Math.max(1,me));return!N&&!K&&_e===u.dpr?!1:(T=ys.n,u.W=W,u.H=ae,u.dpr=_e,u.rot=ys.rot,s.setPixelRatio(_e),s.setSize(W,ae,!1),i.style.width=W+"px",i.style.height=ae+"px",c.aspect=h.aspect=W/ae,u.fov=2*Math.atan(Math.max(Math.tan(28*Math.PI/180),Math.tan(43.6*Math.PI/180)/(W/ae)))*180/Math.PI,c.fov=u.fov,h.fov=Math.min(56,u.fov),c.updateProjectionMatrix(),h.updateProjectionMatrix(),M(),u.onResize&&u.onResize(W,ae),!0)},u.px=N=>u.rot?N.clientY:N.clientX,u.py=N=>u.rot?ys.iw-N.clientX:N.clientY;let S=null,C=-1;u.render=N=>{u.time+=N;let K=u.grade,W=In[u.rung].sh;if(!n&&W&&u.frame++%W===0&&(s.shadowMap.needsUpdate=!0),n&&(s.toneMappingExposure=K.exposure),s.setRenderTarget(n?null:x),s.render(o,c),u.hands){s.autoClear=!1,s.clearDepth();let q=s.shadowMap.enabled;s.shadowMap.enabled=!1,l.environment=o.environment,s.render(l,h),s.shadowMap.enabled=q,s.autoClear=!0}if(n){S||(S=document.createElement("div"),S.style.cssText="position:absolute;inset:0;pointer-events:none;background:#05090c;opacity:0",i.after(S));let q=Math.round(K.fade*50)/50;q!==C&&(C=q,S.style.opacity=q);return}let ae=x;if(In[u.rung].bl&&v.forEach((q,pe)=>{b.material.uniforms.t.value=ae.texture,b.material.uniforms.first.value=pe?0:1,b.material.uniforms.px.value.set(1/ae.width,1/ae.height),E(b,q),ae=q}),In[u.rung].bl){s.autoClear=!1;for(let q=v.length-1;q>0;q--)_.material.uniforms.t.value=v[q].texture,_.material.uniforms.px.value.set(1/v[q].width,1/v[q].height),_.material.uniforms.k.value=.85,E(_,v[q-1]);s.autoClear=!0}let me=w.material.uniforms,_e=u.lens,Ie=_e&&_e.active&&_e.texture;me.t.value=x.texture,me.b.value=v[0].texture,me.lensOn.value=Ie?1:0,me.L.value=Ie?_e.texture:y,me.ex.value=K.exposure,me.vig.value=K.vignette,me.bl.value=In[u.rung].bl?K.bloom:0,me.warm.value=K.warm,me.sat.value=K.sat,me.fade.value=K.fade,me.fc.value=K.fadeCol,me.ct.value=K.contrast,me.mist.value=K.mist,me.time.value=u.time%10,E(w,null)};let P=u.eye={x:0,y:1.66,z:6,yaw:0,pitch:-.3,bob:0,v:0,shake:0,kick:0,kv:0,zoom:0,roll:0,pit:0,sway:0,sv:0},F=new _t,B=new _t,L=new un(0,0,0,"YXZ"),k=new un(0,0,0,"XYZ"),O={pos:new D,quat:new _t,fov:56},V=new D;return u.shake=N=>{P.shake=Math.min(1.6,Math.max(P.shake,N))},u.kick=N=>{P.kv-=N},u.playPose=(N,K,W,ae)=>{P.x=K.x,P.z=K.z,P.yaw=K.yaw,P.pitch=K.pitch,P.v+=(K.v-P.v)*Math.min(1,N*8),P.bob=K.walked*2.3,P.shake*=Math.exp(-N*5.5),P.kv+=(-P.kick*190-P.kv*20)*N,P.kick+=P.kv*N,P.roll+=(W.roll-P.roll)*Math.min(1,N*6),P.pit+=(W.pitch-P.pit)*Math.min(1,N*6),P.sv+=((-W.roll*.55-P.sway)*26-P.sv*6.5)*N,P.sway+=P.sv*N;let me=Math.min(1,P.v/3),_e=P.shake*P.shake,Ie=u.time*27,q=pe=>Math.sin(Ie*1.31+pe)*.6+Math.sin(Ie*2.17+pe*2.3)*.4;return O.pos.set(P.x+P.sway*.16+q(1)*_e*.05,P.y-Math.abs(Math.sin(P.bob))*.042*me+.02*me+q(2)*_e*.06,P.z),F.setFromEuler(k.set(-P.pit*ae,0,P.roll*ae)),B.setFromEuler(L.set(P.pitch+P.kick+q(3)*_e*.022,P.yaw+q(4)*_e*.016,Math.cos(P.bob)*.004*me+q(5)*_e*.02+P.sway*.04)),O.quat.copy(F).multiply(B),u.recoil&&(O.pos.add(V.copy(u.recoil.pos).applyQuaternion(O.quat)),u.recoil.lean&&O.pos.add(u.recoil.lean),O.quat.multiply(F.setFromEuler(L.set(u.recoil.rot.x,u.recoil.rot.y,u.recoil.rot.z)))),O.fov=u.fov-P.zoom*6,O},u.apply=N=>{c.position.copy(N.pos),c.quaternion.copy(N.quat),Math.abs(c.fov-N.fov)>.01&&(c.fov=N.fov,c.updateProjectionMatrix()),c.updateMatrixWorld()},u.setRung=N=>{u.rung=Math.max(0,Math.min(In.length-1,N)),u.sun&&(u.sun.shadow.intensity=In[u.rung].sh?1:0),u.resize(!0)},u.resize(!0),u}var Pt={frames:30,span:1.6,keep:90,slow:21,fast:17.9,logic:.55,minor:.2,spare:9.5,heavier:1.7,settle:.8,gain:.06,idle:.62,block:[120,1800],wait:[10,300],again:2,watch:4,force:[5,11],smooth:{rung:3,load:1}},Mf=i=>{let e=Float64Array.from(i).sort();return e.length?e[e.length>>1]:0};function Gm({saved:i,mem:e,cores:t,phone:n,bench:s=1}={},{rungs:r,loads:a}){if(i&&i.rung<r&&i.load<a)return{rung:i.rung,load:i.load,why:"saved"};let o=0;e&&(o=e<=2?3:e<=3?2:e<=4?1:0),n==="android"&&t&&t<=4&&(o=Math.max(o,2));let c=s<2?0:s<3.4?1:2;return c===2&&(o=Math.max(o,1)),{rung:Math.min(o,r-1),load:Math.min(c,a-1),why:"mem "+(e||"?")+", cores "+(t||"?")+", cpu x"+s.toFixed(1)}}function Hm({rungs:i,loads:e,rung:t=0,load:n=0,mode:s="auto"}){let r={rung:t,load:n,mode:s,ms:0,cpu:0,gpu:0,capped:!1,wait:Pt.wait[0],tries:0},a=[],o=[],c=[],l={rung:i-1,load:e-1},h={rung:0,load:0},u={rung:Pt.block[0],load:Pt.block[0]},f=[],d=0,x=0,v=0,p=0,m=null,b=null,_=null,g=[],y=()=>{g=[];for(let S=0;S<r.rung;S++)g.push("rung");for(let S=0;S<r.load;S++)g.push("load")},w=()=>{a.length=o.length=c.length=0,d=0},E=(S,C)=>{if(r[S]+=C,C>0)g.push(S);else{let P=g.lastIndexOf(S);P>=0&&g.splice(P,1)}},M=(S,C)=>(r.tries++,x=C+Pt.settle,v=p=0,w(),{rung:r.rung,load:r.load,why:S});y();function T({t:S,gap:C,cpu:P,gpu:F=0,live:B,heavy:L=!0,free:k=!0}){if(!B||C>250)return d&&w(),v=0,null;if(S<x||(a.push(C),o.push(P),F>0&&c.push(F),c.length>12&&c.shift(),d+=C/1e3,a.length>Pt.keep&&(a.shift(),o.shift()),a.length<Pt.frames||d<Pt.span))return null;let O=r.ms=Mf(a),V=r.cpu=Mf(o),N=r.gpu=c.length>2?Mf(c):0;r.capped=O>Pt.slow&&N>0&&Math.max(N,V)<O*Pt.idle;let K=O>Pt.slow&&!r.capped;if(L&&_&&(_.load===r.load-1&&(f[_.load]=Math.min(3,Math.max(1.05,_.c/V))),_=null),r.mode==="rich")return null;if(b){if(K){let Ie=b.k;return b=null,r.wait=Math.min(Pt.wait[1],r.wait*Pt.again),E(Ie,1),M("too early: "+Ie+" back, wait "+r.wait+" s",S)}S>b.till&&(b=null,r.wait=Pt.wait[0])}if(K){if(p=0,m){if(1-O/m.ms>=Pt.gain)m=null;else if(r[m.k]>=l[m.k]){let{k:ce,from:Te}=m;for(m=null,h[ce]=S+u[ce],u[ce]=Math.min(Pt.block[1],u[ce]*5);r[ce]>Te;)E(ce,-1);return M("no gain: "+ce+" as it was",S)}}let Ie=ce=>r[ce]<l[ce]&&S>=h[ce],q=V>O*Pt.logic?Ie("load")?"load":"rung":Ie("rung")?"rung":V>O*Pt.minor?"load":null;if(!q||!Ie(q))return null;v||(v=S);let pe=S-v;return!k&&pe<Pt.force[1]&&!(k!==null&&pe>=Pt.force[0]&&k==="hand")?null:(m=m&&m.k===q?m:{k:q,from:r[q],ms:O},_=q==="load"&&L?{load:r.load,c:V}:null,E(q,1),M("slow "+O.toFixed(1)+" ms, cpu "+V.toFixed(1),S))}v=0,m=null;let W=O<=Pt.fast||r.capped;if(r.mode!=="auto"||!W||!L||!g.length)return(!W||!L)&&(p=0),null;if(p||(p=S),S-p<r.wait||k!==!0)return null;let ae=Ie=>V*(f[Ie]??Pt.heavier)<=Pt.spare,me=g.at(-1);if(me==="load"&&!ae(r.load-1)&&(me=g.includes("rung")?"rung":null),!me)return p=S,null;E(me,-1);let _e=M("spare: "+me+" up",S);return b={k:me,till:S+Pt.settle+Pt.watch},_e}return{frame:T,get rung(){return r.rung},get load(){return r.load},state:r,reset(){w(),x=v=p=0,m=null},fall(S,C=0){let P=Math.min(l.rung,r.rung+S);for(;r.rung<P;)E("rung",1);return b=m=null,M("gl lost",C)},mode(S){return r.mode=S,S==="rich"?r.rung=r.load=0:S==="smooth"&&(r.rung=Math.max(r.rung,Math.min(l.rung,Pt.smooth.rung)),r.load=Math.max(r.load,Math.min(l.load,Pt.smooth.load))),y(),b=m=null,h.rung=h.load=0,r.wait=Pt.wait[0],w(),{rung:r.rung,load:r.load,why:"player: "+S}},keep(){return b?null:{rung:r.rung,load:r.load}}}}var Vt=Math.PI,xt=Vt/2,Ut=[-1,1],_r=(i,e,t)=>new D(i,e,t),tn=(i,e=1)=>new ke(i).multiplyScalar(e),Ue=16757573,bn=1472884,Gt=2105909,Dn=12002870,Le=1,hi=2,Si=3,dh=4;function Ki(i,e,t,n=0,s=0,r=0){let a=new yt(e,t);return i.add(a),a.position.set(n,s,r),a}function Wm(i,e,t,n){let s=new gt;for(let[r,a,o]of[["position",i,3],["normal",e,3],["uv",t,2]])a&&s.setAttribute(r,new $e(a,o));return s.setIndex(n),s}function P1(i,e,t,n){let s=new Zn(i,e,t,3,3,3),{position:r,normal:a,uv:o}=s.attributes,c=_r(i/2,e/2,t/2),l=_r(),h=_r(),u=c.clone().subScalar(n);for(let f=0;f<r.count;f++){l.fromBufferAttribute(r,f),h.fromBufferAttribute(a,f);let d=h.x?"x":h.y?"y":"z",x=(v,p)=>v<.1||v>.9?v:v<.5?n/p:1-n/p;o.setXY(f,x(o.getX(f),d==="x"?t:i),x(o.getY(f),d==="y"?t:e));for(let v of["x","y","z"])Math.abs(l[v]/c[v])>.8&&(h[v]=Math.sign(l[v])),l[v]=Math.sign(l[v])*u[v];h.normalize(),l.addScaledVector(h,n),r.setXYZ(f,l.x,l.y,l.z),a.setXYZ(f,h.x,h.y,h.z)}return s}var Ln=class{constructor(){this.p=[],this.n=[],this.uv=[],this.i=[],this.paint=[],this.frame=new We}at(e,t,n,s,r){let a=this.frame;this.frame=a.clone().multiply(new We().makeRotationY(s).setPosition(e,t,n)),r(),this.frame=a}put(e,t,n,s,r,a=0,o=0,c=0,l=0){let h=new We().makeRotationFromEuler(new un(o,c,l,"YXZ")).setPosition(t,n,s).premultiply(this.frame),u=e.attributes,f=_r(),d=this.p.length/3,x=tn(r);for(let v=0;v<u.position.count;v++)f.fromBufferAttribute(u.position,v).applyMatrix4(h),this.p.push(f.x,f.y,f.z),f.fromBufferAttribute(u.normal,v).transformDirection(h),this.n.push(f.x,f.y,f.z),this.uv.push(u.uv.getX(v),u.uv.getY(v)),this.paint.push(x.r,x.g,x.b,a);for(let v of e.index.array)this.i.push(v+d)}box(e,t,n,s,r,a,o,c,l=0,h,u,f){this.put(l?P1(s,r,a,Math.min(l,s*.49,r*.49,a*.49)):new Zn(s,r,a),e,t,n,o,c,h,u,f)}drum(e,t,n,s,r,a,o,c=0,l=0,h=s,u=16){this.put(new On(h,s,r,u),e,t,n,a,o,c,0,l)}orb(e,t,n,s,r,a,o=s,c=s,l=10){this.put(new Cn(1,l,Math.ceil(l*.55)).scale(s,o,c),e,t,n,r,a)}ring(e,t,n,s,r,a=Ue,o=Le,c=0,l=0,h=24){this.put(new An(s,r,6,h),e,t,n,a,o,c,l)}arch(e,t,n,s,r,a,o,c,l){let h=[],u=[],f=[],d=[];for(let x=0;x<=24;x++){let v=x*Vt/24,p=Math.cos(v),m=Math.sin(v);for(let b=0;b<4;b++){for(let g of[0,1]){let y=[1,0,0,1][(b+g)%4],w=[1,1,-1,-1][(b+g)%4];h.push((s+a*y)*p,(r+a*y)*m,o*.5*w),u.push(...[[0,0,1],[-p,-m,0],[0,0,-1],[p,m,0]][b]),f.push(x/24,g)}let _=h.length/3-2;x&&d.push(_-8,_,_+1,_-8,_+1,_-7)}}this.put(Wm(h,u,f,d),e,t,n,c,l)}build(e,t){let n=Wm(this.p,this.n,this.uv,this.i);return n.setAttribute("paint",new $e(this.paint,4)),Ki(e,n,t)}};function ph(i,e,t={}){return new on({uniforms:{maple:{value:i.maple},quilt:{value:i.velvet},mood:e,dim:{value:1},...t},vertexShader:`
      attribute vec4 paint;
      varying vec4 pigment; varying vec3 N,P; varying vec2 U;
      void main(){
        U=uv; pigment=paint; N=mat3(modelMatrix)*normal;
        P=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
      }`,fragmentShader:`
      uniform sampler2D maple,quilt;
      uniform vec3 mood; uniform float dim;
      varying vec4 pigment; varying vec3 N,P; varying vec2 U;
      void main(){
        vec3 n=normalize(N), eye=normalize(cameraPosition-P), r=reflect(-eye,n);
        float type=pigment.w, metal=step(.5,type)*step(type,1.5);
        vec3 pigmentRGB=pigment.rgb;
        if(type>3.5) pigmentRGB*=texture2D(quilt,U).rgb*1.25;
        else if(type>2.5) pigmentRGB*=texture2D(maple,U).rgb*vec3(1.,1.45,2.25);
        float facing=max(dot(n,eye),0.);
        float ao=smoothstep(-.16,1.21,P.y);
        vec3 sky=vec3(.15,.23,.42)*mood;
        float moon=max(dot(n,normalize(vec3(.4,.8,-1.))),0.);
        float key=max(dot(n,normalize(vec3(-.25,.78,.5))),0.);
        vec2 post=vec2(abs(P.x)-6.24,mod(P.z+.35,3.8)-1.9);
        float lamp=2./(1.+dot(post,post)*1.6+pow(abs(P.y-2.42),2.));
        vec3 light=sky*(.68+moon*.95)+vec3(1.,.67,.43)*(.14+.63*key+lamp*.7)+.14*facing;
        vec3 base=pigmentRGB*light*mix(.26,1.,ao);
        // Long cool windows, and the strip of lamplight under the balcony.
        float windowBand=smoothstep(-.16,.22,r.y)*(1.-smoothstep(.41,.78,r.y));
        float bars=.48+.52*smoothstep(-.9,-.45,cos(14.*r.x+7.*r.z));
        float brass=exp(-abs(r.y-.67)*14.)+exp(-abs(r.y+.29)*26.);
        vec3 env=(vec3(.62,.85,1.4)*windowBand*bars+vec3(1.,.65,.27)*brass*1.9);
        float spec=pow(max(dot(r,normalize(vec3(-.3,.68,.67))),0.),44.);
        float rim=pow(1.-clamp(facing,0.,1.),3.);
        vec3 shiny=mix(vec3(.08),pigmentRGB*1.09,metal);
        vec3 rgb=base*(1.-metal*.65)+shiny*(env+spec*2.)+rim*(.065+.36*metal)*vec3(.85,.95,1.);
        if(type>2.5)rgb=base+rim*sky*.32;
        if(type>3.5){
          vec2 centered=abs(U-.5);
          float pad=(1.-smoothstep(.31,.53,centered.x))*(1.-smoothstep(.31,.52,centered.y));
          rgb*=.59+.47*pad;
          rgb+=pow(1.-facing,2.)*pigmentRGB*.14;
        }
        // Floor bounce and violet shade beneath the rafters.
        rgb*=1.-.43*smoothstep(3.,9.,P.y);
        if(type<1.5)rgb+=vec3(.036,.012,.007)*max(-n.y,0.);
        if(type>2.5&&type<3.5)rgb*=.59+.3*max(n.y,0.);
        if(type>1.5&&type<2.5)rgb=pigmentRGB*(.55+.6*facing);
        rgb=mix(vec3(.02,.024,.044)+.035*rgb,rgb,dim);
        rgb=mix(rgb,vec3(.055,.105,.23)*mood,smoothstep(7.,30.,length(P-cameraPosition))*.45);
        gl_FragColor=vec4(rgb,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function qm(i,e,t){let n=new Xt({map:e.maple,roughness:.79,metalness:0});n.onBeforeCompile=o=>{o.uniforms.night=t,o.vertexShader=`varying vec3 planks;
`+o.vertexShader.replace("#include <project_vertex>",`
      planks=(modelMatrix*vec4(transformed,1.)).xyz;
      #include <project_vertex>`),o.fragmentShader=`varying vec3 planks; uniform vec3 night;
`+o.fragmentShader.replace("#include <opaque_fragment>",`
      vec2 p=planks.xz;
      vec3 v=normalize(planks-cameraPosition);
      vec3 sampleColor=diffuseColor.rgb;
      float grain=sampleColor.g;
      vec2 edge=vec2(4.10-abs(p.x),min(6.52+p.y,7.88-p.y));
      float ao=.21+.79*smoothstep(-.4,.74,min(edge.x,edge.y));
      vec2 post=vec2(abs(p.x)-4.5,mod(p.y+.35,3.8)-1.9);
      float lamp=exp(-dot(post,post)*.63);
      float pool=exp(-dot(p,p)*.07);
      float z=abs(p.y+5.65);
      float frost=exp(-z*z*.37)*(.58+.42*cos(p.x*1.1));
      vec3 tint=mix(vec3(.197,.214,.45),vec3(.49,.53,.78),pool);
      tint+=vec3(.53,.35,.15)*lamp;
      vec3 gloss=vec3(.059,.134,.32)*night*frost;
      vec2 mirror=p+v.xz*2.35/max(.18,-v.y);
      vec2 lights=vec2(abs(mirror.x)-6.,mod(mirror.y+.35,3.8)-1.9);
      float smear=exp(-.65*lights.x*lights.x-1.6*lights.y*lights.y);
      float bow=exp(-pow(abs(mirror.y+7.)*.24,2.))*exp(-abs(mirror.x)*.38);
      gloss+=(vec3(1.,.51,.165)*smear*.44+vec3(.46,.79,1.)*night*bow*.33)*(.22+3.1*grain);
      float ray=exp(-pow(abs(p.x+.7+v.x*3.)*1.8,2.));
      float sheen=pow(max(0.,dot(v,normalize(vec3(.12,-.2,-1.)))),12.);
      gloss+=vec3(.74,.57,.45)*sheen*(.06+.39*ray);
      float knot=clamp(7.*(grain-.122),0.,1.);
      outgoingLight=(outgoingLight*tint+gloss*(.19+grain*1.38)*knot)*ao;
      outgoingLight*=.45+.55*smoothstep(.34,1.18,7.88-p.y);
      #include <opaque_fragment>`)};let s=new zt(13,14.4);s.rotateX(-xt);let r=s.attributes.uv;for(let o=0;o<4;o++)r.setXY(o,r.getX(o)*3.25,r.getY(o)*4.5);let a=Ki(i,s,n,0,0,.68);a.receiveShadow=!0}function Sf(i,e,t,n,s=1){let r=s*.66,a=s*.254;i.drum(e,t,n,a,r,tn(16759126,4),hi,0,0,a*.91,8);for(let o of Ut){i.drum(e,t+o*r*.52,n,a*1.23,s*.092,Ue,Le,0,0,a*1.2,10);for(let c of Ut)i.box(e+o*a*.67,t,n+c*a*.67,s*.042,r,s*.042,Gt)}i.drum(e,t+r*.73,n,a*1.36,s*.19,bn,0,0,0,a*.41,10),i.orb(e,t+r*.924,n,.08*s,Ue,Le),i.drum(e,t-r*.68,n,a*.42,s*.14,Gt,0,0,0,a*1.15,10)}function I1(i,e,t,n){i.drum(e,t,n,.858,.34,Gt,0,xt,0,.858,40),i.drum(e,t,n+.2,.763,.11,tn(16762476,1.56),hi,xt,0,.763,40),i.ring(e,t,n+.254,.779,.072,Ue,Le,0,0,40);for(let s=0;s<12;s++){let r=s*Vt/6;i.box(e+.624*Math.sin(r),t+.624*Math.cos(r),n+.262,s%3?.041:.076,.135,.033,Gt,0,0,0,0,-r)}for(let[s,r]of[[-.95,.396],[1.14,.55]])i.box(e+.47*r*Math.sin(s),t+.47*r*Math.cos(s),n+.304,.064,r,.043,Gt,0,0,0,0,-s);i.orb(e,t,n+.34,.084,Dn,0,.084,.054)}function Xm(i,e,t,n){let s=new Ln,r=new Ln,a=new Ln,o=new Ln,c=12285260,l=6038832,h=tn(16756035,5);function u(b,_,g,y,w){let E=new zt(y,y*.145,22,1),M=E.attributes.position;function T(C){return _-w*(1-C*C)}for(let C=0;C<M.count;C++)M.setY(C,M.getY(C)+T(M.getX(C)*2/y));a.put(E,b,0,g,16777215);let S=Math.ceil(y/.35);for(let C=0;C<S;C++){let P=(C+.5)/S*2-1;o.orb(b+y*.5*P,T(P)-y*.035+Math.cos(C*1.76)*.046,g+.099,.048,C%4===2?tn(16730933,3):h,hi,.067,.048,6)}}function f(b,_,g,y,w){r.at(b,_,g,y,()=>a.at(b,_,g,y,()=>o.at(b,_,g,y,w)))}for(let b of Ut){f(6.45*b,0,0,-xt*b,()=>{for(let g=0;g<4;g++){let y=(-6.05+3.8*g)*b;r.box(y,4.52,0,.385,9.34,.5,c,Si),r.box(y,2.057,.27,.198,3.93,.083,bn);for(let M of[.24,1.2,3.63,4.14,7.25])r.box(y,M,0,.52,.176,.604,bn),r.box(y,M+.089,0,.535,.048,.613,Ue,Le);if(r.box(y,.57,0,.462,1.17,.578,l),r.box(y,2.41,.4,.112,.128,.39,Ue,Le),Sf(r,y,2.48,.665,.856),g===3)continue;let w=y+b*1.9,E=w-(g===1?.68*b:0);r.box(E,3.755,.526,.068,1.938,.074,Ue,Le),r.box(E,4.676,.297,.068,.084,.701,Gt),r.orb(E,3.133,.526,.092,Ue,Le,.134,.092),r.arch(w,3.43,0,1.68,1.17,.32,.4,c,Si),r.arch(w,3.43,.218,1.695,1.19,.062,.07,Ue,Le),r.box(w,5.065,0,3.8,.42,.53,bn);for(let M of[-.89,0,.89])r.box(w+M,6.98,0,.086,3.52,.118,l);u(w,4.16,.33,3.92,.52)}r.box(.73*b,8.48,0,14.8,2,.56,c,Si),r.box(.73*b,7.38,.05,14.8,.24,.71,bn);for(let g=0;g<3;g++){let y=(-4.15+3.8*g)*b;r.box(y,-.193,-4.71,2.85,.26,9.43,Gt);for(let w=0;w<14;w++)r.box(y,-.073,-.33-w*.653,2.72,.085,.273,l)}for(let g of[-1.1,1.1])for(let y=0;y<3;y++){let w=(-4.15+3.8*y+g)*b;r.box(w,-.018,-3.34,.082,.062,11.67,Gt),r.box(w,.018,-3.34,.071,.016,11.67,Ue,Le)}for(let g of[2.91,2.99])r.box(.68*b,.003,g,14.31,.006,.029,15244364,Le);for(let g=0;g<14;g++)r.box((-5.7+g)*b,.007,2.95,.093,.008,.093,Ue,Le,0,0,Vt/4)});for(let g=0;g<=3;g++)n(i,b*5.77,2.48,-6.05+3.8*g,2.65,16746543);let _=.364*b;r.box(b*3.32,10.43,.68,7.38,.28,14.93,10113850,Si,0,0,0,-_);for(let g=0;g<5;g++){let y=-6.17+g*3.46;r.box(b*3.32,10.175,y,7.41,.26,.282,l,0,0,0,0,-_),r.box(b*3.32,10.045,y,7.41,.036,.152,Ue,Le,0,0,0,-_)}for(let g of[-4.25,.25,4.75]){let y=4.37*b;r.drum(y,8.115,g,.029,3.4,Gt,0,0,0,.029,6),Sf(r,y,6.37,g,1.37),n(i,y,6.36,g,3.25,16750925)}}for(let b of Ut)f(0,0,b===1?-6.34:7.89,b===1?0:Vt,()=>{r.arch(0,3.02,0,6.17,3.19,.47,.56,c,Si),r.arch(0,3.02,.29,6.17,3.19,.065,.09,Ue,Le),r.arch(0,3.02,.28,6.52,3.54,.12,.146,bn),r.box(0,7.8,0,13.2,2.46,.46,c,Si),r.box(0,9.04,0,13.34,.25,.68,bn);for(let _=-5;_<=5;_++){let g=3.22*Math.sqrt(1-_*_/38)-.85;r.box(_,3.885+g*.5,0,.081,g,.135,l)}r.box(0,3.902,0,12.64,.153,.245,5383994),r.box(0,3.821,.074,12.68,.039,.159,8803365,Le);for(let _ of Ut)u(_*4.74,3.93,.32,3.33,.478),u(_*1.58,4.21,.32,3.34,.478),r.box(_*6.37,4.536,0,.49,9.15,.599,c,Si);if(I1(r,0,4.818,.315),!(b>0)){for(let _ of Ut){let g=new zt(3.98,1.48);s.put(g,-_*3.94,2.09,7.779,16777215,0,0,Vt);for(let y=0;y<5;y++)r.box(_*(1.94+y),2.09,.135,.091,1.59,.091,l)}r.box(0,1.828,-.12,12.43,3.98,.28,bn),r.box(0,.638,.049,12.39,1.27,.13,c,Si),r.box(0,1.234,.139,12.61,.14,.196,Ue,Le);for(let _ of Ut){r.box(_*.743,1.46,.105,1.44,2.914,.298,l,0,.058),r.box(_*.743,1.437,.261,1.23,2.69,.06,c,Si),r.box(_*.743,2.032,.3,1.018,1.226,.099,tn(16752461,1.46),hi,.04),r.box(_*.743,2.053,.35,.066,1.25,.046,l),r.box(_*.743,2.053,.35,1.026,.061,.041,l),r.orb(_*.231,1.17,.398,.091,Ue,Le),r.box(_*3.94,1.307,.188,4.22,.13,.256,l,0,.046),r.box(_*3.94,2.916,.129,4.22,.097,.192,Ue,Le,.036),Sf(r,_*1.72,2.02,.246,.58),n(i,-_*1.72,2.02,7.55,2.05,16750135);for(let g=0;g<4;g++){let y=_*(2.44+g);r.box(y,2.09,.031,.874,1.452,.092,tn(16757866,1.14),hi,.042),r.box(y,2.301,.136,.91,.061,.08,l),r.box(y,.63,.156,.905,.967,.068,l,0,.034),r.box(y,.63,.19,.782,.842,.06,c,Si,.03),r.box(y,.63,.224,.117,.117,.041,Ue,Le,0,0,0,Vt/4)}}}});for(let b of Ut)n(i,b*3.85,1.9,7.56,4.7,16749627).material.opacity=.26;for(let b of Ut)r.box(0,-.214,-8.25+b*.826,49,.15,.13,Gt);for(let b=-13;b<14;b++)r.box(b*.74,-.302,-8.25,.365,.13,2.24,l);for(let b of Ut)r.at(b*5.19,0,6.64,-b*.13,()=>{for(let[_,g,y,w,E,M,T]of[[.38,0,0,.83,.68,.8,bn],[-.475,0,.04,.75,.93,.74,Dn],[.26,.68,-.08,.61,.486,.56,7357605],[-.47,.93,.04,.51,.51,.47,616023]]){r.box(_,g+E/2,y,w,E,M,T,0,.042),r.box(_,g+E*.89,y,w+.046,E*.19,M+.046,T,0,.029),r.box(_,g+E*.5,y,w*.14,E+.023,M+.063,Ue,Le,.01),r.box(_,g+E*.5,y,w+.061,E+.021,M*.14,Ue,Le,.01);for(let S of Ut)r.orb(_+S*w*.107,g+E+.046,y,w*.129,Ue,Le,.058,.081,8)}});r.box(0,-.29,.68,13,.566,14.4,l),s.build(i,new bt({map:t.office,color:tn(16770748,1.32)})),r.build(i,e);let d=new bt({vertexColors:!0}),x=o.build(i,d),v=x.geometry,p=v.getAttribute("paint");v.setAttribute("color",new Bi(new as(p.array,4),3,0));let m={value:new de};return d.onBeforeCompile=b=>{b.uniforms.pulse=m,b.vertexShader=`uniform vec2 pulse;
`+b.vertexShader.replace("#include <color_vertex>",`
      #include <color_vertex>
      float u=position.x+position.z;
      float trail=sin(u*2.7-pulse.x*3.1);
      vColor.rgb*=.69+.22*trail+(.22+pulse.y)*pow(max(0.,trail),6.);
    `)},a.build(i,new bt({map:t.festoon,alphaTest:.47,color:tn(16777215,.82),side:en})),(b,_)=>m.value.set(b+_*4,_)}function jm(i,e){let t=new On(33,33,29,120,1,!0),n=t.attributes.uv;for(let l=0;l<n.count;l++)n.setX(l,n.getX(l)*4+.46);e.valley.wrapS=oi;let s=new bt({map:e.valley,side:fn,fog:!1}),r={value:new de};s.onBeforeCompile=l=>{l.uniforms.aurora=r,l.fragmentShader=`uniform vec2 aurora;
`+l.fragmentShader.replace("#include <opaque_fragment>",`
      if(aurora.y>.001){
        float u=vMapUv.x*6.2831853;
        float h=vMapUv.y;
        float t=aurora.x*.18;
        float curve=.532+.084*sin(2.*u+t)+.052*sin(5.*u-t);
        float v=h-curve;
        float folds=.64+.18*sin(u*28.+sin(u*8.-t)*3.+t)+.10*sin(u*61.+t);
        float glow=smoothstep(-.046,.008,v)*exp(-9.*max(0.,v))*folds;
        vec3 curtains=mix(vec3(.021,.87,.42),vec3(.69,.09,.92),smoothstep(.01,.19,v));
        outgoingLight+=curtains*glow*aurora.y*smoothstep(.363,.59,h);
      }
      #include <opaque_fragment>
    `)},Ki(i,t,s,0,5.9,0),Ki(i,new zt(80,80),new bt({color:4741253}),0,-.331,0).rotation.x=-xt;let a=fi(703),o=new Ln,c=new Ln;for(let l=0;l<22;l++){let h=l*2*Vt/22,u=Math.cos(h),f=Math.sin(h),d=14+a()*8,x=3+a()*5.2;(u>0||Math.abs(f)>.49)&&o.at(d*f,0,d*u,h+Vt,()=>{o.put(new zt(x*.82,x),0,x*.5-.76,0,16777215)}),c.orb(13*f,-.79,13*u,3.33,16777215,hi,1.14+a()*.56,2.54,16)}return o.build(i,new bt({map:e.spruce,color:tn(13430783,.66),alphaTest:.49,side:en})),c.build(i,new _o({color:5532077,emissive:1582161})),(l,h,u)=>{s.color.copy(h).multiplyScalar(.59+.032*Math.sin(l*.67)),r.value.set(l,u)}}function L1(i,e,t,n){let s=new Ln;for(let a of Ut)s.at(0,0,a*.83,a>0?0:Vt,()=>{s.drum(0,0,0,n,.18,Gt,0,xt,0,n,28),s.drum(0,0,.098,n*.91,.06,6625324,0,xt,0,n*.91,28),s.ring(0,0,.134,n*.87,.035,Ue,Le);for(let o=0;o<6;o++)s.box(0,0,.14,n*1.72,.058,.044,Dn,0,0,0,0,o*Vt/6);s.drum(0,0,.165,n*.36,.08,Dn,0,xt),s.drum(0,0,.213,n*.21,.04,Ue,Le,xt),s.drum(0,n*.54,.19,n*.12,.09,Ue,Le,xt)});let r=s.build(i,e);return r.position.set(t,n-.14,0),r}function Km(i,e,t,n){let s=new dt;i.add(s),s.position.z=-8.25;let r=new Ln,a=tn(16755522,1.85),o=38782;r.box(-.08,.88,0,6.1,.33,2.01,Gt,0,.1),r.box(-.08,1.02,0,6.18,.13,2.05,Dn,0,.055),r.box(-.08,1.11,0,6.12,.06,2.07,Ue,Le,.026);for(let[v,p,m,b,_]of[[.61,.805,3.98,o],[2.4,.84,.57,Gt],[2.7,.87,.13,Ue,Le],[2.79,.74,.1,bn],[2.87,.35,.08,Ue,Le],[2.91,.27,.11,Dn],...[-.88,.18,1.48,2.1].map(g=>[g,.839,.095,Ue,Le])])r.drum(v,1.75,0,p,m,b,_,0,-xt,p,32);for(let[v,p,m,b,_,g]of[[2.56,.42,.2,.3,Ue,Le],[2.84,.26,.45,.28,Gt],[3.15,.28,.32,.49,Gt],[3.32,.52,.09,.52,Ue,Le],[3.44,.52,.17,.48,Dn],[3.54,.48,.06,.47,Ue,Le],[3.58,.41,.035,.41,Gt]])r.drum(2,v,0,p,m,_,g,0,0,b,24);r.drum(.66,2.62,0,.31,.52,bn),r.orb(.66,2.88,0,.31,Ue,Le,.22),r.drum(.66,2.64,0,.33,.09,Ue,Le),r.drum(-.39,2.7,0,.23,.33,Ue,Le,0,0,.125),r.orb(-.39,2.87,0,.13,Ue,Le),r.ring(-.39,2.96,0,.083,.024),r.drum(2.84,2.42,0,.33,.48,Gt,0,0,-xt),r.drum(3.094,2.42,0,.318,.08,Ue,Le,0,-xt),r.orb(3.15,2.42,0,.105,tn(16764792,6),hi,.265,.265),r.box(-1.95,1.5,0,1.91,.94,2.08,bn,0,.09);for(let v of Ut){r.box(-1.95,2.39,v,1.75,1.03,.045,a,hi),r.box(-1.95+v*.88,2.39,0,.06,1.03,1.98,a,hi),r.box(-1.95,2.39,v*1.028,.076,1.08,.045,bn),r.box(-1.95,2.714,v*1.029,1.76,.052,.049,bn),r.box(-1.95,2.853,v*1.046,1.79,.082,.054,bn);for(let p of Ut){r.box(-1.95+p*.747,2.39,v*1.029,.065,.997,.052,11743288);for(let m=0;m<3;m++)r.orb(-1.95+p*.598,1.4+m*.117,v*1.116,.028,Ue,Le,.028,.021,6)}for(let p of Ut)r.box(-1.95+p*.88,2.39,v,.195,1.15,.19,bn,0,.04);r.box(-1.95,1.93,v*1.038,1.98,.11,.13,Ue,Le,.045),r.box(-1.95,1.52,v*1.05,1.53,.54,.055,Ue,Le,.025),r.box(-1.95,1.52,v*1.08,1.44,.46,.045,o,0,.02),r.drum(-1.95,1.52,v*1.12,.198,.054,Ue,Le,xt),r.drum(-1.95,1.52,v*1.15,.151,.039,Dn,0,xt);for(let p=0;p<3;p++)r.box(-1.95,1.52,v*1.176,.224,.035,.02,Ue,Le,0,0,0,p*Vt/3);r.box(-1.95,1.52,v*1.12,.98,.056,.045,Ue,Le),r.drum(.62,1.78,v*.87,.048,3.66,Ue,Le,0,xt);for(let p of[-.77,.16,1.48,2.1])r.orb(p,1.78,v*.87,.075,Ue,Le);r.box(.81,1.398,v*.795,2.32,.058,.056,Ue,Le,.026),r.box(.81,1.495,v*.798,2.32,.064,.057,Dn,0,.027);for(let p=0;p<16;p++)r.orb(-2.885+p*.368,.923,v*1.014,.033,Ue,Le,.033,.026,6);for(let p=0;p<5;p++)r.orb(2.446,1.75+Math.sin(p*.52-.98)*.8,v*(Math.cos(p*.52-.98)*.838),.045,Ue,Le,.045,.045,8);r.drum(2.51,1.275,v*.92,.129,.251,Dn,0,0,0,.129,12),r.orb(2.51,1.402,v*.92,.105,tn(16757832,4.2),hi,.146,.105),r.drum(2.51,1.528,v*.92,.145,.084,Ue,Le,0,0,.084,12),r.drum(3.13,.77,v*.72,.167,.32,Gt,0,0,xt),r.drum(3.26,.77,v*.72,.187,.09,Ue,Le,0,xt);for(let p=0;p<=6;p++)r.box(3.18-p*.031,.36,v*(.064+p*.148),.12,.93,.107,Dn,0,.033,0,0,.61)}r.box(-1.95,2.94,0,2.36,.18,2.48,Ue,Le,.08),r.box(-1.95,3.035,0,2.47,.2,2.53,Dn,0,.078),r.orb(-1.95,3.066,0,1.22,8395830,0,.31,1.23,24);let c=r.build(s,e),l=[[-2.25,.625],[-.9,.625],[.45,.625],[1.68,.46],[2.62,.46]].map(([v,p])=>L1(s,e,v,p)),h=new Ln;for(let v of Ut){h.box(-.9,.485,v*1.075,2.78,.116,.1,Ue,Le,.045);for(let p of[-2.25,-.9,.45])h.drum(p,.485,v*1.15,.12,.08,Dn,0,xt)}let u=h.build(s,e);t(s,2.51,1.423,1.043,1.85,16746018),t(s,-1.92,2.36,1.127,3.36,16750132).material.opacity=.34;let f=[];for(let v=0;v<15;v++)f.push(new ir(new Ps({map:n,color:12311295,transparent:!0,opacity:.38,depthWrite:!1})));s.add(...f);let d=t(s,3.17,2.43,.04,2.6,16755276),x=Ki(s,new zt(10,4),new bt({map:n,color:1773863,transparent:!0,depthWrite:!1}),0,-.165,0);return x.rotation.x=-xt,(v,p)=>{let m=s.position.x=16*p*p,b=m/.625;c.position.y=.014*Math.sin(v*3+b);for(let _ of l)_.rotation.z=-m/(_.position.y+.14);u.position.set(.338*Math.sin(b),.338*Math.cos(b),0),d.material.opacity=1.22+p*.4,f.forEach((_,g)=>{let y=(v*.41+g/f.length)%1,w=.44+y*2.38;_.position.set(2-y*(.95+p*7)+.21*Math.sin(g*17+y*5)*y,3.65+y*4.8,.22*Math.sin(g+y*3)),_.scale.set(w,w*.96,1),_.material.opacity=(1-y)*.7})}}function D1(i,e,t){let n=(o,c,l,h,u,f=0)=>{i.beginPath(),i.ellipse(o,c,l,h,f,0,Vt*2),i.fillStyle=u,i.fill()},s="#fff7de",r="#301e36",a=e===5?s:t;for(let o of Ut)e===1&&(n(53*o,-91,30,73,t,.29*o),n(53*o,-91,16,50,"#ffded7",.29*o)),e===5&&n(86*o,-66,40,40,r),e===0&&(i.beginPath(),i.moveTo(o*110,-127),i.lineTo(o*14,-58),i.lineTo(o*115,-10),i.fillStyle=t,i.fill()),e===4&&n(60*o,-83,24,43,"#ffb535",o*.4);e===3&&n(14,-82,16,38,"#ffa629",.55),n(0,0,116,97,a);for(let o of Ut)(e===0||e===2)&&n(45*o,e===0?48:19,57,e===0?42:66,s,o*.31),e===5&&n(55*o,-7,31,37,r,-o*.55),n(o*52,-6,12,17,r),n(o*52-3,-12,5,5,"white"),n(o*82,25,17,9,"#ff9379");if(e===4){n(0,45,79,49,"#b3ed8c");for(let o of Ut)n(23*o,29,6,9,r)}else e===3||e===2?n(0,24,29,17,"#ff8b16"):(n(0,31,40,33,s),n(0,18,16,11,r))}function F1(i,e,t,n){let s=document.createElement("canvas");s.width=512,s.height=448;let r=s.getContext("2d"),a=new hr(s);a.colorSpace=Ct,a.anisotropy=4;let o=new bt({map:a,alphaTest:.42,fog:!1}),c={value:new D(0,0,0)},l=null;o.onBeforeCompile=v=>{v.uniforms.ticket=c,v.fragmentShader=`uniform vec3 ticket;
`+v.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      vec2 card=vMapUv*vec2(512.,-448.)+vec2(0.,448.);
      vec2 f=(card-vec2(68.,356.))/vec2(376.,36.);
      float aa=max(fwidth(f.x),.002);
      
      if(abs(f.y-.5)<.51&&f.x>.0&&f.x<1.){
        float edge=length(vec2(max(0.,abs(f.x-.5)-.456)*10.44,f.y-.5));
        float a=1.-smoothstep(.41,.5,edge);
        float fill=step(.0001,ticket.x)*(1.-smoothstep(ticket.x-aa*.5,ticket.x+.5*aa,f.x));
        float bar=min(fract(f.x*ticket.y),1.-fract(f.x*ticket.y));
        float mark=step(1.01,ticket.y)*(1.-smoothstep(.015,.05+.34*aa*ticket.y,bar));
        vec3 track=mix(vec3(.021,.008,.019),vec3(.11,1.19,.47),fill);
        diffuseColor.rgb=mix(diffuseColor.rgb,mix(track,vec3(.8,.73,.60),mark*.46),a);
      }
      vec2 corner=abs(card-vec2(256.,220.))-vec2(148.,110.);
      float r=length(max(corner,vec2(0.)));
      diffuseColor.rgb+=ticket.z*smoothstep(83.,97.,r)*vec3(1.24,.88,.46);
    `),v.vertexShader=v.vertexShader.replace("#include <project_vertex>",`
      vec3 center=modelMatrix[3].xyz;
      vec3 eye=normalize(cameraPosition-center);
      vec3 right=normalize(vec3(eye.z,0.,-eye.x));
      vec3 top=normalize(mix(vec3(0.,1.,0.),cross(eye,right),.68));
      float sideView=smoothstep(.26,.86,abs(eye.z))*(1.-smoothstep(8.,12.,length(cameraPosition-center)));
      float size=mix(1.,.69,sideView);
      float aspect=projectionMatrix[1][1]/projectionMatrix[0][0];
      // The centre pair swings slightly inward in a narrow film gate.
      float narrow=1.-smoothstep(1.79,2.1,aspect);
      if(abs(center.z)<1.5){
        float turn=narrow*sideView;
        center.x*=1.-.07*turn;
        size*=1.-.10*turn;
      }else if(center.z<0.)size*=1.-narrow*.12;
      vec4 mvPosition=viewMatrix*vec4(center+size*length(modelMatrix[0].xyz)*(transformed.x*right+transformed.y*top),1.);
      // Clearance from the brass suspension rod as the sign tilts and lifts.
      mvPosition.xyz*=1.-min(.3,.165/max(.18,-mvPosition.z));
      gl_Position=projectionMatrix*mvPosition;`)};let h=Ki(i,new zt(1.86,1.628),o,...n.toArray()),u=(...v)=>{let p=r.createLinearGradient(0,0,0,448);return v.forEach((m,b)=>p.addColorStop(b/(v.length-1),m)),p};function f(v,p,m,b,_,g){r.beginPath(),r.roundRect?r.roundRect(v,p,m,b,_):(_=Math.min(m/2,b/2,_),r.moveTo(v+_,p),r.arcTo(v+m,p,v+m,p+b,_),r.arcTo(v+m,p+b,v,p+b,_),r.arcTo(v,p+b,v,p,_),r.arcTo(v,p,v+m,p,_),r.closePath()),r.fillStyle=g,r.fill()}let d="#2a1726",x=u("#fffac0","#ffb737","#954219","#ffcd57","#9a4f23");return{board:h,paint(v,p,m){if(c.value.set(p?Math.min(1,v/p):0,p/Y.car,m?1:0),l===!!p)return;l=!!p,r.clearRect(0,0,512,448);let b=p?Jt[e].color:"#43586d";if(f(2,7,508,440,108,d),f(9,8,494,428,98,x),f(21,19,470,401,87,d),f(26,24,460,389,83,u(b,"#622c38")),f(43,41,426,301,71,p?u("#fffffa","#ffeac1"):u("#26334a","#49536a")),!p)r.strokeStyle="#c2b9a2",r.lineWidth=24,r.beginPath(),r.arc(256,165,52,Vt,2*Vt),r.stroke(),f(170,155,172,127,24,"#c2b9a2"),f(246,202,20,50,9,d),f(236,188,40,40,20,d);else{if(r.save(),r.shadowColor="#50203988",r.shadowBlur=10,r.shadowOffsetY=8,t?.width){let _=Math.min(363/t.width,300/t.height),g=t.width*_,y=t.height*_;r.drawImage(t,256-g/2,182-y/2,g,y)}else r.translate(256,e===1?224:196),r.scale(1.17,1.17),D1(r,e,b);r.restore()}f(61,350,390,50,25,"#281626"),a.needsUpdate=!0}}}function N1(i,e,t,n){let s=new Ln,r=tn(t,.89),a=tn(t,.26);return s.at(0,0,0,-xt*n,()=>{s.box(0,.43,0,3.38,.19,1.85,Gt,0,.065),s.box(0,.53,0,3.41,.1,1.88,Ue,Le,.045),s.box(0,.655,0,3.29,.226,1.73,a,0,.09),s.box(0,.77,0,3.22,.23,1.68,r,dh,.098);for(let o of Ut){s.box(o*1.635,.806,0,.146,.34,1.83,r,0,.065),s.box(o*1.635,.965,0,.157,.068,1.86,Ue,Le,.033),s.box(0,.704,o*.89,3.37,.27,.112,r,0,.048),s.box(0,.831,o*.89,3.36,.062,.123,Ue,Le,.03);for(let c of Ut){s.box(o*1.49,.707,c*.95,.102,.41,.068,Ue,Le,.032),s.orb(o*1.49,.895,c*.95,.074,Ue,Le),s.at(o*1.1,.241,c*.67,o*xt,()=>{s.drum(0,0,0,.219,.166,Gt,0,xt),s.drum(0,0,.085,.183,.04,a,0,xt),s.ring(0,0,.11,.168,.026,Ue,Le,0,0,16),s.drum(0,0,.14,.086,.049,Ue,Le,xt),s.ring(0,0,-.061,.217,.015,Ue,Le,0,0,16)});for(let l=1;l<5;l++)s.orb(o*(.19+l*.244),.69,c*.947,.03,Ue,Le,.03,.021,6)}}s.box(0,1.01,-.862,3.31,.64,.19,a,0,.084);for(let o=-1;o<=1;o++){let c=o===0?1.185:1.09;s.orb(o*.995,c,-.897,.679,Ue,Le,.434,.134,16),s.orb(o*.995,c,-.862,.64,r,dh,.386,.168,16),s.orb(o*.995,c+.063,-.702,.041,Ue,Le,.041,.018)}s.box(0,1.019,-.782,3.19,.422,.198,r,dh,.092),s.drum(0,.695,.965,.18,.062,Ue,Le,xt),s.drum(0,.695,1.006,.136,.045,a,0,xt),s.box(0,.695,1.031,.118,.118,.026,Ue,Le,.012,0,0,Vt/4)}),s.build(i,e)}function Ym(i,e,t,n,s,r){let{x:a,y:o,z:c,side:l}=kt[e],h=new dt;i.add(h),h.position.set(a,0,c);let u=_r(a,o,c),f=_r(5.82*l,2.327,c-(e===2||e===3?.68:0)),d=ph(n,s),x=Ki(h,new zt(3.21,4.14),new bt({map:n.shadow,transparent:!0,opacity:.91,depthWrite:!1,color:1443875}),0,.009,0);x.rotation.x=-xt;let v=N1(h,d,Jt[e].color,l),{board:p,paint:m}=F1(i,e,t,f),b=r(i,f.x,f.y,f.z,3.85,Jt[e].color),_,g,y,w=0,E=-1/0,M=-1/0,T=0;function S(P){let F=!!P.aim&&P.total>0;P.total===g&&P.count===_&&F===y||(_=P.count,g=P.total,y=F,m(_,g,y))}function C(P){w=P;let F=P-E,B=(F<.85?F:1.7-F)/.85,L=P-M,k=L>=0&&L<1.6?Math.sin(23*L)*Math.exp(-5.3*L)*T:0,O=y?.5+.5*Math.sin(5.7*P):0,V=F>=0&&F<1.7?Math.max(0,B)**2:0,N=Oo.smoothstep(B,.13,.68);h.position.x=a+l*V*11,h.visible=V<.81,v.position.y=-.088*k,v.rotation.z=-l*.032*k,p.scale.setScalar((g?1:.64)+.067*(y?1:0)+O*.034+k*.072),p.position.y=f.y+k*.05-(y?.056:0)+N*.87,b.position.y=p.position.y,p.material.color.setScalar(y?1.32+O*.29:.96),b.material.opacity=y?.73+O*.27:Math.abs(k)*.95,b.visible=b.material.opacity>.001,d.uniforms.dim.value=g?1:.074}return{root:h,sign:f,mouth:u,set:S,update:C,hit(P=1,F=w){M=F,T=.55+.65*P},depart(P=w){E=P},reset(P){E=-1/0,M=-1,T=0,S({count:0,total:P?Y.car:0,aim:!1}),C(0)},warm(){h.visible=b.visible=!0}}}var Jm=[[1,.99,1,.46,920,2.58],[.76,.83,1.2,1.42,1750,2.36],[.71,1.18,1.12,-.86,1230,2.7],[1.32,.86,1.13,1.98,2120,2.47]];function wf(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=t.createRadialGradient(64,64,0,64,64,64);for(let[s,r]of i)n.addColorStop(s,"rgba(255,255,255,"+r+")");return t.fillStyle=n,t.fillRect(0,0,128,128),new hr(e)}function U1(i,e){if(!e.extensions.has("EXT_color_buffer_float")&&!e.extensions.has("EXT_color_buffer_half_float"))return;let t=128,n=64,s=new Uint16Array(t*n*4);for(let a=0;a<n;a++)for(let o=0;o<t;o++){let c=o/t,l=a/n,h=Math.exp(-((l-.59)**2)*100)*(Math.cos(c*Vt*16)>.11?1:.13),u=Math.exp(-((l-.754)**2)*850)*(1+Math.sin(4*Vt*c)),f=l>.5?.4:.14,d=[f+h*1.72+u*3,f*.78+h*2.15+u*1.925,f*.82+h*3.1+u*.77,1];for(let x=0;x<4;x++)s[(a*t+o)*4+x]=eo.toHalfFloat(d[x])}let r=new ci(s,t,n,Pn,Vn);r.mapping=la,r.needsUpdate=!0,i.environment=r,i.environmentIntensity=.51}function O1(i){let e=new gt,t=[],n=fi(6544);for(let o=0;o<2200;o++){let c=2*Vt*n(),l=1/Math.max(.055,Math.abs(Math.sin(c))*.14,Math.abs(Math.cos(c))*.123)+n()*8;t.push(l*Math.sin(c),n()*14,l*Math.cos(c))}e.setAttribute("position",new $e(t,3));let s={t:{value:0},wind:{value:0}},r=new on({uniforms:s,transparent:!0,depthWrite:!1,vertexShader:`
      uniform float t,wind;
      varying float a;
      void main(){
        vec3 p=position;
        float id=fract(position.y*9.41);
        p.y=mod(p.y-t*(1.06+id),14.);
        p.x+=sin(id*16.+t*.68)*.38+wind*(4.-p.y)*.19;
        p.z+=cos(t*.8+id*57.)*.36;
        a=smoothstep(.04,1.6,p.y)*smoothstep(6.54,8.1,max(abs(p.x),abs(p.z)*.84))*(.36+.56*id);
        vec4 mv=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp((.028+.042*id)*390./max(1.,-mv.z),1.,7.);
      }`,fragmentShader:`
      varying float a;
      void main(){
        gl_FragColor=vec4(.8,.96,1.25,a*(1.-smoothstep(.19,.5,length(gl_PointCoord-.5))));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),a=new lr(e,r);return i.add(a),a.frustumCulled=!1,(o,c,l)=>{s.t.value=o,s.wind.value=c,e.setDrawRange(0,l)}}async function Zm({scene:i,renderer:e,icons:t=[]}){let n=new fs,s={};await Promise.all(["maple","velvet","valley","festoon","spruce","office"].map(async E=>{let M=s[E]=await n.loadAsync("assets/world/"+E+".webp");M.colorSpace=Ct,M.anisotropy=Math.min(4,e.capabilities.getMaxAnisotropy())})),s.maple.wrapS=s.maple.wrapT=oi,s.shadow=wf([[0,1],[.62,.94],[.82,.54],[1,0]]);let r=new dt;i.add(r),i.background=tn(1057870),i.fog=new Qa(3492993,.023),U1(i,e);let a=new li(16773080,2.58);a.position.set(3.9,10,-7.2),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),Object.assign(a.shadow.camera,{left:-8.15,right:8.15,bottom:-8.15,top:8.15,near:.5,far:27}),a.shadow.camera.updateProjectionMatrix(),a.shadow.normalBias=.018,a.shadow.bias=-32e-5,a.shadow.radius=2;let o=new pr(14150143,14851463,1.23),c=new li(16768444,1.26);c.position.set(-4,5,6),r.add(a,o,c);let l={value:tn(16777215)},h=ph(s,l),u=wf([[0,.93],[.14,.46],[.28,.21],[.53,.066],[1,0]]),f=wf([[0,1],[.21,.86],[.53,.38],[.81,.06],[1,0]]);function d(E,M,T,S,C,P){let F=new ir(new Ps({map:u,color:P,transparent:!0,depthWrite:!1,blending:qi}));return F.position.set(M,T,S),F.scale.setScalar(C),E.add(F),F}let x=jm(r,s),v=O1(r),p=Km(r,h,d,f);qm(r,s,l);let m=Xm(r,h,s,d),b=kt.map((E,M)=>Ym(r,M,t[M],s,l,d)),_=1;function g(E=1){_=E,b.forEach((M,T)=>M.reset(T<di[E-1].kinds)),y(0,{time:0})}function y(E,{time:M=0,level:T=_,progress:S=0,beat:C=0,finale:P=0}={}){let[F,B,L,k,O,V]=Jm[T-1]||Jm[0],N=1+.1*S+.21*P+.13*C;l.value.setRGB(F*N,B*N,L*N),o.color.setRGB(.63*F,.78*B,L),x(M,l.value,T===4?.81+.37*S+.33*P:0),a.intensity=V*N,c.intensity=1.26+.2*S+.13*C,p(M,P),v(M,k,O),m(M,P);for(let K of b)K.update(M)}function w(){for(let E of b)E.warm()}return g(),{root:r,sun:a,bins:b,reset:g,update:y,warm:w}}function Os(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new gt,l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return null;for(let d in u.attributes){if(!n.has(d))return null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size||o!==u.morphTargetsRelative)return null;for(let d in u.morphAttributes){if(!s.has(d))return null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let x=0;x<d.count;++x)u.push(d.getX(x)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=$m(r[h]);if(!u)return null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let v=0;v<a[h].length;++v)d.push(a[h][v][f]);let x=$m(d);if(!x)return null;c.morphAttributes[h].push(x)}}}return c}function $m(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor||(t===void 0&&(t=h.itemSize),t!==h.itemSize)||(n===void 0&&(n=h.normalized),n!==h.normalized)||(s===-1&&(s=h.gpuType),s!==h.gpuType))return null;r+=h.count*t}let a=new e(r),o=new Dt(a,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let x=0;x<t;x++){let v=h.getComponent(f,x);o.setComponent(f+u,x,v)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function Tf(i,e){if(e===Xu)return i;if(e===da||e===No){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);i.setIndex(a),t=i.getIndex()}else return i}let n=t.count-2,s=[];if(e===da)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3;let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return i}function Qm(i){let e=new Map,t=new Map,n=i.clone();return eg(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function eg(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)eg(i.children[n],e.children[n],t)}var va=class extends Gi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Lf(t)}),this.register(function(t){return new Df(t)}),this.register(function(t){return new Gf(t)}),this.register(function(t){return new Hf(t)}),this.register(function(t){return new Wf(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new Of(t)}),this.register(function(t){return new kf(t)}),this.register(function(t){return new If(t)}),this.register(function(t){return new Bf(t)}),this.register(function(t){return new Ff(t)}),this.register(function(t){return new Vf(t)}),this.register(function(t){return new zf(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new mh(t,lt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new mh(t,lt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new qf(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=ds.extractUrlBase(e);a=ds.resolveURL(l,this.path)}else a=ds.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s&&s(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new oa(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===rg){try{a[lt.KHR_BINARY_GLTF]=new Xf(e)}catch(u){s&&s(u);return}r=JSON.parse(a[lt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Qf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name,o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case lt.KHR_MATERIALS_UNLIT:a[u]=new Pf;break;case lt.KHR_DRACO_MESH_COMPRESSION:a[u]=new jf(r,this.dracoLoader);break;case lt.KHR_TEXTURE_TRANSFORM:a[u]=new Kf;break;case lt.KHR_MESH_QUANTIZATION:a[u]=new Yf;break;default:f.indexOf(u)>=0&&o[u]}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function k1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function nn(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var lt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Cf=class{constructor(e){this.parser=e,this.name=lt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new ke(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],vn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new li(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new To(h),l.distance=u;break;case"spot":l=new wo(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Yi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Pf=class{constructor(){this.name=lt.KHR_MATERIALS_UNLIT}getMaterialType(){return bt}extendParams(e,t,n){let s=[];e.color=new ke(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],vn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ct))}return Promise.all(s)}},If=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Lf=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return nn(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new de(r,r)}return Promise.all(s)}},Df=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return nn(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Ff=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return nn(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Nf=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SHEEN}getMaterialType(e){return nn(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new ke(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],vn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ct)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Uf=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return nn(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Of=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_VOLUME}getMaterialType(e){return nn(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new ke().setRGB(r[0],r[1],r[2],vn),Promise.all(s)}},kf=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IOR}getMaterialType(e){return nn(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Bf=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return nn(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new ke().setRGB(r[0],r[1],r[2],vn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ct)),Promise.all(s)}},zf=class{constructor(e){this.parser=e,this.name=lt.EXT_MATERIALS_BUMP}getMaterialType(e){return nn(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Vf=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return nn(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Gf=class{constructor(e){this.parser=e,this.name=lt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Hf=class{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Wf=class{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},mh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},qf=class{constructor(e){this.name=lt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==ui.TRIANGLES&&l.mode!==ui.TRIANGLE_STRIP&&l.mode!==ui.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let x of u){let v=new We,p=new D,m=new _t,b=new D(1,1,1),_=new or(x.geometry,x.material,f);for(let g=0;g<f;g++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,g),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,g),c.SCALE&&b.fromBufferAttribute(c.SCALE,g),_.setMatrixAt(g,v.compose(p,m,b));for(let g in c)if(g==="_COLOR_0"){let y=c[g];_.instanceColor=new Ls(y.array,y.itemSize,y.normalized)}else g!=="TRANSLATION"&&g!=="ROTATION"&&g!=="SCALE"&&x.geometry.setAttribute(g,c[g]);Nt.prototype.copy.call(_,x),this.parser.assignFinalMaterial(_),d.push(_)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},rg="glTF",Vo=12,tg={JSON:1313821514,BIN:5130562},Xf=class{constructor(e){this.name=lt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Vo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==rg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Vo,r=new DataView(e,Vo),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===tg.JSON){let l=new Uint8Array(e,Vo+a,o);this.content=n.decode(l)}else if(c===tg.BIN){let l=Vo+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},jf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=lt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=Zf[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Zf[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[e.attributes[h]],d=xa[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let x in d.attributes){let v=d.attributes[x],p=c[x];p!==void 0&&(v.normalized=p)}u(d)},o,l,vn,f)})})}},Kf=class{constructor(){this.name=lt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Yf=class{constructor(){this.name=lt.KHR_MESH_QUANTIZATION}},gh=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,x=e*l,v=x-l,p=-2*d+3*f,m=d-f,b=1-p,_=m-f+u;for(let g=0;g!==o;g++){let y=a[v+g+o],w=a[v+g+c]*h,E=a[x+g+o],M=a[x+g]*h;r[g]=b*y+_*w+p*E+m*M}return r}},B1=new _t,Jf=class extends gh{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return B1.fromArray(r).normalize().toArray(r),r}},ui={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},xa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ng={9728:Qt,9729:Ft,9984:_l,9985:ha,9986:br,9987:yi},ig={33071:ri,33648:oi,10497:Cs},Af={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Zf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ks={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},z1={CUBICSPLINE:void 0,LINEAR:er,STEP:Qs},Ef={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function V1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Xt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:vi})),i.DefaultMaterial}function yr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Yi(i,e){e.extras!==void 0&&typeof e.extras=="object"&&Object.assign(i.userData,e.extras)}function G1(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function H1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}}}function W1(i){let e,t=i.extensions&&i.extensions[lt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Rf(t.attributes):e=i.indices+":"+Rf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Rf(i.targets[n]);return e}function Rf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function $f(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function q1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var X1=new We,Qf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new k1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new fs(this.options.manager):this.textureLoader=new Ao(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new oa(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return yr(r,o,s),Yi(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[lt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(ds.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Af[s.type],o=xa[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Dt(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Af[s.type],l=xa[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,x=s.normalized===!0,v,p;if(d&&d!==u){let m=Math.floor(f/d),b="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,_=t.cache.get(b);_||(v=new l(o,m*d,s.count*d/h),_=new as(v,d/h),t.cache.add(b,_)),p=new Bi(_,c,f%d/h,x)}else o===null?v=new l(s.count*c):v=new l(o,f,s.count*c),p=new Dt(v,c,x);if(s.sparse!==void 0){let m=Af.SCALAR,b=xa[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,g=s.sparse.values.byteOffset||0,y=new b(a[1],_,s.sparse.count*m),w=new l(a[2],g,s.sparse.count*c);o!==null&&(p=new Dt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let E=0,M=y.length;E<M;E++){let T=y[E];if(p.setX(T,w[E*c]),c>=2&&p.setY(T,w[E*c+1]),c>=3&&p.setZ(T,w[E*c+2]),c>=4&&p.setW(T,w[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=x}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=ng[f.magFilter]||Ft,h.minFilter=ng[f.minFilter]||yi,h.wrapS=ig[f.wrapS]||Cs,h.wrapT=ig[f.wrapT]||Cs,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Qt&&h.minFilter!==Ft,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let x=f;t.isImageBitmapLoader===!0&&(x=function(v){let p=new hn(v);p.needsUpdate=!0,f(p)}),t.load(ds.resolveURL(u,r.path),x,void 0,d)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),Yi(u,a),u.userData.mimeType=a.mimeType||q1(a.uri),u}).catch(function(u){throw u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[lt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[lt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[lt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new ia,Tn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new na,Tn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Xt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[lt.KHR_MATERIALS_UNLIT]){let u=s[lt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new ke(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],vn),o.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,Ct)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=en);let h=r.alphaMode||Ef.OPAQUE;if(h===Ef.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Ef.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==bt&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new de(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==bt&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==bt){let u=r.emissiveFactor;o.emissive=new ke().setRGB(u[0],u[1],u[2],vn)}return r.emissiveTexture!==void 0&&a!==bt&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Ct)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Yi(u,r),t.associations.set(u,{materials:e}),r.extensions&&yr(s,u,r),u})}createUniqueName(e){let t=Rt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[lt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return sg(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=W1(l),u=s[h];if(u)a.push(u.promise);else{let f;l.extensions&&l.extensions[lt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=sg(new gt,l,t),s[h]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?V1(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,x=h.length;d<x;d++){let v=h[d],p=a[d],m,b=l[d];if(p.mode===ui.TRIANGLES||p.mode===ui.TRIANGLE_STRIP||p.mode===ui.TRIANGLE_FAN||p.mode===void 0)m=r.isSkinnedMesh===!0?new rr(v,b):new yt(v,b),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===ui.TRIANGLE_STRIP?m.geometry=Tf(m.geometry,No):p.mode===ui.TRIANGLE_FAN&&(m.geometry=Tf(m.geometry,da));else if(p.mode===ui.LINES)m=new io(v,b);else if(p.mode===ui.LINE_STRIP)m=new cr(v,b);else if(p.mode===ui.LINE_LOOP)m=new so(v,b);else if(p.mode===ui.POINTS)m=new lr(v,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&H1(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Yi(m,r),p.extensions&&yr(s,m,p),t.assignFinalMaterial(m),u.push(m)}for(let d=0,x=u.length;d<x;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&yr(s,u[0],r),u[0];let f=new dt;r.extensions&&yr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,x=u.length;d<x;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(s)return n.type==="perspective"?t=new $t(Oo.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Hi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Yi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let f=new We;r!==null&&f.fromArray(r.array,l*16),c.push(f)}}return new ar(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],x=s.samplers[d.sampler],v=d.target,p=v.node,m=s.parameters!==void 0?s.parameters[x.input]:x.input,b=s.parameters!==void 0?s.parameters[x.output]:x.output;v.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",b)),l.push(x),h.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],x=u[2],v=u[3],p=u[4],m=[];for(let _=0,g=f.length;_<g;_++){let y=f[_],w=d[_],E=x[_],M=v[_],T=p[_];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let S=n._createAnimationTracks(y,w,E,M,T);if(S)for(let C=0;C<S.length;C++)m.push(S[C])}let b=new aa(r,void 0,m);return Yi(b,s),b})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,X1)});for(let d=0,x=u.length;d<x;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){let d=h.userData.pivot,x=u[0];h.pivot=new D().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],x.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new Is:l.length>1?h=new dt:l.length===1?h=l[0]:h=new Nt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Yi(h,r),r.extensions&&yr(n,h,r),r.matrix!==void 0){let u=new We;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new dt;n.name&&(r.name=s.createUniqueName(n.name)),Yi(r,n),n.extensions&&yr(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++){let f=c[h];f.parent!==null?r.add(Qm(f)):r.add(f)}let l=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof Tn||f instanceof hn)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}ks[r.path]===ks.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let h;switch(ks[r.path]){case ks.weights:h=ls;break;case ks.rotation:h=Vi;break;case ks.translation:case ks.scale:h=us;break;default:n.itemSize===1?h=ls:h=us;break}let u=s.interpolation!==void 0?z1[s.interpolation]:er,f=this._getArrayFromAccessor(n);for(let d=0,x=c.length;d<x;d++){let v=new h(c[d]+"."+ks[r.path],t.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),a.push(v)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=$f(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Vi?Jf:gh;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function j1(i,e,t){let n=e.attributes,s=new Jn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new D(c[0],c[1],c[2]),new D(l[0],l[1],l[2])),o.normalized){let h=$f(xa[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else return}else return;let r=e.targets;if(r!==void 0){let o=new D,c=new D;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,x=f.max;if(d!==void 0&&x!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(x[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(x[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(x[2]))),f.normalized){let v=$f(xa[f.componentType]);c.multiplyScalar(v)}o.max(c)}}}s.expandByVector(o)}i.boundingBox=s;let a=new Un;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function sg(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=Zf[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return ct.workingColorSpace!==vn&&"COLOR_0"in n,Yi(i,e),j1(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?G1(i,e.targets,t):i})}var ag=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var b=new Uint8Array(m.length),_=0;_<m.length;++_){var g=m.charCodeAt(_);b[_]=g>96?g-97:g>64?g-39:g+4}for(var y=0,_=0;_<m.length;++_)b[y++]=b[_]<60?n[b[_]]:(b[_]-60)*64+b[++_];return b.buffer.slice(0,y)}function c(m,b,_,g,y,w,E){var M=m.exports.sbrk,T=g+3&-4,S=M(T*y),C=M(w.length),P=new Uint8Array(m.exports.memory.buffer);P.set(w,C);var F=b(S,g,y,C,w.length);if(F==0&&E&&E(S,T,y),_.set(P.subarray(S,S+g*y)),M(S-M(0)),F!=0)throw new Error("Malformed buffer data: "+F)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],f=0;function d(m){var b={object:new Worker(m),pending:0,requests:{}};return b.object.onmessage=function(_){var g=_.data;b.pending-=g.count,b.requests[g.id][g.action](g.value),delete b.requests[g.id]},b}function x(m){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+p.name+";"+c.toString()+p.toString(),_=new Blob([b],{type:"text/javascript"}),g=URL.createObjectURL(_),y=u.length;y<m;++y)u[y]=d(g);for(var y=m;y<u.length;++y)u[y].object.postMessage({});u.length=m,URL.revokeObjectURL(g)}function v(m,b,_,g,y){for(var w=u[0],E=1;E<u.length;++E)u[E].pending<w.pending&&(w=u[E]);return new Promise(function(M,T){var S=new Uint8Array(_),C=++f;w.pending+=m,w.requests[C]={resolve:M,reject:T},w.object.postMessage({id:C,count:m,size:b,source:S,mode:g,filter:y},[S.buffer])})}function p(m){var b=m.data;self.ready.then(function(_){if(!b.id)return self.close();try{var g=new Uint8Array(b.count*b.size);c(_,_.exports[b.mode],g,b.count,b.size,b.source,_.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:g},[g.buffer])}catch(y){self.postMessage({id:b.id,count:b.count,action:"reject",value:y})}})}return{ready:a,supported:!0,useWorkers:function(m){x(m)},decodeVertexBuffer:function(m,b,_,g,y){c(r,r.exports.meshopt_decodeVertexBuffer,m,b,_,g,r.exports[l[y]])},decodeIndexBuffer:function(m,b,_,g){c(r,r.exports.meshopt_decodeIndexBuffer,m,b,_,g)},decodeIndexSequence:function(m,b,_,g){c(r,r.exports.meshopt_decodeIndexSequence,m,b,_,g)},decodeGltfBuffer:function(m,b,_,g,y,w){c(r,r.exports[h[y]],m,b,_,g,r.exports[l[w]])},decodeGltfBufferAsync:function(m,b,_,g,y){return u.length>0?v(m,b,_,h[g],l[y]):a.then(function(){var w=new Uint8Array(m*b);return c(r,r.exports[h[g]],w,m,b,_,r.exports[l[y]]),w})}}})();var sn=Math.PI,wi=2*sn,Ze=Math.sin,xn=Math.cos,bh=Math.abs,ln=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),Hn=(i,e,t)=>i+(e-i)*t,xh=(i,e,t)=>ln((i-e)/(t-e)),st=(i,e=0,t=1)=>{let n=xh(i,e,t);return n*n*(3-2*n)};var Tt=(i,e,t,n)=>st(i,e,t)*(1-st(i,t,n)),ht=(i=0,e=0,t=0)=>new D(i,e,t),St=()=>new _t,mn=i=>new ke(i),Ti=new un(0,0,0,"YXZ"),VT=ht(),GT=St(),K1=ht(),og=mn("#ffffff"),Y1=new We;function Ht(i,e,t,n=t,s=t){return Y1.compose(i,e,K1.set(t,n,s))}var cn=class extends or{constructor(e,t,n,s=256,r=!1,a=!0){super(t,n,s),this.frustumCulled=!1,this.castShadow=this.receiveShadow=r,this.instanceMatrix.setUsage(pa),a&&(this.setColorAt(0,og),this.instanceColor.setUsage(pa)),this.count=0,e.add(this)}begin(){this.count=0}put(e,t=og){if(this.count>=this.instanceMatrix.count)return;let n=this.count++;this.setMatrixAt(n,e),this.instanceColor&&this.setColorAt(n,t)}end(){this.visible=this.count>0,this.visible&&(this.instanceMatrix.clearUpdateRanges(),this.instanceMatrix.addUpdateRange(0,this.count*16),this.instanceMatrix.needsUpdate=!0,this.instanceColor&&(this.instanceColor.clearUpdateRanges(),this.instanceColor.addUpdateRange(0,this.count*3),this.instanceColor.needsUpdate=!0))}},Mr;function vh(){if(Mr)return Mr;let i=64,e=new Uint8Array(i*i*4);for(let t=0;t<i;t++)for(let n=0;n<i;n++){let s=((t+.5-i/2)**2+(n+.5-i/2)**2)/(i*i*.25);e.set([255,255,255,Math.round(255*ln(1-s)**2.7)],(t*i+n)*4)}return Mr=new ci(e,i,i),Mr.needsUpdate=!0,Mr.magFilter=Mr.minFilter=Ft,Mr}function _h(i,e,t=.72){let n=new zt(1,1).rotateX(-sn*.5),s=new bt({map:vh(),color:1313313,depthWrite:!1,transparent:!0,opacity:t,polygonOffset:!0,polygonOffsetUnits:-2,polygonOffsetFactor:-1}),r=new cn(i,n,s,e,!1,!1);return r.renderOrder=-5,r}function cg(i){let e=new Image;return e.src="assets/ui/"+i+".webp",e.decode().then(()=>e)}var J1=new va().setMeshoptDecoder(ag),lg=Y.heavy?["crown","drake"]:["bear"],Sr=Jt.map(i=>mn(i.color)),Z1=`
  
  float fringe = pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
  outgoingLight += (0.32*diffuseColor.rgb+vec3(.11,.087,.07))*fringe;
  outgoingLight += diffuseColor.rgb*.085;
`,$1=`
  float edge = 1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
  outgoingLight += (diffuseColor.rgb*0.36+vec3(.054,.074,.08))*edge*edge;
`;function ed(i,e){let t=Y.heavy&&e!=="drake",n=!Y.heavy,s=new Xt({map:i,roughness:t?.37:n?.94:.6,metalness:e==="crown"?.27:t?.085:0,envMapIntensity:t?.57:.32});s.name=e,s.customProgramCacheKey=()=>e;let r=s.userData.rig={value:new mt};return s.onBeforeCompile=a=>{a.uniforms.uRig=r;let o="",c=n?Z1:$1;if(e==="hand"&&(n?o=`
        float ear = weights.r*weights.r;
        float chest = max(0.,1.-abs(position.y+.09)*3.95);
        transformed.x *= 1.-.145*uRig.y*chest;
        transformed.y += uRig.y*.040*(position.y+.22)+ear*(.067*uRig.x-.037*uRig.y);
        transformed.z -= ear*.22*uRig.x + uRig.y*.045*chest;
        transformed.x += uRig.x*(ear*.063+weights.g*.032);
      `:c+=`
        float edgeLight=0.11+0.07*sin(8.*uRig.z);
        outgoingLight+=edgeLight*(edge+max(0.,diffuseColor.r-.4))*diffuseColor.rgb;
      `),e==="bear"&&(o=`
        float a = weights.r;
        transformed.x += sign(position.x)*a*(.166*uRig.x-.068*uRig.y);
        transformed.z += a*(.11*uRig.x+.169*uRig.y);
        transformed.y += a*(.08*uRig.x+.10*uRig.y+sign(position.x)*uRig.w*.087);
        transformed.x += smoothstep(.05,.4,position.y)*.038*uRig.z;
    `),e==="drake"&&(o=`
        float weight=weights.r;
        float angle=uRig.x*(.72+weight*.38);
        float span=abs(position.x)-.111;
        transformed.x=mix(position.x,sign(position.x)*(.111+span*cos(angle)),weight);
        transformed.y+=weight*span*sin(angle);
        transformed.z-=weight*span*.31*uRig.x;
        transformed.x+=.12*uRig.y*smoothstep(.15,.55,-position.z);
      `,c+=`
        // Recolour scales while keeping the eyes and light chest.
        vec3 h = vec3(.299,.587,.114);
        float lum = dot(outgoingLight,h);
        vec3 dye=vec3(uRig.z,uRig.w,1.-uRig.z*.83);
        float area=smoothstep(.014,.19,diffuseColor.r-diffuseColor.b);
        if(uRig.z>=0.) outgoingLight=mix(outgoingLight,lum*(dye*1.73+.16),area*.89);
      `),e==="crown"&&(c+=`
        float gold=smoothstep(.0,.32,diffuseColor.r-diffuseColor.b);
        outgoingLight+=vec3(2.9,.92,.07)*gold*uRig.z;
      `),e==="cargo"){a.vertexShader=`varying vec3 vBody; varying float vPaper;
`+a.vertexShader.replace("#include <color_vertex>",`
          #include <color_vertex>
          vBody=position;
          vPaper=0.;
          #ifdef USE_INSTANCING_COLOR
            vPaper=step(1.7,instanceColor.b);
            vColor.b-=vPaper*2.;
          #endif
        `);let l=n?`
          float wrap=max(1.-smoothstep(.043,.047,abs(vBody.y+.095)),(1.-smoothstep(.031,.035,abs(vBody.x+.12)))*(1.-smoothstep(.007,.03,vBody.y)));
          float piping=1.-smoothstep(.002,.005,abs(abs(vBody.y+.095)-.031));
          diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.81,.021,.051),vec3(1.,.51,.08),piping),wrap*vPaper);
        `:`
          float lavaLine=-.114+.047*cos(32.*vBody.x)*cos(32.*vBody.z);
          float seam=1.-smoothstep(.0,.017,abs(vBody.y-lavaLine));
          float field=sin(vBody.x*18.)*cos(vBody.z*16.)*.5+.5;
          vec3 rock=mix(vec3(.046,.025,.038),vec3(.143,.082,.084),field);
          diffuseColor.rgb=mix(diffuseColor.rgb,rock,vPaper*(1.-smoothstep(lavaLine,lavaLine+.015,vBody.y)));
          diffuseColor.rgb+=seam*vec3(1.6,.47,.12)*vPaper;
        `;a.fragmentShader=`varying vec3 vBody; varying float vPaper;
`+a.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+l)}a.vertexShader=`uniform vec4 uRig;
attribute vec4 weights;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+o),a.fragmentShader=`uniform vec4 uRig;
`+a.fragmentShader.replace("#include <opaque_fragment>",c+`
#include <opaque_fragment>`)},s}async function hg(i=()=>{}){let e=[...Jt.map(r=>r.id),...lg],t=await Promise.all(e.map(async r=>{let{scene:a}=await J1.loadAsync("assets/models/"+r+".glb"),o=a.children,c=o[0].material.map;c.anisotropy=2;let l=o.map(f=>{let d=f.geometry;return d.setAttribute("weights",d.attributes.color),d.deleteAttribute("color"),d.computeBoundingSphere(),d}),h=ed(c,lg.includes(r)?r:"cargo"),u=ed(c,"hand");return i(r),{id:r,main:h,tex:c,hand:u,geo:l,tri:l.map(f=>f.index.count/3)}}));function n(r){let a=t[r],o=new yt(a.geo[0],a.hand);return o.name="held-"+a.id,o.frustumCulled=!1,o.onBeforeRender=()=>{a.hand.userData.rig.value.set(o.userData.flex||0,o.userData.squeeze||0,o.userData.clock||0,0)},o}function s(r,a=0){let o=t.find(l=>l.id===r),c=new yt(o.geo[a],ed(o.tex,r));return c.name=r,c.castShadow=c.receiveShadow=!0,c.frustumCulled=!1,c.rig=c.material.userData.rig.value,r==="drake"&&(c.rig.z=-1),c}return{models:t,makeItem:n,actor:s}}var Fn=ht(),td=St(),nA=St(),iA=ht(),sA=new We,nd=St(),Q1=mn(),wr=Y.heavy,eM=1e3,tM=new Xt({roughness:wr?.89:.39,metalness:wr?.14:.23,color:wr?6373445:16725345}),nM=new Xt({color:16763472,roughness:.36,metalness:.37,emissive:10175233,emissiveIntensity:.23});function iM(){let i=(n,s,r=15)=>new An(n,s,5,r),e=wr?[i(.326,.023,10).scale(1,1,1.19).rotateX(1.71).translate(0,-.091,0),i(.341,.021,10).rotateZ(.33).rotateX(1.39).translate(0,-.119,0)]:[new Cn(.043,8,6).translate(.046,-.091,.348),...[-1,1].map(n=>i(.063,.023,9).scale(1.46,.75,1).rotateZ(.42*n).translate(.046+.075*n,-.073,.345)),...[-1,1].map(n=>new Zn(.046,.121,.022).rotateZ(.35*n).translate(.046+.037*n,-.156,.335))],t=wr?[...[-1,1].map(n=>i(.373,.014,14).rotateX(sn/2+.24*n)),new Cn(.044,6,4).translate(0,0,.402)]:[new On(.026,.022,.17,6).translate(0,.5,0),...[-1,1].map(n=>i(.061,.019,8).translate(.06*n,.604,0))];return[Os(e),Os(t)]}function id(i,e,t=-1){let s=(t<0?0:1-st(t,1.04+e.i*.0015,2.52+e.seed*.77))*(2.45*Ze(e.seed*66+t*2.7)+1.4),r=e.alive?ln(.05*(e.vx+e.vz),-.3,.3):0;return i.setFromEuler(Ti.set(e.rx+s+r,e.ry+e.tumble*.11+s*.76,e.rz+s*.38+Ze(e.tumble)*.33,"YXZ"))}function ug(i,e){let t=new dt;i.scene.add(t);let n=e.models.slice(0,6).map((g,y)=>g.geo.map((w,E)=>{let M=new cn(t,w,g.main,202,!1);return M.name=Jt[y].id+"-"+E,M.receiveShadow=!0,M.castShadow=!1,M})),s=_h(t,1120,wr?.84:.88),r=iM(),a=new cn(t,r[0],tM,155,!1,!1),o=new cn(t,r[1],nM,190,!1,!1),c=new yt(e.models[0].geo[0],new bt({side:fn,color:mn(16772500).multiplyScalar(2.45)}));c.name="selection",c.frustumCulled=!1,t.add(c);let l=[],h=Array.from({length:1100},()=>({x:0,y:0,d:0,r:0})),u=(g,y)=>g.priority-y.priority,f=new cn(t,new bo(1,0),new bt({colorWrite:!1,depthWrite:!1}),1120,!0,!1);f.frustumCulled=!1,f.receiveShadow=!1;let d=[...n.flat(),a,o,s,f],x=[0,0,0],v={visible:l,screen:h,count:x,group:t,draw:m,warm:_,cast:b,point:p};function p(g){Fn.set(g.x,g.y,g.z).applyMatrix4(i.cam.matrixWorldInverse);let y=i.cam.projectionMatrix.elements[5]*i.H*.5/Math.max(1e-5,-Fn.z);return{x:i.W*.5+Fn.x*y,y:i.H*.5-Fn.y*y,d:-Fn.z,f:y}}function m(g,{spill:y=-1,focus:w=-1,time:E=g.time}={}){let M=i.W,T=i.H;l.length=0,x.fill(0);let S=i.cam,C=S.matrixWorldInverse,P=S.projectionMatrix.elements[5]*T*.5,F=g.move?.type==="take"?g.move.i:g.goal?.type==="take"?g.goal.i:w,B=y>=0&&y<Zt.clipTime;for(let V of d)V.begin();c.visible=!1;for(let V of g.items){if(V.st!==rn)continue;!i.safe&&In[i.rung].sh&&f.put(Ht(Fn.set(V.x,V.y,V.z),nd,V.r*1.04,V.h*.539,V.r*1.04)),Fn.set(V.x,V.y,V.z).applyMatrix4(C);let N=-Fn.z;if(N<.05)continue;let K=P/N,W=V.h*.74*K,ae=M*.5+Fn.x*K,me=T*.5-Fn.y*K;if(ae<-W||me<-W||ae>M+W||me>T+W)continue;let _e=h[V.i];_e.x=ae,_e.y=me,_e.r=V.r*K,_e.d=N,_e.priority=F===V.i?-100:N/V.h*(V.open||B?1:1.55)*(1+.47*bh(ae/M-.5)),_e.a=V,l.push(_e)}l.sort(u);let L=0;for(let V of l)L+=e.models[V.a.k].tri[2];let k=In[i.rung].tris*eM-L,O=k*.34;for(let V of l){let N=V.a,K=e.models[N.k],W=K.tri,ae=2;V.priority<0||V.priority<7.5&&O>=W[0]-W[2]?(ae=0,O-=W[0]-W[2]):k>=W[1]-W[2]&&V.priority<20&&(ae=1),k-=W[ae]-W[2],x[ae]++;let me=N.h,_e=B?Tt(y,.6+N.seed,1.21+N.seed,1.66+N.seed)*.44:Math.max(N.squish,0),Ie=wr?0:_e*.24,q=B?1-(1-N.shade)*st(y,1.7,4):N.shade,pe=ln(q*(.91+N.seed*.14),.52,1.08);Fn.set(N.x,N.y,N.z),id(td,N,y);let ce=Ht(Fn,td,me*(1+Ie*.42),me*(1-Ie),me*(1+Ie*.39));if(n[N.k][ae].put(ce,Q1.setRGB(pe,pe,pe+(N.wrap?2:0))),N.wrap&&a.put(ce),N.rare&&o.put(ce),N.i===F&&V.r>=5&&y<0&&(c.visible=!0,c.geometry=K.geo[0],c.position.copy(Fn),c.quaternion.copy(td),c.scale.setScalar(me*(1+ln(2.75/V.r,.052,.23)+.011*Ze(E*6)))),N.y<.85){let Te=N.r*(4.28-ln((N.y-N.floor)*2.8));s.put(Ht(Fn.set(N.x,.012,N.z),nd,Te))}}for(let V of d)V.end()}function b(g,y,w=9){let E=-1,M=1e5;for(let T of l){let S=g-T.x,C=y-T.y,P=T.r*1.04,F=S*S+C*C;if(F>(P+w)**2)continue;let B=Math.sqrt(F),L=B<=P?T.d-Math.sqrt(Math.max(0,1-F/(P*P)))*T.a.r+.18*B/P:100+B-P+.07*T.d;L<M&&(M=L,E=T.a.i)}return E}function _(){for(let g of d)g.begin(),g.put(Ht(Fn.set(0,1,0),nd,.43)),g.end();c.visible=!0}return v}var ut=(i=0,e=0,t=0)=>new D(i,e,t),ti=(i,e,t)=>i<e?e:i>t?t:i,bs=(i,e,t)=>i+(e-i)*t,_g=i=>(i=ti(i,0,1),i*i*(3-2*i)),fg=Math.PI*2,sM=[.33,-.5,.1],Ai={fingers:[{n:"thumb",at:[-.03,-.01,-.028],dir:[-.68,-.2,-.7],len:[.046,.038,.033],r:[.0205,.0178,.016],bind:[.05,.12,.12],bs:0},{n:"index",at:[-.0425,.003,-.1],dir:[-.07,0,-1],len:[.046,.031,.028],r:[.0162,.0154,.0144],bind:[.16,.22,.16],bs:.1},{n:"middle",at:[-.014,.006,-.106],dir:[-.015,0,-1],len:[.05,.034,.029],r:[.0164,.0156,.0146],bind:[.16,.22,.16],bs:.025},{n:"ring",at:[.0145,.004,-.101],dir:[.045,0,-1],len:[.046,.032,.028],r:[.016,.0152,.0142],bind:[.18,.24,.18],bs:-.04},{n:"pinky",at:[.0415,-.002,-.09],dir:[.12,0,-1],len:[.037,.026,.025],r:[.015,.0142,.0134],bind:[.2,.26,.2],bs:-.12}],arm:[0,.1,.2,.32,.46]},od=["hand"];for(let i of Ai.fingers)for(let e=1;e<=3;e++)od.push(i.n+e);for(let i=0;i<5;i++)od.push("arm"+i);var Aa={relax:[.1,.25,.2,.25,.34,.42,.28,.05,.42,.5,.32,0,.5,.56,.36,-.03,.58,.6,.38,-.06],open:[-.25,0,0,.05,-.12,.1,.08,.14,-.1,.1,.08,.03,-.08,.1,.08,-.08,-.02,.12,.1,-.2],claw:[-.15,.15,.15,.35,.05,.45,.35,.12,.05,.48,.38,.02,.08,.48,.38,-.08,.12,.5,.38,-.18]},Sa=ut(1,0,0),rM=ut(0,1,0),Ea=ut(0,0,1),yg=new We,Bs=new _t,Ar=new _t,Mg=ut(),Sg=ut(),aM=ut(),oM=ut(),ms=ut(),wa=ut(),Go=ut();function Xo(i,e,t=new _t){return Go.copy(i).normalize().negate(),ms.copy(e).addScaledVector(Go,-e.dot(Go)).normalize().negate(),wa.crossVectors(Go,ms),t.setFromRotationMatrix(yg.makeBasis(ms,wa,Go))}var dg=Ai.fingers.map((i,e)=>{let t=ut(...i.dir).normalize(),n=e?ut(0,-1,0):ut(.7,-.72,0);n.addScaledVector(t,-n.dot(t)).normalize();let s=t.clone().negate(),r=n.clone().negate(),a=ut().crossVectors(r,s);return new _t().setFromRotationMatrix(new We().makeBasis(a,r,s))});function wg(i,e,t,n,s){return e?s.setFromAxisAngle(Sa,-t):i?s.copy(dg[i]).multiply(Ar.setFromAxisAngle(rM,n)).multiply(Ar.setFromAxisAngle(Sa,-t)):s.setFromAxisAngle(Sa,-.65*n).multiply(Ar.setFromAxisAngle(Ea,n)).multiply(dg[0]).multiply(Ar.setFromAxisAngle(Ea,Math.max(0,n)*1.45)).multiply(Ar.setFromAxisAngle(Sa,-t))}var sd=new _t,cM=new _t;function lM(i,e,t,n){let s=Ai.fingers[i];n[0].fromArray(s.at),sd.identity();for(let r=0;r<3;r++)sd.multiply(wg(i,r,e[t+r],e[t+3],cM)),n[r+1].copy(Mg.set(0,0,-s.len[r]).applyQuaternion(sd)).add(n[r]);return n}function hM(i,e,t){let n=i.clone();return n.onBeforeCompile=s=>{s.uniforms.handContact=t,s.fragmentShader=`uniform vec4 handContact;
`+s.fragmentShader.replace("#include <opaque_fragment>",`
      float gap = length(-vViewPosition - handContact.xyz) - handContact.w;
      float shade = 1.0 - smoothstep(-.008,.036,gap);
      outgoingLight *= 1.0 - .41*shade;
      ${jt?"outgoingLight += vec3(.11,.028,.002)*(1.0-smoothstep(.0,.088,gap))*(1.0-.65*shade);":""}
      #include <opaque_fragment>`),s.uniforms.uCrease=e,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
      uniform float uCrease;
      vec2 fold(vec3 p) { float a = atan(p.x, p.y), k = smoothstep(.095, .15, p.z) * uCrease, f = p.z * 165. + 1.5 * sin(a + 1.) + 1.1 * sin(a * 2. + p.z * 30.); return vec2(sin(f), cos(f) * 165.) * k * .0048 * (.65 + .35 * sin(a * 3. + p.z * 21.)); }`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 vec2 fd = fold(position); objectNormal = normalize(objectNormal - vec3(0., 0., fd.y * .8));`).replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed += normal * fd.x;`)},n.customProgramCacheKey=()=>"sleeve",n}var pg=ut(),uM=ut(),fM=ut(),Ho=ut(),Ji=ut(),Wo=new Float64Array(17),wh=class{constructor(e,t){this.k=e,this.sx=e?-1:1,this.root=new dt,this.root.scale.x=this.sx,this.bones=od.map(s=>{let r=new Is;return r.name=s,r}),this.root.add(this.bones[0]),Ai.fingers.forEach((s,r)=>{for(let a=0;a<3;a++){let o=this.bones[1+r*3+a];(a?this.bones[r*3+a]:this.bones[0]).add(o),a?o.position.set(0,0,-s.len[a-1]):o.position.fromArray(s.at)}});for(let s=0;s<5;s++)this.root.add(this.bones[16+s]);this.f=new Float32Array(20),Ai.fingers.forEach((s,r)=>{s.bind.forEach((a,o)=>{this.f[r*4+o]=a}),this.f[r*4+3]=s.bs}),this.applyFingers(),Ai.arm.forEach((s,r)=>this.bones[16+r].position.set(0,0,s)),this.bones[0].updateWorldMatrix(!0,!0);let n=this.bones.map(s=>(s.updateWorldMatrix(!0,!1),s.matrixWorld.clone().premultiply(new We().makeScale(this.sx,1,1)).invert()));this.uCrease={value:0},this.mesh=new rr(t.geo,hM(t.mat,this.uCrease,t.contact)),this.mesh.frustumCulled=!1,this.root.add(this.mesh),this.mesh.bind(new ar(this.bones,n),new We),this.op=ut(.27,-.3,-.4),this.oq=new _t;for(let[s,r]of t.decor)this.bones[s].add(r.clone())}applyFingers(){for(let e=0;e<5;e++)for(let t=0;t<3;t++)wg(e,t,this.f[e*4+t],this.f[e*4+3],this.bones[1+e*3+t].quaternion)}applyArm(){let e=this.op,t=this.oq,n=this.bones;n[0].position.copy(e),n[0].quaternion.copy(t);let s=oM.fromArray(sM);s.x-=this.inward;let r=Mg.set(0,0,1).applyQuaternion(t),a=Sg.copy(s).sub(e),o=Math.min(.92,a.length());a.normalize(),s.copy(e).addScaledVector(a,o);let c=ti(r.dot(a),-1,1),l=Math.acos(c),h=.62,u=l>h?dM(a,r,1-h/l*.55,pg):pg.copy(r).lerp(a,.45).normalize(),f=uM.copy(e).addScaledVector(u,Math.min(.26,o*.4)),d=fM.copy(s).addScaledVector(a,-o*.22).add(aM.set(.1-this.inward*.42,-.13,0)),x=(_,g)=>{let y=1-_;return g.set(0,0,0).addScaledVector(e,y*y*y).addScaledVector(f,3*y*y*_).addScaledVector(d,3*y*_*_).addScaledVector(s,_*_*_)},v=0,p=16;Ho.copy(e);for(let _=1;_<=p;_++)x(_/p,Ji),v+=Ji.distanceTo(Ho),Wo[_]=v,Ho.copy(Ji);let m=_=>{let g=1;for(;g<p&&Wo[g]<_;)g++;return(g-1+(_-Wo[g-1])/(Wo[g]-Wo[g-1]))/p},b=v/Ai.arm[4];for(let _=0;_<5;_++){let g=_===1?Ai.arm[1]*ti(b,.8,1.25):_?bs(Ai.arm[1]*ti(b,.8,1.25),v,(Ai.arm[_]-.1)/.36):0,y=m(Math.min(g,v)),w=n[16+_];x(y,w.position),x(Math.min(1,y+.03),Ji),x(Math.max(0,y-.03),Ho),Ji.sub(Ho).normalize(),_||Ji.lerp(r,.5).normalize(),ms.set(0,1,0).applyQuaternion(t),wa.set(-.25,.95,.1);let E=_/4;ms.lerp(wa,_g(E*.9)),ms.addScaledVector(Ji,-ms.dot(Ji)).normalize(),wa.crossVectors(ms,Ji),w.quaternion.setFromRotationMatrix(yg.makeBasis(wa,ms,Ji));let M=bs(1,ti(1.12/Math.sqrt(Math.max(.6,b)),.74,1.04),_?1:.35);w.scale.set(M,M,1)}this.uCrease.value=ti(1.35-b*.75+l*.35,0,1)}};function dM(i,e,t,n){return Ar.setFromUnitVectors(i,e),n.copy(i).applyQuaternion(Bs.identity().slerp(Ar,t))}var jt=Y.heavy,cd=jt?[.068,-.055,-.735]:[.093,-.035,-.72],qo=jt?.228:.205,yh=jt?.232:.214,_a=.34,Mh=.46,Wn=(i,e,t)=>_g((t-i)/(e-i)),ya=(i,e,t,n)=>Wn(i,e,n)*Wn(t,e,n);function pM(){let i=fi(244),e=[],t=[],n=(r,a)=>{let o=new ke(a),c=new Dt(new Float32Array(r.attributes.position.count*3),3);for(let l=0;l<c.count;l++)c.setXYZ(l,o.r,o.g,o.b);r.setAttribute("color",c),e.push(r.index?r.toNonIndexed():r)};function s(r){let a=new Xt({vertexColors:!0,metalness:jt?.51:0,roughness:jt?.32:.93}),o=new yt(Os(e),a);t.push([r,o]),e.length=0}if(jt){let c=function(l,h,u,f,d,x=.004){let v=new _i;v.moveTo(0,h),v.lineTo(l,h*.44),v.lineTo(l,-h*.5),v.lineTo(0,-h),v.lineTo(-l,-h*.5),v.lineTo(-l,h*.44),v.closePath();let p=new fr(v,{depth:x,bevelSize:.0016,bevelThickness:.0016,bevelSegments:2});p.rotateX(-Math.PI/2).translate(0,u,f),n(p,d)},r="#e89b3c",a="#ffd477",o="#834120";c(.042,.044,.017,-.057,o,.009),c(.039,.039,.026,-.058,r),c(.029,.032,.03,-.058,o,.001),c(.026,.029,.031,-.058,a,.001),c(.022,.025,.032,-.058,"#632e1c",.001),c(.01,.019,.034,-.058,"#ff630d");for(let l of[-.034,.034])for(let h of[-.047,-.069])n(new Cn(.0045,8,6).translate(l,.03,h),a);s(0);for(let[l,h,u,f]of[[.031,.043,.005,a],[.053,.048,.012,o],[.061,.057,.006,r]])n(new An(h,u,7,24).scale(1,.93,1).translate(0,-.003,l),f);for(let l=0;l<12;l++){let h=l*fg/12;n(new Cn(.005,8,5).translate(.058*Math.cos(h),.054*Math.sin(h)-.003,.048),a)}s(16)}else{for(let l=0;l<66;l++){let h=l*2.39996,u=l<26?.047:.06,f=l<26?.023:.007+i()*.007,d=new Cn(1,7,5).scale(f,f,f*(1+i()*.35));d.translate(Math.cos(h)*u,Math.sin(h)*u*.9-.003,.047+(i()-.5)*(l<26?.021:.045)),n(d,new ke("#fff3dd").multiplyScalar(.73+.34*i()))}let r=[],a=[],o=[];for(let l=0;l<1350;l++){let h=i()*fg,u=(i()-.5)*3.3,f=Math.cos(h),d=Math.sin(h),x=ut(f*Math.cos(u),d*Math.cos(u),Math.sin(u)),v=ut(.048*f,.043*d-.003,.046).addScaledVector(x,.018),p=v.clone().addScaledVector(x,.005+i()*.01);p.z+=.003;for(let m of[-.002,.002,0]){let b=m===0?p:v.clone().addScaledVector(ut(-d,f,0),m);r.push(b.x,b.y,b.z),a.push(x.x,x.y,x.z);let _=m===0?1:.64+i()*.28;o.push(_,.89*_,.77*_)}}let c=new gt;for(let[l,h]of[["position",r],["normal",a],["color",o]])c.setAttribute(l,new $e(h,3));c.setAttribute("uv",new Dt(new Float32Array(r.length/3*2),2)),e.push(c),s(16)}return t}var rd=ut(),Sh=[ut(),ut(),ut(),ut()];function mM(i){let e=Aa.claw.slice();rd.set(0,-i-.018,-.102);for(let t=0;t<5;t++){let n=t*4;e[n+3]=t?[0,.025,0,-.01,-.025][t]:jt?1.095:1.02;for(let s=0;s<3;s++){let r=t?-.18:-.42,a=s===2?.86:1.32;for(let o=0;o<9;o++)e[n+s]=(r+a)*.5,lM(t,e,n,Sh),Math.min(Sh[s+1].distanceTo(rd),Sg.copy(Sh[s]).lerp(Sh[s+1],.58).distanceTo(rd))<i+Ai.fingers[t].r[s]-.003?a=e[n+s]:r=e[n+s]}}return e}var mg=Array.from({length:27},(i,e)=>mM(.03+e*.004)),gs=ut(),Ta=ut(),Ma=ut(),Tr=ut(),gg=ut(),zs=new _t;function ad(i,e,t,n,s){i.op.lerp(e,s),i.oq.slerp(t,s);for(let r=0;r<20;r++)i.f[r]=bs(i.f[r],n[r],s)}function bg(i,e,t,n,s,r){if(!n)return;Tr.set(.105-.59*r,.048-.08*r,-.88).normalize(),Ma.set(-.83,.97-.32*r,-.43),Ma.addScaledVector(Tr,-Tr.dot(Ma)).normalize();let a=-.42*(1-r);Ma.applyAxisAngle(Ea,a),Tr.applyAxisAngle(Ea,a),Xo(Tr,gs.crossVectors(Tr,Ma),zs),gg.set(e.x*i.sx,e.y,e.z).addScaledVector(Ma,-t-.018-(1-s)*.047).addScaledVector(Tr,-.102);let o=ti((t-.03)/.004,0,25.999),c=Math.floor(o);for(let l=0;l<20;l++)i.f[l]=bs(i.f[l],bs(Aa.open[l],bs(mg[c][l],mg[c+1][l],o-c),s),n);i.op.lerp(gg,n),i.oq.slerp(zs,n)}function xg(i,e,t,n,s){i.inward=0;let r=i.sx*Math.sin(t)*n,a=Math.sin(e*2.7+.5*i.sx);i.op.set(.413*s+.07*Math.max(0,1-s)+.01*r,-.262+.006*a+.012*r,-.484-.017*r),Xo(gs.set(-.25+.04*r,.34+.04*a,-.82),Ta.set(-.78,.53,.26),i.oq);for(let o=0;o<20;o++)i.f[o]=Aa.relax[o]+.031*Math.sin(e*2.7+o*.37)}function vg(i,e,t){let n=i.k?e:e-.038,s=Wn(0,t?.19:.25,n)*Wn(.95,t?.62:.68,n),r=Math.sin(n*43)*Math.exp(-4*Math.abs(n-.3));if(t)Xo(gs.set(-.56,.81,-.32),Ta.set(-.68,-.52,.05),zs),ad(i,Ta.set(.212+.017*r,i.k?-.148:-.123,(i.k?-.399:-.453)+.017*r),zs,Aa.open,s);else{let a=Math.sin(n*14.5+.25);Xo(gs.set(-.28+.46*a,.9,-.35),Ta.set(-.95,.1,.32),zs),ad(i,Ta.set(.265+.05*a,.04-.055*Math.cos(n*14.5),-.45),zs,Aa.open,s)}}async function Tg({scene:i,camera:e,makeItem:t}){let s=(await new va().loadAsync("assets/hands/hand.glb")).scene.getObjectByName("hand"),r={value:new mt(0,0,0,-1)},a={contact:r,geo:s.geometry,mat:s.material,decor:pM()};a.mat.map.anisotropy=4;let o=new dt,c=new wh(0,a),l=new wh(1,a);o.name="First person",o.matrixAutoUpdate=!1,i.add(o),o.add(c.root,l.root);let h=Jt.map((k,O)=>{let V=t(O);return o.add(V),V}),u=new pr("#fff5ec",jt?"#e59271":"#afa6cb",1.22),f=new li("#ffdfb4",2.24);f.position.set(-2,3,1.4);let d=new li(jt?"#ff8b38":"#93ceff",3.3);d.position.set(1,1,-2);let x=new li("#a9dcff",1.15);x.position.set(-2,.4,-1),o.add(u,f,d,x,f.target,d.target,x.target);let v=ut(),p=ut(),m=ut(),b=ut(),_=ut(...cd),g=new _t,y=g.clone(),w=g.clone(),E=new un,M,T=!1,S=0,C=!1;function P(k,O,V,N,K,W){let ae=h[k];ae&&(ae.visible=!0,r.value.set(O.x,O.y,O.z,N*(jt?.38:.34)),ae.position.copy(O),ae.quaternion.copy(V),ae.scale.set(1-.078*K,1+.046*K,1+.036*K).multiplyScalar(N),ae.userData.flex=ti(W,-1,1),ae.userData.squeeze=ti(K,0,1))}function F(k,O){let{held:V=-1,kind:N=V,move:K="idle",u:W=0,time:ae=0,speed:me=0,bob:_e=0,target:Ie,rotation:q,size:pe=.51}=O;e.updateWorldMatrix(!0,!1),o.matrix.copy(e.matrixWorld),o.matrixWorldNeedsUpdate=!0;for(let ee of h)ee.visible=!1,ee.userData.clock=ae;r.value.w=-1;let ce=ti(me/4.5,0,1),Te=Math.sin(_e-.33)*ce,Ge=Math.cos(_e*2-.55)*ce,Ce=ti(e.aspect/2.16,.76,1.13);xg(c,ae,_e,ce,Ce),xg(l,ae,_e,ce,Ce),v.set(.299*Ce+.008*Te,-.096+.004*Math.sin(ae*2.45)+.009*Ge,-.644+.009*Te),g.setFromEuler(E.set(-.15+.04*Ge,-.44-.06*Te,.11+.045*Math.sin(ae*2)+.052*Te,"YXZ"));let Ye=jt?0:.14*Ge+.045*Math.sin(ae*3),re=jt?0:1;function X(ee,oe,ue,Pe,be,Se=1,Fe=1,U=0,ot=0){let et=Jt[ee]?.id==="bun";m.set(0,-Pe*(et?.244:jt?.15:.198),0).applyQuaternion(ue).add(oe);let I=Pe*(et?.303:jt?.355:.322)*(1-be*.07);bg(c,m,I,Se,Fe,U),c.inward=bs(c.inward,(.085+.15*Math.max(0,1-Ce))*(1-U),Se),bg(l,m,I,ot,Fe,U)}function ie(ee,oe){ee<0||(p.copy(v).addScaledVector(gs.set(.03,-.33,.059),oe),y.copy(g).multiply(Bs.setFromAxisAngle(Ea,-.47*oe)),P(ee,p,y,yh,.14*re,Ye+.54*re*oe),X(ee,p,y,yh,.14*re))}if((K!=="take"||W<S)&&(T=C=!1),S=W,K==="guard"||K==="cheer")vg(l,W,K==="guard"),vg(c,W,K==="guard");else if(K==="take"){if(!T&&(Ie||!C)){C=!!Ie,Ie?b.copy(Ie):b.set(0,-.28,-1.7);let ee=Math.min(.715/Math.max(.1,b.length()),.255/pe);b.multiplyScalar(ee),M=pe*ee,q?w.copy(q):w.identity()}if(T=W>=_a,W<_a){let ee=V>=0;ee&&ie(V,Wn(0,.122,W));let oe=Wn(ee?.105:0,_a,W);X(N,b,w,M,0,oe,Wn(.22,.34,W),.83,Wn(.05,_a,W)),c.op.x+=.053*Math.sin(Math.PI*oe)}else{let ee=Wn(_a,jt?.859:.813,W),oe=Wn(.365,.885,W),ue=ya(.375,.714,1,W),Pe=ya(.72,.878,1,W),be=ya(_a,.455,.655,W),Se=re*(.9*be+.14*ee);p.copy(b).lerp(v,ee),p.y+=(jt?.054:.083)*ue-(jt?.041:.019)*Pe-.012*be,p.z+=.049*ue,y.copy(w).slerp(g,oe).multiply(Bs.setFromAxisAngle(Ea,-.23*ue+.1*Pe));let Fe=bs(M,yh,ee),U=re*(Ye*ee-.84*ya(.37,.54,.73,W)+.65*ya(.6,.765,.922,W)-.19*Pe);P(N,p,y,Fe,Se,U),X(N,p,y,Fe,Se,1,Wn(.22,.34,W),.83*(1-oe),Wn(jt?.795:.7,.47,W))}}else if(K==="throw"){let ee=ya(0,.223,Mh,W),oe=ti((W-.176)/(Mh-.176),0,1),ue=oe*oe*(1.56-.56*oe),Pe=re*(.14*(1-ue)+.52*ee);if(W<Mh){p.copy(v).lerp(_,ue),p.x+=ee*(jt?.04:.065),p.y-=ee*(jt?.065:.046),p.z+=ee*.073,y.copy(g).slerp(Bs.identity(),ue).multiply(Bs.setFromAxisAngle(Sa,.39*ee));let be=bs(yh,qo,ue);P(N,p,y,be,Pe,re*(Ye*(1-ue)-.6*ee+ue)),X(N,p,y,be,Pe,1,1-.23*ue,ue);let Se=ee*(jt?1:.73);Xo(gs.set(-.36,.41,-.86),Ta.set(-.48,.88,.25),zs),ad(l,gs.set(.216,-.151,-.565),zs,Aa.claw,Se)}else{let be=V>=0;h[N]&&V!==N&&(h[N].position.copy(_),h[N].quaternion.identity(),h[N].scale.setScalar(qo));let Se=1-Math.pow(1-ti((W-Mh)/.153,0,1),2),Fe=Wn(.565,be?.795:1,W);be&&ie(V,Wn(1,.795,W)),X(N,_,Bs.identity(),qo,0,1-Fe,.77*(1-Se),1),c.op.addScaledVector(gs.set(-.076,.071,-.06),Se*(1-Fe)),c.oq.multiply(Bs.setFromAxisAngle(Sa,.32*Se*(1-Fe)))}}else ie(V,0);c.applyFingers(),l.applyFingers(),c.applyArm(),l.applyArm()}function B(){T=!1,F(0,{})}function L(){B();for(let k=0;k<h.length;k++)P(k,gs.set((k%3-1)*.25,k<3?.13:-.13,-.7),Bs.identity(),.22,0,0)}return B(),{reset:B,update:F,warm:L}}var gM=ht(),Ag=St(),gA=ht(0,0,1),Eg=ht(0,1,0),bA=mn(16760405),bM=mn(16772749),xA=mn(7667691);function Ei(i,e,t,n=0,s=0,r=0){let a=new yt(e,t);return i.add(a),a.position.set(n,s,r),a.receiveShadow=!0,a}function jo(i,e=.38,t=.6){return new Xt({color:i,roughness:e,metalness:t,side:en})}function xM(i,e,t,n=8){let s=e.clone().sub(i),r=i.clone().add(e).multiplyScalar(.5);return new On(t,t,s.length(),n,1,!0).applyQuaternion(St().setFromUnitVectors(Eg,s.normalize())).translate(r.x,r.y,r.z)}function vM(i,e,t=48){return new An(i,e,7,t).rotateX(sn/2)}function _M(i,e,t=5){let n=new _i;for(let s=0;s<2*t;s++){let r=sn*.5+sn*s/t,a=s%2?e:i;n[s?"lineTo":"moveTo"](xn(r)*a,Ze(r)*a)}return n.closePath(),new fr(n,{depth:.054,bevelSegments:2,bevelSize:.014,bevelThickness:.016})}var ld=new Xt({color:16768909,metalness:.37,roughness:.36,emissive:16750381,emissiveIntensity:.23}),hd=jo(16759383),vA=jo(6500395,.48,.41),_A=jo(6829609,.57,.06);async function Rg(i,e){let t=new dt;i.scene.add(t),t.position.set(0,0,Y.centerZ+.22);let n=new dt;t.add(n);let s=new fs().loadAsync("assets/world/velvet.webp"),r=new Xt({color:13837113,metalness:0,roughness:.93,side:en}),a=jo(16767375,.77,.04),o=jo(2115155,.69,.08),c=72,l=[[.03,3.54,2.01,4.87],[.26,3.52,2.02,4.83],[.67,3.54,2.05,4.88],[1.01,3.61,2.1,4.99],[1.44,3.73,2.21,5.08],[1.81,3.95,2.23,5.19],[2.12,4.24,2.32,5.32],[2.3,4.64,2.43,5.66],[2.38,4.99,2.43,5.96],[2.32,5.38,2.39,6.23],[2.19,5.76,2.26,6.49],[1.99,6.13,2.11,6.68],[1.74,6.46,1.87,6.93],[1.37,6.71,1.45,7.23],[.81,6.98,.83,7.47],[.57,7.13,.53,7.63],[.5,7.22,.47,7.72],[.53,7.29,.5,7.79],[.84,7.57,.79,7.98],[1.03,7.74,.94,8.25],[.82,7.8,.76,8.31]],h=new Float32Array(l.length*(c+1)*3),u=[],f=[];for(let T=0;T<l.length;T++)for(let S=0;S<=c;S++){let C=T*(c+1)+S;u.push(S/c*4,T/l.length*2),T>0&&S>0&&f.push(C-c-2,C-c-1,C-1,C-1,C-c-1,C)}let d=new gt;d.setAttribute("position",new Dt(h,3).setUsage(pa)),d.setAttribute("uv",new $e(u,2)),d.setIndex(f);let x=Ei(n,d,r);x.frustumCulled=!1;let v=new dt;n.add(v);let p=[];for(let T=0;T<3;T++)p.push(vM(.596,.061,42).translate(0,.098*(T-1),0));for(let T=-1;T<=1;T+=2)p.push(xM(ht(T*.42,.1,0),ht(T*.72,4.55,-.37),.089)),p.push(new An(.279,.057,7,24).scale(1.43,.67,.87).rotateZ(.623*T).translate(.321*T,-.041,.57));Ei(v,Os(p.map(T=>T.index?T.toNonIndexed():T)),a);let m=[new dt,new dt];for(let[T,S]of m.entries()){n.add(S);let C=Ei(S,new An(1,.044,6,56).rotateX(sn*.5),a);C.scale.y=1.42}let b=new cn(n,new oo(.034,.12,3,7),a,196,!1,!1),_=new dt;n.add(_),Ei(_,new On(.684,.684,.107,44).rotateX(sn*.5),o),Ei(_,new An(.653,.048,8,48),hd,0,0,.06),Ei(_,_M(.46,.22),ld,0,0,.08);let g=[];for(let T=0;T<18;T++){let S=T*wi/18;g.push(new Cn(.027,6,4).translate(xn(S)*.56,Ze(S)*.56,.059))}Ei(_,Os(g),ld);let y=new dt;n.add(y),Ei(y,new On(.265,.316,.242,16),hd),Ei(y,new An(.178,.057,7,20),hd,0,-.262,0),Ei(y,new An(.147,.049,7,18).rotateY(sn/2),a,0,-.43,0),Ei(y,new Cn(.127,12,8),ld,0,-.64,0);let w=new cn(n,new On(.028,.028,1,6),a,22,!1,!1);function E(T){if(t.visible=T<Y.spill+2.82,!t.visible)return;let S=T-Y.spill,C=Tt(S,-3.22,-.38,.05),P=st(S,-.245,.36),F=st(S,1.36,2.89);t.position.y=-.126*C+3.46*F+.047*xn(T*2.7),n.rotation.set(.052*Ze(2.23*T),.109*xn(T*1.41),.063*Ze(T*2.08)+.0065*C*Ze(38*T),"YXZ"),b.begin(),w.begin();for(let L=0;L<l.length;L++){let k=l[L],O=Hn(k[0],k[2],P),V=Hn(k[1],k[3],P);for(let N=0;N<=c;N++){let K=N*wi/c,W=Ze(11*K+L*.3+T)*.56+.31*xn(20*K-L*.27)+.14*Ze(26*K),ae=O*(1+W*(.022+.097*st(L,11,17)+.058*(1-st(L,0,6)))),me=V+.049*xn(9*K+L*.39)*st(L,2,6)+.091*st(L,15,20)*Ze(9*K)-.19*C*(1-st(L,0,9))+.16*P*xn(6*K)*(1-st(L,2,7)),_e=Ze(K)*ae,Ie=xn(K)*ae,q=3*(L*(c+1)+N);h[q]=_e,h[q+1]=me,h[q+2]=Ie,N<c&&N%12===6&&L>1&&L<16&&b.put(Ht(gM.set(_e*1.011,me,Ie*1.011),Ag.setFromEuler(Ti.set((l[L+1][0]-l[L-1][0])*.89,K,0,"YXZ")),.86,1.05,1))}}d.attributes.position.needsUpdate=!0,d.computeVertexNormals(),v.position.y=7.2+.5*P,m[0].position.y=Hn(3.55,4.86,P)-.18*C,m[0].scale.setScalar(.42+1.63*P),m[1].position.y=Hn(4.14,5.24,P),m[1].scale.setScalar(2.082+.231*P),_.position.set(0,5.13+.92*P,2.41),_.rotation.x=.066*Ze(T*3);let B=st(S,-.003,.82);y.visible=S<.98,y.position.set(-3.8*B,3.39-.22*C+.053*xn(24*T)*C-2.46*B,1.46*B),y.rotation.z=.21*Ze(T*4)+.48*C*Ze(T*14.4)+7.76*B;for(let L=0;L<16;L++){let k=L*wi/16,O=ht(Ze(k)*1.76,Hn(3.89,5.064,P),xn(k)*1.76),V=ht(Ze(k)*(.12+1.84*P),Hn(3.43,4.86,P)-.19*C,xn(k)*(.12+1.84*P)),N=V.clone().sub(O);w.put(Ht(O.lerp(V,.5),Ag.setFromUnitVectors(Eg,N.normalize()),1,1.705*(1-P)+.25,1))}b.end(),w.end(),C>0&&e.glow(0,3.08,.14+Y.centerZ,.76,bM,C*.71)}let M=await s;return M.wrapS=M.wrapT=oi,M.colorSpace=Ct,r.map=M,E(0),{root:t,update:E,warm:()=>E(4.5)}}var _n=ht(),Ra=St(),Th=mn(),Cg=mn("#fff5cc"),Pg=mn("#ffb839"),yM=mn("#ff6535"),Ko=Y.heavy,MM=()=>new bt({map:vh(),transparent:!0,depthWrite:!1,blending:qi});function SM(){let i=new _i,e=Ko?8:10;for(let t=0;t<e;t++){let n=sn*.5+wi*t/e,s=t%2?Ko?.153:.236:.52;i[t?"lineTo":"moveTo"](xn(n)*s,Ze(n)*s)}return i.closePath(),new vo(i)}function Ig(i){let e=new dt;i.scene.add(e);let t=new cn(e,new zt,MM(),512),n=new cn(e,new zt,new bt({map:vh(),depthWrite:!1,transparent:!0,opacity:.48}),215),s=new cn(e,SM(),new bt({side:en}),395),r=new cn(e,new Zn(1,.17,.48),new Xt({roughness:.5}),320),a=new cn(e,new xo(.467,.5,40).rotateX(-sn*.5),new bt({transparent:!0,depthWrite:!1,side:en,blending:qi}),48);t.renderOrder=8,n.renderOrder=6,a.renderOrder=7;let o=[t,n,s,r,a],c=[],l=fi(1728),h=0;function u(b=0){l=fi(b+24012),c.length=0,d(0)}function f(b,_,g,y,w=-1,E=1,M=h){let T=b==="huge",S=b==="pop",C=b==="land",P=b==="hatch",F=b==="cheer",B=b==="breath",L=b==="open",k=b==="smoke",O=b==="grab",V=T?148:F?115:S?38:B?10:k?21:C?12:O?6:L?14:P?17:9;for(let N=0;N<V;N++){let K=l()*wi,W=l(),ae=l(),me=l(),_e=N%3===0,Ie=E*((T?2.45:F?1.54:S?1.05:B?.12:k?.48:O?.26:.47)+W*(T?4.13:F?3.6:S?1.65:k?1.25:O?.68:B?.18:1.04)),q=(T?4.61:F?2.63:O?.21:k?.49:B?.47:.84)+ae*(T?4.2:k?1.55:B?.51:F?2.4:O?1.03:1.86),pe=T?1.33+W*.92:F?1.58+W*1.72:k?1.5+W*.81:B?1.04+W*.82:O?.23+W*.18:.42+W*.52,ce=_e?Cg:F||T?Sr[N%6]:w<0?Ko?yM:Pg:Sr[w],Te=k||B?0:_e||O||P?1:F||L||T||S?2:Ko?3:1,Ge=(Te===0?B?.27:.81:Te===1?T?.219:O?.062:Ko?.098:.131:Te===3?.052:T?.19:L?.16:.125)*(.57+.82*l())*Math.sqrt(E);c.push({type:Te,x:_,y:g,z:y,at:M+(k||F?.65:B?.81:.066)*l(),life:pe,vx:xn(K)*Ie,vy:q*E,vz:Ze(K)*Ie,g:k||B?0:F?3.86:T?9.8:P?3.9:8.1,s:me,size:Ge,color:ce})}!k&&!O&&!B&&!F&&c.push({type:4,x:_,y:g,z:y,at:M,life:T?1.21:.46,size:(T?12:S?3.8:2.28)*E,color:w<0?Pg:Sr[w]}),c.length>1050&&c.splice(0,c.length-1050)}function d(b){h=b;for(let _ of o)_.begin()}function x(b,_,g,y,w,E=1){y<=0||E<.01||t.put(Ht(_n.set(b,_,g),i.cam.quaternion,y),Th.copy(w).multiplyScalar(E))}function v(){let b=0;for(let _=0;_<c.length;_++){let g=c[_],y=h-g.at;if(y>g.life||(c[b++]=g,y<0))continue;let w=y/g.life,E=g.size*(1-st(w,.53,1)),M=g.s*6+y*9;if(g.type===4){_n.set(g.x,g.y,g.z),a.put(Ht(_n,Ra.identity(),g.size*(1-(1-w)**2)),Th.copy(g.color).multiplyScalar((1-w)*1.76));continue}let T=g.type===0?.81:.49,S=y/(1+T*y);if(_n.set(g.x+g.vx*S,g.y+g.vy*y-.5*g.g*y*y,g.z+g.vz*S),!(_n.y<.03&&g.type!==2)){if(g.type===0){n.put(Ht(_n,i.cam.quaternion,E*(.42+w*1.43)),Th.copy(Cg).multiplyScalar(.62+.43*g.s));continue}if(g.type===1){Ra.copy(i.cam.quaternion).multiply(p.setFromEuler(Ti.set(.16*xn(M),0,M*.43)));let C=E*(.87+.22*Ze(M*1.76));s.put(Ht(_n,Ra,C),Th.copy(g.color).multiplyScalar(2.61)),g.s<.76&&x(_n.x,_n.y,_n.z,C*3.1,g.color,.68*(1-w))}else g.type===2?(_n.y<.036&&(_n.y=.036),Ra.setFromEuler(Ti.set(M,M*.55,M*1.73)),r.put(Ht(_n,Ra,E),g.color)):x(_n.x,_n.y,_n.z,E*2.7,g.color,4.2*(1-w))}}c.length=b;for(let _ of o)_.end()}let p=St();function m(){for(let b of o)b.begin(),b.put(Ht(_n.set(0,1.2,0),Ra.identity(),.15)),b.end()}return{reset:u,begin:d,burst:f,glow:x,render:v,warm:m}}var Ca=ht(),Lg=St();function Dg(i,e,t){let n=e.actor("bear"),s=new dt;i.scene.add(s),s.add(n);let r=_h(s,1,.74),a={value:1},o=n.material,c=o.onBeforeCompile;o.onBeforeCompile=f=>{c(f),f.uniforms.sleeping=a,f.vertexShader=`varying vec3 napLocal;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 napLocal=position;`),f.fragmentShader=`varying vec3 napLocal; uniform float sleeping;
`+f.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      vec2 eye=(vec2(abs(napLocal.x),napLocal.y)-vec2(.108,.188))/vec2(.046,.051);
      float region=step(.02,napLocal.z)*(1.-smoothstep(.69,1.33,length(eye)));
      
      float seam=eye.y+.12-.38*eye.x*eye.x;
      float cover=smoothstep(-.037,.04,max(seam,-seam*.54)+sleeping*1.52-1.397)*smoothstep(0.,.16,sleeping);
      float lid=1.-smoothstep(.061,.144,abs(seam-max(0.,1.39-1.51*sleeping)));
      float fuzz=fract(52.982*fract(dot(napLocal.xy*1274.,vec2(.04241,.0937))));
      vec3 fur=mix(vec3(.307,.106,.019),vec3(.54,.185,.032),.5+.27*eye.y);
      fur*=.81+.34*fuzz+.08*sin(napLocal.y*2088.+.7*fuzz+40.*napLocal.x);
      vec3 closed=mix(fur,vec3(.029,.01,.004),lid);
      diffuseColor.rgb=mix(diffuseColor.rgb,closed,region*cover);
    `)};let l=-1;function h({s:f,phase:d,t:x,now:v}){let p=d==="outro"||d==="win",m=d==="intro",b=p?d==="win"?Y.outro+x:x:-20,_=p||m?-100:f.beat,g=Ze(v*2.12),y=Tt(_,.12,1.31,1.64),w=Tt(_,1.29,1.67,2.79),E=_>=1.55?Ze(11.5*(_-1.55))*Math.exp(-2.51*(_-1.55)):0,M=st(b,1.51,3.61),T=Tt(b,2.79,4.47,5.23),S=Tt(b,4.34,5.19,6.45),C=st(b,6.72,8.91),P=st(b,8.02,8.63),F=Ze(b*9)*(1-st(b,10.72,11.68)),B=st(b,8.73,11.89),L=-1.93*C+16*B*B,k=.643+.55*M+.51*y+.81*w+.109*E+.1*T+.07*S+1.79*C-.72*P,O=Y.centerZ+.17*w+1.58*S-6.02*C,V=-1.065*(1-M)+.35*y+.91*w+.18*E-.13*T+.27*S,N=2.46*(1-.64*st(b,6.99,8.57));n.position.set(L,k+.026*g+1.01*Tt(b,6.93,7.83,8.64),O),n.rotation.set(V,-.33*(1-M)+.11*y+.081*Ze(v*1.93)-2.08*Tt(b,6.28,7.52,8.65),-.14*(1-M)+.081*w+.085*Ze(6.7*b)*Tt(b,2.16,2.87,3.57)+.11*S+.067*F*C,"YXZ"),n.scale.set(N*(1-.062*w),N*(.994+.016*g+.09*y-.081*w),N*(1+.029*g+.053*w)),n.rig.set(.09*g+.5*y+.76*w+.73*T-.25*S,S+.22*w,.4*E+Ze(2.34*v)*M,.42*Ze(4*v)*T+F*C);let K=Tt(b,2.22,2.29,2.46)+Tt(b,3.37,3.47,3.61)+Tt(b,6.13,6.21,6.34);return a.value=ln(1-st(b,1.51,1.91)+K+st(b,4.87,5.073)*(1-st(b,5.62,5.92))),n.visible=b<11.63,v<l-3.1&&(l=0),(!p||b<1.38)&&v>=l&&(_<0||_>4.1)&&(l=v+2.97,n.updateMatrixWorld(),Ca.set(-.015,.145,.314).applyMatrix4(n.matrixWorld),t.burst("breath",Ca.x,Ca.y,Ca.z,-1,.71,v)),r.begin(),b<8.24&&r.put(Ht(Ca.set(L,.019,O),Lg.identity(),3.99-1.48*C,1,4.73-1.47*M)),r.end(),{beat:ln(y+.91*w),finale:B}}function u(){n.visible=!0,r.begin(),r.put(Ht(Ca.set(0,.02,0),Lg.identity(),2.46)),r.end()}return{update:h,warm:u,group:s,bear:n,eyes:a}}var Ri=ht(),jA=St(),Er=St(),ud=St(),wM=mn("#fff4c4"),Pa=Y.heavy;function Fg(i,e,t,n){let s=[],r=[],a=Jt.map((v,p)=>{let m=e.models[p],b=new cn(i.scene,m.geo[0],m.main,6,!0);return b.name="throw-"+v.id,b}),o=TM(i,e,t,n);function c(v){s.length=r.length=0;for(let p of a)p.begin(),p.end();o.reset(v)}function l(v,p){let m=ht(...cd).applyMatrix4(i.cam.matrixWorld),b=o.destination(v.k,v.seat),_=b.clone().sub(m),g=_.length(),y=ln((Pa?.21:.255)*g+.065,.19,Pa?.56:.71),w=ht(-_.z,0,_.x).normalize().multiplyScalar((v.i*13%5-2)*.034),E=St().copy(i.cam.quaternion),M=o.goalPose(v.k,v.seat);s.push({...v,from:m,to:b,side:w,arc:y,a:E,b:M,at:p,span:v.end-v.start,size:o.height(v.k)})}function h(v,p){let m=s.findIndex(_=>_.i===v.i);m>=0&&s.splice(m,1);let b=o.destination(v.k,v.seat);t.bins[v.k].hit(.82+.18*(v.series%2),p),o.land(v,p),n.burst("land",b.x,b.y,b.z,v.k,Pa?1:.76,p),r.push({dest:b,at:p,k:v.k})}function u(v,p){o.depart(v.k,p)}function f(v,p){let m=4*p*(1-p);return Ri.lerpVectors(v.from,v.to,p).addScaledVector(v.side,m),Ri.y+=v.arc*m,Ri}function d(v,p){for(let b of a)b.begin();for(let b of s){let _=ln((v-b.at)/b.span),g=Hn(qo,b.size,st(_,0,.92)),y=Ze(_*sn);Er.copy(b.a).slerp(b.b,st(_,.07,.86)),Pa?ud.setFromEuler(Ti.set(-.56*y,.45*y,.35*Ze(_*wi))):ud.setFromEuler(Ti.set(-.49*y+.18*Ze(_*wi),.33*y,.64*y*(b.series%2?-1:1))),Er.multiply(ud);let w=Pa?0:.052*Ze(_*wi);if(a[b.k].put(Ht(f(b,_),Er,g*(1+w),g*(1-w),g)),_>.08&&_<.98)for(let E=1;E<=6;E++)f(b,Math.max(0,_-.027*E)),n.glow(Ri.x,Ri.y-.016*E,Ri.z,g*(.71-.074*E),E%3===0?wM:Sr[b.k],(Pa?.65:.34)*(1-E*.12))}for(let b of a)b.end();let m=0;for(let b of r){let _=v-b.at;if(_<.4){let g=b.dest;n.glow(g.x,g.y,g.z,.55+1.1*_,Sr[b.k],(1-st(_,0,.4))*.79),r[m++]=b}}r.length=m,o.update(v,p)}function x(){for(let v of a)v.begin(),v.put(Ht(Ri.set(0,1.3,1),Er.identity(),.39)),v.end();o.warm()}return{reset:c,warm:x,launch:l,land:h,depart:u,update:d,targets:o}}function TM(i,e,t,n){let s=[],r=t.bins.map((_,g)=>{let y=e.models[g];s.push([]);let w=new cn(_.root,y.geo[1],y.main,Y.car,!0);return w.name="passengers-"+g,w}),a=Array(6).fill(-1);function o(_,g,y){let w=kt[_].side,E=1-Math.floor(g/4);return y.set(w*E*.488,.885,(g%4-1.5)*.622)}function c(_){return[.666,.763,.621,.597,.677,.678][_]}function l(_,g){let y=o(_,g,ht());return y.y+=.49*c(_),y.add(t.bins[_].root.position)}function h(_,g){let y=l(_,g),w=i.cam.position,E=Math.atan2(w.x-y.x,w.z-y.z),M=-kt[_].side*sn*.5;return St().setFromAxisAngle(u,Math.abs(E-M)<1.7?Hn(M,E,.74):M)}let u=ht(0,1,0),f=St(),d=St();function x(_){for(let[g,y]of r.entries()){s[g].length=0;for(let w=0;w<_.count[g]%Y.car;w++)s[g].push({seat:w,at:-10,target:h(g,w)});y.count=0,a[g]=-1}}function v(_,g){s[_.k].push({seat:_.seat,at:g,target:h(_.k,_.seat)})}function p(_,g){t.bins[_].depart(g),a[_]=g+.85;let y=t.bins[_].mouth;n.burst("smoke",y.x,.53,y.z,_,.71,g+.2)}function m(_){for(let[g,y]of r.entries()){a[g]>=0&&_>=a[g]&&(s[g].length=0,a[g]=-1);let w=c(g);y.begin();for(let E of s[g]){let M=_-E.at,T=E.seat,S=M<.71?Math.exp(-5.3*M)*Ze(M*22):0,C=.16*Tt(M,.126,.238,.39)+.039*Tt(M,.39,.455,.54),P=a[g]>0?.041*Ze(32*M):0,F=1-.46*S,B=1+.184*S;o(g,T,Ri),Ri.y+=w*.489*F+C+bh(P),Er.copy(E.target).slerp(d.setFromAxisAngle(u,-kt[g].side*1.45+(T%4-1.5)*.06),st(M,.37,1.4)).multiply(f.setFromEuler(Ti.set(.11*S+.035*Ze(_*2+T),.22*Ze(1.43*_+T*2.7),.33*S+P))),y.put(Ht(Ri,Er,w*B,w*F,w*B))}y.end()}}function b(){for(let _ of r)_.begin(),_.put(Ht(Ri.set(0,1.1,0),Er.identity(),.56)),_.end()}return{reset:x,warm:b,land:v,depart:p,update:m,destination:l,goalPose:h,height:c,seats:s}}var Ng=[Y.intro,Y.home[0],Y.eye,Y.home[1],0,Y.eye+7*Math.tan(Y.home[2]),Y.home[1]-7,56,0],AM=Y.heavy?[[0,-2.16,1.53,-3.38,-.88,2.77,-9.6,42,.038],[1.32,-1.49,2.04,-.96,1.42,3.55,-8.34,52,-.028],[2.78,1.36,2.66,2.14,.11,1.14,-1.12,47,-.044],[3.95,.32,1.25,2.75,0,.91,-1.09,36,0],[4.72,-.44,1.34,3.58,0,1.39,-1.13,42,-.017],[5.82,-1.37,2.4,4.69,.06,5.08,-.81,54,.034],[6.79,-.67,2.14,2.56,.04,3.29,-.88,41,.038],[7.77,.16,2.12,2.08,.04,3.22,-.8,36,-.022],[8.14,.27,2.02,2.21,.06,3.31,-.8,39,-.04],[8.87,.13,1.57,5.68,0,2.66,-.46,63,.02],[9.56,-.11,1.64,6.42,.09,1.64,-.52,61,-.028],[10.47,-.38,2.58,6.61,.12,1.08,-.13,56,.017],[11.77,-.16,2.18,6.56,0,.37,-.31,55,.006],Ng]:[[0,2.86,1.52,-4.43,1.75,2.55,-8.27,43,.038],[1.32,1.56,2.24,-3.41,-.81,2.15,-7.76,52,-.033],[2.17,-2.21,2.43,-2.72,-.69,1.65,-4.11,58,-.028],[3.08,-2.74,2.77,.11,-.19,1.04,-1.22,54,-.055],[4.19,-.93,2.96,1.21,.06,1.06,-1.54,39,-.017],[5.15,.42,2.06,2.77,.12,1.28,-1.36,46,.014],[6.28,1.34,1.52,5.19,.02,4.96,-.84,56,.035],[7.25,.78,1.48,3.39,.14,3.45,-.66,46,-.019],[8.17,.08,1.83,1.93,0,3.19,-.84,31,-.024],[8.48,-.08,1.88,2.21,0,3.24,-.8,38,-.038],[9.21,-.19,1.77,5.71,.12,2.85,-.54,63,.03],[10.16,.11,1.74,6.47,0,1.48,-.69,60,-.038],[11.25,.32,2.68,6.58,-.04,.89,-.06,57,.034],[12.42,.11,2.15,6.52,.04,.22,-.34,56,.009],Ng],EM=Y.heavy?[[0,-1.18,3.52,4.64,.07,1.07,-1.06,56,0],[1.78,-1.21,2.62,3.38,.04,1.27,-.94,48,-.024],[2.97,-.24,1.37,2.69,.06,1.22,-1.02,43,-.021],[3.72,.24,1.57,2.56,0,1.45,-.86,43,.02],[4.29,.21,1.24,4.68,0,1.86,-1.04,55,-.024],[5.24,.32,1.33,4.41,0,2.09,-1.08,51,.014],[6.01,.07,1.83,3.56,-.06,2.38,-.86,48,.024],[6.91,-.06,1.62,4.49,-.42,2.29,-1.02,56,0],[7.78,.74,2.16,4.82,-.73,3.01,-1.41,53,-.043],[8.86,1.19,2.28,2.11,-.18,2.77,-3.24,52,-.016],[10.17,.48,1.74,-.63,.02,2.91,-6.61,52,.012],[11.4,.08,1.77,-1.96,0,2.87,-7.71,56,0]]:[[0,.54,3.71,4.88,.04,1.07,-1,56,0],[1.19,.67,3.44,3.27,0,1.01,-1.17,51,-.034],[2.11,.61,2.83,2.51,0,1.1,-1.16,43,-.022],[3.47,.07,1.71,3.41,0,1.36,-1.04,48,.007],[4.23,-.24,1.42,3.27,0,1.38,-1.07,46,.026],[5.19,.01,1.42,2.22,0,1.56,.12,59,-.063],[5.58,.08,1.42,2.27,0,1.51,.06,60,.041],[6.54,.72,1.84,3.55,.02,1.34,-1.16,53,-.013],[7.53,2.96,2.47,.34,-1.37,2.49,-4.56,58,-.029],[8.61,-.46,2.06,-3.93,-1.74,2.31,-7.36,41,.015],[9.18,-.21,2.09,-3.89,-1.23,2.38,-7.27,41,0],[10.23,.71,2.09,-2.97,1.01,2.37,-7.34,50,-.024],[11.9,1.84,2.31,-1.21,2.35,2.66,-8.41,58,0]];function RM(i,e,t){let n=0;for(;n<i.length-2&&e>i[n+1][0];)n++;let s=i[n],r=i[n+1],a=i[n-1]||s,o=i[n+2]||r,c=r[0]-s[0],l=ln((e-s[0])/c),h=l*l,u=(r[t]-a[t])/(r[0]-a[0])*c,f=o===r?0:(o[t]-s[t])/(o[0]-s[0])*c;return Hn(s[t],r[t],h*(3-2*l))+u*(h*l-2*h+l)+f*(h*l-h)}function Ug(i){let e=ht(),t=St(),n=ht(),s=ht(0,1,0),r=new We,a=St(),o=ht(),c=St(),l=ht(),h=St(),u={pos:e,quat:t,fov:56},f={move:"idle",u:0,on:!1,bars:0},d=!1;function x(){d=!1,Object.assign(i.eye,{shake:0,kick:0,kv:0,bob:0,v:0,zoom:0})}function v(){l.copy(i.cam.position),h.copy(i.cam.quaternion),d=!0}function p(b,{s:_,phase:g,t:y,now:w}){let E=g==="intro",M=g==="play",T=g==="win";i.eye.y=_.me.y;let S=i.playPose(Math.min(.05,b),_.me,{roll:0,pitch:0},0),C=y-Y.spill,P=i.grade;if(P.fade=0,P.exposure=1,P.bloom=Y.heavy?.26:.21,P.warm=Y.heavy?.08:.036,P.vignette=.25,P.sat=Y.heavy?1.026:1.003,f.move="idle",f.u=0,f.on=M,f.bars=0,M){i.apply(S);let W=Tt(_.beat,1.48,1.59,2.12);return P.exposure+=W*(Y.heavy?.28:.12),P.bloom+=W*.12,f}let F=E?AM:EM,B=T?Y.outro:y,L=W=>RM(F,B,W);e.set(L(1),L(2),L(3)),n.set(L(4),L(5),L(6));let k=L(8),O=E?st(y,Y.intro-1.42,Y.intro):0,V=E?Tt(C,-1.22,-.27,.12):0,K=.035*(E?.58*Tt(C,-.08,.07,.63)+Tt(C,.41,.69,1.62):Y.heavy?Tt(y,3.42,3.86,4.63):.36*Tt(y,4.89,5.29,5.99))+.007*V;if(e.x+=K*Ze(y*59.12),e.y+=K*xn(43.6*y),k+=K*.47*Ze(y*46.81),T&&(e.y+=.051*Ze(y*1.14),e.x+=.12*Ze(y*.61)),r.lookAt(e,n,s),t.setFromRotationMatrix(r).multiply(a.setFromAxisAngle(m,k)),u.fov=L(7)+(i.fov-56),E)P.fade=1-st(y,.032,.58),P.exposure+=.21*Tt(C,-.012,.076,.57),O>0&&(e.lerp(S.pos,O),t.slerp(S.quat,O),u.fov=Hn(u.fov,S.fov,O)),f.on=C>.13,f.move=C<=1.85?"guard":"idle",f.u=xh(C,.21,1.81),f.bars=(1-st(y,Y.intro-1.93,Y.intro-.07))*.055;else{d||v();let W=st(y,0,1.44);!T&&W<1&&(o.copy(l),c.copy(h),e.lerpVectors(o,e,W),e.y+=1.67*Ze(W*sn),t.slerpQuaternions(c,t,W),u.fov=Hn(i.fov,u.fov,W)),f.bars=T?0:st(y,0,.57)*(1-st(y,Y.outro-1.31,Y.outro))*.061;let ae=Y.heavy?4.12:3.98,me=Y.heavy?7.54:6.83;f.on=!T&&y>=ae&&y<=me,f.move="cheer",f.u=xh(y,ae,me),P.exposure+=Y.heavy?.84*Tt(y,3.66,3.87,4.53):.21*Tt(y,4.75,5.15,5.72)}return i.apply(u),f}let m=ht(0,0,1);return{apply:p,reset:x,capture:v}}var ft=i=>document.querySelector(i),Xn=Y.heavy,fd=i=>"assets/ui/"+(Jt[i]?.id||(Xn?"crown":"bear"))+".webp",qn=(i,e)=>{i.textContent!==String(e)&&(i.textContent=String(e))},Yo=i=>{i.classList.remove("pop"),i.offsetWidth,i.classList.add("pop")},CM=i=>ft(i);function Og(i){let{S:e,world:t,settings:n}=i,s=ft("#pauseLayer"),r=ft("#hud"),a=ft("#cover"),o=ft("#cinema"),c=ft("#win"),l=ft("#action"),h=ft("#verb"),u=ft("#icon"),f=ft("#chapter"),d=ft("#aim"),x=ft("#message"),v=ft("#pad"),p=ft("#pad b"),m=ft("#belt"),b=ft("#guide"),_=ft("#guide img"),g=ft("#scoreN"),y=ft("#scoreD"),w=ft("#fill i"),E=ft("#next"),M=[],T=[],S=ht(),C=null,P="",F="",B="",L=-1,k=-1,O=-1,V=-1,N=-1,K=-2;for(let re=0;re<Y.startSlots+Y.slots.length;re++){let X=document.createElement("div"),ie=new Image;ie.alt="",ie.hidden=!0,X.className="slot",X.append(ie),m.append(X),M.push({slot:X,image:ie,k:-1})}function W(){ft("#soundTitle use").setAttribute("href",n.muted?"#silent":"#speaker"),ft("#soundTitle").setAttribute("aria-label",n.muted?"Sound off":"Sound on"),qn(ft("#soundPause"),n.muted?"Sound off":"Sound on"),qn(ft("#haptic"),n.vibrate?"Vibration on":"Vibration off")}function ae(){let{phase:re,s:X}=i,ie=X?.level??1;if(a.hidden=re!=="cover",r.hidden=re!=="play",c.hidden=re!=="win",o.hidden=re!=="intro"&&re!=="outro",ft("#skip").hidden=re!=="intro",N=-1,P="",B="",F="",k=-1,b.hidden=!0,K=-2,W(),re!=="cover"){if(re==="win"){let ee=ie===di.length;qn(ft("#won h1"),Xn?ee?"The sky is yours!":"First flight!":ee?"Home at last!":"All aboard!"),qn(ft("#won p"),X.n+(Xn?" eggs hatched":" passengers seated")),qn(ft("#next span"),ee?"Play again":"Next"),Yo(E)}qn(f,X.spec.name),qn(ft("#tag"),(Xn?"Nest ":"Trip ")+ie+" · "+X.spec.name),qn(y,X.n)}}function me(){s.hidden=!i.paused,W(),qn(ft("#restart"),"Restart level")}function _e(re){let X=re.getBoundingClientRect();return e.rot?{x:X.top+X.height*.5,y:e.H-X.left-X.width*.5,w:X.height,h:X.width}:{x:X.left+X.width*.5,y:X.top+X.height*.5,w:X.width,h:X.height}}function Ie(re,X){if(!C||r.hidden||i.paused)return null;let ie=C;if(Math.hypot(re-ie.x,X-ie.y)<=ie.w*.59)return"action";if(k>=0&&!b.hidden&&Math.hypot(re-O,X-V)<e.H*.082)return{bin:k};for(let ee=0;ee<T.length;ee++){let oe=T[ee];if(Math.abs(X-oe.y)<oe.h*.77&&Math.abs(re-oe.x)<oe.w*.57&&i.s.hand.length>ee)return{slot:ee}}return null}function q(re){let X=N!==re.sorted,ie=N<0;X&&(N=re.sorted,qn(g,N),w.style.width=100*re.progress+"%",ie||Yo(ft(".seal")));for(let oe=0;oe<M.length;oe++){let ue=M[oe],Pe=re.hand[oe],be=re.items[Pe]?.k??-1,Se=oe>=re.slots;ue.slot.hidden!==Se&&(ue.slot.hidden=Se,!Se&&!ie&&Yo(ue.slot)),!Se&&(ue.k!==be&&(ue.k=be,ue.image.hidden=be<0,ue.slot.classList.toggle("filled",be>=0),be>=0&&(ue.image.src=fd(be),ue.image.alt=Jt[be].name,ie||Yo(ue.slot))),(ie||K!==re.selected||ue.chosen!==re.selected)&&ue.slot.classList.toggle("chosen",re.selected===Pe),ue.chosen=re.selected)}K=re.selected;let ee=e.W+" "+e.H+" "+re.slots+" "+e.rot;if(P!==ee){P=ee,C=_e(l),T.length=0;for(let oe=0;oe<re.slots;oe++)T.push(_e(M[oe].slot))}}function pe(re){let X=re.held;if(X<0||re.goal?.type==="bin"||re.move?.type==="throw"||re.ready){b.hidden=!0,k=-1;return}let ie=t.bins[X].sign;S.copy(ie).applyMatrix4(e.cam.matrixWorldInverse);let ee=Math.atan2(S.x,-S.z),oe=i.cargo.point(ie);if(S.z<-.01&&oe.x>e.H*.07&&oe.x<e.W-e.H*.07&&oe.y>e.H*.06&&oe.y<e.H*.87){b.hidden=!0,k=-1;return}let ue=ee<0;k!==X&&(_.src=fd(X),k=X),b.hidden=!1,b.classList.toggle("left",ue),O=ue?e.H*.127:e.W-e.H*.127,V=e.H*.428,b.style.left=O+"px",b.style.top=V+"px"}function ce(re){if(i.notice&&i.notice.until>i.now)return i.notice.text;if(re.ready)return Xn?"Tap to hatch the great egg":"Wake the conductor";if(re.beat>=-.22&&re.beat<4.4)return"";if(re.level===1&&re.sorted===0){if(!re.hand.length&&!re.move&&!re.goal)return Xn?"Tap an egg or hold the button":"Tap a toy or hold the button";if(re.full&&!re.move&&!re.goal)return Xn?"Tap the matching fire":"Tap the matching car";if(re.hand.length===1&&!re.move&&!re.goal)return Xn?"Carry four or tap a fire":"Carry four or tap a car"}if(re.time<3.6&&!re.goal&&!re.move){if(re.level===2)return Xn?"Golden bands mean twins":"Wind-up toys can hop";if(re.level===3)return Xn?"Crack the stone shells":"Untie the ribbons";if(re.level===4)return Xn?"One last flight":"One last train"}return re.time-i.lastInput>6&&!re.goal&&!re.move&&re.loose<8?"Hold to find the last few":""}function Te(re){let{s:X,t:ie,phase:ee}=i;if(ee==="intro"||ee==="outro"){o.style.setProperty("--bars",100*re.bars+"%");let U=ee==="intro"?st(ie,.48,.96)*(1-st(ie,2.4,2.84)):0;f.style.opacity=String(U);return}if(ee!=="play")return;let oe=X.goal||i.choice,ue=oe?.type==="take"?X.items[oe.i]:null,Pe=oe?.type==="bin",be=ue?.k??(Pe?oe.k:X.held),Se;if(X.ready)Se=Xn?"Hatch":"Wake up",be=-1;else if(Pe){let U=kt[oe.k];Se=U&&Math.hypot(U.x-X.me.x,U.z-X.me.z)<Y.dropRange+.16?"Toss":Xn?"To fire":"To car"}else ue?.wrap?Se=Xn?"Crack":"Untie":oe?.type==="walk"?Se="Walk":Se="Pick up";(be!==L||!u.hasAttribute("src"))&&(L=be,u.src=fd(be)),F!==Se&&(F=Se,qn(h,Se),l.setAttribute("aria-label",Se),l.classList.toggle("send",X.ready||Pe)),l.classList.toggle("down",i.down),d.hidden=!!X.move,q(X),pe(X);let Fe=ce(X);(Fe!==B||!Fe&&!x.hidden)&&(B=Fe,x.hidden=!Fe,Fe&&(qn(x,Fe),Yo(x)))}function Ge(re,X,ie=0,ee=0){if(v.classList.toggle("live",re!==null),re===null){v.style.left=v.style.top="",p.style.transform="";return}let oe=e.H*.1115;v.style.left=re-oe+"px",v.style.top=X-oe+"px",p.style.transform="translate("+ie*oe/78+"px,"+ee*oe/78+"px)"}let Ce=0,Ye=(re,X)=>CM(re).addEventListener("click",ie=>{ie.preventDefault(),ie.stopPropagation(),ie.currentTarget.blur(),i.sound.unlock(),X()});return Ye("#pause",()=>i.pause(!0)),Ye("#resume",()=>i.pause(!1)),Ye("#skip",()=>i.skip()),Ye("#next",()=>i.next()),Ye("#haptic",()=>{n.vibrate=!n.vibrate,i.buzz(18),i.persist(),W()}),Ye("#soundPause",()=>{i.mute(),W()}),Ye("#restart",()=>{if(performance.now()<Ce){i.restart(),Ce=0;return}Ce=performance.now()+3200,qn(ft("#restart"),"Restart this level?"),clearTimeout(i.confirmTimeout),i.confirmTimeout=setTimeout(()=>qn(ft("#restart"),"Restart level"),3270)}),ae(),{screen:ae,popup:me,hit:Ie,update:Te,stickAt:Ge,toggleSound:W,get actionBox(){return C}}}function kg(i,e,t){let n=new Map,s={on:!0,keys:{},jx:0,jy:0,dragging:!1,vx:0,vy:0,last:0,mouse:null},r=null,a=null,o=e.px,c=e.py,l=46;i.addEventListener("pointerdown",f=>{t.any(f);let d=o(f),x=c(f);try{i.setPointerCapture(f.pointerId)}catch{}let v={id:f.pointerId,x0:d,y0:x,x:d,y:x,t:performance.now(),mode:null,hit:null};if(n.set(f.pointerId,v),!s.on){v.mode="off";return}if(v.hit=t.hit(d,x),v.hit==="action"&&a===null){a=f.pointerId,v.mode="act",t.action(!0);return}if(v.hit){v.mode="ui";return}let p=t.lefty()?e.W-d:d;v.stick=f.pointerType!=="mouse"&&r===null&&p<e.W*.4&&x>e.H*.34,s.vx=s.vy=0}),i.addEventListener("pointermove",f=>{let d=n.get(f.pointerId),x=o(f),v=c(f);if(f.pointerType==="mouse"&&(s.mouse=[x,v]),!d||d.mode==="off")return;let p=x-d.x,m=v-d.y,b=Math.hypot(x-d.x0,v-d.y0);if(!d.mode&&b>(d.stick?9:7)&&(d.mode=d.stick&&r===null?"move":"look",d.mode==="move"&&(r=f.pointerId)),d.mode==="ui"&&b>16&&(d.moved=!0),d.mode==="act"&&(d.look||b>10)&&(d.look=!0,h(p,m,f)),d.mode==="look"&&h(p,m,f),d.mode==="move"){let _=x-d.x0,g=v-d.y0,y=Math.hypot(_,g);if(y>l*1.5){let M=(y-l*1.5)/y;d.x0+=_*M,d.y0+=g*M,_=x-d.x0,g=v-d.y0}let w=Math.min(1,y/l),E=y?1/y:0;s.jx=_*E*w,s.jy=g*E*w,t.stickAt(d.x0,d.y0,_*E*w*l,g*E*w*l)}d.x=x,d.y=v});function h(f,d,x){let v=performance.now(),p=Math.max(4,v-s.last);s.last=v;let m=Math.hypot(f,d)/p,b=t.sens()*(1+Math.min(.7,m*.28))*t.friction(m);t.look(f*b,d*b),s.vx=s.vx*.5+f*b/p*.5,s.vy=s.vy*.5+d*b/p*.5,s.dragging=!0}function u(f){let d=n.get(f.pointerId);if(!d)return;n.delete(f.pointerId);let x=f.type==="pointercancel";a===f.pointerId&&(a=null,t.action(!1)),r===f.pointerId&&(r=null,s.jx=s.jy=0,t.stickAt(null)),(d.mode==="look"||d.look)&&(s.dragging=[...n.values()].some(v=>v.mode==="look"),performance.now()-s.last>60&&(s.vx=s.vy=0)),!(x||d.mode==="off")&&(d.mode==="ui"&&!d.moved?d.hit==="pause"?t.pause():d.hit&&d.hit.bin!==void 0?t.bin(d.hit.bin):d.hit&&d.hit.slot!==void 0&&t.slot(d.hit.slot):!d.mode&&performance.now()-d.t<450&&t.tap(d.x0,d.y0))}return i.addEventListener("pointerup",u),i.addEventListener("pointercancel",u),i.addEventListener("lostpointercapture",f=>{n.has(f.pointerId)&&u({pointerId:f.pointerId,type:"pointercancel"})}),i.addEventListener("contextmenu",f=>f.preventDefault()),i.addEventListener("wheel",f=>{s.on&&t.wheel(Math.sign(f.deltaY)),f.preventDefault()},{passive:!1}),addEventListener("keydown",f=>{if(!f.repeat){if(!s.on){(f.code==="Escape"||f.code==="KeyP")&&t.pause();return}s.keys[f.code]=1,t.any(f),f.code==="KeyE"||f.code==="Space"?(f.preventDefault(),t.action(!0)):f.code==="Escape"||f.code==="KeyP"?t.pause():/^Digit[1-9]$/.test(f.code)&&t.slot(+f.code[5]-1)}}),addEventListener("keyup",f=>{s.keys[f.code]=0,(f.code==="KeyE"||f.code==="Space")&&t.action(!1)}),addEventListener("blur",()=>{s.release()}),s.idle=()=>!n.size,s.release=()=>{s.keys={},s.dragging=!1,s.jx=s.jy=0,s.vx=s.vy=0,r=null,a=null,n.clear(),t.stickAt(null),t.action(!1)},s.move=()=>{let f=s.keys,d=s.jx+(f.KeyD||f.ArrowRight?1:0)-(f.KeyA||f.ArrowLeft?1:0),x=s.jy+(f.KeyS||f.ArrowDown?1:0)-(f.KeyW||f.ArrowUp?1:0),v=Math.hypot(d,x);return v>1?[d/v,x/v]:[d,x]},s.update=f=>{if(!s.dragging&&Math.abs(s.vx)+Math.abs(s.vy)>.01){t.look(s.vx*f*1e3,s.vy*f*1e3);let d=Math.exp(-f*13);s.vx*=d,s.vy*=d}},s}var Ci=ht(),PM=ht();function Bg(i){let{S:e,ui:t,cargo:n,world:s}=i,r=()=>{i.lastInput=i.now},a=()=>{i.sound.unlock(),r()};function o(p,m){let b=i.s,_=b.held;if(b.ready)return{type:"wake"};let g=n.cast(p,m,Math.max(7,.021*e.H)),y=-1,w=2.6;for(let[T,S]of s.bins.entries()){if(!b.total[T])continue;let C=n.point(S.sign);if(C.d<=.07)continue;let P=(p-C.x)/Math.max(.06*e.H,C.f*(Y.heavy?.92:1.13)),F=(m-C.y)/Math.max(.06*e.H,C.f*(Y.heavy?.92:.89)),B=P*P+F*F;B<1.1&&B<w&&(w=B,y=T)}if(y>=0)return{type:"bin",k:y};if(g>=0&&!b.full)return{type:"take",i:g};let E=PM.set(p*2/e.W-1,1-m*2/e.H,.42).unproject(e.cam).sub(e.cam.position).normalize(),M=99;for(let T=0;T<b.spec.kinds;T++){let S=kt[T],C=_===T;for(let F of Y.heavy?[.13,.58,1.04,1.41]:[.21,.66,1.02,1.48]){if(Math.abs(E.y)<1e-4)continue;let B=(F-e.cam.position.y)/E.y;if(B<0||B>=M)continue;Ci.copy(e.cam.position).addScaledVector(E,B);let L=(Ci.x-S.x)/(Y.heavy?1.11:1),k=(Ci.z-S.z)/(Y.heavy?1.11:1.72);L*L+k*k<(C?1.48:1.12)&&(y=T,M=B)}let P=n.point(s.bins[T].mouth);P.d>0&&P.d<M&&Math.abs(p-P.x)<P.f*(Y.heavy?.94:1.31)&&Math.abs(m-P.y)<P.f*.85&&(y=T,M=P.d)}return y>=0?{type:"bin",k:y}:g>=0?{type:"take",i:g}:E.y<-.01&&(Ci.copy(e.cam.position).addScaledVector(E,-e.cam.position.y/E.y),Math.abs(Ci.x)<7.1&&Ci.z>=-8&&Ci.z<=8.4)?Math.hypot(Ci.x,Ci.z-Y.centerZ)<Y.baseRadius&&b.progress>.54?(i.tell(Y.heavy?"Hatch the little ones first":"Find seats for all the toys",1.9),null):{type:"walk",x:Ci.x,z:Ci.z}:null}function c(p,m=!1){!i.active()||!p||(i.trace("input",p.type,p.i??p.k??""),i.s.command(p,m))}function l(p,m){r(),c(o(p,m))}function h(p){c({type:"bin",k:p})}function u(p){let m=i.s;!i.active()||m.hand[p]===void 0||m.move||(m.selected===m.hand[p]?h(m.held):m.select(p))}function f(p){if(!p){i.down=!1;return}if(i.active()&&!i.down&&(i.pressed=i.now,i.down=!0,r(),!i.s.move&&(!i.s.goal||!i.s.goal.auto))){let m=i.choice||i.s.suggest();m&&!(i.s.beat>=-.26&&i.s.beat<Y.moment-.9)&&c(m,!0)}}function d(p,m){i.active()&&(r(),i.s.look(p,m))}function x(){v.release(),i.down=!1}let v=kg(e.R.domElement,e,{any:a,tap:l,action:f,slot:u,bin:h,look:d,hit:t.hit,stickAt:t.stickAt,pause:()=>i.pause(!i.paused),sens:()=>1.59/Math.max(250,e.H),friction:()=>1,lefty:()=>!1,wheel:p=>{let m=i.s;!m.hand.length||m.move||m.select((m.hand.indexOf(m.selected)+p+m.hand.length)%m.hand.length)}});return{I:v,release:x,pointAt:o,command:c}}var Ot=Y.heavy,zg=ht(),dd=St(),IM=St(),EE=ht();function Vg(i){let{S:e,fx:t,hero:n,rig:s,world:r,cam:a,cargo:o,travel:c,gloves:l,sound:h}=i,u=[[.24,"call"],[Ot?2.82:3.26,"sleep"],[Y.spill-2.01,"strain"],[Y.spill-.39,"snap"],[Y.spill,"fall"],[Y.spill+.56,"crash"],[Y.spill+1.12,"rustle"],[Y.spill+1.86,"rustle"]],f=Ot?[[.49,"sleep"],[1.41,"stir"],[2.53,"strain"],[3.56,"snap"],[3.77,"burst"],[4.32,"wake"],[7.06,"wave"]]:[[.23,"sleep"],[1.57,"wake"],[3.61,"rustle"],[4.85,"grab"],[6.66,"call"],[8.68,"wave"]];function d(m,b,_){for(let[g,y]of _==="intro"?u:f)m<g&&b>=g&&(i.sfx(y,y==="rustle"?{v:.65}:void 0),_==="intro"?(y==="snap"&&(t.burst("pop",0,3.54,Y.centerZ,-1,.91,i.now),i.buzz(22)),y==="fall"&&t.burst("pop",.09,3.79,Y.centerZ,-1,1.42,i.now),y==="crash"&&(t.burst("huge",0,1.36,Y.centerZ,-1,.73,i.now),i.buzz(51),i.trace("fx.start","spill"),i.later(Zt.clipTime-.56,()=>i.trace("fx.end","spill")))):y==="burst"||!Ot&&y==="grab"?(t.burst("huge",0,1.74,Y.centerZ,-1,Ot?1.05:.79,i.now),i.buzz(56),Ot||t.burst("cheer",0,1.99,.64,-1,.61,i.now)):!Ot&&y==="call"?(t.burst("smoke",-1.72,.92,-5.27,-1,1.58,i.now+.43),t.burst("pop",-1.88,2.22,-7.11,-1,.67,i.now+1.5)):y==="wave"&&(t.burst("cheer",-.55,2.4,Ot?-1.3:-5,-1,1.11,i.now),Ot||t.burst("smoke",1.96,3.44,-7.77,-1,1.39,i.now)))}function x(m){let{name:b,k:_=0,i:g}=m,y=i.s,w=y.items[g],E=i.now,M=(T,S=1,C=_)=>i.sfx(T,{v:S,kind:C,pan:ln((kt[_]?.x||0)*.087,-.45,.45)});switch(b!=="step"&&i.trace("event",b,g??_),b){case"take":case"unwrap":case"throw":i.trace("fx.start",b,_),b==="take"?i.sfx("reach",{kind:_}):b==="unwrap"&&i.sfx("rustle",{kind:_});break;case"end":i.trace("fx.end",m.type,_);break;case"step":i.sfx("step",{v:.54});break;case"grab":{i.sfx("grab",{kind:_}),i.buzz(Ot?18:11),e.kick(Ot?.196:.126),t.burst("grab",w.x,w.y,w.z,_,1,E);break}case"open":i.sfx("snap",{kind:_,v:.63,pitch:2}),t.burst("open",w.x,w.y,w.z,_,.71,E),i.buzz(15);break;case"hop":i.sfx("rustle",{kind:w.k,v:.43}),t.burst("grab",w.x,w.y,w.z,w.k,.7,E);break;case"release":c.launch(m,E),e.kick(-.198),i.sfx("throw",{kind:_}),i.buzz(9),i.trace("fx.start","flight",_);break;case"land":{i.trace("fx.end","flight",_),c.land(m,E),M("land"),i.buzz(Ot?22:14),e.shake(Ot?.285:.211),i.trace("fx.start",Ot?"hatch":"seat",_),i.later(.27,()=>M("hatch",m.rare&&Ot?1.08:.96)),m.rare&&Ot&&i.later(.41,()=>M("hatch",.76,(_+2)%6)),i.later(Ot?.91:.71,()=>i.trace("fx.end",Ot?"hatch":"seat",_));break}case"depart":c.depart(m,E),M("depart",.82),i.trace("fx.start",b,_),i.later(Ot?3.5:1.7,()=>i.trace("fx.end",b,_));break;case"full":i.sfx("full",{v:.51});break;case"wrong":M("wrong",.64),i.tell(Ot?"Match the egg to its fire":"Match the toy to its car",1.41);break;case"slot":i.sfx("slot"),i.buzz(28),i.tell("Extra space!  "+m.slots+" slots",2.2);break;case"done":M("done"),i.tell(Jt[_].name+(Ot?" nest complete!":" car full!"),1.73);break;case"select":i.sfx("button");break;case"ready":i.tell(Ot?"The great egg is ready!":"The conductor is free!",1.88);break;case"moment":i.later(.8,()=>{i.sfx("stir"),i.trace("fx.start","reveal")}),i.later(.8+Y.moment,()=>i.trace("fx.end","reveal"));break;case"burst":e.shake(Ot?1.055:.94),i.sfx("burst"),i.buzz(57),t.burst("huge",0,1.56,Y.centerZ,-1,.88,E),Ot||t.burst("smoke",0,1.73,Y.centerZ,-1,1.35,E);break;case"gust":i.sfx("rustle",{v:.69}),e.shake(.29);break;case"outro":a.capture(),i.change("outro");break}}function v(m){let{s:b,t:_,now:g,phase:y}=i,w=y==="play",E=y==="intro",M=_-Y.spill;e.time=g;let T=a.apply(m,i);t.begin(g),s.root.visible=E,E&&s.update(_);let S=n.update(i),C={time:g,level:b.level,progress:b.progress,phase:y,...S};for(let L=0;L<6;L++)r.bins[L].set({count:b.count[L],total:b.total[L],aim:w&&b.held===L});r.update(m,C),c.update(g,b);let P=w||E&&M>=0;o.group.visible=P,P&&(E&&Hs(b.items,i.clips[b.level-1],M),o.draw(b,{spill:E?M:-1,focus:i.choice?.i??-1,time:g}));let F=b.move,B=b.items[F?.i];if(w){i.focus=o.cast(e.W*.5,e.H*.5,4),i.choice=b.suggest(i.focus);let L=b.goal?.type==="take"?b.items[b.goal.i]:b.items[i.choice?.i];if(L?.st===0&&L.rare){let k=.25+.18*Ze(g*5.2);t.glow(L.x,L.y+L.h*.4,L.z,L.h*.78,p,k)}}if(e.hands=T.on,e.hands){let L=T.move,k=T.u;w&&B&&(L=F.type==="unwrap"?"take":F.type,k=F.type==="unwrap"?.29*Ze(F.u*sn):F.u,zg.set(B.x,B.y,B.z).applyMatrix4(e.cam.matrixWorldInverse),id(dd,B),dd.premultiply(IM.copy(e.cam.quaternion).invert())),e.handCam.fov!==e.cam.fov&&(e.handCam.fov=e.cam.fov,e.handCam.updateProjectionMatrix()),l.update(m,{phase:y,time:g,held:w?b.held:-1,move:L,kind:F?.k??-1,u:k,speed:w?b.me.v:0,bob:w?b.me.walked*2.3:0,target:zg,rotation:dd,size:B?.h??.52})}y==="win"&&g>=i.nextCheer&&(i.nextCheer=g+3.1,t.burst("cheer",Ze(g)*2.12,2.16,Ot?-6.34:-6.01,-1,.91,g)),t.render(),i.ui.update(T),h.update(m,{...C,walk:w?ln(b.me.v/Y.walk):0}),e.R.info.reset(),e.render(0),i.debugFrame?.(i)}let p=mn(16764209);return{draw:v,dispatch:x,clip:d}}var LM=()=>new Promise(i=>requestAnimationFrame(i)),Gg={rungs:In.length,loads:1},Ah=di.length;async function DM(i){let e=await fetch("assets/fall/"+i+".bin");if(!e.ok)throw Error("Missing fall "+i);return new Int16Array(await e.arrayBuffer())}async function jE({settings:i,sound:e,persist:t,report:n,mute:s,dev:r,fail:a}){let o=ft("#world"),c=ft("#app"),l=Gm({mem:navigator.deviceMemory,cores:navigator.hardwareConcurrency,saved:i.quality,phone:/Android/i.test(navigator.userAgent)?"android":""},Gg),h=i.safe===!0||!1,u=Vm(o,c,{rung:l.rung,safe:h}),f=Hm({...Gg,rung:u.rung}),d=j=>{n(.08+.76*j)},x=0,v=()=>d(++x/(Y.heavy?19:18)),[p,m,b]=await Promise.all([hg(v),Promise.all(Jt.map(j=>cg(j.id).then(he=>(v(),he)))).then(j=>Zm({scene:u.scene,renderer:u.R,icons:j})).then(j=>(v(),j)),Promise.all(di.map((j,he)=>DM(he+1).then(Z=>(v(),Z))))]),_=ug(u,p),g=Ug(u),y=Ig(u),w=Dg(u,p,y),[E,M]=await Promise.all([Tg({scene:u.handScene,camera:u.handCam,makeItem:p.makeItem}),Rg(u,y)]),T=Fg(u,p,m,y);u.sun=m.sun,u.sun&&!In[u.rung].sh&&(u.sun.shadow.intensity=0);let S={settings:i,sound:e,persist:t,dev:r,mute:s,S:u,bank:p,cargo:_,cam:g,fx:y,hero:w,gloves:E,rig:M,world:m,travel:T,clips:b,pace:f,s:null,phase:"cover",t:0,now:0,paused:!1,panel:!1,down:!1,pressed:0,focus:-1,choice:null,lastInput:0,auto:!1,frozen:!1,speed:1,stopped:!1,trace:Ie,sfx:q,buzz:pe,later:ce,tell:Te,active:Ge,change:re,play:ee,load:ie,skip:ue,next:Pe,pause:Se,restart:oe,drive:A,paint:ot,save:Ye,rebase:Ce,resize:U,visibility:Fe,cover:be,live:[],gap:0,forceRung:-1},C=S.ui=Og(S),P=S.control=Bg(S),F=P.I,{draw:B,dispatch:L,clip:k}=Vg(S),O=[],V=performance.now(),N=0,K=0,W=-1,ae=0,me=0,_e=!1;F.on=!1;function Ie(j,he,Z){}function q(j,he){he?.kind,!i.muted&&S.speed<=2&&e.play(j,he)}function pe(j){if(i.vibrate&&!S.auto&&navigator.userActivation?.hasBeenActive!==!1)try{navigator.vibrate?.(j)}catch{}}function ce(j,he){O.push({at:S.now+j,fn:he})}function Te(j,he=1.6){S.notice={text:j,until:S.now+he}}function Ge(){return S.phase==="play"&&!S.paused&&!S.panel&&!_e}function Ce(){V=performance.now(),N=0,ae=V,f.reset()}function Ye(j=!1){if(!S.s||S.phase!=="play"&&S.phase!=="outro"||!j&&(S.s.revision===W||S.now<K+.92))return;W=S.s.revision,K=S.now,i.playing=S.s.save(),i.level=S.s.level;let he=f.keep();he&&S.forceRung<0&&(i.quality=he),t()}function re(j){S.phase=j,S.t=0,P.release(),F.on=Ge(),S.notice=null,S.s?.level,C.screen(),j==="win"&&(S.nextCheer=S.now,S.auto=!1,i.playing=null,i.level=S.s.level%Ah+1,i.highest=Math.min(Ah,Math.max(i.highest,S.s.level+1)),t(),q("win"),pe(46)),j==="play"&&(S.lastInput=S.now,S.choice=S.s.suggest())}function X(){S.auto=S.paused=S.down=S.panel=!1,S.focus=-1,S.choice=null,S.now=0,S.nextCheer=0,O.length=0,W=-1,K=0,u.time=0,g.reset(),E.reset(),S.live.length=0,C.popup(),e.pause(!1)}function ie(j,he="play"){X(),S.s=j,S.now=j.didRestore?j.time:0,m.reset(j.level),T.reset(j),y.reset(Y.seed+j.level),_.group.visible=!0,re(he),C.popup(),Ce(),ot(),j.didRestore,j.level}function ee(j=1,he="intro",Z=null){let te=Number.isInteger(j)&&j>=1&&j<=Ah?j:1,ge=new La(te,b[te-1],Z);ie(ge,ge.didRestore?"play":he)}function oe(){S.s&&(i.playing=null,i.level=S.s.level,t(),ee(S.s.level,"intro"))}function ue(){S.phase==="intro"&&(q("button"),O.length=0,Hs(S.s.items,b[S.s.level-1]),re("play"),g.reset(),u.shake(.26),Ce(),ot())}function Pe(){S.phase==="win"&&(q("button"),ee(S.s.level%Ah+1,"intro"))}function be(){Ye(!0),X(),re("cover"),S.onCover?.(),Ce()}function Se(j){S.phase!=="play"||S.panel||(S.paused=!!j,j&&Ye(!0),P.release(),F.on=Ge(),C.popup(),e.pause(!!j),Ce(),j||q("button"))}function Fe(j){_e=!!j,_e&&(P.release(),Ye(!0)),Ce(),F.on=Ge(),e.pause(_e||S.paused||S.panel)}function U(j=!1){let he=u.resize(j);me=performance.now(),he&&ot()}function ot(j=0){S.phase!=="cover"&&!S.stopped&&B(j)}function et(j){let he=S.t;S.t+=j,S.now+=j;let Z=S.s;if(S.phase==="intro")k(he,S.t,S.phase),S.t>=Y.intro&&(Hs(Z.items,b[Z.level-1]),re("play"));else if(S.phase==="play"){F.update(j);let[te,ge]=F.move(),Oe=S.auto||S.down&&S.now-S.pressed>.26;(te||ge||Oe)&&(S.lastInput=S.now),Z.tick(j,{axisX:te,axisY:ge,hold:Oe,focus:S.focus});for(let xe of Z.events)L(xe);Z.events.length=0}else S.phase==="outro"&&(k(he,S.t,S.phase),S.t>=Y.outro&&re("win"));for(let te=O.length-1;te>=0;te--){if(O[te].at>S.now)continue;O.splice(te,1)[0].fn()}}function I(j,he=!1){if(!(j>0)||S.phase==="cover"||S.paused||S.panel||S.stopped)return;let Z=j,te=he?1/0:15;for(let ge=0;Z>1e-7&&ge<te;ge++){let Oe=ge===te-1?Z:Math.min(Z,he?.016666666666666666:.03333333333333333);et(Oe),Z-=Oe}Ye()}function A(j){let he=ln(Number(j)||0,0,5e3);I(he,!0),ot(Math.min(he,.033)),Ce()}function H(j,he){if(S.stopped||_e||S.paused||S.panel||S.phase==="cover"||S.frozen)return;let Z=j-ae;if(!(Z<(he?72:2)))try{let te=(j-V)*.001,ge=te-N;if(ge<=0)return;N=te,ae=j,S.gap=Z;let Oe=performance.now();j-me>810&&(u.resize(),me=j);let xe=ge*S.speed;I(xe),ot(Math.min(xe,.08));let ve=performance.now()-Oe;if(r){let Be=S.live;Be.push([+S.now.toFixed(3),+Z.toFixed(2),+ve.toFixed(2),u.rung,u.R.info.render.triangles,u.R.info.render.calls,u.R.info.programs.length]),Be.length>960&&Be.splice(0,256)}if(S.forceRung<0){let Be=f.frame({t:j*.001,gap:Z,cpu:ve,live:S.phase==="play"&&S.t>1&&S.speed===1,free:F.idle()&&!S.s.move&&!S.s.goal?!0:S.s.move?!1:"hand"});Be&&Be.rung!==u.rung&&(u.setRung(Be.rung),void 0)}}catch(te){S.stopped=!0,a(te)}}function J(){S.stopped||(requestAnimationFrame(J),H(performance.now(),!1))}async function se(){n(.88);let j=new La(1,b[0]);u.apply(u.playPose(.016,j.me,{pitch:0,roll:0},0)),u.hands=!0,m.warm(),y.begin(0),M.warm(),w.warm(),E.warm(),_.warm(),T.warm(),y.warm();let he=[];u.scene.traverse(te=>{(te.isMesh||te.isSprite)&&te.frustumCulled&&(te.frustumCulled=!1,he.push(te))});for(let te=0;te<2;te++)u.R.shadowMap.needsUpdate=!u.safe,u.R.info.reset(),u.render(0);for(let te of he)te.frustumCulled=!0;n(.94),await LM(),m.reset(1),y.reset(Y.seed),T.reset(j),E.reset(),M.root.visible=!1,_.draw(j,{focus:0}),w.update({s:j,phase:"play",t:0,now:0}),y.render(),u.R.info.reset(),u.render(.017);let Z=u.R.getContext();Z.readPixels(0,0,1,1,Z.RGBA,Z.UNSIGNED_BYTE,new Uint8Array(4)),n(1),u.R.info.programs.length}return await se(),addEventListener("resize",()=>U()),addEventListener("orientationchange",()=>setTimeout(()=>U(),145)),addEventListener("pagehide",()=>Fe(!0)),addEventListener("pageshow",()=>Fe(document.hidden)),document.addEventListener("visibilitychange",()=>Fe(document.hidden)),o.addEventListener("webglcontextlost",j=>{j.preventDefault(),Ye(!0),i.safe=!0,t(),S.stopped=!0,a(new Error("WebGL context lost"))}),setInterval(()=>{S.stopped||H(performance.now(),!0)},40),Ce(),requestAnimationFrame(J),S}export{jE as createGame};
