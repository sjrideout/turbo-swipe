(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();const Je={HALF_W:24,HEIGHT:19.5,CORNER_R:4.2,GOAL_BOTTOM:4.2,GOAL_TOP:11.4,GOAL_DEPTH:4.4,DEPTH_Z:10},fe={FIXED_DT:1/120,CAR_GRAVITY:-23.5,BALL_GRAVITY:-18.2,CAR_GROUND_R:.52,CAR_RADIUS:1.05,GROUND_ACCEL:38,GROUND_BRAKE:56,GROUND_MAX_SPEED:18.5,SUPERSONIC_SPEED:23,MAX_SPEED:30,GROUND_DRAG:.988,AIR_DRAG:.997,JUMP_IMPULSE:13.8,JUMP_HOLD_ACCEL:15,JUMP_HOLD_MAX:.16,COYOTE_TIME:.1,DODGE_SPEED:14.5,DOUBLE_JUMP_UP:11.4,FLIP_DURATION:.4,BOOST_ACCEL:44.5,BOOST_LIFTOFF_IMPULSE:8.8,BOOST_DRAIN:42,BOOST_GROUND_REGEN:62,BOOST_FLIP_RESET_BONUS:35,AIR_TURN_RATE:12.2,BALL_RADIUS:1.48,BALL_RESTITUTION:.72,BALL_MAX_SPEED:31.5,BALL_DRAG:.9978,MATCH_DURATION:120,COUNTDOWN_TIME:3,GOAL_CELEBRATION_TIME:3.8,DEMO_RESPAWN_TIME:2.5},vr=[{id:"apex-gt",name:"Apex GT",badge:"SUPER",desc:"Balanced aero supercar"},{id:"mega-hummer",name:"Mega Hummer",badge:"MONSTER",desc:"Lifted monster truck crusher"},{id:"hex-crawler",name:"Hex Crawler",badge:"WALKER",desc:"6-legged spider mech bot"},{id:"hyper-viper",name:"Hyper Viper",badge:"SPEED",desc:"Low-slung track weapon"},{id:"octane-sedan",name:"Octane RS",badge:"CLASSIC",desc:"All-around aerial legend"},{id:"turbo-hatch",name:"Turbo Hatch",badge:"AGILE",desc:"Compact flip-reset beast"},{id:"interceptor",name:"Interceptor",badge:"TURBO",desc:"Heavy-hitting striker"},{id:"titan-suv",name:"Titan SUV",badge:"TANK",desc:"Big hitbox defensive wall"}],Yr=[{id:"67lord",name:"67LORD Pro",sponsor:"67LORD RACING • #67"},{id:"lavatrice",name:"Lavatrice Spin",sponsor:"LAVATRICE WASH CO."},{id:"fridge-war",name:"Fridge War",sponsor:"FRIDGE CIVIL WAR S2"},{id:"banana-thief",name:"Self-Checkout",sponsor:"1 BANANA SECURITY"},{id:"cyber-67",name:"Cyber 67",sponsor:"PLANET DUMB TURBO"},{id:"clean",name:"Clean Gloss",sponsor:"No Decals"}],$h=[{id:"cyber67",name:"Cyber 67",desc:"Triple neon shockwave burst"},{id:"lavatrice",name:"Lavatrice Suds",desc:"Spinning cyan & pearl soap bubbles"},{id:"bananas",name:"Banana Alert",desc:"Self-Checkout gold & red strobe"},{id:"fridge",name:"Cryo Broccoli",desc:"Icy frost blast + rebel green sparks"}],Jh=[{name:"Cyber Cyan",hex:"#00e5ff"},{name:"Vapor Magenta",hex:"#ff2a9d"},{name:"Acid Lime",hex:"#39ff14"},{name:"Solar Blaze",hex:"#ff6a00"},{name:"Ultraviolet",hex:"#9333ea"},{name:"Molten Gold",hex:"#ffd000"},{name:"Crimson Fury",hex:"#ff2442"},{name:"Pearl Chrome",hex:"#f1f5f9"},{name:"Obsidian",hex:"#1e2433"}],Zh=[{name:"Ion Cyan",hex:"#00f0ff"},{name:"Hot Plasma",hex:"#ff2a9d"},{name:"Solar Flare",hex:"#ff7b00"},{name:"Toxic Lime",hex:"#39ff14"},{name:"Golden Nitro",hex:"#ffe100"},{name:"Violet Hyper",hex:"#c084fc"}],Fs=["LAVATRICE","NEW FRIDGE","REBEL BROCCOLI","SELF-CHECKOUT","GRANDPA 13HR","MOON QUIT"],Qh=["Nice Shot!","What a Save!","67LORD!","Spin Cycle!","One Banana?!","GG!"];function eu(r,e,t){return r<e?e:r>t?t:r}function Bo(r){for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;return r}function ns(r,e,t){const n=Bo(e-r);return r+n*eu(t,0,1)}function Ui(r,e="apex-gt",t="67lord"){return{modelId:e,paintHex:r==="blue"?"#00e5ff":"#ff6a00",accentHex:"#f1f5f9",boostColor:r==="blue"?"#00f0ff":"#ff2a9d",wrapId:t,explosionStyle:r==="blue"?"cyber67":"lavatrice"}}function is(r,e,t,n,i,s,o){const l=Yc(t,n);return{id:r,name:e,team:t,isBot:i,botDifficulty:o,cosmetics:s??Ui(t),x:l.x,y:l.y,vx:0,vy:0,angle:l.angle,facing:t==="blue"?1:-1,wheelSpin:0,grounded:!0,surface:"floor",normalX:0,normalY:1,boost:100,isBoosting:!1,hasFlip:!0,flipTimer:0,flipDirX:0,flipDirY:0,flipSpinRate:0,jumpHoldTimer:0,coyoteTimer:0,jumpPrev:!1,airRollAngle:0,supersonic:!1,hitCooldown:0,respawnTimer:0,score:0,goals:0,saves:0,shots:0,demos:0}}function Yc(r,e){return{x:(r==="blue"?-1:1)*(e===0?11.5:16.5),y:fe.CAR_GROUND_R,angle:r==="blue"?0:Math.PI}}function Da(){return{x:0,y:4.5,vx:0,vy:0,spin:0,rotX:0,rotZ:0,lastTouchTeam:null,lastTouchPlayerId:null,lastShotType:"normal",hitFlash:0}}function tu(r="1v1"){return{tick:0,phase:r==="freeplay"?"playing":"countdown",timeRemaining:r==="freeplay"?9999:fe.MATCH_DURATION,isOvertime:!1,phaseTimer:r==="freeplay"?0:fe.COUNTDOWN_TIME,scoreBlue:0,scoreOrange:0,lastScorerName:"",lastScorerTeam:null,lastGoalSpeedKph:0,mode:r,cars:[],ball:Da()}}function Rr(r){r.ball=Da(),r.ball.y=r.mode==="freeplay"?3.5:fe.BALL_RADIUS+.05;let e=0,t=0;for(const n of r.cars){const i=n.team==="blue"?e++:t++,s=Yc(n.team,i);n.x=s.x,n.y=s.y,n.vx=0,n.vy=0,n.angle=s.angle,n.facing=n.team==="blue"?1:-1,n.grounded=!0,n.surface="floor",n.normalX=0,n.normalY=1,n.boost=100,n.isBoosting=!1,n.hasFlip=!0,n.flipTimer=0,n.jumpHoldTimer=0,n.coyoteTimer=0,n.airRollAngle=0,n.supersonic=!1,n.hitCooldown=0,n.respawnTimer=0}}function ul(r,e,t,n){const i=Je.HALF_W,s=Je.HEIGHT,o=Je.CORNER_R,l=Je.GOAL_BOTTOM,a=Je.GOAL_TOP,c=Je.GOAL_DEPTH,u=[];let h=r,d=e;const f=d>l+t*.2&&d<a-t*.2,m=Math.abs(h)>i+.05,_=[[-i,l],[-i,a],[i,l],[i,a]],g=.35;for(const[x,y]of _){const v=h-x,A=d-y,T=Math.hypot(v,A),w=t+g;if(T<w&&T>1e-5){const R=v/T,S=A/T,M=w-T;h+=R*M,d+=S*M,u.push({hit:!0,nx:R,ny:S,pen:M,surface:"corner",isPost:!0})}}if(m&&d>=l-.5&&d<=a+.5){if(d<l+t){const y=l+t-d;d=l+t,u.push({hit:!0,nx:0,ny:1,pen:y,surface:"floor"})}if(d>a-t){const y=d-(a-t);d=a-t,u.push({hit:!0,nx:0,ny:-1,pen:y,surface:"ceiling"})}const x=i+c-t;if(h<-x){const y=-x-h;h=-x,u.push({hit:!0,nx:1,ny:0,pen:y,surface:"left_wall"})}else if(h>x){const y=h-x;h=x,u.push({hit:!0,nx:-1,ny:0,pen:y,surface:"right_wall"})}return{x:h,y:d,contacts:u}}if(d<t){const x=t-d;d=t,u.push({hit:!0,nx:0,ny:1,pen:x,surface:"floor"})}if(d>s-t){const x=d-(s-t);d=s-t,u.push({hit:!0,nx:0,ny:-1,pen:x,surface:"ceiling"})}if(!f){if(h<-i+t){const x=-i+t-h;h=-i+t,u.push({hit:!0,nx:1,ny:0,pen:x,surface:"left_wall"})}if(h>i-t){const x=h-(i-t);h=i-t,u.push({hit:!0,nx:-1,ny:0,pen:x,surface:"right_wall"})}}const p=[[-i+o,o],[i-o,o],[-i+o,s-o],[i-o,s-o]];for(const[x,y]of p)if((x<0?h<x:h>x)&&(y<s*.5?d<y:d>y)){const A=h-x,T=d-y,w=Math.hypot(A,T),R=o-t;if(w>R&&w>1e-5){const S=-A/w,M=-T/w,L=w-R;h=x+A/w*R,d=y+T/w*R,u.push({hit:!0,nx:S,ny:M,pen:L,surface:"corner"})}}return{x:h,y:d,contacts:u}}function nu(r,e,t=fe.FIXED_DT){const n=[];if(r.tick++,r.ball.hitFlash>0&&(r.ball.hitFlash=Math.max(0,r.ball.hitFlash-t*4)),r.phase==="countdown"||r.phase==="overtime_countdown"){const i=Math.ceil(r.phaseTimer);r.phaseTimer-=t;const s=Math.ceil(r.phaseTimer);return s!==i&&s>0&&n.push({type:"countdown",value:s}),r.phaseTimer<=0&&(r.phase="playing",r.phaseTimer=0,n.push({type:"kickoff"})),n}if(r.phase==="goal"){r.phaseTimer-=t;const i=t*.42;return dl(r,e,i,n,!1),r.phaseTimer<=0&&(r.isOvertime?(r.phase="finished",n.push({type:"match_end",team:r.scoreBlue>r.scoreOrange?"blue":"orange"})):(Rr(r),r.phase="countdown",r.phaseTimer=fe.COUNTDOWN_TIME,n.push({type:"countdown",value:3}))),n}if(r.phase==="finished"||r.phase==="lobby")return n;if(r.mode!=="freeplay"){if(r.isOvertime)r.timeRemaining+=t;else if(r.timeRemaining-=t,r.timeRemaining<=0&&(r.timeRemaining=0,r.ball.y<=fe.BALL_RADIUS+.14&&Math.abs(r.ball.vy)<4))return r.scoreBlue===r.scoreOrange?(r.isOvertime=!0,Rr(r),r.phase="overtime_countdown",r.phaseTimer=fe.COUNTDOWN_TIME,n.push({type:"overtime"}),n):(r.phase="finished",n.push({type:"match_end",team:r.scoreBlue>r.scoreOrange?"blue":"orange"}),n)}return dl(r,e,t,n,!0),n}function dl(r,e,t,n,i){for(const a of r.cars){if((a.respawnTimer??0)>0){if(a.respawnTimer=Math.max(0,(a.respawnTimer??0)-t),a.isBoosting=!1,a.vx=0,a.vy=0,a.respawnTimer<=0){const y=a.team==="blue"?-1:1;a.x=y*(Je.HALF_W-6),a.y=fe.CAR_GROUND_R,a.angle=a.team==="blue"?0:Math.PI,a.facing=a.team==="blue"?1:-1,a.grounded=!0,a.surface="floor",a.normalX=0,a.normalY=1,a.boost=35,a.hasFlip=!0,a.supersonic=!1}continue}const u=e[a.id]??{moveX:0,moveY:0,jump:!1,jumpPressed:!1,boost:!1,airRoll:!1},h=u.jumpPressed||u.jump&&!a.jumpPrev;a.jumpPrev=u.jump,a.hitCooldown>0&&(a.hitCooldown=Math.max(0,a.hitCooldown-t)),a.flipTimer>0&&(a.flipTimer=Math.max(0,a.flipTimer-t),a.angle=Bo(a.angle+a.flipSpinRate*t));const d=Math.hypot(u.moveX,u.moveY),f=d>.12?u.moveX/Math.max(1,d):0,m=d>.12?u.moveY/Math.max(1,d):0,_=d>.16;if(a.grounded){a.coyoteTimer=fe.COYOTE_TIME,a.hasFlip=!0;const y=r.mode==="freeplay"?140:fe.BOOST_GROUND_REGEN;a.boost=Math.min(100,a.boost+y*t)}else a.coyoteTimer=Math.max(0,a.coyoteTimer-t),r.mode==="freeplay"&&(a.boost=Math.min(100,a.boost+40*t));if(h){if(a.grounded||a.coyoteTimer>0)a.grounded=!1,a.coyoteTimer=0,a.vx+=a.normalX*fe.JUMP_IMPULSE,a.vy+=a.normalY*fe.JUMP_IMPULSE,a.jumpHoldTimer=fe.JUMP_HOLD_MAX,a.surface="air",n.push({type:"jump",x:a.x,y:a.y,playerId:a.id});else if(a.hasFlip)if(a.hasFlip=!1,a.jumpHoldTimer=0,_){const y=Math.hypot(f,m)||1,v=f/y,A=m/y;a.flipDirX=v,a.flipDirY=A,a.flipTimer=fe.FLIP_DURATION,a.vy<0&&A>-.35&&(a.vy*=.25),a.vx+=v*fe.DODGE_SPEED,a.vy+=A*fe.DODGE_SPEED,a.angle=Math.atan2(A,v),a.flipSpinRate=(v>=0?-1:1)*(Math.PI*2/fe.FLIP_DURATION),n.push({type:"dodge",x:a.x,y:a.y,playerId:a.id})}else a.vy=Math.max(a.vy*.5,0)+fe.DOUBLE_JUMP_UP,n.push({type:"jump",x:a.x,y:a.y,playerId:a.id})}if(u.jump&&a.jumpHoldTimer>0&&!a.grounded?(a.vy+=fe.JUMP_HOLD_ACCEL*t,a.jumpHoldTimer-=t):a.jumpHoldTimer=0,a.grounded){const y=a.normalY,v=-a.normalX,A=f*y+m*v,T=a.vx*y+a.vy*v;if(Math.abs(A)>.08){const S=A*T<-1?fe.GROUND_BRAKE:fe.GROUND_ACCEL;let M=T+A*S*t;const L=u.boost?fe.MAX_SPEED:fe.GROUND_MAX_SPEED;Math.abs(M)>L&&Math.sign(M)===Math.sign(A)&&(M=T+(L*Math.sign(A)-T)*Math.min(1,t*6)),a.vx=y*M,a.vy=v*M;const O=A>=0?Math.atan2(v,y):Math.atan2(-v,-y);a.angle=ns(a.angle,O,t*22);const B=-a.normalX*Math.sin(a.angle)+a.normalY*Math.cos(a.angle);a.facing=B>=0?1:-1}else{const R=Math.pow(fe.GROUND_DRAG,t*120);a.vx*=R,a.vy*=R}const w=Math.abs(a.vx*y+a.vy*v);a.surface==="ceiling"&&w<2.2?(a.grounded=!1,a.surface="air"):(a.vx-=a.normalX*14*t,a.vy-=a.normalY*14*t),a.wheelSpin+=T*t*2.8,a.airRollAngle*=.85}else{if(a.vy+=fe.CAR_GRAVITY*t,_&&a.flipTimer<=0){const v=Math.atan2(m,f);a.angle=ns(a.angle,v,t*fe.AIR_TURN_RATE),Math.abs(f)>.25&&(a.facing=f>=0?1:-1)}u.airRoll?a.airRollAngle=Bo(a.airRollAngle+t*9.5):a.airRollAngle*=.9;const y=Math.pow(fe.AIR_DRAG,t*120);a.vx*=y,a.vy*=y,a.wheelSpin+=t*4}const g=a.isBoosting;if(a.isBoosting=u.boost&&a.boost>.5,a.isBoosting){if(a.grounded){if(!(f*a.normalX+m*a.normalY<-.45))if(a.grounded=!1,a.surface="air",g?(a.vx+=a.normalX*5.2,a.vy+=a.normalY*5.2):(a.vx+=a.normalX*fe.BOOST_LIFTOFF_IMPULSE,a.vy+=a.normalY*fe.BOOST_LIFTOFF_IMPULSE),_&&m>.12)a.angle=Math.atan2(m,f);else{const w=a.facing>=0?.64:Math.PI-.64;a.angle=ns(a.angle,w,.72)}}else if(!_&&a.flipTimer<=0){const T=a.facing>=0?.74:Math.PI-.74;a.angle=ns(a.angle,T,t*6.5)}const y=Math.cos(a.angle),v=Math.sin(a.angle);a.vx+=y*fe.BOOST_ACCEL*t;const A=!a.grounded&&v>-.25?7.5:0;a.vy+=(v*fe.BOOST_ACCEL+A)*t,r.mode!=="freeplay"&&(a.boost=Math.max(0,a.boost-fe.BOOST_DRAIN*t))}const p=Math.hypot(a.vx,a.vy);if(p>fe.MAX_SPEED){const y=fe.MAX_SPEED/p;a.vx*=y,a.vy*=y}a.supersonic=p>=fe.SUPERSONIC_SPEED,a.x+=a.vx*t,a.y+=a.vy*t;const x=ul(a.x,a.y,fe.CAR_GROUND_R);if(a.x=x.x,a.y=x.y,x.contacts.length>0){let y=0,v=0,A=x.contacts[0].surface;for(const M of x.contacts)y+=M.nx,v+=M.ny,M.surface==="floor"&&(A="floor");const T=Math.hypot(y,v)||1;y/=T,v/=T;const w=a.vx*y+a.vy*v;if(w<0){const M=Math.abs(w)>10?.16:0;a.vx-=(1+M)*w*y,a.vy-=(1+M)*w*v}const R=v<-.5,S=Math.abs(a.vx*v-a.vy*y);if((!R||S>3||a.grounded)&&(a.grounded=!0,a.surface=A,a.normalX=y,a.normalY=v,a.flipTimer<=0)){const M=v,L=-y,B=Math.cos(a.angle)*M+Math.sin(a.angle)*L>=0?Math.atan2(L,M):Math.atan2(-L,-M);a.angle=ns(a.angle,B,t*24);const V=-y*Math.sin(a.angle)+v*Math.cos(a.angle);a.facing=V>=0?1:-1}}else a.grounded=!1,a.surface="air"}for(let a=0;a<r.cars.length;a++)for(let c=a+1;c<r.cars.length;c++){const u=r.cars[a],h=r.cars[c];if((u.respawnTimer??0)>0||(h.respawnTimer??0)>0)continue;const d=h.x-u.x,f=h.y-u.y,m=Math.hypot(d,f),_=fe.CAR_RADIUS*1.65;if(m<_&&m>1e-4){const g=d/m,p=f/m;if(i&&u.team!==h.team){const T=Math.cos(u.angle)*g+Math.sin(u.angle)*p,w=-(Math.cos(h.angle)*g+Math.sin(h.angle)*p),R=u.supersonic&&T>.42,S=h.supersonic&&w>.42;if(R&&!S){h.respawnTimer=fe.DEMO_RESPAWN_TIME,h.isBoosting=!1,h.vx=0,h.vy=0,u.score+=20,u.demos=(u.demos??0)+1,n.push({type:"demo",x:h.x,y:h.y,team:u.team,playerId:u.id,playerName:u.name,victimId:h.id,victimName:h.name});continue}else if(S&&!R){u.respawnTimer=fe.DEMO_RESPAWN_TIME,u.isBoosting=!1,u.vx=0,u.vy=0,h.score+=20,h.demos=(h.demos??0)+1,n.push({type:"demo",x:u.x,y:u.y,team:h.team,playerId:h.id,playerName:h.name,victimId:u.id,victimName:u.name});continue}}const x=(_-m)*.5;u.x-=g*x,u.y-=p*x,h.x+=g*x,h.y+=p*x;const y=h.vx-u.vx,v=h.vy-u.vy,A=y*g+v*p;if(A<0){const T=-A*.85;u.vx-=g*T,u.vy-=p*T,h.vx+=g*T,h.vy+=p*T}}}const s=r.ball;s.vy+=fe.BALL_GRAVITY*t;const o=Math.pow(fe.BALL_DRAG,t*120);s.vx*=o,s.vy*=o,s.x+=s.vx*t,s.y+=s.vy*t,s.rotZ-=s.vx/fe.BALL_RADIUS*t,s.rotX+=s.vy/fe.BALL_RADIUS*t*.35,s.spin*=.992;for(const a of r.cars){if((a.respawnTimer??0)>0)continue;const c=s.x-a.x,u=s.y-a.y,h=Math.hypot(c,u),d=fe.CAR_RADIUS+fe.BALL_RADIUS;if(h<d&&h>1e-4){const f=s.vx,m=c/h,_=u/h,g=d-h;s.x+=m*g*.88,s.y+=_*g*.88,a.x-=m*g*.12,a.y-=_*g*.12;const p=Math.cos(a.angle),x=Math.sin(a.angle),y=-x*a.facing,v=p*a.facing,A=m*p+_*x,T=m*-y+_*-v;!a.grounded&&!a.hasFlip&&T>.42&&a.hitCooldown<=0&&(a.hasFlip=!0,a.boost=Math.min(100,a.boost+fe.BOOST_FLIP_RESET_BONUS),n.push({type:"flip_reset",x:a.x,y:a.y,playerId:a.id,team:a.team}));const w=s.vx-a.vx,R=s.vy-a.vy,S=w*m+R*_;if(S<0||a.flipTimer>0){let M="normal",L=1;a.flipTimer>.12?A>.35?(M="red",L=1.24):A<-.35?(M="gold",L=1.3):T>.3&&(M="purple",L=1.16):!a.grounded&&T>.45&&a.jumpHoldTimer>0&&(M="purple",L=1.14);const O=Math.hypot(a.vx,a.vy),B=Math.max(-S,0)*.72,V=(2.8+O*.34)*L,q=Math.min(fe.BALL_MAX_SPEED,B+V);let W=m,$=_+(M==="purple"?.3:.1);const z=Math.hypot(W,$)||1;W/=z,$/=z,s.vx=a.vx*.28+W*q,s.vy=a.vy*.28+$*q;const ie=Math.hypot(s.vx,s.vy);if(ie>fe.BALL_MAX_SPEED){const oe=fe.BALL_MAX_SPEED/ie;s.vx*=oe,s.vy*=oe}if(a.vx-=m*Math.min(3.6,q*.12),a.vy-=_*Math.min(3.6,q*.12),s.lastTouchTeam=a.team,s.lastTouchPlayerId=a.id,s.lastTouchX=a.x,s.lastShotType=M,s.hitFlash=1,a.hitCooldown<=0){a.hitCooldown=.14,a.score+=M==="normal"?5:15;const oe=a.team==="blue"?-24:Je.HALF_W,Me=-oe,Oe=Math.abs(s.x-oe),tt=Math.sign(f)===Math.sign(oe)&&Math.abs(f)>6.5,X=Math.sign(s.vx)!==Math.sign(oe)||Math.abs(s.vx)<3;if(i&&tt&&X&&Oe<10.5&&s.y>Je.GOAL_BOTTOM-2.2){const te=Oe<5.2;a.saves++,a.score+=te?75:50,n.push({type:"callout",callout:te?"EPIC SAVE":"SAVE",x:s.x,y:s.y,team:a.team,playerId:a.id,playerName:a.name})}else i&&!a.grounded&&s.y>8.2&&ie>10&&(a.score+=20,n.push({type:"callout",callout:"AERIAL HIT",x:s.x,y:s.y,team:a.team,playerId:a.id,playerName:a.name}));Math.sign(s.vx)===Math.sign(Me)&&ie>14&&a.shots++,n.push({type:"hit",x:s.x-m*fe.BALL_RADIUS,y:s.y-_*fe.BALL_RADIUS,team:a.team,playerId:a.id,shotType:M,power:Math.min(1,ie/32)})}}}}const l=ul(s.x,s.y,fe.BALL_RADIUS);s.x=l.x,s.y=l.y;for(const a of l.contacts){const c=s.vx*a.nx+s.vy*a.ny;c<0&&(s.vx-=(1+fe.BALL_RESTITUTION)*c*a.nx,s.vy-=(1+fe.BALL_RESTITUTION)*c*a.ny,a.isPost&&Math.abs(c)>6.5&&n.push({type:"post_hit",x:s.x,y:s.y,power:Math.min(1,Math.abs(c)/25)}))}if(i){const a=s.y>Je.GOAL_BOTTOM&&s.y<Je.GOAL_TOP,c=Je.HALF_W+fe.BALL_RADIUS*.42;if(a&&Math.abs(s.x)>c){const u=s.x>0?"blue":"orange",h=Math.round(Math.hypot(s.vx,s.vy)*3.6);if(r.mode==="freeplay"){const m=r.cars.find(_=>_.id===s.lastTouchPlayerId)??r.cars[0];n.push({type:"goal",x:s.x,y:s.y,team:u,playerName:"FREEPLAY GOAL!",explosionStyle:m?.cosmetics.explosionStyle??"cyber67",power:h}),fl(r,s.x,s.y),r.ball=Da(),r.ball.y=5;return}u==="blue"?r.scoreBlue++:r.scoreOrange++;const d=r.cars.find(m=>m.id===s.lastTouchPlayerId&&m.team===u)??r.cars.find(m=>m.team===u);d&&(d.goals++,d.score+=100);const f=s.lastTouchX!==void 0&&Math.abs(s.x-s.lastTouchX)>22;r.lastScorerName=d?.name??(u==="blue"?"BLUE TEAM":"ORANGE TEAM"),r.lastScorerTeam=u,r.lastGoalSpeedKph=h,r.phase="goal",r.phaseTimer=fe.GOAL_CELEBRATION_TIME,fl(r,s.x,s.y),n.push({type:"goal",x:s.x,y:s.y,team:u,playerId:d?.id,playerName:r.lastScorerName,explosionStyle:d?.cosmetics.explosionStyle??"cyber67",callout:f?"LONG GOAL":void 0,power:h})}}}function fl(r,e,t){for(const n of r.cars){const i=n.x-e,s=n.y-t,o=Math.max(2,Math.hypot(i,s)),l=Math.min(34,420/(o+3));n.vx+=i/o*l,n.vy+=s/o*l+6,n.grounded=!1,n.surface="air"}}function iu(r,e){const t=e.botDifficulty??"chill",n=r.ball,i=t==="chill"?{throttle:.56,lookAhead:.04,canAerial:!1,canGroundJump:!1,aerialMinY:99,canBoost:!1,kickoffBoost:!1,flipChance:0,reactionErr:3.6,pauseMask:90}:t==="rookie"?{throttle:.74,lookAhead:.14,canAerial:!1,canGroundJump:!0,aerialMinY:99,canBoost:!0,kickoffBoost:!1,flipChance:0,reactionErr:2,pauseMask:180}:t==="pro"?{throttle:.9,lookAhead:.28,canAerial:!0,canGroundJump:!0,aerialMinY:5.5,canBoost:!0,kickoffBoost:!0,flipChance:.45,reactionErr:.65,pauseMask:0}:{throttle:1,lookAhead:.42,canAerial:!0,canGroundJump:!0,aerialMinY:3.3,canBoost:!0,kickoffBoost:!0,flipChance:.88,reactionErr:.12,pauseMask:0};if(i.pauseMask>0&&r.tick%i.pauseMask>i.pauseMask-22)return{moveX:0,moveY:0,jump:!1,jumpPressed:!1,boost:!1,airRoll:!1};const s=e.team==="blue"?1:-1,o=e.team==="blue"?-24:Je.HALF_W,l=-o,a=(Je.GOAL_BOTTOM+Je.GOAL_TOP)*.5,c=Math.max(-24+1.5,Math.min(Je.HALF_W-1.5,n.x+n.vx*i.lookAhead)),u=Math.max(fe.BALL_RADIUS,Math.min(Je.HEIGHT-1.5,n.y+n.vy*i.lookAhead+.5*fe.BALL_GRAVITY*i.lookAhead*i.lookAhead)),h=s>0?e.x>c+1.4:e.x<c-1.4,d=s>0?c<-9&&n.vx<-2.5:c>9&&n.vx>2.5;let f=c-s*1.5,m=u;if(d&&h)f=o+s*4,m=Math.min(u,a);else if(h)f=c-s*4.5,m=Math.max(1.2,u-2);else{const L=l-c,O=a-u,B=Math.hypot(L,O)||1;f=c-L/B*1.15,m=u-O/B*.8}const _=Math.sin(r.tick*.025+e.x*.4)*i.reactionErr;f+=_*.45;const g=f-e.x,p=m-e.y,x=Math.hypot(g,p),y=Math.hypot(n.x-e.x,n.y-e.y);let v=Math.max(-1,Math.min(1,g/4.2))*i.throttle,A=Math.max(-1,Math.min(1,p/4.2))*i.throttle,T=!1,w=!1,R=!1;if(Math.hypot(n.x,n.vx)<1.2&&r.tick%600<240)return v=s*i.throttle,R=i.kickoffBoost&&e.boost>25,A=R?-.55:0,i.canGroundJump&&y<4.5&&e.grounded&&(T=!0,w=!0,A=0),{moveX:v,moveY:A,jump:T,jumpPressed:w,boost:R,airRoll:!1};const M=i.canAerial&&m>i.aerialMinY&&Math.abs(g)<12.5&&e.boost>36&&!h;if(e.grounded)(M&&e.surface==="floor"||i.canGroundJump&&y<4&&n.y>e.y+1.8&&n.y<6.8&&!h||e.surface==="ceiling"&&n.y<12)&&(T=!0,w=!0),M&&i.canBoost&&e.boost>45&&(R=!0,A=.7);else{const L=Math.hypot(g,p)||1;if(v=g/L*i.throttle,A=p/L*i.throttle,i.canAerial&&i.canBoost){const O=Math.cos(e.angle),B=Math.sin(e.angle);O*(g/L)+B*(p/L)>.65&&e.boost>16&&(x>2.4||m>e.y+1)&&(R=!0)}if(i.flipChance>0&&e.hasFlip&&y<4.2&&!h&&r.tick%14===0&&r.tick*17%100/100<i.flipChance){const O=n.x-e.x,B=n.y-e.y,V=Math.hypot(O,B)||1;v=O/V,A=B/V,T=!0,w=!0}}return{moveX:v,moveY:A,jump:T,jumpPressed:w,boost:R,airRoll:!1}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Na="175",su=0,pl=1,ru=2,Ua=1,qc=2,Ln=3,On=0,Ut=1,yt=2,Nn=0,Fi=1,Ct=2,ml=3,gl=4,ou=5,hi=100,au=101,lu=102,cu=103,hu=104,uu=200,du=201,fu=202,pu=203,Fo=204,ko=205,mu=206,gu=207,_u=208,vu=209,yu=210,xu=211,Mu=212,Su=213,bu=214,Go=0,zo=1,Ho=2,zi=3,Vo=4,Wo=5,Xo=6,Yo=7,jc=0,Tu=1,Eu=2,Zn=0,Kc=1,$c=2,Jc=3,Oa=4,Zc=5,Qc=6,eh=7,_l="attached",wu="detached",th=300,Hi=301,Vi=302,qo=303,jo=304,Fr=306,xn=1e3,$n=1001,Cr=1002,Vt=1003,nh=1004,_s=1005,Ht=1006,yr=1007,fn=1008,Bn=1009,ih=1010,sh=1011,ws=1012,Ba=1013,fi=1014,pn=1015,yn=1016,Fa=1017,ka=1018,As=1020,rh=35902,oh=1021,ah=1022,tn=1023,lh=1024,ch=1025,Rs=1026,Cs=1027,Ga=1028,za=1029,hh=1030,Ha=1031,Va=1033,xr=33776,Mr=33777,Sr=33778,br=33779,Ko=35840,$o=35841,Jo=35842,Zo=35843,Qo=36196,ea=37492,ta=37496,na=37808,ia=37809,sa=37810,ra=37811,oa=37812,aa=37813,la=37814,ca=37815,ha=37816,ua=37817,da=37818,fa=37819,pa=37820,ma=37821,Tr=36492,ga=36494,_a=36495,uh=36283,va=36284,ya=36285,xa=36286,Ps=2300,Ls=2301,qr=2302,vl=2400,yl=2401,xl=2402,Au=2500,Ru=0,dh=1,Ma=2,Cu=3200,Pu=3201,fh=0,Lu=1,un="",ot="srgb",Ot="srgb-linear",Pr="linear",it="srgb",gi=7680,Ml=519,Iu=512,Du=513,Nu=514,ph=515,Uu=516,Ou=517,Bu=518,Fu=519,Sa=35044,ku=35048,Sl="300 es",Dn=2e3,Lr=2001;class $i{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}}const Dt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let bl=1234567;const xs=Math.PI/180,Wi=180/Math.PI;function mn(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dt[r&255]+Dt[r>>8&255]+Dt[r>>16&255]+Dt[r>>24&255]+"-"+Dt[e&255]+Dt[e>>8&255]+"-"+Dt[e>>16&15|64]+Dt[e>>24&255]+"-"+Dt[t&63|128]+Dt[t>>8&255]+"-"+Dt[t>>16&255]+Dt[t>>24&255]+Dt[n&255]+Dt[n>>8&255]+Dt[n>>16&255]+Dt[n>>24&255]).toLowerCase()}function ke(r,e,t){return Math.max(e,Math.min(t,r))}function Wa(r,e){return(r%e+e)%e}function Gu(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function zu(r,e,t){return r!==e?(t-r)/(e-r):0}function Ms(r,e,t){return(1-t)*r+t*e}function Hu(r,e,t,n){return Ms(r,e,1-Math.exp(-t*n))}function Vu(r,e=1){return e-Math.abs(Wa(r,e*2)-e)}function Wu(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function Xu(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function Yu(r,e){return r+Math.floor(Math.random()*(e-r+1))}function qu(r,e){return r+Math.random()*(e-r)}function ju(r){return r*(.5-Math.random())}function Ku(r){r!==void 0&&(bl=r);let e=bl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function $u(r){return r*xs}function Ju(r){return r*Wi}function Zu(r){return(r&r-1)===0&&r!==0}function Qu(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function ed(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function td(r,e,t,n,i){const s=Math.cos,o=Math.sin,l=s(t/2),a=o(t/2),c=s((e+n)/2),u=o((e+n)/2),h=s((e-n)/2),d=o((e-n)/2),f=s((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":r.set(l*u,a*h,a*d,l*c);break;case"YZY":r.set(a*d,l*u,a*h,l*c);break;case"ZXZ":r.set(a*h,a*d,l*u,l*c);break;case"XZX":r.set(l*u,a*m,a*f,l*c);break;case"YXY":r.set(a*f,l*u,a*m,l*c);break;case"ZYZ":r.set(a*m,a*f,l*u,l*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function dn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function st(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const nd={DEG2RAD:xs,RAD2DEG:Wi,generateUUID:mn,clamp:ke,euclideanModulo:Wa,mapLinear:Gu,inverseLerp:zu,lerp:Ms,damp:Hu,pingpong:Vu,smoothstep:Wu,smootherstep:Xu,randInt:Yu,randFloat:qu,randFloatSpread:ju,seededRandom:Ku,degToRad:$u,radToDeg:Ju,isPowerOfTwo:Zu,ceilPowerOfTwo:Qu,floorPowerOfTwo:ed,setQuaternionFromProperEuler:td,normalize:st,denormalize:dn};class se{constructor(e=0,t=0){se.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ke(this.x,e.x,t.x),this.y=ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ke(this.x,e,t),this.y=ke(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ue{constructor(e,t,n,i,s,o,l,a,c){Ue.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,l,a,c)}set(e,t,n,i,s,o,l,a,c){const u=this.elements;return u[0]=e,u[1]=i,u[2]=l,u[3]=t,u[4]=s,u[5]=a,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,o=n[0],l=n[3],a=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],m=n[8],_=i[0],g=i[3],p=i[6],x=i[1],y=i[4],v=i[7],A=i[2],T=i[5],w=i[8];return s[0]=o*_+l*x+a*A,s[3]=o*g+l*y+a*T,s[6]=o*p+l*v+a*w,s[1]=c*_+u*x+h*A,s[4]=c*g+u*y+h*T,s[7]=c*p+u*v+h*w,s[2]=d*_+f*x+m*A,s[5]=d*g+f*y+m*T,s[8]=d*p+f*v+m*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],l=e[5],a=e[6],c=e[7],u=e[8];return t*o*u-t*l*c-n*s*u+n*l*a+i*s*c-i*o*a}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],l=e[5],a=e[6],c=e[7],u=e[8],h=u*o-l*c,d=l*a-u*s,f=c*s-o*a,m=t*h+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return e[0]=h*_,e[1]=(i*c-u*n)*_,e[2]=(l*n-i*o)*_,e[3]=d*_,e[4]=(u*t-i*a)*_,e[5]=(i*s-l*t)*_,e[6]=f*_,e[7]=(n*a-c*t)*_,e[8]=(o*t-n*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,l){const a=Math.cos(s),c=Math.sin(s);return this.set(n*a,n*c,-n*(a*o+c*l)+o+e,-i*c,i*a,-i*(-c*o+a*l)+l+t,0,0,1),this}scale(e,t){return this.premultiply(jr.makeScale(e,t)),this}rotate(e){return this.premultiply(jr.makeRotation(-e)),this}translate(e,t){return this.premultiply(jr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const jr=new Ue;function mh(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Is(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function id(){const r=Is("canvas");return r.style.display="block",r}const Tl={};function Er(r){r in Tl||(Tl[r]=!0,console.warn(r))}function sd(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function rd(r){const e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function od(r){const e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const El=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wl=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ad(){const r={enabled:!0,workingColorSpace:Ot,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===it&&(i.r=Un(i.r),i.g=Un(i.g),i.b=Un(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===it&&(i.r=ki(i.r),i.g=ki(i.g),i.b=ki(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===un?Pr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Ot]:{primaries:e,whitePoint:n,transfer:Pr,toXYZ:El,fromXYZ:wl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ot},outputColorSpaceConfig:{drawingBufferColorSpace:ot}},[ot]:{primaries:e,whitePoint:n,transfer:it,toXYZ:El,fromXYZ:wl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ot}}}),r}const ze=ad();function Un(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ki(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let _i;class ld{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_i===void 0&&(_i=Is("canvas")),_i.width=e.width,_i.height=e.height;const i=_i.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=_i}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Is("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Un(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Un(t[n]/255)*255):t[n]=Un(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let cd=0;class Xa{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=mn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,l=i.length;o<l;o++)i[o].isDataTexture?s.push(Kr(i[o].image)):s.push(Kr(i[o]))}else s=Kr(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function Kr(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?ld.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let hd=0;class Tt extends $i{constructor(e=Tt.DEFAULT_IMAGE,t=Tt.DEFAULT_MAPPING,n=$n,i=$n,s=Ht,o=fn,l=tn,a=Bn,c=Tt.DEFAULT_ANISOTROPY,u=un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=mn(),this.name="",this.source=new Xa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==th)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xn:e.x=e.x-Math.floor(e.x);break;case $n:e.x=e.x<0?0:1;break;case Cr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xn:e.y=e.y-Math.floor(e.y);break;case $n:e.y=e.y<0?0:1;break;case Cr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Tt.DEFAULT_IMAGE=null;Tt.DEFAULT_MAPPING=th;Tt.DEFAULT_ANISOTROPY=1;class Ze{constructor(e=0,t=0,n=0,i=1){Ze.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const a=e.elements,c=a[0],u=a[4],h=a[8],d=a[1],f=a[5],m=a[9],_=a[2],g=a[6],p=a[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,v=(f+1)/2,A=(p+1)/2,T=(u+d)/4,w=(h+_)/4,R=(m+g)/4;return y>v&&y>A?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=T/n,s=w/n):v>A?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=T/i,s=R/i):A<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(A),n=w/s,i=R/s),this.set(n,i,s,t),this}let x=Math.sqrt((g-m)*(g-m)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(h-_)/x,this.z=(d-u)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ke(this.x,e.x,t.x),this.y=ke(this.y,e.y,t.y),this.z=ke(this.z,e.z,t.z),this.w=ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ke(this.x,e,t),this.y=ke(this.y,e,t),this.z=ke(this.z,e,t),this.w=ke(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ud extends $i{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ze(0,0,e,t),this.scissorTest=!1,this.viewport=new Ze(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ht,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Tt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let l=0;l<o;l++)this.textures[l]=s.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new Xa(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class nn extends ud{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class gh extends Tt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class dd extends Tt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Fn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,l){let a=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3];const d=s[o+0],f=s[o+1],m=s[o+2],_=s[o+3];if(l===0){e[t+0]=a,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(l===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=_;return}if(h!==_||a!==d||c!==f||u!==m){let g=1-l;const p=a*d+c*f+u*m+h*_,x=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const A=Math.sqrt(y),T=Math.atan2(A,p*x);g=Math.sin(g*T)/A,l=Math.sin(l*T)/A}const v=l*x;if(a=a*g+d*v,c=c*g+f*v,u=u*g+m*v,h=h*g+_*v,g===1-l){const A=1/Math.sqrt(a*a+c*c+u*u+h*h);a*=A,c*=A,u*=A,h*=A}}e[t]=a,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,o){const l=n[i],a=n[i+1],c=n[i+2],u=n[i+3],h=s[o],d=s[o+1],f=s[o+2],m=s[o+3];return e[t]=l*m+u*h+a*f-c*d,e[t+1]=a*m+u*d+c*h-l*f,e[t+2]=c*m+u*f+l*d-a*h,e[t+3]=u*m-l*h-a*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,o=e._order,l=Math.cos,a=Math.sin,c=l(n/2),u=l(i/2),h=l(s/2),d=a(n/2),f=a(i/2),m=a(s/2);switch(o){case"XYZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"YZX":this._x=d*u*h+c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h-d*f*m;break;case"XZY":this._x=d*u*h-c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],l=t[5],a=t[9],c=t[2],u=t[6],h=t[10],d=n+l+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-a)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>l&&n>h){const f=2*Math.sqrt(1+n-l-h);this._w=(u-a)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(l>h){const f=2*Math.sqrt(1+l-n-h);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(a+u)/f}else{const f=2*Math.sqrt(1+h-n-l);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(a+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ke(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,o=e._w,l=t._x,a=t._y,c=t._z,u=t._w;return this._x=n*u+o*l+i*c-s*a,this._y=i*u+o*a+s*l-n*c,this._z=s*u+o*c+n*a-i*l,this._w=o*u-n*l-i*a-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,s=this._z,o=this._w;let l=o*e._w+n*e._x+i*e._y+s*e._z;if(l<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,l=-l):this.copy(e),l>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const a=1-l*l;if(a<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const c=Math.sqrt(a),u=Math.atan2(c,l),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(e=0,t=0,n=0){P.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Al.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Al.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,l=e.z,a=e.w,c=2*(o*i-l*n),u=2*(l*t-s*i),h=2*(s*n-o*t);return this.x=t+a*c+o*h-l*u,this.y=n+a*u+l*c-s*h,this.z=i+a*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ke(this.x,e.x,t.x),this.y=ke(this.y,e.y,t.y),this.z=ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ke(this.x,e,t),this.y=ke(this.y,e,t),this.z=ke(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,o=t.x,l=t.y,a=t.z;return this.x=i*a-s*l,this.y=s*o-n*a,this.z=n*l-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $r.copy(this).projectOnVector(e),this.sub($r)}reflect(e){return this.sub($r.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const $r=new P,Al=new Fn;class Sn{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(an.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(an.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=an.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,l=s.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,an):an.fromBufferAttribute(s,o),an.applyMatrix4(e.matrixWorld),this.expandByPoint(an);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ks.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ks.copy(n.boundingBox)),ks.applyMatrix4(e.matrixWorld),this.union(ks)}const i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,an),an.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ss),Gs.subVectors(this.max,ss),vi.subVectors(e.a,ss),yi.subVectors(e.b,ss),xi.subVectors(e.c,ss),Gn.subVectors(yi,vi),zn.subVectors(xi,yi),ti.subVectors(vi,xi);let t=[0,-Gn.z,Gn.y,0,-zn.z,zn.y,0,-ti.z,ti.y,Gn.z,0,-Gn.x,zn.z,0,-zn.x,ti.z,0,-ti.x,-Gn.y,Gn.x,0,-zn.y,zn.x,0,-ti.y,ti.x,0];return!Jr(t,vi,yi,xi,Gs)||(t=[1,0,0,0,1,0,0,0,1],!Jr(t,vi,yi,xi,Gs))?!1:(zs.crossVectors(Gn,zn),t=[zs.x,zs.y,zs.z],Jr(t,vi,yi,xi,Gs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,an).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(an).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(En),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const En=[new P,new P,new P,new P,new P,new P,new P,new P],an=new P,ks=new Sn,vi=new P,yi=new P,xi=new P,Gn=new P,zn=new P,ti=new P,ss=new P,Gs=new P,zs=new P,ni=new P;function Jr(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){ni.fromArray(r,s);const l=i.x*Math.abs(ni.x)+i.y*Math.abs(ni.y)+i.z*Math.abs(ni.z),a=e.dot(ni),c=t.dot(ni),u=n.dot(ni);if(Math.max(-Math.max(a,c,u),Math.min(a,c,u))>l)return!1}return!0}const fd=new Sn,rs=new P,Zr=new P;class bn{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):fd.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rs.subVectors(e,this.center);const t=rs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(rs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rs.copy(e.center).add(Zr)),this.expandByPoint(rs.copy(e.center).sub(Zr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const wn=new P,Qr=new P,Hs=new P,Hn=new P,eo=new P,Vs=new P,to=new P;class kr{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wn.copy(this.origin).addScaledVector(this.direction,t),wn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Qr.copy(e).add(t).multiplyScalar(.5),Hs.copy(t).sub(e).normalize(),Hn.copy(this.origin).sub(Qr);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Hs),l=Hn.dot(this.direction),a=-Hn.dot(Hs),c=Hn.lengthSq(),u=Math.abs(1-o*o);let h,d,f,m;if(u>0)if(h=o*a-l,d=o*l-a,m=s*u,h>=0)if(d>=-m)if(d<=m){const _=1/u;h*=_,d*=_,f=h*(h+o*d+2*l)+d*(o*h+d+2*a)+c}else d=s,h=Math.max(0,-(o*d+l)),f=-h*h+d*(d+2*a)+c;else d=-s,h=Math.max(0,-(o*d+l)),f=-h*h+d*(d+2*a)+c;else d<=-m?(h=Math.max(0,-(-o*s+l)),d=h>0?-s:Math.min(Math.max(-s,-a),s),f=-h*h+d*(d+2*a)+c):d<=m?(h=0,d=Math.min(Math.max(-s,-a),s),f=d*(d+2*a)+c):(h=Math.max(0,-(o*s+l)),d=h>0?s:Math.min(Math.max(-s,-a),s),f=-h*h+d*(d+2*a)+c);else d=o>0?-s:s,h=Math.max(0,-(o*d+l)),f=-h*h+d*(d+2*a)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Qr).addScaledVector(Hs,d),f}intersectSphere(e,t){wn.subVectors(e.center,this.origin);const n=wn.dot(this.direction),i=wn.dot(wn)-n*n,s=e.radius*e.radius;if(i>s)return null;const o=Math.sqrt(s-i),l=n-o,a=n+o;return a<0?null:l<0?this.at(a,t):this.at(l,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,l,a;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),h>=0?(l=(e.min.z-d.z)*h,a=(e.max.z-d.z)*h):(l=(e.max.z-d.z)*h,a=(e.min.z-d.z)*h),n>a||l>i)||((l>n||n!==n)&&(n=l),(a<i||i!==i)&&(i=a),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,wn)!==null}intersectTriangle(e,t,n,i,s){eo.subVectors(t,e),Vs.subVectors(n,e),to.crossVectors(eo,Vs);let o=this.direction.dot(to),l;if(o>0){if(i)return null;l=1}else if(o<0)l=-1,o=-o;else return null;Hn.subVectors(this.origin,e);const a=l*this.direction.dot(Vs.crossVectors(Hn,Vs));if(a<0)return null;const c=l*this.direction.dot(eo.cross(Hn));if(c<0||a+c>o)return null;const u=-l*Hn.dot(to);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class De{constructor(e,t,n,i,s,o,l,a,c,u,h,d,f,m,_,g){De.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,l,a,c,u,h,d,f,m,_,g)}set(e,t,n,i,s,o,l,a,c,u,h,d,f,m,_,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=l,p[13]=a,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new De().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Mi.setFromMatrixColumn(e,0).length(),s=1/Mi.setFromMatrixColumn(e,1).length(),o=1/Mi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),l=Math.sin(n),a=Math.cos(i),c=Math.sin(i),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const d=o*u,f=o*h,m=l*u,_=l*h;t[0]=a*u,t[4]=-a*h,t[8]=c,t[1]=f+m*c,t[5]=d-_*c,t[9]=-l*a,t[2]=_-d*c,t[6]=m+f*c,t[10]=o*a}else if(e.order==="YXZ"){const d=a*u,f=a*h,m=c*u,_=c*h;t[0]=d+_*l,t[4]=m*l-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-l,t[2]=f*l-m,t[6]=_+d*l,t[10]=o*a}else if(e.order==="ZXY"){const d=a*u,f=a*h,m=c*u,_=c*h;t[0]=d-_*l,t[4]=-o*h,t[8]=m+f*l,t[1]=f+m*l,t[5]=o*u,t[9]=_-d*l,t[2]=-o*c,t[6]=l,t[10]=o*a}else if(e.order==="ZYX"){const d=o*u,f=o*h,m=l*u,_=l*h;t[0]=a*u,t[4]=m*c-f,t[8]=d*c+_,t[1]=a*h,t[5]=_*c+d,t[9]=f*c-m,t[2]=-c,t[6]=l*a,t[10]=o*a}else if(e.order==="YZX"){const d=o*a,f=o*c,m=l*a,_=l*c;t[0]=a*u,t[4]=_-d*h,t[8]=m*h+f,t[1]=h,t[5]=o*u,t[9]=-l*u,t[2]=-c*u,t[6]=f*h+m,t[10]=d-_*h}else if(e.order==="XZY"){const d=o*a,f=o*c,m=l*a,_=l*c;t[0]=a*u,t[4]=-h,t[8]=c*u,t[1]=d*h+_,t[5]=o*u,t[9]=f*h-m,t[2]=m*h-f,t[6]=l*u,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pd,e,md)}lookAt(e,t,n){const i=this.elements;return Yt.subVectors(e,t),Yt.lengthSq()===0&&(Yt.z=1),Yt.normalize(),Vn.crossVectors(n,Yt),Vn.lengthSq()===0&&(Math.abs(n.z)===1?Yt.x+=1e-4:Yt.z+=1e-4,Yt.normalize(),Vn.crossVectors(n,Yt)),Vn.normalize(),Ws.crossVectors(Yt,Vn),i[0]=Vn.x,i[4]=Ws.x,i[8]=Yt.x,i[1]=Vn.y,i[5]=Ws.y,i[9]=Yt.y,i[2]=Vn.z,i[6]=Ws.z,i[10]=Yt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,o=n[0],l=n[4],a=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],m=n[2],_=n[6],g=n[10],p=n[14],x=n[3],y=n[7],v=n[11],A=n[15],T=i[0],w=i[4],R=i[8],S=i[12],M=i[1],L=i[5],O=i[9],B=i[13],V=i[2],q=i[6],W=i[10],$=i[14],z=i[3],ie=i[7],oe=i[11],Me=i[15];return s[0]=o*T+l*M+a*V+c*z,s[4]=o*w+l*L+a*q+c*ie,s[8]=o*R+l*O+a*W+c*oe,s[12]=o*S+l*B+a*$+c*Me,s[1]=u*T+h*M+d*V+f*z,s[5]=u*w+h*L+d*q+f*ie,s[9]=u*R+h*O+d*W+f*oe,s[13]=u*S+h*B+d*$+f*Me,s[2]=m*T+_*M+g*V+p*z,s[6]=m*w+_*L+g*q+p*ie,s[10]=m*R+_*O+g*W+p*oe,s[14]=m*S+_*B+g*$+p*Me,s[3]=x*T+y*M+v*V+A*z,s[7]=x*w+y*L+v*q+A*ie,s[11]=x*R+y*O+v*W+A*oe,s[15]=x*S+y*B+v*$+A*Me,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],l=e[5],a=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],m=e[3],_=e[7],g=e[11],p=e[15];return m*(+s*a*h-i*c*h-s*l*d+n*c*d+i*l*f-n*a*f)+_*(+t*a*f-t*c*d+s*o*d-i*o*f+i*c*u-s*a*u)+g*(+t*c*h-t*l*f-s*o*h+n*o*f+s*l*u-n*c*u)+p*(-i*l*u-t*a*h+t*l*d+i*o*h-n*o*d+n*a*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],l=e[5],a=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],m=e[12],_=e[13],g=e[14],p=e[15],x=h*g*c-_*d*c+_*a*f-l*g*f-h*a*p+l*d*p,y=m*d*c-u*g*c-m*a*f+o*g*f+u*a*p-o*d*p,v=u*_*c-m*h*c+m*l*f-o*_*f-u*l*p+o*h*p,A=m*h*a-u*_*a-m*l*d+o*_*d+u*l*g-o*h*g,T=t*x+n*y+i*v+s*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/T;return e[0]=x*w,e[1]=(_*d*s-h*g*s-_*i*f+n*g*f+h*i*p-n*d*p)*w,e[2]=(l*g*s-_*a*s+_*i*c-n*g*c-l*i*p+n*a*p)*w,e[3]=(h*a*s-l*d*s-h*i*c+n*d*c+l*i*f-n*a*f)*w,e[4]=y*w,e[5]=(u*g*s-m*d*s+m*i*f-t*g*f-u*i*p+t*d*p)*w,e[6]=(m*a*s-o*g*s-m*i*c+t*g*c+o*i*p-t*a*p)*w,e[7]=(o*d*s-u*a*s+u*i*c-t*d*c-o*i*f+t*a*f)*w,e[8]=v*w,e[9]=(m*h*s-u*_*s-m*n*f+t*_*f+u*n*p-t*h*p)*w,e[10]=(o*_*s-m*l*s+m*n*c-t*_*c-o*n*p+t*l*p)*w,e[11]=(u*l*s-o*h*s-u*n*c+t*h*c+o*n*f-t*l*f)*w,e[12]=A*w,e[13]=(u*_*i-m*h*i+m*n*d-t*_*d-u*n*g+t*h*g)*w,e[14]=(m*l*i-o*_*i-m*n*a+t*_*a+o*n*g-t*l*g)*w,e[15]=(o*h*i-u*l*i+u*n*a-t*h*a-o*n*d+t*l*d)*w,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,l=e.y,a=e.z,c=s*o,u=s*l;return this.set(c*o+n,c*l-i*a,c*a+i*l,0,c*l+i*a,u*l+n,u*a-i*o,0,c*a-i*l,u*a+i*o,s*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,o=t._y,l=t._z,a=t._w,c=s+s,u=o+o,h=l+l,d=s*c,f=s*u,m=s*h,_=o*u,g=o*h,p=l*h,x=a*c,y=a*u,v=a*h,A=n.x,T=n.y,w=n.z;return i[0]=(1-(_+p))*A,i[1]=(f+v)*A,i[2]=(m-y)*A,i[3]=0,i[4]=(f-v)*T,i[5]=(1-(d+p))*T,i[6]=(g+x)*T,i[7]=0,i[8]=(m+y)*w,i[9]=(g-x)*w,i[10]=(1-(d+_))*w,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let s=Mi.set(i[0],i[1],i[2]).length();const o=Mi.set(i[4],i[5],i[6]).length(),l=Mi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],ln.copy(this);const c=1/s,u=1/o,h=1/l;return ln.elements[0]*=c,ln.elements[1]*=c,ln.elements[2]*=c,ln.elements[4]*=u,ln.elements[5]*=u,ln.elements[6]*=u,ln.elements[8]*=h,ln.elements[9]*=h,ln.elements[10]*=h,t.setFromRotationMatrix(ln),n.x=s,n.y=o,n.z=l,this}makePerspective(e,t,n,i,s,o,l=Dn){const a=this.elements,c=2*s/(t-e),u=2*s/(n-i),h=(t+e)/(t-e),d=(n+i)/(n-i);let f,m;if(l===Dn)f=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(l===Lr)f=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return a[0]=c,a[4]=0,a[8]=h,a[12]=0,a[1]=0,a[5]=u,a[9]=d,a[13]=0,a[2]=0,a[6]=0,a[10]=f,a[14]=m,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(e,t,n,i,s,o,l=Dn){const a=this.elements,c=1/(t-e),u=1/(n-i),h=1/(o-s),d=(t+e)*c,f=(n+i)*u;let m,_;if(l===Dn)m=(o+s)*h,_=-2*h;else if(l===Lr)m=s*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return a[0]=2*c,a[4]=0,a[8]=0,a[12]=-d,a[1]=0,a[5]=2*u,a[9]=0,a[13]=-f,a[2]=0,a[6]=0,a[10]=_,a[14]=-m,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Mi=new P,ln=new De,pd=new P(0,0,0),md=new P(1,1,1),Vn=new P,Ws=new P,Yt=new P,Rl=new De,Cl=new Fn;class Mn{constructor(e=0,t=0,n=0,i=Mn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],o=i[4],l=i[8],a=i[1],c=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,s));break;case"ZYX":this._y=Math.asin(-ke(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(a,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Rl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cl.setFromEuler(this),this.setFromQuaternion(Cl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Mn.DEFAULT_ORDER="XYZ";class _h{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let gd=0;const Pl=new P,Si=new Fn,An=new De,Xs=new P,os=new P,_d=new P,vd=new Fn,Ll=new P(1,0,0),Il=new P(0,1,0),Dl=new P(0,0,1),Nl={type:"added"},yd={type:"removed"},bi={type:"childadded",child:null},no={type:"childremoved",child:null};class ct extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ct.DEFAULT_UP.clone();const e=new P,t=new Mn,n=new Fn,i=new P(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new De},normalMatrix:{value:new Ue}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=ct.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _h,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Si.setFromAxisAngle(e,t),this.quaternion.multiply(Si),this}rotateOnWorldAxis(e,t){return Si.setFromAxisAngle(e,t),this.quaternion.premultiply(Si),this}rotateX(e){return this.rotateOnAxis(Ll,e)}rotateY(e){return this.rotateOnAxis(Il,e)}rotateZ(e){return this.rotateOnAxis(Dl,e)}translateOnAxis(e,t){return Pl.copy(e).applyQuaternion(this.quaternion),this.position.add(Pl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ll,e)}translateY(e){return this.translateOnAxis(Il,e)}translateZ(e){return this.translateOnAxis(Dl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Xs.copy(e):Xs.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(os,Xs,this.up):An.lookAt(Xs,os,this.up),this.quaternion.setFromRotationMatrix(An),i&&(An.extractRotation(i.matrixWorld),Si.setFromRotationMatrix(An),this.quaternion.premultiply(Si.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nl),bi.child=e,this.dispatchEvent(bi),bi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(yd),no.child=e,this.dispatchEvent(no),no.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),An.multiply(e.parent.matrixWorld)),e.applyMatrix4(An),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nl),bi.child=e,this.dispatchEvent(bi),bi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,e,_d),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,vd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(l=>({boxInitialized:l.boxInitialized,boxMin:l.box.min.toArray(),boxMax:l.box.max.toArray(),sphereInitialized:l.sphereInitialized,sphereRadius:l.sphere.radius,sphereCenter:l.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const a=l.shapes;if(Array.isArray(a))for(let c=0,u=a.length;c<u;c++){const h=a[c];s(e.shapes,h)}else s(e.shapes,a)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(s(e.materials,this.material[a]));i.material=l}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let l=0;l<this.children.length;l++)i.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let l=0;l<this.animations.length;l++){const a=this.animations[l];i.animations.push(s(e.animations,a))}}if(t){const l=o(e.geometries),a=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);l.length>0&&(n.geometries=l),a.length>0&&(n.materials=a),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(l){const a=[];for(const c in l){const u=l[c];delete u.metadata,a.push(u)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}ct.DEFAULT_UP=new P(0,1,0);ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const cn=new P,Rn=new P,io=new P,Cn=new P,Ti=new P,Ei=new P,Ul=new P,so=new P,ro=new P,oo=new P,ao=new Ze,lo=new Ze,co=new Ze;class en{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),cn.subVectors(e,t),i.cross(cn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){cn.subVectors(i,t),Rn.subVectors(n,t),io.subVectors(e,t);const o=cn.dot(cn),l=cn.dot(Rn),a=cn.dot(io),c=Rn.dot(Rn),u=Rn.dot(io),h=o*c-l*l;if(h===0)return s.set(0,0,0),null;const d=1/h,f=(c*a-l*u)*d,m=(o*u-l*a)*d;return s.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Cn)===null?!1:Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getInterpolation(e,t,n,i,s,o,l,a){return this.getBarycoord(e,t,n,i,Cn)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(s,Cn.x),a.addScaledVector(o,Cn.y),a.addScaledVector(l,Cn.z),a)}static getInterpolatedAttribute(e,t,n,i,s,o){return ao.setScalar(0),lo.setScalar(0),co.setScalar(0),ao.fromBufferAttribute(e,t),lo.fromBufferAttribute(e,n),co.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(ao,s.x),o.addScaledVector(lo,s.y),o.addScaledVector(co,s.z),o}static isFrontFacing(e,t,n,i){return cn.subVectors(n,t),Rn.subVectors(e,t),cn.cross(Rn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return cn.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),cn.cross(Rn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return en.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return en.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return en.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return en.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return en.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let o,l;Ti.subVectors(i,n),Ei.subVectors(s,n),so.subVectors(e,n);const a=Ti.dot(so),c=Ei.dot(so);if(a<=0&&c<=0)return t.copy(n);ro.subVectors(e,i);const u=Ti.dot(ro),h=Ei.dot(ro);if(u>=0&&h<=u)return t.copy(i);const d=a*h-u*c;if(d<=0&&a>=0&&u<=0)return o=a/(a-u),t.copy(n).addScaledVector(Ti,o);oo.subVectors(e,s);const f=Ti.dot(oo),m=Ei.dot(oo);if(m>=0&&f<=m)return t.copy(s);const _=f*c-a*m;if(_<=0&&c>=0&&m<=0)return l=c/(c-m),t.copy(n).addScaledVector(Ei,l);const g=u*m-f*h;if(g<=0&&h-u>=0&&f-m>=0)return Ul.subVectors(s,i),l=(h-u)/(h-u+(f-m)),t.copy(i).addScaledVector(Ul,l);const p=1/(g+_+d);return o=_*p,l=d*p,t.copy(n).addScaledVector(Ti,o).addScaledVector(Ei,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const vh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},Ys={h:0,s:0,l:0};function ho(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class Q{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ze.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,ze.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=ze.workingColorSpace){if(e=Wa(e,1),t=ke(t,0,1),n=ke(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=ho(o,s,e+1/3),this.g=ho(o,s,e),this.b=ho(o,s,e-1/3)}return ze.toWorkingColorSpace(this,i),this}setStyle(e,t=ot){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=i[1],l=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ot){const n=vh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Un(e.r),this.g=Un(e.g),this.b=Un(e.b),this}copyLinearToSRGB(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ot){return ze.fromWorkingColorSpace(Nt.copy(this),e),Math.round(ke(Nt.r*255,0,255))*65536+Math.round(ke(Nt.g*255,0,255))*256+Math.round(ke(Nt.b*255,0,255))}getHexString(e=ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ze.workingColorSpace){ze.fromWorkingColorSpace(Nt.copy(this),t);const n=Nt.r,i=Nt.g,s=Nt.b,o=Math.max(n,i,s),l=Math.min(n,i,s);let a,c;const u=(l+o)/2;if(l===o)a=0,c=0;else{const h=o-l;switch(c=u<=.5?h/(o+l):h/(2-o-l),o){case n:a=(i-s)/h+(i<s?6:0);break;case i:a=(s-n)/h+2;break;case s:a=(n-i)/h+4;break}a/=6}return e.h=a,e.s=c,e.l=u,e}getRGB(e,t=ze.workingColorSpace){return ze.fromWorkingColorSpace(Nt.copy(this),t),e.r=Nt.r,e.g=Nt.g,e.b=Nt.b,e}getStyle(e=ot){ze.fromWorkingColorSpace(Nt.copy(this),e);const t=Nt.r,n=Nt.g,i=Nt.b;return e!==ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Wn),this.setHSL(Wn.h+e,Wn.s+t,Wn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Wn),e.getHSL(Ys);const n=Ms(Wn.h,Ys.h,t),i=Ms(Wn.s,Ys.s,t),s=Ms(Wn.l,Ys.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Nt=new Q;Q.NAMES=vh;let xd=0;class gn extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=mn(),this.name="",this.type="Material",this.blending=Fi,this.side=On,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fo,this.blendDst=ko,this.blendEquation=hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Q(0,0,0),this.blendAlpha=0,this.depthFunc=zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ml,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gi,this.stencilZFail=gi,this.stencilZPass=gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Fi&&(n.blending=this.blending),this.side!==On&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fo&&(n.blendSrc=this.blendSrc),this.blendDst!==ko&&(n.blendDst=this.blendDst),this.blendEquation!==hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ml&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==gi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==gi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const l in s){const a=s[l];delete a.metadata,o.push(a)}return o}if(t){const s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Re extends gn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Q(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=jc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const vt=new P,qs=new se;let Md=0;class xt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Md++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Sa,this.updateRanges=[],this.gpuType=pn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qs.fromBufferAttribute(this,t),qs.applyMatrix3(e),this.setXY(t,qs.x,qs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix3(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix4(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyNormalMatrix(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.transformDirection(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=dn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=st(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=dn(t,this.array)),t}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=dn(t,this.array)),t}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=dn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=dn(t,this.array)),t}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array),s=st(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Sa&&(e.usage=this.usage),e}}class yh extends xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class xh extends xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class je extends xt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Sd=0;const Zt=new De,uo=new ct,wi=new P,qt=new Sn,as=new Sn,At=new P;class dt extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=mn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mh(e)?xh:yh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Ue().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Zt.makeRotationFromQuaternion(e),this.applyMatrix4(Zt),this}rotateX(e){return Zt.makeRotationX(e),this.applyMatrix4(Zt),this}rotateY(e){return Zt.makeRotationY(e),this.applyMatrix4(Zt),this}rotateZ(e){return Zt.makeRotationZ(e),this.applyMatrix4(Zt),this}translate(e,t,n){return Zt.makeTranslation(e,t,n),this.applyMatrix4(Zt),this}scale(e,t,n){return Zt.makeScale(e,t,n),this.applyMatrix4(Zt),this}lookAt(e){return uo.lookAt(e),uo.updateMatrix(),this.applyMatrix4(uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wi).negate(),this.translate(wi.x,wi.y,wi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,s=e.length;i<s;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new je(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];qt.setFromBufferAttribute(s),this.morphTargetsRelative?(At.addVectors(this.boundingBox.min,qt.min),this.boundingBox.expandByPoint(At),At.addVectors(this.boundingBox.max,qt.max),this.boundingBox.expandByPoint(At)):(this.boundingBox.expandByPoint(qt.min),this.boundingBox.expandByPoint(qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){const n=this.boundingSphere.center;if(qt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const l=t[s];as.setFromBufferAttribute(l),this.morphTargetsRelative?(At.addVectors(qt.min,as.min),qt.expandByPoint(At),At.addVectors(qt.max,as.max),qt.expandByPoint(At)):(qt.expandByPoint(as.min),qt.expandByPoint(as.max))}qt.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)At.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(At));if(t)for(let s=0,o=t.length;s<o;s++){const l=t[s],a=this.morphTargetsRelative;for(let c=0,u=l.count;c<u;c++)At.fromBufferAttribute(l,c),a&&(wi.fromBufferAttribute(e,c),At.add(wi)),i=Math.max(i,n.distanceToSquared(At))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),l=[],a=[];for(let R=0;R<n.count;R++)l[R]=new P,a[R]=new P;const c=new P,u=new P,h=new P,d=new se,f=new se,m=new se,_=new P,g=new P;function p(R,S,M){c.fromBufferAttribute(n,R),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,M),d.fromBufferAttribute(s,R),f.fromBufferAttribute(s,S),m.fromBufferAttribute(s,M),u.sub(c),h.sub(c),f.sub(d),m.sub(d);const L=1/(f.x*m.y-m.x*f.y);isFinite(L)&&(_.copy(u).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(L),g.copy(h).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(L),l[R].add(_),l[S].add(_),l[M].add(_),a[R].add(g),a[S].add(g),a[M].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let R=0,S=x.length;R<S;++R){const M=x[R],L=M.start,O=M.count;for(let B=L,V=L+O;B<V;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const y=new P,v=new P,A=new P,T=new P;function w(R){A.fromBufferAttribute(i,R),T.copy(A);const S=l[R];y.copy(S),y.sub(A.multiplyScalar(A.dot(S))).normalize(),v.crossVectors(T,S);const L=v.dot(a[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,L)}for(let R=0,S=x.length;R<S;++R){const M=x[R],L=M.start,O=M.count;for(let B=L,V=L+O;B<V;B+=3)w(e.getX(B+0)),w(e.getX(B+1)),w(e.getX(B+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new P,s=new P,o=new P,l=new P,a=new P,c=new P,u=new P,h=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){const m=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),u.subVectors(o,s),h.subVectors(i,s),u.cross(h),l.fromBufferAttribute(n,m),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),l.add(u),a.add(u),c.add(u),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),h.subVectors(i,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)At.fromBufferAttribute(e,t),At.normalize(),e.setXYZ(t,At.x,At.y,At.z)}toNonIndexed(){function e(l,a){const c=l.array,u=l.itemSize,h=l.normalized,d=new c.constructor(a.length*u);let f=0,m=0;for(let _=0,g=a.length;_<g;_++){l.isInterleavedBufferAttribute?f=a[_]*l.data.stride+l.offset:f=a[_]*u;for(let p=0;p<u;p++)d[m++]=c[f++]}return new xt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new dt,n=this.index.array,i=this.attributes;for(const l in i){const a=i[l],c=e(a,n);t.setAttribute(l,c)}const s=this.morphAttributes;for(const l in s){const a=[],c=s[l];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=e(d,n);a.push(f)}t.morphAttributes[l]=a}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let l=0,a=o.length;l<a;l++){const c=o[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const a=this.parameters;for(const c in a)a[c]!==void 0&&(e[c]=a[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const a in n){const c=n[a];e.data.attributes[a]=c.toJSON(e.data)}const i={};let s=!1;for(const a in this.morphAttributes){const c=this.morphAttributes[a],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(i[a]=u,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere={center:l.center.toArray(),radius:l.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ol=new De,ii=new kr,js=new bn,Bl=new P,Ks=new P,$s=new P,Js=new P,fo=new P,Zs=new P,Fl=new P,Qs=new P;class ne extends ct{constructor(e=new dt,t=new Re){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const l=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const l=this.morphTargetInfluences;if(s&&l){Zs.set(0,0,0);for(let a=0,c=s.length;a<c;a++){const u=l[a],h=s[a];u!==0&&(fo.fromBufferAttribute(h,e),o?Zs.addScaledVector(fo,u):Zs.addScaledVector(fo.sub(t),u))}t.add(Zs)}return t}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),js.copy(n.boundingSphere),js.applyMatrix4(s),ii.copy(e.ray).recast(e.near),!(js.containsPoint(ii.origin)===!1&&(ii.intersectSphere(js,Bl)===null||ii.origin.distanceToSquared(Bl)>(e.far-e.near)**2))&&(Ol.copy(s).invert(),ii.copy(e.ray).applyMatrix4(Ol),!(n.boundingBox!==null&&ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ii)))}_computeIntersections(e,t,n){let i;const s=this.geometry,o=this.material,l=s.index,a=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(l!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){const g=d[m],p=o[g.materialIndex],x=Math.max(g.start,f.start),y=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=x,A=y;v<A;v+=3){const T=l.getX(v),w=l.getX(v+1),R=l.getX(v+2);i=er(this,p,e,n,c,u,h,T,w,R),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const x=l.getX(g),y=l.getX(g+1),v=l.getX(g+2);i=er(this,o,e,n,c,u,h,x,y,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(a!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){const g=d[m],p=o[g.materialIndex],x=Math.max(g.start,f.start),y=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=x,A=y;v<A;v+=3){const T=v,w=v+1,R=v+2;i=er(this,p,e,n,c,u,h,T,w,R),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const x=g,y=g+1,v=g+2;i=er(this,o,e,n,c,u,h,x,y,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function bd(r,e,t,n,i,s,o,l){let a;if(e.side===Ut?a=n.intersectTriangle(o,s,i,!0,l):a=n.intersectTriangle(i,s,o,e.side===On,l),a===null)return null;Qs.copy(l),Qs.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(Qs);return c<t.near||c>t.far?null:{distance:c,point:Qs.clone(),object:r}}function er(r,e,t,n,i,s,o,l,a,c){r.getVertexPosition(l,Ks),r.getVertexPosition(a,$s),r.getVertexPosition(c,Js);const u=bd(r,e,t,n,Ks,$s,Js,Fl);if(u){const h=new P;en.getBarycoord(Fl,Ks,$s,Js,h),i&&(u.uv=en.getInterpolatedAttribute(i,l,a,c,h,new se)),s&&(u.uv1=en.getInterpolatedAttribute(s,l,a,c,h,new se)),o&&(u.normal=en.getInterpolatedAttribute(o,l,a,c,h,new P),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a:l,b:a,c,normal:new P,materialIndex:0};en.getNormal(Ks,$s,Js,d.normal),u.face=d,u.barycoord=h}return u}class St extends dt{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const l=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const a=[],c=[],u=[],h=[];let d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,s,0),m("z","y","x",1,-1,n,t,-e,o,s,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(a),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(u,3)),this.setAttribute("uv",new je(h,2));function m(_,g,p,x,y,v,A,T,w,R,S){const M=v/w,L=A/R,O=v/2,B=A/2,V=T/2,q=w+1,W=R+1;let $=0,z=0;const ie=new P;for(let oe=0;oe<W;oe++){const Me=oe*L-B;for(let Oe=0;Oe<q;Oe++){const tt=Oe*M-O;ie[_]=tt*x,ie[g]=Me*y,ie[p]=V,c.push(ie.x,ie.y,ie.z),ie[_]=0,ie[g]=0,ie[p]=T>0?1:-1,u.push(ie.x,ie.y,ie.z),h.push(Oe/w),h.push(1-oe/R),$+=1}}for(let oe=0;oe<R;oe++)for(let Me=0;Me<w;Me++){const Oe=d+Me+q*oe,tt=d+Me+q*(oe+1),X=d+(Me+1)+q*(oe+1),te=d+(Me+1)+q*oe;a.push(Oe,tt,te),a.push(tt,X,te),z+=6}l.addGroup(f,z,S),f+=z,d+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new St(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Xi(r){const e={};for(const t in r){e[t]={};for(const n in r[t]){const i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function kt(r){const e={};for(let t=0;t<r.length;t++){const n=Xi(r[t]);for(const i in n)e[i]=n[i]}return e}function Td(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Mh(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ze.workingColorSpace}const Ds={clone:Xi,merge:kt};var Ed=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class bt extends gn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ed,this.fragmentShader=wd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xi(e.uniforms),this.uniformsGroups=Td(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Sh extends ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=Dn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Xn=new P,kl=new se,Gl=new se;class zt extends Sh{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Wi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(xs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wi*2*Math.atan(Math.tan(xs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Xn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xn.x,Xn.y).multiplyScalar(-e/Xn.z),Xn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xn.x,Xn.y).multiplyScalar(-e/Xn.z)}getViewSize(e,t){return this.getViewBounds(e,kl,Gl),t.subVectors(Gl,kl)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(xs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const a=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/a,t-=o.offsetY*n/c,i*=o.width/a,n*=o.height/c}const l=this.filmOffset;l!==0&&(s+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ai=-90,Ri=1;class Ad extends ct{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new zt(Ai,Ri,e,t);i.layers=this.layers,this.add(i);const s=new zt(Ai,Ri,e,t);s.layers=this.layers,this.add(s);const o=new zt(Ai,Ri,e,t);o.layers=this.layers,this.add(o);const l=new zt(Ai,Ri,e,t);l.layers=this.layers,this.add(l);const a=new zt(Ai,Ri,e,t);a.layers=this.layers,this.add(a);const c=new zt(Ai,Ri,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,l,a]=t;for(const c of t)this.remove(c);if(e===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===Lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,l,a,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,l),e.setRenderTarget(n,3,i),e.render(t,a),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class bh extends Tt{constructor(e=[],t=Hi,n,i,s,o,l,a,c,u){super(e,t,n,i,s,o,l,a,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Rd extends nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new bh(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ht}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new St(5,5,5),s=new bt({name:"CubemapFromEquirect",uniforms:Xi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ut,blending:Nn});s.uniforms.tEquirect.value=t;const o=new ne(i,s),l=t.minFilter;return t.minFilter===fn&&(t.minFilter=Ht),new Ad(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}}class Mt extends ct{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Cd={type:"move"};class po{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null;const l=this._targetRay,a=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,n),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1));l!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(l.matrix.fromArray(i.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,i.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(i.linearVelocity)):l.hasLinearVelocity=!1,i.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(i.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Cd)))}return l!==null&&(l.visible=i!==null),a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Mt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Ya{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Q(e),this.density=t}clone(){return new Ya(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Th extends ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Eh{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Sa,this.updateRanges=[],this.version=0,this.uuid=mn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ft=new P;class Ns{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=dn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=st(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=dn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=dn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=dn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=dn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array),s=st(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new xt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ns(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class vs extends gn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Q(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ci;const ls=new P,Pi=new P,Li=new P,Ii=new se,cs=new se,wh=new De,tr=new P,hs=new P,nr=new P,zl=new se,mo=new se,Hl=new se;class ir extends ct{constructor(e=new vs){if(super(),this.isSprite=!0,this.type="Sprite",Ci===void 0){Ci=new dt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Eh(t,5);Ci.setIndex([0,1,2,0,2,3]),Ci.setAttribute("position",new Ns(n,3,0,!1)),Ci.setAttribute("uv",new Ns(n,2,3,!1))}this.geometry=Ci,this.material=e,this.center=new se(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Pi.setFromMatrixScale(this.matrixWorld),wh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Li.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Pi.multiplyScalar(-Li.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const o=this.center;sr(tr.set(-.5,-.5,0),Li,o,Pi,i,s),sr(hs.set(.5,-.5,0),Li,o,Pi,i,s),sr(nr.set(.5,.5,0),Li,o,Pi,i,s),zl.set(0,0),mo.set(1,0),Hl.set(1,1);let l=e.ray.intersectTriangle(tr,hs,nr,!1,ls);if(l===null&&(sr(hs.set(-.5,.5,0),Li,o,Pi,i,s),mo.set(0,1),l=e.ray.intersectTriangle(tr,nr,hs,!1,ls),l===null))return;const a=e.ray.origin.distanceTo(ls);a<e.near||a>e.far||t.push({distance:a,point:ls.clone(),uv:en.getInterpolation(ls,tr,hs,nr,zl,mo,Hl,new se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function sr(r,e,t,n,i,s){Ii.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(cs.x=s*Ii.x-i*Ii.y,cs.y=i*Ii.x+s*Ii.y):cs.copy(Ii),r.copy(e),r.x+=cs.x,r.y+=cs.y,r.applyMatrix4(wh)}const Vl=new P,Wl=new Ze,Xl=new Ze,Pd=new P,Yl=new De,rr=new P,go=new bn,ql=new De,_o=new kr;class Ld extends ne{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=_l,this.bindMatrix=new De,this.bindMatrixInverse=new De,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Sn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,rr),this.boundingBox.expandByPoint(rr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new bn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,rr),this.boundingSphere.expandByPoint(rr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),go.copy(this.boundingSphere),go.applyMatrix4(i),e.ray.intersectsSphere(go)!==!1&&(ql.copy(i).invert(),_o.copy(e.ray).applyMatrix4(ql),!(this.boundingBox!==null&&_o.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,_o)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Ze,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===_l?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===wu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Wl.fromBufferAttribute(i.attributes.skinIndex,e),Xl.fromBufferAttribute(i.attributes.skinWeight,e),Vl.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const o=Xl.getComponent(s);if(o!==0){const l=Wl.getComponent(s);Yl.multiplyMatrices(n.bones[l].matrixWorld,n.boneInverses[l]),t.addScaledVector(Pd.copy(Vl).applyMatrix4(Yl),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Ah extends ct{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Rh extends Tt{constructor(e=null,t=1,n=1,i,s,o,l,a,c=Vt,u=Vt,h,d){super(null,o,l,a,c,u,i,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const jl=new De,Id=new De;class qa{constructor(e=[],t=[]){this.uuid=mn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new De)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new De;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=e.length;s<o;s++){const l=e[s]?e[s].matrixWorld:Id;jl.multiplyMatrices(l,t[s]),jl.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new qa(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Rh(t,e,e,tn,pn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const s=e.bones[n];let o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Ah),this.bones.push(o),this.boneInverses.push(new De().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){const o=t[i];e.bones.push(o.uuid);const l=n[i];e.boneInverses.push(l.toArray())}return e}}class ba extends xt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Di=new De,Kl=new De,or=[],$l=new Sn,Dd=new De,us=new ne,ds=new bn;class Ta extends ne{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ba(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Dd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Sn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Di),$l.copy(e.boundingBox).applyMatrix4(Di),this.boundingBox.union($l)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Di),ds.copy(e.boundingSphere).applyMatrix4(Di),this.boundingSphere.union(ds)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let l=0;l<n.length;l++)n[l]=i[o+l]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(us.geometry=this.geometry,us.material=this.material,us.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ds.copy(this.boundingSphere),ds.applyMatrix4(n),e.ray.intersectsSphere(ds)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Di),Kl.multiplyMatrices(n,Di),us.matrixWorld=Kl,us.raycast(e,or);for(let o=0,l=or.length;o<l;o++){const a=or[o];a.instanceId=s,a.object=this,t.push(a)}or.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ba(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rh(new Float32Array(i*this.count),i,this.count,Ga,pn));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const l=this.geometry.morphTargetsRelative?1:1-o,a=i*e;s[a]=l,s.set(n,a+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const vo=new P,Nd=new P,Ud=new Ue;class li{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=vo.subVectors(n,t).cross(Nd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(vo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Ud.getNormalMatrix(e),i=this.coplanarPoint(vo).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const si=new bn,ar=new P;class ja{constructor(e=new li,t=new li,n=new li,i=new li,s=new li,o=new li){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){const l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(i),l[4].copy(s),l[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Dn){const n=this.planes,i=e.elements,s=i[0],o=i[1],l=i[2],a=i[3],c=i[4],u=i[5],h=i[6],d=i[7],f=i[8],m=i[9],_=i[10],g=i[11],p=i[12],x=i[13],y=i[14],v=i[15];if(n[0].setComponents(a-s,d-c,g-f,v-p).normalize(),n[1].setComponents(a+s,d+c,g+f,v+p).normalize(),n[2].setComponents(a+o,d+u,g+m,v+x).normalize(),n[3].setComponents(a-o,d-u,g-m,v-x).normalize(),n[4].setComponents(a-l,d-h,g-_,v-y).normalize(),t===Dn)n[5].setComponents(a+l,d+h,g+_,v+y).normalize();else if(t===Lr)n[5].setComponents(l,h,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),si.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),si.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(si)}intersectsSprite(e){return si.center.set(0,0,0),si.radius=.7071067811865476,si.applyMatrix4(e.matrixWorld),this.intersectsSphere(si)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(ar.x=i.normal.x>0?e.max.x:e.min.x,ar.y=i.normal.y>0?e.max.y:e.min.y,ar.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ar)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ch extends gn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Q(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ir=new P,Dr=new P,Jl=new De,fs=new kr,lr=new bn,yo=new P,Zl=new P;class Ka extends ct{constructor(e=new dt,t=new Ch){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Ir.fromBufferAttribute(t,i-1),Dr.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Ir.distanceTo(Dr);e.setAttribute("lineDistance",new je(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lr.copy(n.boundingSphere),lr.applyMatrix4(i),lr.radius+=s,e.ray.intersectsSphere(lr)===!1)return;Jl.copy(i).invert(),fs.copy(e.ray).applyMatrix4(Jl);const l=s/((this.scale.x+this.scale.y+this.scale.z)/3),a=l*l,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=c){const p=u.getX(_),x=u.getX(_+1),y=cr(this,e,fs,a,p,x,_);y&&t.push(y)}if(this.isLineLoop){const _=u.getX(m-1),g=u.getX(f),p=cr(this,e,fs,a,_,g,m-1);p&&t.push(p)}}else{const f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=c){const p=cr(this,e,fs,a,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){const _=cr(this,e,fs,a,m-1,f,m-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const l=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}}function cr(r,e,t,n,i,s,o){const l=r.geometry.attributes.position;if(Ir.fromBufferAttribute(l,i),Dr.fromBufferAttribute(l,s),t.distanceSqToSegment(Ir,Dr,yo,Zl)>n)return;yo.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(yo);if(!(c<e.near||c>e.far))return{distance:c,point:Zl.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}const Ql=new P,ec=new P;class Od extends Ka{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Ql.fromBufferAttribute(t,i),ec.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ql.distanceTo(ec);e.setAttribute("lineDistance",new je(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Bd extends Ka{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Ph extends gn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Q(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const tc=new De,Ea=new kr,hr=new bn,ur=new P;class Fd extends ct{constructor(e=new dt,t=new Ph){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hr.copy(n.boundingSphere),hr.applyMatrix4(i),hr.radius+=s,e.ray.intersectsSphere(hr)===!1)return;tc.copy(i).invert(),Ea.copy(e.ray).applyMatrix4(tc);const l=s/((this.scale.x+this.scale.y+this.scale.z)/3),a=l*l,c=n.index,h=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=d,_=f;m<_;m++){const g=c.getX(m);ur.fromBufferAttribute(h,g),nc(ur,g,a,i,e,t,this)}}else{const d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let m=d,_=f;m<_;m++)ur.fromBufferAttribute(h,m),nc(ur,m,a,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const l=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}}function nc(r,e,t,n,i,s,o){const l=Ea.distanceSqToPoint(r);if(l<t){const a=new P;Ea.closestPointToPoint(r,a),a.applyMatrix4(n);const c=i.ray.origin.distanceTo(a);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(l),point:a,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class jt extends Tt{constructor(e,t,n,i,s,o,l,a,c){super(e,t,n,i,s,o,l,a,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Lh extends Tt{constructor(e,t,n=fi,i,s,o,l=Vt,a=Vt,c,u=Rs){if(u!==Rs&&u!==Cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,i,s,o,l,a,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class kn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const s=n.length;let o;t?o=t:o=e*n[s-1];let l=0,a=s-1,c;for(;l<=a;)if(i=Math.floor(l+(a-l)/2),c=n[i]-o,c<0)l=i+1;else if(c>0)a=i-1;else{a=i;break}if(i=a,n[i]===o)return i/(s-1);const u=n[i],d=n[i+1]-u,f=(o-u)/d;return(i+f)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);const o=this.getPoint(i),l=this.getPoint(s),a=t||(o.isVector2?new se:new P);return a.copy(l).sub(o).normalize(),a}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new P,i=[],s=[],o=[],l=new P,a=new De;for(let f=0;f<=e;f++){const m=f/e;i[f]=this.getTangentAt(m,new P)}s[0]=new P,o[0]=new P;let c=Number.MAX_VALUE;const u=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),l.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],l),o[0].crossVectors(i[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),l.crossVectors(i[f-1],i[f]),l.length()>Number.EPSILON){l.normalize();const m=Math.acos(ke(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(a.makeRotationAxis(l,m))}o[f].crossVectors(i[f],s[f])}if(t===!0){let f=Math.acos(ke(s[0].dot(s[e]),-1,1));f/=e,i[0].dot(l.crossVectors(s[0],s[e]))>0&&(f=-f);for(let m=1;m<=e;m++)s[m].applyMatrix4(a.makeRotationAxis(i[m],f*m)),o[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Ih extends kn{constructor(e=0,t=0,n=1,i=1,s=0,o=Math.PI*2,l=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=l,this.aRotation=a}getPoint(e,t=new se){const n=t,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);const l=this.aStartAngle+e*s;let a=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=a-this.aX,f=c-this.aY;a=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(a,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class kd extends Ih{constructor(e,t,n,i,s,o){super(e,t,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function $a(){let r=0,e=0,t=0,n=0;function i(s,o,l,a){r=s,e=l,t=-3*s+3*o-2*l-a,n=2*s-2*o+l+a}return{initCatmullRom:function(s,o,l,a,c){i(o,l,c*(l-s),c*(a-o))},initNonuniformCatmullRom:function(s,o,l,a,c,u,h){let d=(o-s)/c-(l-s)/(c+u)+(l-o)/u,f=(l-o)/u-(a-o)/(u+h)+(a-l)/h;d*=u,f*=u,i(o,l,d,f)},calc:function(s){const o=s*s,l=o*s;return r+e*s+t*o+n*l}}}const dr=new P,xo=new $a,Mo=new $a,So=new $a;class wa extends kn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new P){const n=t,i=this.points,s=i.length,o=(s-(this.closed?0:1))*e;let l=Math.floor(o),a=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/s)+1)*s:a===0&&l===s-1&&(l=s-2,a=1);let c,u;this.closed||l>0?c=i[(l-1)%s]:(dr.subVectors(i[0],i[1]).add(i[0]),c=dr);const h=i[l%s],d=i[(l+1)%s];if(this.closed||l+2<s?u=i[(l+2)%s]:(dr.subVectors(i[s-1],i[s-2]).add(i[s-1]),u=dr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),xo.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,m,_,g),Mo.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,m,_,g),So.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,m,_,g)}else this.curveType==="catmullrom"&&(xo.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Mo.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),So.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(xo.calc(a),Mo.calc(a),So.calc(a)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new P().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ic(r,e,t,n,i){const s=(n-e)*.5,o=(i-t)*.5,l=r*r,a=r*l;return(2*t-2*n+s+o)*a+(-3*t+3*n-2*s-o)*l+s*r+t}function Gd(r,e){const t=1-r;return t*t*e}function zd(r,e){return 2*(1-r)*r*e}function Hd(r,e){return r*r*e}function Ss(r,e,t,n){return Gd(r,e)+zd(r,t)+Hd(r,n)}function Vd(r,e){const t=1-r;return t*t*t*e}function Wd(r,e){const t=1-r;return 3*t*t*r*e}function Xd(r,e){return 3*(1-r)*r*r*e}function Yd(r,e){return r*r*r*e}function bs(r,e,t,n,i){return Vd(r,e)+Wd(r,t)+Xd(r,n)+Yd(r,i)}class qd extends kn{constructor(e=new se,t=new se,n=new se,i=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new se){const n=t,i=this.v0,s=this.v1,o=this.v2,l=this.v3;return n.set(bs(e,i.x,s.x,o.x,l.x),bs(e,i.y,s.y,o.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class jd extends kn{constructor(e=new P,t=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new P){const n=t,i=this.v0,s=this.v1,o=this.v2,l=this.v3;return n.set(bs(e,i.x,s.x,o.x,l.x),bs(e,i.y,s.y,o.y,l.y),bs(e,i.z,s.z,o.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Kd extends kn{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $d extends kn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Jd extends kn{constructor(e=new se,t=new se,n=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new se){const n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(Ss(e,i.x,s.x,o.x),Ss(e,i.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Dh extends kn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){const n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(Ss(e,i.x,s.x,o.x),Ss(e,i.y,s.y,o.y),Ss(e,i.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Zd extends kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){const n=t,i=this.points,s=(i.length-1)*e,o=Math.floor(s),l=s-o,a=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(ic(l,a.x,c.x,u.x,h.x),ic(l,a.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new se().fromArray(i))}return this}}var Qd=Object.freeze({__proto__:null,ArcCurve:kd,CatmullRomCurve3:wa,CubicBezierCurve:qd,CubicBezierCurve3:jd,EllipseCurve:Ih,LineCurve:Kd,LineCurve3:$d,QuadraticBezierCurve:Jd,QuadraticBezierCurve3:Dh,SplineCurve:Zd});class Ja extends dt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const s=[],o=[],l=[],a=[],c=new P,u=new se;o.push(0,0,0),l.push(0,0,1),a.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){const f=n+h/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),l.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,a.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new je(o,3)),this.setAttribute("normal",new je(l,3)),this.setAttribute("uv",new je(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ja(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class hn extends dt{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:l,thetaLength:a};const c=this;i=Math.floor(i),s=Math.floor(s);const u=[],h=[],d=[],f=[];let m=0;const _=[],g=n/2;let p=0;x(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new je(h,3)),this.setAttribute("normal",new je(d,3)),this.setAttribute("uv",new je(f,2));function x(){const v=new P,A=new P;let T=0;const w=(t-e)/n;for(let R=0;R<=s;R++){const S=[],M=R/s,L=M*(t-e)+e;for(let O=0;O<=i;O++){const B=O/i,V=B*a+l,q=Math.sin(V),W=Math.cos(V);A.x=L*q,A.y=-M*n+g,A.z=L*W,h.push(A.x,A.y,A.z),v.set(q,w,W).normalize(),d.push(v.x,v.y,v.z),f.push(B,1-M),S.push(m++)}_.push(S)}for(let R=0;R<i;R++)for(let S=0;S<s;S++){const M=_[S][R],L=_[S+1][R],O=_[S+1][R+1],B=_[S][R+1];(e>0||S!==0)&&(u.push(M,L,B),T+=3),(t>0||S!==s-1)&&(u.push(L,O,B),T+=3)}c.addGroup(p,T,0),p+=T}function y(v){const A=m,T=new se,w=new P;let R=0;const S=v===!0?e:t,M=v===!0?1:-1;for(let O=1;O<=i;O++)h.push(0,g*M,0),d.push(0,M,0),f.push(.5,.5),m++;const L=m;for(let O=0;O<=i;O++){const V=O/i*a+l,q=Math.cos(V),W=Math.sin(V);w.x=S*W,w.y=g*M,w.z=S*q,h.push(w.x,w.y,w.z),d.push(0,M,0),T.x=q*.5+.5,T.y=W*.5*M+.5,f.push(T.x,T.y),m++}for(let O=0;O<i;O++){const B=A+O,V=L+O;v===!0?u.push(V,V+1,B):u.push(V+1,V,B),R+=3}c.addGroup(p,R,v===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Nr extends hn{constructor(e=1,t=1,n=32,i=1,s=!1,o=0,l=Math.PI*2){super(0,e,t,n,i,s,o,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:l}}static fromJSON(e){return new Nr(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Gr extends dt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const s=[],o=[];l(i),c(n),u(),this.setAttribute("position",new je(s,3)),this.setAttribute("normal",new je(s.slice(),3)),this.setAttribute("uv",new je(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function l(x){const y=new P,v=new P,A=new P;for(let T=0;T<t.length;T+=3)f(t[T+0],y),f(t[T+1],v),f(t[T+2],A),a(y,v,A,x)}function a(x,y,v,A){const T=A+1,w=[];for(let R=0;R<=T;R++){w[R]=[];const S=x.clone().lerp(v,R/T),M=y.clone().lerp(v,R/T),L=T-R;for(let O=0;O<=L;O++)O===0&&R===T?w[R][O]=S:w[R][O]=S.clone().lerp(M,O/L)}for(let R=0;R<T;R++)for(let S=0;S<2*(T-R)-1;S++){const M=Math.floor(S/2);S%2===0?(d(w[R][M+1]),d(w[R+1][M]),d(w[R][M])):(d(w[R][M+1]),d(w[R+1][M+1]),d(w[R+1][M]))}}function c(x){const y=new P;for(let v=0;v<s.length;v+=3)y.x=s[v+0],y.y=s[v+1],y.z=s[v+2],y.normalize().multiplyScalar(x),s[v+0]=y.x,s[v+1]=y.y,s[v+2]=y.z}function u(){const x=new P;for(let y=0;y<s.length;y+=3){x.x=s[y+0],x.y=s[y+1],x.z=s[y+2];const v=g(x)/2/Math.PI+.5,A=p(x)/Math.PI+.5;o.push(v,1-A)}m(),h()}function h(){for(let x=0;x<o.length;x+=6){const y=o[x+0],v=o[x+2],A=o[x+4],T=Math.max(y,v,A),w=Math.min(y,v,A);T>.9&&w<.1&&(y<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),A<.2&&(o[x+4]+=1))}}function d(x){s.push(x.x,x.y,x.z)}function f(x,y){const v=x*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function m(){const x=new P,y=new P,v=new P,A=new P,T=new se,w=new se,R=new se;for(let S=0,M=0;S<s.length;S+=9,M+=6){x.set(s[S+0],s[S+1],s[S+2]),y.set(s[S+3],s[S+4],s[S+5]),v.set(s[S+6],s[S+7],s[S+8]),T.set(o[M+0],o[M+1]),w.set(o[M+2],o[M+3]),R.set(o[M+4],o[M+5]),A.copy(x).add(y).add(v).divideScalar(3);const L=g(A);_(T,M+0,x,L),_(w,M+2,y,L),_(R,M+4,v,L)}}function _(x,y,v,A){A<0&&x.x===1&&(o[y]=x.x-1),v.x===0&&v.z===0&&(o[y]=A/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gr(e.vertices,e.indices,e.radius,e.details)}}class Ur extends Gr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ur(e.radius,e.detail)}}class Za extends Gr{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Za(e.radius,e.detail)}}class Gt extends dt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,o=t/2,l=Math.floor(n),a=Math.floor(i),c=l+1,u=a+1,h=e/l,d=t/a,f=[],m=[],_=[],g=[];for(let p=0;p<u;p++){const x=p*d-o;for(let y=0;y<c;y++){const v=y*h-s;m.push(v,-x,0),_.push(0,0,1),g.push(y/l),g.push(1-p/a)}}for(let p=0;p<a;p++)for(let x=0;x<l;x++){const y=x+c*p,v=x+c*(p+1),A=x+1+c*(p+1),T=x+1+c*p;f.push(y,v,T),f.push(v,A,T)}this.setIndex(f),this.setAttribute("position",new je(m,3)),this.setAttribute("normal",new je(_,3)),this.setAttribute("uv",new je(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gt(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ts extends dt{constructor(e=.5,t=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const l=[],a=[],c=[],u=[];let h=e;const d=(t-e)/i,f=new P,m=new se;for(let _=0;_<=i;_++){for(let g=0;g<=n;g++){const p=s+g/n*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),a.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,u.push(m.x,m.y)}h+=d}for(let _=0;_<i;_++){const g=_*(n+1);for(let p=0;p<n;p++){const x=p+g,y=x,v=x+n+1,A=x+n+2,T=x+1;l.push(y,v,T),l.push(v,A,T)}}this.setIndex(l),this.setAttribute("position",new je(a,3)),this.setAttribute("normal",new je(c,3)),this.setAttribute("uv",new je(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ts(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class di extends dt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const a=Math.min(o+l,Math.PI);let c=0;const u=[],h=new P,d=new P,f=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){const x=[],y=p/n;let v=0;p===0&&o===0?v=.5/t:p===n&&a===Math.PI&&(v=-.5/t);for(let A=0;A<=t;A++){const T=A/t;h.x=-e*Math.cos(i+T*s)*Math.sin(o+y*l),h.y=e*Math.cos(o+y*l),h.z=e*Math.sin(i+T*s)*Math.sin(o+y*l),m.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),g.push(T+v,1-y),x.push(c++)}u.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){const y=u[p][x+1],v=u[p][x],A=u[p+1][x],T=u[p+1][x+1];(p!==0||o>0)&&f.push(y,v,T),(p!==n-1||a<Math.PI)&&f.push(v,A,T)}this.setIndex(f),this.setAttribute("position",new je(m,3)),this.setAttribute("normal",new je(_,3)),this.setAttribute("uv",new je(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new di(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Oi extends dt{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const o=[],l=[],a=[],c=[],u=new P,h=new P,d=new P;for(let f=0;f<=n;f++)for(let m=0;m<=i;m++){const _=m/i*s,g=f/n*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(_),h.y=(e+t*Math.cos(g))*Math.sin(_),h.z=t*Math.sin(g),l.push(h.x,h.y,h.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),d.subVectors(h,u).normalize(),a.push(d.x,d.y,d.z),c.push(m/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=i;m++){const _=(i+1)*f+m-1,g=(i+1)*(f-1)+m-1,p=(i+1)*(f-1)+m,x=(i+1)*f+m;o.push(_,g,x),o.push(g,p,x)}this.setIndex(o),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(a,3)),this.setAttribute("uv",new je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Or extends dt{constructor(e=new Dh(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const l=new P,a=new P,c=new se;let u=new P;const h=[],d=[],f=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new je(h,3)),this.setAttribute("normal",new je(d,3)),this.setAttribute("uv",new je(f,2));function _(){for(let y=0;y<t;y++)g(y);g(s===!1?t:0),x(),p()}function g(y){u=e.getPointAt(y/t,u);const v=o.normals[y],A=o.binormals[y];for(let T=0;T<=i;T++){const w=T/i*Math.PI*2,R=Math.sin(w),S=-Math.cos(w);a.x=S*v.x+R*A.x,a.y=S*v.y+R*A.y,a.z=S*v.z+R*A.z,a.normalize(),d.push(a.x,a.y,a.z),l.x=u.x+n*a.x,l.y=u.y+n*a.y,l.z=u.z+n*a.z,h.push(l.x,l.y,l.z)}}function p(){for(let y=1;y<=t;y++)for(let v=1;v<=i;v++){const A=(i+1)*(y-1)+(v-1),T=(i+1)*y+(v-1),w=(i+1)*y+v,R=(i+1)*(y-1)+v;m.push(A,T,R),m.push(T,w,R)}}function x(){for(let y=0;y<=t;y++)for(let v=0;v<=i;v++)c.x=y/t,c.y=v/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Or(new Qd[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class ef extends bt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class lt extends gn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Q(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fh,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class sn extends lt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ke(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Q(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Q(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Q(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class tf extends gn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class nf extends gn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function fr(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function sf(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function rf(r){function e(i,s){return r[i]-r[s]}const t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function sc(r,e,t){const n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){const l=t[s]*e;for(let a=0;a!==e;++a)i[o++]=r[l+a]}return i}function Nh(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push(...o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=r[i++];while(s!==void 0)}class Us{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let l=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(s=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=s)){const l=t[1];e<l&&(n=2,s=l);for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){const l=n+o>>>1;e<t[l]?o=l:n=l+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class of extends Us{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vl,endingEnd:vl}}intervalChanged_(e,t,n){const i=this.parameterPositions;let s=e-2,o=e+1,l=i[s],a=i[o];if(l===void 0)switch(this.getSettings_().endingStart){case yl:s=e,l=2*t-n;break;case xl:s=i.length-2,l=t+i[s]-i[s+1];break;default:s=e,l=n}if(a===void 0)switch(this.getSettings_().endingEnd){case yl:o=e,a=2*n-t;break;case xl:o=1,a=n+i[1]-i[0];break;default:o=e-1,a=t}const c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(a-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),_=m*m,g=_*m,p=-d*g+2*d*_-d*m,x=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*m+1,y=(-1-f)*g+(1.5+f)*_+.5*m,v=f*g-f*_;for(let A=0;A!==l;++A)s[A]=p*o[u+A]+x*o[c+A]+y*o[a+A]+v*o[h+A];return s}}class af extends Us{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,u=(n-t)/(i-t),h=1-u;for(let d=0;d!==l;++d)s[d]=o[c+d]*h+o[a+d]*u;return s}}class lf extends Us{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class _n{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fr(t,this.TimeBufferType),this.values=fr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:fr(e.times,Array),values:fr(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new lf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new af(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new of(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ps:t=this.InterpolantFactoryMethodDiscrete;break;case Ls:t=this.InterpolantFactoryMethodLinear;break;case qr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ps;case this.InterpolantFactoryMethodLinear:return Ls;case this.InterpolantFactoryMethodSmooth:return qr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);const l=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*l,o*l)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let l=0;l!==s;l++){const a=n[l];if(typeof a=="number"&&isNaN(a)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,l,a),e=!1;break}if(o!==null&&o>a){console.error("THREE.KeyframeTrack: Out of order keys.",this,l,a,o),e=!1;break}o=a}if(i!==void 0&&sf(i))for(let l=0,a=i.length;l!==a;++l){const c=i[l];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===qr,s=e.length-1;let o=1;for(let l=1;l<s;++l){let a=!1;const c=e[l],u=e[l+1];if(c!==u&&(l!==1||c!==e[0]))if(i)a=!0;else{const h=l*n,d=h-n,f=h+n;for(let m=0;m!==n;++m){const _=t[h+m];if(_!==t[d+m]||_!==t[f+m]){a=!0;break}}}if(a){if(l!==o){e[o]=e[l];const h=l*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(s>0){e[o]=e[s];for(let l=s*n,a=o*n,c=0;c!==n;++c)t[a+c]=t[l+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}_n.prototype.ValueTypeName="";_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=Ls;class Ji extends _n{constructor(e,t,n){super(e,t,n)}}Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Ps;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;class Uh extends _n{constructor(e,t,n,i){super(e,t,n,i)}}Uh.prototype.ValueTypeName="color";class Yi extends _n{constructor(e,t,n,i){super(e,t,n,i)}}Yi.prototype.ValueTypeName="number";class cf extends Us{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(n-t)/(i-t);let c=e*l;for(let u=c+l;c!==u;c+=4)Fn.slerpFlat(s,0,o,c-l,o,c,a);return s}}class qi extends _n{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new cf(this.times,this.values,this.getValueSize(),e)}}qi.prototype.ValueTypeName="quaternion";qi.prototype.InterpolantFactoryMethodSmooth=void 0;class Zi extends _n{constructor(e,t,n){super(e,t,n)}}Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Ps;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;class ji extends _n{constructor(e,t,n,i){super(e,t,n,i)}}ji.prototype.ValueTypeName="vector";class hf{constructor(e="",t=-1,n=[],i=Au){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=mn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,l=n.length;o!==l;++o)t.push(df(n[o]).scale(i));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(_n.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const s=t.length,o=[];for(let l=0;l<s;l++){let a=[],c=[];a.push((l+s-1)%s,l,(l+1)%s),c.push(0,1,0);const u=rf(a);a=sc(a,1,u),c=sc(c,1,u),!i&&a[0]===0&&(a.push(s),c.push(c[0])),o.push(new Yi(".morphTargetInfluences["+t[l].name+"]",a,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let l=0,a=e.length;l<a;l++){const c=e[l],u=c.name.match(s);if(u&&u.length>1){const h=u[1];let d=i[h];d||(i[h]=d=[]),d.push(c)}}const o=[];for(const l in i)o.push(this.CreateFromMorphTargetSequence(l,i[l],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,d,f,m,_){if(f.length!==0){const g=[],p=[];Nh(f,g,p,m),g.length!==0&&_.push(new h(d,g,p))}},i=[],s=e.name||"default",o=e.fps||30,l=e.blendMode;let a=e.length||-1;const c=e.hierarchy||[];for(let h=0;h<c.length;h++){const d=c[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let _=0;_<d[m].morphTargets.length;_++)f[d[m].morphTargets[_]]=-1;for(const _ in f){const g=[],p=[];for(let x=0;x!==d[m].morphTargets.length;++x){const y=d[m];g.push(y.time),p.push(y.morphTarget===_?1:0)}i.push(new Yi(".morphTargetInfluence["+_+"]",g,p))}a=f.length*o}else{const f=".bones["+t[h].name+"]";n(ji,f+".position",d,"pos",i),n(qi,f+".quaternion",d,"rot",i),n(ji,f+".scale",d,"scl",i)}}return i.length===0?null:new this(s,a,i,l)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function uf(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Yi;case"vector":case"vector2":case"vector3":case"vector4":return ji;case"color":return Uh;case"quaternion":return qi;case"bool":case"boolean":return Ji;case"string":return Zi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function df(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=uf(r.type);if(r.times===void 0){const t=[],n=[];Nh(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}const Jn={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class ff{constructor(e,t,n){const i=this;let s=!1,o=0,l=0,a;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){l++,s===!1&&i.onStart!==void 0&&i.onStart(u,o,l),s=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,l),o===l&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return a?a(u):u},this.setURLModifier=function(u){return a=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){const f=c[h],m=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null}}}const pf=new ff;class pi{constructor(e){this.manager=e!==void 0?e:pf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}pi.DEFAULT_MATERIAL_NAME="__DEFAULT";const Pn={};class mf extends Error{constructor(e,t){super(e),this.response=t}}class Br extends pi{constructor(e){super(e),this.mimeType="",this.responseType=""}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=Jn.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Pn[e]!==void 0){Pn[e].push({onLoad:t,onProgress:n,onError:i});return}Pn[e]=[],Pn[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),l=this.mimeType,a=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=Pn[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0;let _=0;const g=new ReadableStream({start(p){x();function x(){h.read().then(({done:y,value:v})=>{if(y)p.close();else{_+=v.byteLength;const A=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:f});for(let T=0,w=u.length;T<w;T++){const R=u[T];R.onProgress&&R.onProgress(A)}p.enqueue(v),x()}},y=>{p.error(y)})}}});return new Response(g)}else throw new mf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(a){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,l));case"json":return c.json();default:if(l==="")return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(l),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{Jn.add(e,c);const u=Pn[e];delete Pn[e];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{const u=Pn[e];if(u===void 0)throw this.manager.itemError(e),c;delete Pn[e];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class gf extends pi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=Jn.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;const l=Is("img");function a(){u(),Jn.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(h){u(),i&&i(h),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){l.removeEventListener("load",a,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",a,!1),l.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),s.manager.itemStart(e),l.src=e,l}}class Oh extends pi{constructor(e){super(e)}load(e,t,n,i){const s=new Tt,o=new gf(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(l){s.image=l,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}}class zr extends ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Q(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class _f extends zr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const bo=new De,rc=new P,oc=new P;class Qa{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ja,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;rc.setFromMatrixPosition(e.matrixWorld),t.position.copy(rc),oc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(oc),t.updateMatrixWorld(),bo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(bo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class vf extends Qa{constructor(){super(new zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Wi*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class yf extends zr{constructor(e,t,n=0,i=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ct.DEFAULT_UP),this.updateMatrix(),this.target=new ct,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new vf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const ac=new De,ps=new P,To=new P;class xf extends Qa{constructor(){super(new zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new se(4,2),this._viewportCount=6,this._viewports=[new Ze(2,1,1,1),new Ze(0,1,1,1),new Ze(3,1,1,1),new Ze(1,1,1,1),new Ze(3,0,1,1),new Ze(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ps.setFromMatrixPosition(e.matrixWorld),n.position.copy(ps),To.copy(n.position),To.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(To),n.updateMatrixWorld(),i.makeTranslation(-ps.x,-ps.y,-ps.z),ac.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ac)}}class Aa extends zr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new xf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Hr extends Sh{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,o=n+e,l=i+t,a=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,l-=u*this.view.offsetY,a=l-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,l,a,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Mf extends Qa{constructor(){super(new Hr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ra extends zr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ct.DEFAULT_UP),this.updateMatrix(),this.target=new ct,this.shadow=new Mf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Es{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Sf extends pi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=Jn.get(e);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),s.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}const l={};l.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",l.headers=this.requestHeader;const a=fetch(e,l).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Jn.add(e,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Jn.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});Jn.add(e,a),s.manager.itemStart(e)}}class bf extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}class Tf{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=lc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=lc();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function lc(){return performance.now()}const el="\\[\\]\\.:\\/",Ef=new RegExp("["+el+"]","g"),tl="[^"+el+"]",wf="[^"+el.replace("\\.","")+"]",Af=/((?:WC+[\/:])*)/.source.replace("WC",tl),Rf=/(WCOD+)?/.source.replace("WCOD",wf),Cf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tl),Pf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tl),Lf=new RegExp("^"+Af+Rf+Cf+Pf+"$"),If=["material","materials","bones","map"];class Df{constructor(e,t,n){const i=n||rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class rt{constructor(e,t,n){this.path=t,this.parsedPath=n||rt.parseTrackName(t),this.node=rt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new rt.Composite(e,t,n):new rt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ef,"")}static parseTrackName(e){const t=Lf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);If.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let o=0;o<s.length;o++){const l=s[o];if(l.name===t||l.uuid===t)return l;const a=n(l.children);if(a)return a}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let s=t.propertyIndex;if(e||(e=rt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[i];if(o===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}rt.Composite=Df;rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rt.prototype.GetterByBindingType=[rt.prototype._getValue_direct,rt.prototype._getValue_array,rt.prototype._getValue_arrayElement,rt.prototype._getValue_toArray];rt.prototype.SetterByBindingTypeAndVersioning=[[rt.prototype._setValue_direct,rt.prototype._setValue_direct_setNeedsUpdate,rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_array,rt.prototype._setValue_array_setNeedsUpdate,rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_arrayElement,rt.prototype._setValue_arrayElement_setNeedsUpdate,rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_fromArray,rt.prototype._setValue_fromArray_setNeedsUpdate,rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function cc(r,e,t,n){const i=Nf(n);switch(t){case oh:return r*e;case lh:return r*e;case ch:return r*e*2;case Ga:return r*e/i.components*i.byteLength;case za:return r*e/i.components*i.byteLength;case hh:return r*e*2/i.components*i.byteLength;case Ha:return r*e*2/i.components*i.byteLength;case ah:return r*e*3/i.components*i.byteLength;case tn:return r*e*4/i.components*i.byteLength;case Va:return r*e*4/i.components*i.byteLength;case xr:case Mr:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Sr:case br:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case $o:case Zo:return Math.max(r,16)*Math.max(e,8)/4;case Ko:case Jo:return Math.max(r,8)*Math.max(e,8)/2;case Qo:case ea:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case ta:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case na:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ia:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case sa:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case ra:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case oa:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case aa:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case la:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case ca:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case ha:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case ua:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case da:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case fa:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case pa:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case ma:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Tr:case ga:case _a:return Math.ceil(r/4)*Math.ceil(e/4)*16;case uh:case va:return Math.ceil(r/4)*Math.ceil(e/4)*8;case ya:case xa:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Nf(r){switch(r){case Bn:case ih:return{byteLength:1,components:1};case ws:case sh:case yn:return{byteLength:2,components:1};case Fa:case ka:return{byteLength:2,components:4};case fi:case Ba:case pn:return{byteLength:4,components:1};case rh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Na}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Na);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Bh(){let r=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Uf(r){const e=new WeakMap;function t(l,a){const c=l.array,u=l.usage,h=c.byteLength,d=r.createBuffer();r.bindBuffer(a,d),r.bufferData(a,c,u),l.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,a,c){const u=a.array,h=a.updateRanges;if(r.bindBuffer(c,l),h.length===0)r.bufferSubData(c,0,u);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){const m=h[d],_=h[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){const _=h[f];r.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}a.clearUpdateRanges()}a.onUploadCallback()}function i(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);const a=e.get(l);a&&(r.deleteBuffer(a.buffer),e.delete(l))}function o(l,a){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const c=e.get(l);if(c===void 0)e.set(l,t(l,a));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,a),c.version=l.version}}return{get:i,remove:s,update:o}}var Of=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bf=`#ifdef USE_ALPHAHASH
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
#endif`,Ff=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hf=`#ifdef USE_AOMAP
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
#endif`,Vf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wf=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Xf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kf=`#ifdef USE_IRIDESCENCE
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
#endif`,$f=`#ifdef USE_BUMPMAP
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
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,np=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ip=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,rp=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,op=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ap=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,lp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,up=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dp="gl_FragColor = linearToOutputTexel( gl_FragColor );",fp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,mp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,yp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bp=`#ifdef USE_GRADIENTMAP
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
}`,Tp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ep=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ap=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Rp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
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
#endif`,Cp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Np=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Up=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Op=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Bp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xp=`#if defined( USE_POINTS_UV )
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
#endif`,Yp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$p=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jp=`#ifdef USE_MORPHTARGETS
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
#endif`,Zp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,em=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,im=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sm=`#ifdef USE_NORMALMAP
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
#endif`,rm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,om=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,am=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,um=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_m=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ym=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
#endif`,xm=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Mm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sm=`#ifdef USE_SKINNING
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
#endif`,bm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tm=`#ifdef USE_SKINNING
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
#endif`,Em=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Am=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cm=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Pm=`#ifdef USE_TRANSMISSION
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
#endif`,Lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Um=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Om=`uniform sampler2D t2D;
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
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zm=`#include <common>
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
}`,Hm=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Vm=`#define DISTANCE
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
}`,Wm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ym=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qm=`uniform float scale;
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
}`,jm=`uniform vec3 diffuse;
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
}`,Km=`#include <common>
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
}`,$m=`uniform vec3 diffuse;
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
}`,Jm=`#define LAMBERT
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
}`,Zm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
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
}`,Qm=`#define MATCAP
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
}`,eg=`#define MATCAP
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
}`,tg=`#define NORMAL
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
}`,ng=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ig=`#define PHONG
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
}`,sg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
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
}`,rg=`#define STANDARD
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
}`,og=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,ag=`#define TOON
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
}`,lg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,cg=`uniform float size;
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
}`,hg=`uniform vec3 diffuse;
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
}`,ug=`#include <common>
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
}`,dg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,fg=`uniform float rotation;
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
}`,pg=`uniform vec3 diffuse;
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
}`,Fe={alphahash_fragment:Of,alphahash_pars_fragment:Bf,alphamap_fragment:Ff,alphamap_pars_fragment:kf,alphatest_fragment:Gf,alphatest_pars_fragment:zf,aomap_fragment:Hf,aomap_pars_fragment:Vf,batching_pars_vertex:Wf,batching_vertex:Xf,begin_vertex:Yf,beginnormal_vertex:qf,bsdfs:jf,iridescence_fragment:Kf,bumpmap_pars_fragment:$f,clipping_planes_fragment:Jf,clipping_planes_pars_fragment:Zf,clipping_planes_pars_vertex:Qf,clipping_planes_vertex:ep,color_fragment:tp,color_pars_fragment:np,color_pars_vertex:ip,color_vertex:sp,common:rp,cube_uv_reflection_fragment:op,defaultnormal_vertex:ap,displacementmap_pars_vertex:lp,displacementmap_vertex:cp,emissivemap_fragment:hp,emissivemap_pars_fragment:up,colorspace_fragment:dp,colorspace_pars_fragment:fp,envmap_fragment:pp,envmap_common_pars_fragment:mp,envmap_pars_fragment:gp,envmap_pars_vertex:_p,envmap_physical_pars_fragment:Rp,envmap_vertex:vp,fog_vertex:yp,fog_pars_vertex:xp,fog_fragment:Mp,fog_pars_fragment:Sp,gradientmap_pars_fragment:bp,lightmap_pars_fragment:Tp,lights_lambert_fragment:Ep,lights_lambert_pars_fragment:wp,lights_pars_begin:Ap,lights_toon_fragment:Cp,lights_toon_pars_fragment:Pp,lights_phong_fragment:Lp,lights_phong_pars_fragment:Ip,lights_physical_fragment:Dp,lights_physical_pars_fragment:Np,lights_fragment_begin:Up,lights_fragment_maps:Op,lights_fragment_end:Bp,logdepthbuf_fragment:Fp,logdepthbuf_pars_fragment:kp,logdepthbuf_pars_vertex:Gp,logdepthbuf_vertex:zp,map_fragment:Hp,map_pars_fragment:Vp,map_particle_fragment:Wp,map_particle_pars_fragment:Xp,metalnessmap_fragment:Yp,metalnessmap_pars_fragment:qp,morphinstance_vertex:jp,morphcolor_vertex:Kp,morphnormal_vertex:$p,morphtarget_pars_vertex:Jp,morphtarget_vertex:Zp,normal_fragment_begin:Qp,normal_fragment_maps:em,normal_pars_fragment:tm,normal_pars_vertex:nm,normal_vertex:im,normalmap_pars_fragment:sm,clearcoat_normal_fragment_begin:rm,clearcoat_normal_fragment_maps:om,clearcoat_pars_fragment:am,iridescence_pars_fragment:lm,opaque_fragment:cm,packing:hm,premultiplied_alpha_fragment:um,project_vertex:dm,dithering_fragment:fm,dithering_pars_fragment:pm,roughnessmap_fragment:mm,roughnessmap_pars_fragment:gm,shadowmap_pars_fragment:_m,shadowmap_pars_vertex:vm,shadowmap_vertex:ym,shadowmask_pars_fragment:xm,skinbase_vertex:Mm,skinning_pars_vertex:Sm,skinning_vertex:bm,skinnormal_vertex:Tm,specularmap_fragment:Em,specularmap_pars_fragment:wm,tonemapping_fragment:Am,tonemapping_pars_fragment:Rm,transmission_fragment:Cm,transmission_pars_fragment:Pm,uv_pars_fragment:Lm,uv_pars_vertex:Im,uv_vertex:Dm,worldpos_vertex:Nm,background_vert:Um,background_frag:Om,backgroundCube_vert:Bm,backgroundCube_frag:Fm,cube_vert:km,cube_frag:Gm,depth_vert:zm,depth_frag:Hm,distanceRGBA_vert:Vm,distanceRGBA_frag:Wm,equirect_vert:Xm,equirect_frag:Ym,linedashed_vert:qm,linedashed_frag:jm,meshbasic_vert:Km,meshbasic_frag:$m,meshlambert_vert:Jm,meshlambert_frag:Zm,meshmatcap_vert:Qm,meshmatcap_frag:eg,meshnormal_vert:tg,meshnormal_frag:ng,meshphong_vert:ig,meshphong_frag:sg,meshphysical_vert:rg,meshphysical_frag:og,meshtoon_vert:ag,meshtoon_frag:lg,points_vert:cg,points_frag:hg,shadow_vert:ug,shadow_frag:dg,sprite_vert:fg,sprite_frag:pg},re={common:{diffuse:{value:new Q(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Q(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Q(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new Q(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},vn={basic:{uniforms:kt([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:kt([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new Q(0)}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:kt([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new Q(0)},specular:{value:new Q(1118481)},shininess:{value:30}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:kt([re.common,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.roughnessmap,re.metalnessmap,re.fog,re.lights,{emissive:{value:new Q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:kt([re.common,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.gradientmap,re.fog,re.lights,{emissive:{value:new Q(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:kt([re.common,re.bumpmap,re.normalmap,re.displacementmap,re.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:kt([re.points,re.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:kt([re.common,re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:kt([re.common,re.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:kt([re.common,re.bumpmap,re.normalmap,re.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:kt([re.sprite,re.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distanceRGBA:{uniforms:kt([re.common,re.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distanceRGBA_vert,fragmentShader:Fe.distanceRGBA_frag},shadow:{uniforms:kt([re.lights,re.fog,{color:{value:new Q(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};vn.physical={uniforms:kt([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new Q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new Q(0)},specularColor:{value:new Q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};const pr={r:0,b:0,g:0},ri=new Mn,mg=new De;function gg(r,e,t,n,i,s,o){const l=new Q(0);let a=s===!0?0:1,c,u,h=null,d=0,f=null;function m(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function _(y){let v=!1;const A=m(y);A===null?p(l,a):A&&A.isColor&&(p(A,1),v=!0);const T=r.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(y,v){const A=m(v);A&&(A.isCubeTexture||A.mapping===Fr)?(u===void 0&&(u=new ne(new St(1,1,1),new bt({name:"BackgroundCubeMaterial",uniforms:Xi(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:Ut,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),ri.copy(v.backgroundRotation),ri.x*=-1,ri.y*=-1,ri.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(ri.y*=-1,ri.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(mg.makeRotationFromEuler(ri)),u.material.toneMapped=ze.getTransfer(A.colorSpace)!==it,(h!==A||d!==A.version||f!==r.toneMapping)&&(u.material.needsUpdate=!0,h=A,d=A.version,f=r.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new ne(new Gt(2,2),new bt({name:"BackgroundMaterial",uniforms:Xi(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ze.getTransfer(A.colorSpace)!==it,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||d!==A.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,h=A,d=A.version,f=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,v){y.getRGB(pr,Mh(r)),n.buffers.color.setClear(pr.r,pr.g,pr.b,v,o)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return l},setClearColor:function(y,v=1){l.set(y),a=v,p(l,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,p(l,a)},render:_,addToRenderList:g,dispose:x}}function _g(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,o=!1;function l(M,L,O,B,V){let q=!1;const W=h(B,O,L);s!==W&&(s=W,c(s.object)),q=f(M,B,O,V),q&&m(M,B,O,V),V!==null&&e.update(V,r.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,v(M,L,O,B),V!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function a(){return r.createVertexArray()}function c(M){return r.bindVertexArray(M)}function u(M){return r.deleteVertexArray(M)}function h(M,L,O){const B=O.wireframe===!0;let V=n[M.id];V===void 0&&(V={},n[M.id]=V);let q=V[L.id];q===void 0&&(q={},V[L.id]=q);let W=q[B];return W===void 0&&(W=d(a()),q[B]=W),W}function d(M){const L=[],O=[],B=[];for(let V=0;V<t;V++)L[V]=0,O[V]=0,B[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:O,attributeDivisors:B,object:M,attributes:{},index:null}}function f(M,L,O,B){const V=s.attributes,q=L.attributes;let W=0;const $=O.getAttributes();for(const z in $)if($[z].location>=0){const oe=V[z];let Me=q[z];if(Me===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(Me=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(Me=M.instanceColor)),oe===void 0||oe.attribute!==Me||Me&&oe.data!==Me.data)return!0;W++}return s.attributesNum!==W||s.index!==B}function m(M,L,O,B){const V={},q=L.attributes;let W=0;const $=O.getAttributes();for(const z in $)if($[z].location>=0){let oe=q[z];oe===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(oe=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(oe=M.instanceColor));const Me={};Me.attribute=oe,oe&&oe.data&&(Me.data=oe.data),V[z]=Me,W++}s.attributes=V,s.attributesNum=W,s.index=B}function _(){const M=s.newAttributes;for(let L=0,O=M.length;L<O;L++)M[L]=0}function g(M){p(M,0)}function p(M,L){const O=s.newAttributes,B=s.enabledAttributes,V=s.attributeDivisors;O[M]=1,B[M]===0&&(r.enableVertexAttribArray(M),B[M]=1),V[M]!==L&&(r.vertexAttribDivisor(M,L),V[M]=L)}function x(){const M=s.newAttributes,L=s.enabledAttributes;for(let O=0,B=L.length;O<B;O++)L[O]!==M[O]&&(r.disableVertexAttribArray(O),L[O]=0)}function y(M,L,O,B,V,q,W){W===!0?r.vertexAttribIPointer(M,L,O,V,q):r.vertexAttribPointer(M,L,O,B,V,q)}function v(M,L,O,B){_();const V=B.attributes,q=O.getAttributes(),W=L.defaultAttributeValues;for(const $ in q){const z=q[$];if(z.location>=0){let ie=V[$];if(ie===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(ie=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(ie=M.instanceColor)),ie!==void 0){const oe=ie.normalized,Me=ie.itemSize,Oe=e.get(ie);if(Oe===void 0)continue;const tt=Oe.buffer,X=Oe.type,te=Oe.bytesPerElement,ye=X===r.INT||X===r.UNSIGNED_INT||ie.gpuType===Ba;if(ie.isInterleavedBufferAttribute){const le=ie.data,we=le.stride,$e=ie.offset;if(le.isInstancedInterleavedBuffer){for(let Ce=0;Ce<z.locationSize;Ce++)p(z.location+Ce,le.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Ce=0;Ce<z.locationSize;Ce++)g(z.location+Ce);r.bindBuffer(r.ARRAY_BUFFER,tt);for(let Ce=0;Ce<z.locationSize;Ce++)y(z.location+Ce,Me/z.locationSize,X,oe,we*te,($e+Me/z.locationSize*Ce)*te,ye)}else{if(ie.isInstancedBufferAttribute){for(let le=0;le<z.locationSize;le++)p(z.location+le,ie.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let le=0;le<z.locationSize;le++)g(z.location+le);r.bindBuffer(r.ARRAY_BUFFER,tt);for(let le=0;le<z.locationSize;le++)y(z.location+le,Me/z.locationSize,X,oe,Me*te,Me/z.locationSize*le*te,ye)}}else if(W!==void 0){const oe=W[$];if(oe!==void 0)switch(oe.length){case 2:r.vertexAttrib2fv(z.location,oe);break;case 3:r.vertexAttrib3fv(z.location,oe);break;case 4:r.vertexAttrib4fv(z.location,oe);break;default:r.vertexAttrib1fv(z.location,oe)}}}}x()}function A(){R();for(const M in n){const L=n[M];for(const O in L){const B=L[O];for(const V in B)u(B[V].object),delete B[V];delete L[O]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;const L=n[M.id];for(const O in L){const B=L[O];for(const V in B)u(B[V].object),delete B[V];delete L[O]}delete n[M.id]}function w(M){for(const L in n){const O=n[L];if(O[M.id]===void 0)continue;const B=O[M.id];for(const V in B)u(B[V].object),delete B[V];delete O[M.id]}}function R(){S(),o=!0,s!==i&&(s=i,c(s.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:l,reset:R,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function vg(r,e,t){let n;function i(c){n=c}function s(c,u){r.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(r.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function l(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let m=0;m<h;m++)f+=u[m];t.update(f,n,1)}function a(c,u,h,d){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],u[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let m=0;for(let _=0;_<h;_++)m+=u[_]*d[_];t.update(m,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=l,this.renderMultiDrawInstances=a}function yg(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(w){return!(w!==tn&&n.convert(w)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(w){const R=w===yn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Bn&&n.convert(w)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==pn&&!R)}function a(w){if(w==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=a(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),x=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,T=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:A,maxSamples:T}}function xg(r){const e=this;let t=null,n=0,i=!1,s=!1;const o=new li,l=new Ue,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||i;return i=d,n=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){const m=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,p=r.get(h);if(!i||m===null||m.length===0||s&&!g)s?u(null):c();else{const x=s?0:n,y=x*4;let v=p.clippingState||null;a.value=v,v=u(m,d,y,f);for(let A=0;A!==y;++A)v[A]=t[A];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){a.value!==t&&(a.value=t,a.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,m){const _=h!==null?h.length:0;let g=null;if(_!==0){if(g=a.value,m!==!0||g===null){const p=f+_*4,x=d.matrixWorldInverse;l.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,v=f;y!==_;++y,v+=4)o.copy(h[y]).applyMatrix4(x,l),o.normal.toArray(g,v),g[v+3]=o.constant}a.value=g,a.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function Mg(r){let e=new WeakMap;function t(o,l){return l===qo?o.mapping=Hi:l===jo&&(o.mapping=Vi),o}function n(o){if(o&&o.isTexture){const l=o.mapping;if(l===qo||l===jo)if(e.has(o)){const a=e.get(o).texture;return t(a,o.mapping)}else{const a=o.image;if(a&&a.height>0){const c=new Rd(a.height);return c.fromEquirectangularTexture(r,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){const l=o.target;l.removeEventListener("dispose",i);const a=e.get(l);a!==void 0&&(e.delete(l),a.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const Bi=4,hc=[.125,.215,.35,.446,.526,.582],ui=20,Eo=new Hr,uc=new Q;let wo=null,Ao=0,Ro=0,Co=!1;const ci=(1+Math.sqrt(5))/2,Ni=1/ci,dc=[new P(-ci,Ni,0),new P(ci,Ni,0),new P(-Ni,0,ci),new P(Ni,0,ci),new P(0,ci,-Ni),new P(0,ci,Ni),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Sg=new P;class Ca{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,s={}){const{size:o=256,position:l=Sg}=s;wo=this._renderer.getRenderTarget(),Ao=this._renderer.getActiveCubeFace(),Ro=this._renderer.getActiveMipmapLevel(),Co=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,n,i,a,l),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(wo,Ao,Ro),this._renderer.xr.enabled=Co,e.scissorTest=!1,mr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Hi||e.mapping===Vi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),wo=this._renderer.getRenderTarget(),Ao=this._renderer.getActiveCubeFace(),Ro=this._renderer.getActiveMipmapLevel(),Co=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ht,minFilter:Ht,generateMipmaps:!1,type:yn,format:tn,colorSpace:Ot,depthBuffer:!1},i=fc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fc(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=bg(s)),this._blurMaterial=Tg(s,e,t)}return i}_compileMaterial(e){const t=new ne(this._lodPlanes[0],e);this._renderer.compile(t,Eo)}_sceneToCubeUV(e,t,n,i,s){const a=new zt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(uc),h.toneMapping=Zn,h.autoClear=!1;const m=new Re({name:"PMREM.Background",side:Ut,depthWrite:!1,depthTest:!1}),_=new ne(new St,m);let g=!1;const p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,g=!0):(m.color.copy(uc),g=!0);for(let x=0;x<6;x++){const y=x%3;y===0?(a.up.set(0,c[x],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+u[x],s.y,s.z)):y===1?(a.up.set(0,0,c[x]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+u[x],s.z)):(a.up.set(0,c[x],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+u[x]));const v=this._cubeSize;mr(i,y*v,x>2?v:0,v,v),h.setRenderTarget(i),g&&h.render(_,a),h.render(e,a)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Hi||e.mapping===Vi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=mc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pc());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new ne(this._lodPlanes[0],s),l=s.uniforms;l.envMap.value=e;const a=this._cubeSize;mr(t,0,0,3*a,2*a),n.setRenderTarget(t),n.render(o,Eo)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),l=dc[(i-s-1)%dc.length];this._blur(e,s-1,s,o,l)}t.autoClear=n}_blur(e,t,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,l){const a=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new ne(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*ui-1),_=s/m,g=isFinite(s)?1+Math.floor(u*_):ui;g>ui&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ui}`);const p=[];let x=0;for(let w=0;w<ui;++w){const R=w/_,S=Math.exp(-R*R/2);p.push(S),w===0?x+=S:w<g&&(x+=2*S)}for(let w=0;w<p.length;w++)p[w]=p[w]/x;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",l&&(d.poleAxis.value=l);const{_lodMax:y}=this;d.dTheta.value=m,d.mipInt.value=y-n;const v=this._sizeLods[i],A=3*v*(i>y-Bi?i-y+Bi:0),T=4*(this._cubeSize-v);mr(t,A,T,3*v,2*v),a.setRenderTarget(t),a.render(h,Eo)}}function bg(r){const e=[],t=[],n=[];let i=r;const s=r-Bi+1+hc.length;for(let o=0;o<s;o++){const l=Math.pow(2,i);t.push(l);let a=1/l;o>r-Bi?a=hc[o-r+Bi-1]:o===0&&(a=0),n.push(a);const c=1/(l-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,m=6,_=3,g=2,p=1,x=new Float32Array(_*m*f),y=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let T=0;T<f;T++){const w=T%3*2/3-1,R=T>2?0:-1,S=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];x.set(S,_*m*T),y.set(d,g*m*T);const M=[T,T,T,T,T,T];v.set(M,p*m*T)}const A=new dt;A.setAttribute("position",new xt(x,_)),A.setAttribute("uv",new xt(y,g)),A.setAttribute("faceIndex",new xt(v,p)),e.push(A),i>Bi&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function fc(r,e,t){const n=new nn(r,e,t);return n.texture.mapping=Fr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function mr(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function Tg(r,e,t){const n=new Float32Array(ui),i=new P(0,1,0);return new bt({name:"SphericalGaussianBlur",defines:{n:ui,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:nl(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function pc(){return new bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nl(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function mc(){return new bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function nl(){return`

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
	`}function Eg(r){let e=new WeakMap,t=null;function n(l){if(l&&l.isTexture){const a=l.mapping,c=a===qo||a===jo,u=a===Hi||a===Vi;if(c||u){let h=e.get(l);const d=h!==void 0?h.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==d)return t===null&&(t=new Ca(r)),h=c?t.fromEquirectangular(l,h):t.fromCubemap(l,h),h.texture.pmremVersion=l.pmremVersion,e.set(l,h),h.texture;if(h!==void 0)return h.texture;{const f=l.image;return c&&f&&f.height>0||u&&f&&i(f)?(t===null&&(t=new Ca(r)),h=c?t.fromEquirectangular(l):t.fromCubemap(l),h.texture.pmremVersion=l.pmremVersion,e.set(l,h),l.addEventListener("dispose",s),h.texture):null}}}return l}function i(l){let a=0;const c=6;for(let u=0;u<c;u++)l[u]!==void 0&&a++;return a===c}function s(l){const a=l.target;a.removeEventListener("dispose",s);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function wg(r){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Er("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Ag(r,e,t,n){const i={},s=new WeakMap;function o(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete i[d.id];const f=s.get(d);f&&(e.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function l(h,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function a(h){const d=h.attributes;for(const f in d)e.update(d[f],r.ARRAY_BUFFER)}function c(h){const d=[],f=h.index,m=h.attributes.position;let _=0;if(f!==null){const x=f.array;_=f.version;for(let y=0,v=x.length;y<v;y+=3){const A=x[y+0],T=x[y+1],w=x[y+2];d.push(A,T,T,w,w,A)}}else if(m!==void 0){const x=m.array;_=m.version;for(let y=0,v=x.length/3-1;y<v;y+=3){const A=y+0,T=y+1,w=y+2;d.push(A,T,T,w,w,A)}}else return;const g=new(mh(d)?xh:yh)(d,1);g.version=_;const p=s.get(h);p&&e.remove(p),s.set(h,g)}function u(h){const d=s.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return s.get(h)}return{get:l,update:a,getWireframeAttribute:u}}function Rg(r,e,t){let n;function i(d){n=d}let s,o;function l(d){s=d.type,o=d.bytesPerElement}function a(d,f){r.drawElements(n,f,s,d*o),t.update(f,n,1)}function c(d,f,m){m!==0&&(r.drawElementsInstanced(n,f,s,d*o,m),t.update(f,n,m))}function u(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function h(d,f,m,_){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,_,0,m);let p=0;for(let x=0;x<m;x++)p+=f[x]*_[x];t.update(p,n,1)}}this.setMode=i,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Cg(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,l){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=l*(s/3);break;case r.LINES:t.lines+=l*(s/2);break;case r.LINE_STRIP:t.lines+=l*(s-1);break;case r.LINE_LOOP:t.lines+=l*s;break;case r.POINTS:t.points+=l*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Pg(r,e,t){const n=new WeakMap,i=new Ze;function s(o,l,a){const c=o.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(l);if(d===void 0||d.count!==h){let M=function(){R.dispose(),n.delete(l),l.removeEventListener("dispose",M)};var f=M;d!==void 0&&d.texture.dispose();const m=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,g=l.morphAttributes.color!==void 0,p=l.morphAttributes.position||[],x=l.morphAttributes.normal||[],y=l.morphAttributes.color||[];let v=0;m===!0&&(v=1),_===!0&&(v=2),g===!0&&(v=3);let A=l.attributes.position.count*v,T=1;A>e.maxTextureSize&&(T=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const w=new Float32Array(A*T*4*h),R=new gh(w,A,T,h);R.type=pn,R.needsUpdate=!0;const S=v*4;for(let L=0;L<h;L++){const O=p[L],B=x[L],V=y[L],q=A*T*4*L;for(let W=0;W<O.count;W++){const $=W*S;m===!0&&(i.fromBufferAttribute(O,W),w[q+$+0]=i.x,w[q+$+1]=i.y,w[q+$+2]=i.z,w[q+$+3]=0),_===!0&&(i.fromBufferAttribute(B,W),w[q+$+4]=i.x,w[q+$+5]=i.y,w[q+$+6]=i.z,w[q+$+7]=0),g===!0&&(i.fromBufferAttribute(V,W),w[q+$+8]=i.x,w[q+$+9]=i.y,w[q+$+10]=i.z,w[q+$+11]=V.itemSize===4?i.w:1)}}d={count:h,texture:R,size:new se(A,T)},n.set(l,d),l.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const _=l.morphTargetsRelative?1:1-m;a.getUniforms().setValue(r,"morphTargetBaseInfluence",_),a.getUniforms().setValue(r,"morphTargetInfluences",c)}a.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),a.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function Lg(r,e,t,n){let i=new WeakMap;function s(a){const c=n.render.frame,u=a.geometry,h=e.get(a,u);if(i.get(h)!==c&&(e.update(h),i.set(h,c)),a.isInstancedMesh&&(a.hasEventListener("dispose",l)===!1&&a.addEventListener("dispose",l),i.get(a)!==c&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),i.set(a,c))),a.isSkinnedMesh){const d=a.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return h}function o(){i=new WeakMap}function l(a){const c=a.target;c.removeEventListener("dispose",l),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}const Fh=new Tt,gc=new Lh(1,1),kh=new gh,Gh=new dd,zh=new bh,_c=[],vc=[],yc=new Float32Array(16),xc=new Float32Array(9),Mc=new Float32Array(4);function Qi(r,e,t){const n=r[0];if(n<=0||n>0)return r;const i=e*t;let s=_c[i];if(s===void 0&&(s=new Float32Array(i),_c[i]=s),e!==0){n.toArray(s,0);for(let o=1,l=0;o!==e;++o)l+=t,r[o].toArray(s,l)}return s}function Et(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function wt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Vr(r,e){let t=vc[e];t===void 0&&(t=new Int32Array(e),vc[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Ig(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Dg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;r.uniform2fv(this.addr,e),wt(t,e)}}function Ng(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;r.uniform3fv(this.addr,e),wt(t,e)}}function Ug(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;r.uniform4fv(this.addr,e),wt(t,e)}}function Og(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,n))return;Mc.set(n),r.uniformMatrix2fv(this.addr,!1,Mc),wt(t,n)}}function Bg(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,n))return;xc.set(n),r.uniformMatrix3fv(this.addr,!1,xc),wt(t,n)}}function Fg(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,n))return;yc.set(n),r.uniformMatrix4fv(this.addr,!1,yc),wt(t,n)}}function kg(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Gg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;r.uniform2iv(this.addr,e),wt(t,e)}}function zg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;r.uniform3iv(this.addr,e),wt(t,e)}}function Hg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;r.uniform4iv(this.addr,e),wt(t,e)}}function Vg(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Wg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;r.uniform2uiv(this.addr,e),wt(t,e)}}function Xg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;r.uniform3uiv(this.addr,e),wt(t,e)}}function Yg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;r.uniform4uiv(this.addr,e),wt(t,e)}}function qg(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(gc.compareFunction=ph,s=gc):s=Fh,t.setTexture2D(e||s,i)}function jg(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Gh,i)}function Kg(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||zh,i)}function $g(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||kh,i)}function Jg(r){switch(r){case 5126:return Ig;case 35664:return Dg;case 35665:return Ng;case 35666:return Ug;case 35674:return Og;case 35675:return Bg;case 35676:return Fg;case 5124:case 35670:return kg;case 35667:case 35671:return Gg;case 35668:case 35672:return zg;case 35669:case 35673:return Hg;case 5125:return Vg;case 36294:return Wg;case 36295:return Xg;case 36296:return Yg;case 35678:case 36198:case 36298:case 36306:case 35682:return qg;case 35679:case 36299:case 36307:return jg;case 35680:case 36300:case 36308:case 36293:return Kg;case 36289:case 36303:case 36311:case 36292:return $g}}function Zg(r,e){r.uniform1fv(this.addr,e)}function Qg(r,e){const t=Qi(e,this.size,2);r.uniform2fv(this.addr,t)}function e0(r,e){const t=Qi(e,this.size,3);r.uniform3fv(this.addr,t)}function t0(r,e){const t=Qi(e,this.size,4);r.uniform4fv(this.addr,t)}function n0(r,e){const t=Qi(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function i0(r,e){const t=Qi(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function s0(r,e){const t=Qi(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function r0(r,e){r.uniform1iv(this.addr,e)}function o0(r,e){r.uniform2iv(this.addr,e)}function a0(r,e){r.uniform3iv(this.addr,e)}function l0(r,e){r.uniform4iv(this.addr,e)}function c0(r,e){r.uniform1uiv(this.addr,e)}function h0(r,e){r.uniform2uiv(this.addr,e)}function u0(r,e){r.uniform3uiv(this.addr,e)}function d0(r,e){r.uniform4uiv(this.addr,e)}function f0(r,e,t){const n=this.cache,i=e.length,s=Vr(t,i);Et(n,s)||(r.uniform1iv(this.addr,s),wt(n,s));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Fh,s[o])}function p0(r,e,t){const n=this.cache,i=e.length,s=Vr(t,i);Et(n,s)||(r.uniform1iv(this.addr,s),wt(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Gh,s[o])}function m0(r,e,t){const n=this.cache,i=e.length,s=Vr(t,i);Et(n,s)||(r.uniform1iv(this.addr,s),wt(n,s));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||zh,s[o])}function g0(r,e,t){const n=this.cache,i=e.length,s=Vr(t,i);Et(n,s)||(r.uniform1iv(this.addr,s),wt(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||kh,s[o])}function _0(r){switch(r){case 5126:return Zg;case 35664:return Qg;case 35665:return e0;case 35666:return t0;case 35674:return n0;case 35675:return i0;case 35676:return s0;case 5124:case 35670:return r0;case 35667:case 35671:return o0;case 35668:case 35672:return a0;case 35669:case 35673:return l0;case 5125:return c0;case 36294:return h0;case 36295:return u0;case 36296:return d0;case 35678:case 36198:case 36298:case 36306:case 35682:return f0;case 35679:case 36299:case 36307:return p0;case 35680:case 36300:case 36308:case 36293:return m0;case 36289:case 36303:case 36311:case 36292:return g0}}class v0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Jg(t.type)}}class y0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_0(t.type)}}class x0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const l=i[s];l.setValue(e,t[l.id],n)}}}const Po=/(\w+)(\])?(\[|\.)?/g;function Sc(r,e){r.seq.push(e),r.map[e.id]=e}function M0(r,e,t){const n=r.name,i=n.length;for(Po.lastIndex=0;;){const s=Po.exec(n),o=Po.lastIndex;let l=s[1];const a=s[2]==="]",c=s[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===i){Sc(t,c===void 0?new v0(l,r,e):new y0(l,r,e));break}else{let h=t.map[l];h===void 0&&(h=new x0(l),Sc(t,h)),t=h}}}class wr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=e.getActiveUniform(t,i),o=e.getUniformLocation(t,s.name);M0(s,o,this)}}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){const l=t[s],a=n[l.id];a.needsUpdate!==!1&&l.setValue(e,a.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function bc(r,e,t){const n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}const S0=37297;let b0=0;function T0(r,e){const t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){const l=o+1;n.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return n.join(`
`)}const Tc=new Ue;function E0(r){ze._getMatrix(Tc,ze.workingColorSpace,r);const e=`mat3( ${Tc.elements.map(t=>t.toFixed(4))} )`;switch(ze.getTransfer(r)){case Pr:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Ec(r,e,t){const n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+T0(r.getShaderSource(e),o)}else return i}function w0(r,e){const t=E0(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function A0(r,e){let t;switch(e){case Kc:t="Linear";break;case $c:t="Reinhard";break;case Jc:t="Cineon";break;case Oa:t="ACESFilmic";break;case Qc:t="AgX";break;case eh:t="Neutral";break;case Zc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const gr=new P;function R0(){ze.getLuminanceCoefficients(gr);const r=gr.x.toFixed(4),e=gr.y.toFixed(4),t=gr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function C0(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ys).join(`
`)}function P0(r){const e=[];for(const t in r){const n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function L0(r,e){const t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(e,i),o=s.name;let l=1;s.type===r.FLOAT_MAT2&&(l=2),s.type===r.FLOAT_MAT3&&(l=3),s.type===r.FLOAT_MAT4&&(l=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:l}}return t}function ys(r){return r!==""}function wc(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ac(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const I0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pa(r){return r.replace(I0,N0)}const D0=new Map;function N0(r,e){let t=Fe[e];if(t===void 0){const n=D0.get(e);if(n!==void 0)t=Fe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Pa(t)}const U0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rc(r){return r.replace(U0,O0)}function O0(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Cc(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function B0(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Ua?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===qc?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Ln&&(e="SHADOWMAP_TYPE_VSM"),e}function F0(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Hi:case Vi:e="ENVMAP_TYPE_CUBE";break;case Fr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function k0(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Vi:e="ENVMAP_MODE_REFRACTION";break}return e}function G0(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case jc:e="ENVMAP_BLENDING_MULTIPLY";break;case Tu:e="ENVMAP_BLENDING_MIX";break;case Eu:e="ENVMAP_BLENDING_ADD";break}return e}function z0(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function H0(r,e,t,n){const i=r.getContext(),s=t.defines;let o=t.vertexShader,l=t.fragmentShader;const a=B0(t),c=F0(t),u=k0(t),h=G0(t),d=z0(t),f=C0(t),m=P0(s),_=i.createProgram();let g,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ys).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ys).join(`
`),p.length>0&&(p+=`
`)):(g=[Cc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ys).join(`
`),p=[Cc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zn?"#define TONE_MAPPING":"",t.toneMapping!==Zn?Fe.tonemapping_pars_fragment:"",t.toneMapping!==Zn?A0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,w0("linearToOutputTexel",t.outputColorSpace),R0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ys).join(`
`)),o=Pa(o),o=wc(o,t),o=Ac(o,t),l=Pa(l),l=wc(l,t),l=Ac(l,t),o=Rc(o),l=Rc(l),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Sl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=x+g+o,v=x+p+l,A=bc(i,i.VERTEX_SHADER,y),T=bc(i,i.FRAGMENT_SHADER,v);i.attachShader(_,A),i.attachShader(_,T),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function w(L){if(r.debug.checkShaderErrors){const O=i.getProgramInfoLog(_).trim(),B=i.getShaderInfoLog(A).trim(),V=i.getShaderInfoLog(T).trim();let q=!0,W=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(q=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,A,T);else{const $=Ec(i,A,"vertex"),z=Ec(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+O+`
`+$+`
`+z)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(B===""||V==="")&&(W=!1);W&&(L.diagnostics={runnable:q,programLog:O,vertexShader:{log:B,prefix:g},fragmentShader:{log:V,prefix:p}})}i.deleteShader(A),i.deleteShader(T),R=new wr(i,_),S=L0(i,_)}let R;this.getUniforms=function(){return R===void 0&&w(this),R};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(_,S0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=b0++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=T,this}let V0=0;class W0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new X0(e),t.set(e,n)),n}}class X0{constructor(e){this.id=V0++,this.code=e,this.usedTimes=0}}function Y0(r,e,t,n,i,s,o){const l=new _h,a=new W0,c=new Set,u=[],h=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,M,L,O,B){const V=O.fog,q=B.geometry,W=S.isMeshStandardMaterial?O.environment:null,$=(S.isMeshStandardMaterial?t:e).get(S.envMap||W),z=$&&$.mapping===Fr?$.image.height:null,ie=m[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const oe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Me=oe!==void 0?oe.length:0;let Oe=0;q.morphAttributes.position!==void 0&&(Oe=1),q.morphAttributes.normal!==void 0&&(Oe=2),q.morphAttributes.color!==void 0&&(Oe=3);let tt,X,te,ye;if(ie){const nt=vn[ie];tt=nt.vertexShader,X=nt.fragmentShader}else tt=S.vertexShader,X=S.fragmentShader,a.update(S),te=a.getVertexShaderID(S),ye=a.getFragmentShaderID(S);const le=r.getRenderTarget(),we=r.state.buffers.depth.getReversed(),$e=B.isInstancedMesh===!0,Ce=B.isBatchedMesh===!0,gt=!!S.map,ft=!!S.matcap,He=!!$,I=!!S.aoMap,Kt=!!S.lightMap,Xe=!!S.bumpMap,Ve=!!S.normalMap,be=!!S.displacementMap,ht=!!S.emissiveMap,Se=!!S.metalnessMap,C=!!S.roughnessMap,b=S.anisotropy>0,F=S.clearcoat>0,j=S.dispersion>0,J=S.iridescence>0,Y=S.sheen>0,xe=S.transmission>0,ce=b&&!!S.anisotropyMap,me=F&&!!S.clearcoatMap,Ye=F&&!!S.clearcoatNormalMap,ee=F&&!!S.clearcoatRoughnessMap,ge=J&&!!S.iridescenceMap,Ae=J&&!!S.iridescenceThicknessMap,Le=Y&&!!S.sheenColorMap,_e=Y&&!!S.sheenRoughnessMap,We=!!S.specularMap,Be=!!S.specularColorMap,at=!!S.specularIntensityMap,D=xe&&!!S.transmissionMap,he=xe&&!!S.thicknessMap,H=!!S.gradientMap,K=!!S.alphaMap,de=S.alphaTest>0,ue=!!S.alphaHash,Ne=!!S.extensions;let pt=Zn;S.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(pt=r.toneMapping);const It={shaderID:ie,shaderType:S.type,shaderName:S.name,vertexShader:tt,fragmentShader:X,defines:S.defines,customVertexShaderID:te,customFragmentShaderID:ye,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Ce,batchingColor:Ce&&B._colorsTexture!==null,instancing:$e,instancingColor:$e&&B.instanceColor!==null,instancingMorph:$e&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:le===null?r.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Ot,alphaToCoverage:!!S.alphaToCoverage,map:gt,matcap:ft,envMap:He,envMapMode:He&&$.mapping,envMapCubeUVHeight:z,aoMap:I,lightMap:Kt,bumpMap:Xe,normalMap:Ve,displacementMap:d&&be,emissiveMap:ht,normalMapObjectSpace:Ve&&S.normalMapType===Lu,normalMapTangentSpace:Ve&&S.normalMapType===fh,metalnessMap:Se,roughnessMap:C,anisotropy:b,anisotropyMap:ce,clearcoat:F,clearcoatMap:me,clearcoatNormalMap:Ye,clearcoatRoughnessMap:ee,dispersion:j,iridescence:J,iridescenceMap:ge,iridescenceThicknessMap:Ae,sheen:Y,sheenColorMap:Le,sheenRoughnessMap:_e,specularMap:We,specularColorMap:Be,specularIntensityMap:at,transmission:xe,transmissionMap:D,thicknessMap:he,gradientMap:H,opaque:S.transparent===!1&&S.blending===Fi&&S.alphaToCoverage===!1,alphaMap:K,alphaTest:de,alphaHash:ue,combine:S.combine,mapUv:gt&&_(S.map.channel),aoMapUv:I&&_(S.aoMap.channel),lightMapUv:Kt&&_(S.lightMap.channel),bumpMapUv:Xe&&_(S.bumpMap.channel),normalMapUv:Ve&&_(S.normalMap.channel),displacementMapUv:be&&_(S.displacementMap.channel),emissiveMapUv:ht&&_(S.emissiveMap.channel),metalnessMapUv:Se&&_(S.metalnessMap.channel),roughnessMapUv:C&&_(S.roughnessMap.channel),anisotropyMapUv:ce&&_(S.anisotropyMap.channel),clearcoatMapUv:me&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:Ye&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:_e&&_(S.sheenRoughnessMap.channel),specularMapUv:We&&_(S.specularMap.channel),specularColorMapUv:Be&&_(S.specularColorMap.channel),specularIntensityMapUv:at&&_(S.specularIntensityMap.channel),transmissionMapUv:D&&_(S.transmissionMap.channel),thicknessMapUv:he&&_(S.thicknessMap.channel),alphaMapUv:K&&_(S.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Ve||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!q.attributes.uv&&(gt||K),fog:!!V,useFog:S.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:we,skinning:B.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:Oe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:r.shadowMap.enabled&&L.length>0,shadowMapType:r.shadowMap.type,toneMapping:pt,decodeVideoTexture:gt&&S.map.isVideoTexture===!0&&ze.getTransfer(S.map.colorSpace)===it,decodeVideoTextureEmissive:ht&&S.emissiveMap.isVideoTexture===!0&&ze.getTransfer(S.emissiveMap.colorSpace)===it,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===yt,flipSided:S.side===Ut,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ne&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&S.extensions.multiDraw===!0||Ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return It.vertexUv1s=c.has(1),It.vertexUv2s=c.has(2),It.vertexUv3s=c.has(3),c.clear(),It}function p(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const L in S.defines)M.push(L),M.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(x(M,S),y(M,S),M.push(r.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function x(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function y(S,M){l.disableAll(),M.supportsVertexTextures&&l.enable(0),M.instancing&&l.enable(1),M.instancingColor&&l.enable(2),M.instancingMorph&&l.enable(3),M.matcap&&l.enable(4),M.envMap&&l.enable(5),M.normalMapObjectSpace&&l.enable(6),M.normalMapTangentSpace&&l.enable(7),M.clearcoat&&l.enable(8),M.iridescence&&l.enable(9),M.alphaTest&&l.enable(10),M.vertexColors&&l.enable(11),M.vertexAlphas&&l.enable(12),M.vertexUv1s&&l.enable(13),M.vertexUv2s&&l.enable(14),M.vertexUv3s&&l.enable(15),M.vertexTangents&&l.enable(16),M.anisotropy&&l.enable(17),M.alphaHash&&l.enable(18),M.batching&&l.enable(19),M.dispersion&&l.enable(20),M.batchingColor&&l.enable(21),S.push(l.mask),l.disableAll(),M.fog&&l.enable(0),M.useFog&&l.enable(1),M.flatShading&&l.enable(2),M.logarithmicDepthBuffer&&l.enable(3),M.reverseDepthBuffer&&l.enable(4),M.skinning&&l.enable(5),M.morphTargets&&l.enable(6),M.morphNormals&&l.enable(7),M.morphColors&&l.enable(8),M.premultipliedAlpha&&l.enable(9),M.shadowMapEnabled&&l.enable(10),M.doubleSided&&l.enable(11),M.flipSided&&l.enable(12),M.useDepthPacking&&l.enable(13),M.dithering&&l.enable(14),M.transmission&&l.enable(15),M.sheen&&l.enable(16),M.opaque&&l.enable(17),M.pointsUvs&&l.enable(18),M.decodeVideoTexture&&l.enable(19),M.decodeVideoTextureEmissive&&l.enable(20),M.alphaToCoverage&&l.enable(21),S.push(l.mask)}function v(S){const M=m[S.type];let L;if(M){const O=vn[M];L=Ds.clone(O.uniforms)}else L=S.uniforms;return L}function A(S,M){let L;for(let O=0,B=u.length;O<B;O++){const V=u[O];if(V.cacheKey===M){L=V,++L.usedTimes;break}}return L===void 0&&(L=new H0(r,M,S,s),u.push(L)),L}function T(S){if(--S.usedTimes===0){const M=u.indexOf(S);u[M]=u[u.length-1],u.pop(),S.destroy()}}function w(S){a.remove(S)}function R(){a.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:A,releaseProgram:T,releaseShaderCache:w,programs:u,dispose:R}}function q0(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let l=r.get(o);return l===void 0&&(l={},r.set(o,l)),l}function n(o){r.delete(o)}function i(o,l,a){r.get(o)[l]=a}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function j0(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Pc(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Lc(){const r=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(h,d,f,m,_,g){let p=r[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:m,renderOrder:h.renderOrder,z:_,group:g},r[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=_,p.group=g),e++,p}function l(h,d,f,m,_,g){const p=o(h,d,f,m,_,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function a(h,d,f,m,_,g){const p=o(h,d,f,m,_,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(h,d){t.length>1&&t.sort(h||j0),n.length>1&&n.sort(d||Pc),i.length>1&&i.sort(d||Pc)}function u(){for(let h=e,d=r.length;h<d;h++){const f=r[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:l,unshift:a,finish:u,sort:c}}function K0(){let r=new WeakMap;function e(n,i){const s=r.get(n);let o;return s===void 0?(o=new Lc,r.set(n,[o])):i>=s.length?(o=new Lc,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function $0(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Q};break;case"SpotLight":t={position:new P,direction:new P,color:new Q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Q,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Q,groundColor:new Q};break;case"RectAreaLight":t={color:new Q,position:new P,halfWidth:new P,halfHeight:new P};break}return r[e.id]=t,t}}}function J0(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let Z0=0;function Q0(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function e_(r){const e=new $0,t=J0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);const i=new P,s=new De,o=new De;function l(c){let u=0,h=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,x=0,y=0,v=0,A=0,T=0,w=0;c.sort(Q0);for(let S=0,M=c.length;S<M;S++){const L=c[S],O=L.color,B=L.intensity,V=L.distance,q=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=O.r*B,h+=O.g*B,d+=O.b*B;else if(L.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(L.sh.coefficients[W],B);w++}else if(L.isDirectionalLight){const W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const $=L.shadow,z=t.get(L);z.shadowIntensity=$.intensity,z.shadowBias=$.bias,z.shadowNormalBias=$.normalBias,z.shadowRadius=$.radius,z.shadowMapSize=$.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=L.shadow.matrix,x++}n.directional[f]=W,f++}else if(L.isSpotLight){const W=e.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(O).multiplyScalar(B),W.distance=V,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,n.spot[_]=W;const $=L.shadow;if(L.map&&(n.spotLightMap[A]=L.map,A++,$.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[_]=$.matrix,L.castShadow){const z=t.get(L);z.shadowIntensity=$.intensity,z.shadowBias=$.bias,z.shadowNormalBias=$.normalBias,z.shadowRadius=$.radius,z.shadowMapSize=$.mapSize,n.spotShadow[_]=z,n.spotShadowMap[_]=q,v++}_++}else if(L.isRectAreaLight){const W=e.get(L);W.color.copy(O).multiplyScalar(B),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=W,g++}else if(L.isPointLight){const W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){const $=L.shadow,z=t.get(L);z.shadowIntensity=$.intensity,z.shadowBias=$.bias,z.shadowNormalBias=$.normalBias,z.shadowRadius=$.radius,z.shadowMapSize=$.mapSize,z.shadowCameraNear=$.camera.near,z.shadowCameraFar=$.camera.far,n.pointShadow[m]=z,n.pointShadowMap[m]=q,n.pointShadowMatrix[m]=L.shadow.matrix,y++}n.point[m]=W,m++}else if(L.isHemisphereLight){const W=e.get(L);W.skyColor.copy(L.color).multiplyScalar(B),W.groundColor.copy(L.groundColor).multiplyScalar(B),n.hemi[p]=W,p++}}g>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=re.LTC_FLOAT_1,n.rectAreaLTC2=re.LTC_FLOAT_2):(n.rectAreaLTC1=re.LTC_HALF_1,n.rectAreaLTC2=re.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==f||R.pointLength!==m||R.spotLength!==_||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==x||R.numPointShadows!==y||R.numSpotShadows!==v||R.numSpotMaps!==A||R.numLightProbes!==w)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+A-T,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=w,R.directionalLength=f,R.pointLength=m,R.spotLength=_,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=x,R.numPointShadows=y,R.numSpotShadows=v,R.numSpotMaps=A,R.numLightProbes=w,n.version=Z0++)}function a(c,u){let h=0,d=0,f=0,m=0,_=0;const g=u.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){const y=c[p];if(y.isDirectionalLight){const v=n.directional[h];v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),h++}else if(y.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),f++}else if(y.isRectAreaLight){const v=n.rectArea[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),o.identity(),s.copy(y.matrixWorld),s.premultiply(g),o.extractRotation(s),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:l,setupView:a,state:n}}function Ic(r){const e=new e_(r),t=[],n=[];function i(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function l(){e.setup(t)}function a(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:l,setupLightsView:a,pushLight:s,pushShadow:o}}function t_(r){let e=new WeakMap;function t(i,s=0){const o=e.get(i);let l;return o===void 0?(l=new Ic(r),e.set(i,[l])):s>=o.length?(l=new Ic(r),o.push(l)):l=o[s],l}function n(){e=new WeakMap}return{get:t,dispose:n}}const n_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function s_(r,e,t){let n=new ja;const i=new se,s=new se,o=new Ze,l=new tf({depthPacking:Pu}),a=new nf,c={},u=t.maxTextureSize,h={[On]:Ut,[Ut]:On,[yt]:yt},d=new bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:n_,fragmentShader:i_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new dt;m.setAttribute("position",new xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ne(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ua;let p=this.type;this.render=function(T,w,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;const S=r.getRenderTarget(),M=r.getActiveCubeFace(),L=r.getActiveMipmapLevel(),O=r.state;O.setBlending(Nn),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const B=p!==Ln&&this.type===Ln,V=p===Ln&&this.type!==Ln;for(let q=0,W=T.length;q<W;q++){const $=T[q],z=$.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);const ie=z.getFrameExtents();if(i.multiply(ie),s.copy(z.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/ie.x),i.x=s.x*ie.x,z.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/ie.y),i.y=s.y*ie.y,z.mapSize.y=s.y)),z.map===null||B===!0||V===!0){const Me=this.type!==Ln?{minFilter:Vt,magFilter:Vt}:{};z.map!==null&&z.map.dispose(),z.map=new nn(i.x,i.y,Me),z.map.texture.name=$.name+".shadowMap",z.camera.updateProjectionMatrix()}r.setRenderTarget(z.map),r.clear();const oe=z.getViewportCount();for(let Me=0;Me<oe;Me++){const Oe=z.getViewport(Me);o.set(s.x*Oe.x,s.y*Oe.y,s.x*Oe.z,s.y*Oe.w),O.viewport(o),z.updateMatrices($,Me),n=z.getFrustum(),v(w,R,z.camera,$,this.type)}z.isPointLightShadow!==!0&&this.type===Ln&&x(z,R),z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,r.setRenderTarget(S,M,L)};function x(T,w){const R=e.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new nn(i.x,i.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(w,null,R,d,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(w,null,R,f,_,null)}function y(T,w,R,S){let M=null;const L=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)M=L;else if(M=R.isPointLight===!0?a:l,r.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const O=M.uuid,B=w.uuid;let V=c[O];V===void 0&&(V={},c[O]=V);let q=V[B];q===void 0&&(q=M.clone(),V[B]=q,w.addEventListener("dispose",A)),M=q}if(M.visible=w.visible,M.wireframe=w.wireframe,S===Ln?M.side=w.shadowSide!==null?w.shadowSide:w.side:M.side=w.shadowSide!==null?w.shadowSide:h[w.side],M.alphaMap=w.alphaMap,M.alphaTest=w.alphaTest,M.map=w.map,M.clipShadows=w.clipShadows,M.clippingPlanes=w.clippingPlanes,M.clipIntersection=w.clipIntersection,M.displacementMap=w.displacementMap,M.displacementScale=w.displacementScale,M.displacementBias=w.displacementBias,M.wireframeLinewidth=w.wireframeLinewidth,M.linewidth=w.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const O=r.properties.get(M);O.light=R}return M}function v(T,w,R,S,M){if(T.visible===!1)return;if(T.layers.test(w.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Ln)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);const B=e.update(T),V=T.material;if(Array.isArray(V)){const q=B.groups;for(let W=0,$=q.length;W<$;W++){const z=q[W],ie=V[z.materialIndex];if(ie&&ie.visible){const oe=y(T,ie,S,M);T.onBeforeShadow(r,T,w,R,B,oe,z),r.renderBufferDirect(R,null,B,oe,T,z),T.onAfterShadow(r,T,w,R,B,oe,z)}}}else if(V.visible){const q=y(T,V,S,M);T.onBeforeShadow(r,T,w,R,B,q,null),r.renderBufferDirect(R,null,B,q,T,null),T.onAfterShadow(r,T,w,R,B,q,null)}}const O=T.children;for(let B=0,V=O.length;B<V;B++)v(O[B],w,R,S,M)}function A(T){T.target.removeEventListener("dispose",A);for(const R in c){const S=c[R],M=T.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const r_={[Go]:zo,[Ho]:Xo,[Vo]:Yo,[zi]:Wo,[zo]:Go,[Xo]:Ho,[Yo]:Vo,[Wo]:zi};function o_(r,e){function t(){let D=!1;const he=new Ze;let H=null;const K=new Ze(0,0,0,0);return{setMask:function(de){H!==de&&!D&&(r.colorMask(de,de,de,de),H=de)},setLocked:function(de){D=de},setClear:function(de,ue,Ne,pt,It){It===!0&&(de*=pt,ue*=pt,Ne*=pt),he.set(de,ue,Ne,pt),K.equals(he)===!1&&(r.clearColor(de,ue,Ne,pt),K.copy(he))},reset:function(){D=!1,H=null,K.set(-1,0,0,0)}}}function n(){let D=!1,he=!1,H=null,K=null,de=null;return{setReversed:function(ue){if(he!==ue){const Ne=e.get("EXT_clip_control");ue?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),he=ue;const pt=de;de=null,this.setClear(pt)}},getReversed:function(){return he},setTest:function(ue){ue?le(r.DEPTH_TEST):we(r.DEPTH_TEST)},setMask:function(ue){H!==ue&&!D&&(r.depthMask(ue),H=ue)},setFunc:function(ue){if(he&&(ue=r_[ue]),K!==ue){switch(ue){case Go:r.depthFunc(r.NEVER);break;case zo:r.depthFunc(r.ALWAYS);break;case Ho:r.depthFunc(r.LESS);break;case zi:r.depthFunc(r.LEQUAL);break;case Vo:r.depthFunc(r.EQUAL);break;case Wo:r.depthFunc(r.GEQUAL);break;case Xo:r.depthFunc(r.GREATER);break;case Yo:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}K=ue}},setLocked:function(ue){D=ue},setClear:function(ue){de!==ue&&(he&&(ue=1-ue),r.clearDepth(ue),de=ue)},reset:function(){D=!1,H=null,K=null,de=null,he=!1}}}function i(){let D=!1,he=null,H=null,K=null,de=null,ue=null,Ne=null,pt=null,It=null;return{setTest:function(nt){D||(nt?le(r.STENCIL_TEST):we(r.STENCIL_TEST))},setMask:function(nt){he!==nt&&!D&&(r.stencilMask(nt),he=nt)},setFunc:function(nt,rn,Tn){(H!==nt||K!==rn||de!==Tn)&&(r.stencilFunc(nt,rn,Tn),H=nt,K=rn,de=Tn)},setOp:function(nt,rn,Tn){(ue!==nt||Ne!==rn||pt!==Tn)&&(r.stencilOp(nt,rn,Tn),ue=nt,Ne=rn,pt=Tn)},setLocked:function(nt){D=nt},setClear:function(nt){It!==nt&&(r.clearStencil(nt),It=nt)},reset:function(){D=!1,he=null,H=null,K=null,de=null,ue=null,Ne=null,pt=null,It=null}}}const s=new t,o=new n,l=new i,a=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,x=null,y=null,v=null,A=null,T=null,w=new Q(0,0,0),R=0,S=!1,M=null,L=null,O=null,B=null,V=null;const q=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,$=0;const z=r.getParameter(r.VERSION);z.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(z)[1]),W=$>=1):z.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),W=$>=2);let ie=null,oe={};const Me=r.getParameter(r.SCISSOR_BOX),Oe=r.getParameter(r.VIEWPORT),tt=new Ze().fromArray(Me),X=new Ze().fromArray(Oe);function te(D,he,H,K){const de=new Uint8Array(4),ue=r.createTexture();r.bindTexture(D,ue),r.texParameteri(D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(D,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ne=0;Ne<H;Ne++)D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY?r.texImage3D(he,0,r.RGBA,1,1,K,0,r.RGBA,r.UNSIGNED_BYTE,de):r.texImage2D(he+Ne,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,de);return ue}const ye={};ye[r.TEXTURE_2D]=te(r.TEXTURE_2D,r.TEXTURE_2D,1),ye[r.TEXTURE_CUBE_MAP]=te(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[r.TEXTURE_2D_ARRAY]=te(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),ye[r.TEXTURE_3D]=te(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),l.setClear(0),le(r.DEPTH_TEST),o.setFunc(zi),Xe(!1),Ve(pl),le(r.CULL_FACE),I(Nn);function le(D){u[D]!==!0&&(r.enable(D),u[D]=!0)}function we(D){u[D]!==!1&&(r.disable(D),u[D]=!1)}function $e(D,he){return h[D]!==he?(r.bindFramebuffer(D,he),h[D]=he,D===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=he),D===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=he),!0):!1}function Ce(D,he){let H=f,K=!1;if(D){H=d.get(he),H===void 0&&(H=[],d.set(he,H));const de=D.textures;if(H.length!==de.length||H[0]!==r.COLOR_ATTACHMENT0){for(let ue=0,Ne=de.length;ue<Ne;ue++)H[ue]=r.COLOR_ATTACHMENT0+ue;H.length=de.length,K=!0}}else H[0]!==r.BACK&&(H[0]=r.BACK,K=!0);K&&r.drawBuffers(H)}function gt(D){return m!==D?(r.useProgram(D),m=D,!0):!1}const ft={[hi]:r.FUNC_ADD,[au]:r.FUNC_SUBTRACT,[lu]:r.FUNC_REVERSE_SUBTRACT};ft[cu]=r.MIN,ft[hu]=r.MAX;const He={[uu]:r.ZERO,[du]:r.ONE,[fu]:r.SRC_COLOR,[Fo]:r.SRC_ALPHA,[yu]:r.SRC_ALPHA_SATURATE,[_u]:r.DST_COLOR,[mu]:r.DST_ALPHA,[pu]:r.ONE_MINUS_SRC_COLOR,[ko]:r.ONE_MINUS_SRC_ALPHA,[vu]:r.ONE_MINUS_DST_COLOR,[gu]:r.ONE_MINUS_DST_ALPHA,[xu]:r.CONSTANT_COLOR,[Mu]:r.ONE_MINUS_CONSTANT_COLOR,[Su]:r.CONSTANT_ALPHA,[bu]:r.ONE_MINUS_CONSTANT_ALPHA};function I(D,he,H,K,de,ue,Ne,pt,It,nt){if(D===Nn){_===!0&&(we(r.BLEND),_=!1);return}if(_===!1&&(le(r.BLEND),_=!0),D!==ou){if(D!==g||nt!==S){if((p!==hi||v!==hi)&&(r.blendEquation(r.FUNC_ADD),p=hi,v=hi),nt)switch(D){case Fi:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ct:r.blendFunc(r.ONE,r.ONE);break;case ml:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case gl:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Fi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ct:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case ml:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case gl:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}x=null,y=null,A=null,T=null,w.set(0,0,0),R=0,g=D,S=nt}return}de=de||he,ue=ue||H,Ne=Ne||K,(he!==p||de!==v)&&(r.blendEquationSeparate(ft[he],ft[de]),p=he,v=de),(H!==x||K!==y||ue!==A||Ne!==T)&&(r.blendFuncSeparate(He[H],He[K],He[ue],He[Ne]),x=H,y=K,A=ue,T=Ne),(pt.equals(w)===!1||It!==R)&&(r.blendColor(pt.r,pt.g,pt.b,It),w.copy(pt),R=It),g=D,S=!1}function Kt(D,he){D.side===yt?we(r.CULL_FACE):le(r.CULL_FACE);let H=D.side===Ut;he&&(H=!H),Xe(H),D.blending===Fi&&D.transparent===!1?I(Nn):I(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),s.setMask(D.colorWrite);const K=D.stencilWrite;l.setTest(K),K&&(l.setMask(D.stencilWriteMask),l.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),l.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ht(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?le(r.SAMPLE_ALPHA_TO_COVERAGE):we(r.SAMPLE_ALPHA_TO_COVERAGE)}function Xe(D){M!==D&&(D?r.frontFace(r.CW):r.frontFace(r.CCW),M=D)}function Ve(D){D!==su?(le(r.CULL_FACE),D!==L&&(D===pl?r.cullFace(r.BACK):D===ru?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):we(r.CULL_FACE),L=D}function be(D){D!==O&&(W&&r.lineWidth(D),O=D)}function ht(D,he,H){D?(le(r.POLYGON_OFFSET_FILL),(B!==he||V!==H)&&(r.polygonOffset(he,H),B=he,V=H)):we(r.POLYGON_OFFSET_FILL)}function Se(D){D?le(r.SCISSOR_TEST):we(r.SCISSOR_TEST)}function C(D){D===void 0&&(D=r.TEXTURE0+q-1),ie!==D&&(r.activeTexture(D),ie=D)}function b(D,he,H){H===void 0&&(ie===null?H=r.TEXTURE0+q-1:H=ie);let K=oe[H];K===void 0&&(K={type:void 0,texture:void 0},oe[H]=K),(K.type!==D||K.texture!==he)&&(ie!==H&&(r.activeTexture(H),ie=H),r.bindTexture(D,he||ye[D]),K.type=D,K.texture=he)}function F(){const D=oe[ie];D!==void 0&&D.type!==void 0&&(r.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function j(){try{r.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{r.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{r.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xe(){try{r.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ce(){try{r.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function me(){try{r.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ye(){try{r.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ee(){try{r.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ge(){try{r.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ae(){try{r.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Le(D){tt.equals(D)===!1&&(r.scissor(D.x,D.y,D.z,D.w),tt.copy(D))}function _e(D){X.equals(D)===!1&&(r.viewport(D.x,D.y,D.z,D.w),X.copy(D))}function We(D,he){let H=c.get(he);H===void 0&&(H=new WeakMap,c.set(he,H));let K=H.get(D);K===void 0&&(K=r.getUniformBlockIndex(he,D.name),H.set(D,K))}function Be(D,he){const K=c.get(he).get(D);a.get(he)!==K&&(r.uniformBlockBinding(he,K,D.__bindingPointIndex),a.set(he,K))}function at(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),u={},ie=null,oe={},h={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,x=null,y=null,v=null,A=null,T=null,w=new Q(0,0,0),R=0,S=!1,M=null,L=null,O=null,B=null,V=null,tt.set(0,0,r.canvas.width,r.canvas.height),X.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),l.reset()}return{buffers:{color:s,depth:o,stencil:l},enable:le,disable:we,bindFramebuffer:$e,drawBuffers:Ce,useProgram:gt,setBlending:I,setMaterial:Kt,setFlipSided:Xe,setCullFace:Ve,setLineWidth:be,setPolygonOffset:ht,setScissorTest:Se,activeTexture:C,bindTexture:b,unbindTexture:F,compressedTexImage2D:j,compressedTexImage3D:J,texImage2D:ge,texImage3D:Ae,updateUBOMapping:We,uniformBlockBinding:Be,texStorage2D:Ye,texStorage3D:ee,texSubImage2D:Y,texSubImage3D:xe,compressedTexSubImage2D:ce,compressedTexSubImage3D:me,scissor:Le,viewport:_e,reset:at}}function a_(r,e,t,n,i,s,o){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,b){return f?new OffscreenCanvas(C,b):Is("canvas")}function _(C,b,F){let j=1;const J=Se(C);if((J.width>F||J.height>F)&&(j=F/Math.max(J.width,J.height)),j<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const Y=Math.floor(j*J.width),xe=Math.floor(j*J.height);h===void 0&&(h=m(Y,xe));const ce=b?m(Y,xe):h;return ce.width=Y,ce.height=xe,ce.getContext("2d").drawImage(C,0,0,Y,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+Y+"x"+xe+")."),ce}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),C;return C}function g(C){return C.generateMipmaps}function p(C){r.generateMipmap(C)}function x(C){return C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?r.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(C,b,F,j,J=!1){if(C!==null){if(r[C]!==void 0)return r[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Y=b;if(b===r.RED&&(F===r.FLOAT&&(Y=r.R32F),F===r.HALF_FLOAT&&(Y=r.R16F),F===r.UNSIGNED_BYTE&&(Y=r.R8)),b===r.RED_INTEGER&&(F===r.UNSIGNED_BYTE&&(Y=r.R8UI),F===r.UNSIGNED_SHORT&&(Y=r.R16UI),F===r.UNSIGNED_INT&&(Y=r.R32UI),F===r.BYTE&&(Y=r.R8I),F===r.SHORT&&(Y=r.R16I),F===r.INT&&(Y=r.R32I)),b===r.RG&&(F===r.FLOAT&&(Y=r.RG32F),F===r.HALF_FLOAT&&(Y=r.RG16F),F===r.UNSIGNED_BYTE&&(Y=r.RG8)),b===r.RG_INTEGER&&(F===r.UNSIGNED_BYTE&&(Y=r.RG8UI),F===r.UNSIGNED_SHORT&&(Y=r.RG16UI),F===r.UNSIGNED_INT&&(Y=r.RG32UI),F===r.BYTE&&(Y=r.RG8I),F===r.SHORT&&(Y=r.RG16I),F===r.INT&&(Y=r.RG32I)),b===r.RGB_INTEGER&&(F===r.UNSIGNED_BYTE&&(Y=r.RGB8UI),F===r.UNSIGNED_SHORT&&(Y=r.RGB16UI),F===r.UNSIGNED_INT&&(Y=r.RGB32UI),F===r.BYTE&&(Y=r.RGB8I),F===r.SHORT&&(Y=r.RGB16I),F===r.INT&&(Y=r.RGB32I)),b===r.RGBA_INTEGER&&(F===r.UNSIGNED_BYTE&&(Y=r.RGBA8UI),F===r.UNSIGNED_SHORT&&(Y=r.RGBA16UI),F===r.UNSIGNED_INT&&(Y=r.RGBA32UI),F===r.BYTE&&(Y=r.RGBA8I),F===r.SHORT&&(Y=r.RGBA16I),F===r.INT&&(Y=r.RGBA32I)),b===r.RGB&&F===r.UNSIGNED_INT_5_9_9_9_REV&&(Y=r.RGB9_E5),b===r.RGBA){const xe=J?Pr:ze.getTransfer(j);F===r.FLOAT&&(Y=r.RGBA32F),F===r.HALF_FLOAT&&(Y=r.RGBA16F),F===r.UNSIGNED_BYTE&&(Y=xe===it?r.SRGB8_ALPHA8:r.RGBA8),F===r.UNSIGNED_SHORT_4_4_4_4&&(Y=r.RGBA4),F===r.UNSIGNED_SHORT_5_5_5_1&&(Y=r.RGB5_A1)}return(Y===r.R16F||Y===r.R32F||Y===r.RG16F||Y===r.RG32F||Y===r.RGBA16F||Y===r.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function v(C,b){let F;return C?b===null||b===fi||b===As?F=r.DEPTH24_STENCIL8:b===pn?F=r.DEPTH32F_STENCIL8:b===ws&&(F=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===fi||b===As?F=r.DEPTH_COMPONENT24:b===pn?F=r.DEPTH_COMPONENT32F:b===ws&&(F=r.DEPTH_COMPONENT16),F}function A(C,b){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==Vt&&C.minFilter!==Ht?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function T(C){const b=C.target;b.removeEventListener("dispose",T),R(b),b.isVideoTexture&&u.delete(b)}function w(C){const b=C.target;b.removeEventListener("dispose",w),M(b)}function R(C){const b=n.get(C);if(b.__webglInit===void 0)return;const F=C.source,j=d.get(F);if(j){const J=j[b.__cacheKey];J.usedTimes--,J.usedTimes===0&&S(C),Object.keys(j).length===0&&d.delete(F)}n.remove(C)}function S(C){const b=n.get(C);r.deleteTexture(b.__webglTexture);const F=C.source,j=d.get(F);delete j[b.__cacheKey],o.memory.textures--}function M(C){const b=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let J=0;J<b.__webglFramebuffer[j].length;J++)r.deleteFramebuffer(b.__webglFramebuffer[j][J]);else r.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)r.deleteFramebuffer(b.__webglFramebuffer[j]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const F=C.textures;for(let j=0,J=F.length;j<J;j++){const Y=n.get(F[j]);Y.__webglTexture&&(r.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(F[j])}n.remove(C)}let L=0;function O(){L=0}function B(){const C=L;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),L+=1,C}function V(C){const b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function q(C,b){const F=n.get(C);if(C.isVideoTexture&&be(C),C.isRenderTargetTexture===!1&&C.version>0&&F.__version!==C.version){const j=C.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(F,C,b);return}}t.bindTexture(r.TEXTURE_2D,F.__webglTexture,r.TEXTURE0+b)}function W(C,b){const F=n.get(C);if(C.version>0&&F.__version!==C.version){X(F,C,b);return}t.bindTexture(r.TEXTURE_2D_ARRAY,F.__webglTexture,r.TEXTURE0+b)}function $(C,b){const F=n.get(C);if(C.version>0&&F.__version!==C.version){X(F,C,b);return}t.bindTexture(r.TEXTURE_3D,F.__webglTexture,r.TEXTURE0+b)}function z(C,b){const F=n.get(C);if(C.version>0&&F.__version!==C.version){te(F,C,b);return}t.bindTexture(r.TEXTURE_CUBE_MAP,F.__webglTexture,r.TEXTURE0+b)}const ie={[xn]:r.REPEAT,[$n]:r.CLAMP_TO_EDGE,[Cr]:r.MIRRORED_REPEAT},oe={[Vt]:r.NEAREST,[nh]:r.NEAREST_MIPMAP_NEAREST,[_s]:r.NEAREST_MIPMAP_LINEAR,[Ht]:r.LINEAR,[yr]:r.LINEAR_MIPMAP_NEAREST,[fn]:r.LINEAR_MIPMAP_LINEAR},Me={[Iu]:r.NEVER,[Fu]:r.ALWAYS,[Du]:r.LESS,[ph]:r.LEQUAL,[Nu]:r.EQUAL,[Bu]:r.GEQUAL,[Uu]:r.GREATER,[Ou]:r.NOTEQUAL};function Oe(C,b){if(b.type===pn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Ht||b.magFilter===yr||b.magFilter===_s||b.magFilter===fn||b.minFilter===Ht||b.minFilter===yr||b.minFilter===_s||b.minFilter===fn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(C,r.TEXTURE_WRAP_S,ie[b.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,ie[b.wrapT]),(C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY)&&r.texParameteri(C,r.TEXTURE_WRAP_R,ie[b.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,oe[b.magFilter]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,oe[b.minFilter]),b.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,Me[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Vt||b.minFilter!==_s&&b.minFilter!==fn||b.type===pn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const F=e.get("EXT_texture_filter_anisotropic");r.texParameterf(C,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function tt(C,b){let F=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",T));const j=b.source;let J=d.get(j);J===void 0&&(J={},d.set(j,J));const Y=V(b);if(Y!==C.__cacheKey){J[Y]===void 0&&(J[Y]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,F=!0),J[Y].usedTimes++;const xe=J[C.__cacheKey];xe!==void 0&&(J[C.__cacheKey].usedTimes--,xe.usedTimes===0&&S(b)),C.__cacheKey=Y,C.__webglTexture=J[Y].texture}return F}function X(C,b,F){let j=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(j=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&(j=r.TEXTURE_3D);const J=tt(C,b),Y=b.source;t.bindTexture(j,C.__webglTexture,r.TEXTURE0+F);const xe=n.get(Y);if(Y.version!==xe.__version||J===!0){t.activeTexture(r.TEXTURE0+F);const ce=ze.getPrimaries(ze.workingColorSpace),me=b.colorSpace===un?null:ze.getPrimaries(b.colorSpace),Ye=b.colorSpace===un||ce===me?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);let ee=_(b.image,!1,i.maxTextureSize);ee=ht(b,ee);const ge=s.convert(b.format,b.colorSpace),Ae=s.convert(b.type);let Le=y(b.internalFormat,ge,Ae,b.colorSpace,b.isVideoTexture);Oe(j,b);let _e;const We=b.mipmaps,Be=b.isVideoTexture!==!0,at=xe.__version===void 0||J===!0,D=Y.dataReady,he=A(b,ee);if(b.isDepthTexture)Le=v(b.format===Cs,b.type),at&&(Be?t.texStorage2D(r.TEXTURE_2D,1,Le,ee.width,ee.height):t.texImage2D(r.TEXTURE_2D,0,Le,ee.width,ee.height,0,ge,Ae,null));else if(b.isDataTexture)if(We.length>0){Be&&at&&t.texStorage2D(r.TEXTURE_2D,he,Le,We[0].width,We[0].height);for(let H=0,K=We.length;H<K;H++)_e=We[H],Be?D&&t.texSubImage2D(r.TEXTURE_2D,H,0,0,_e.width,_e.height,ge,Ae,_e.data):t.texImage2D(r.TEXTURE_2D,H,Le,_e.width,_e.height,0,ge,Ae,_e.data);b.generateMipmaps=!1}else Be?(at&&t.texStorage2D(r.TEXTURE_2D,he,Le,ee.width,ee.height),D&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ee.width,ee.height,ge,Ae,ee.data)):t.texImage2D(r.TEXTURE_2D,0,Le,ee.width,ee.height,0,ge,Ae,ee.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Be&&at&&t.texStorage3D(r.TEXTURE_2D_ARRAY,he,Le,We[0].width,We[0].height,ee.depth);for(let H=0,K=We.length;H<K;H++)if(_e=We[H],b.format!==tn)if(ge!==null)if(Be){if(D)if(b.layerUpdates.size>0){const de=cc(_e.width,_e.height,b.format,b.type);for(const ue of b.layerUpdates){const Ne=_e.data.subarray(ue*de/_e.data.BYTES_PER_ELEMENT,(ue+1)*de/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,H,0,0,ue,_e.width,_e.height,1,ge,Ne)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,H,0,0,0,_e.width,_e.height,ee.depth,ge,_e.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,H,Le,_e.width,_e.height,ee.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Be?D&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,H,0,0,0,_e.width,_e.height,ee.depth,ge,Ae,_e.data):t.texImage3D(r.TEXTURE_2D_ARRAY,H,Le,_e.width,_e.height,ee.depth,0,ge,Ae,_e.data)}else{Be&&at&&t.texStorage2D(r.TEXTURE_2D,he,Le,We[0].width,We[0].height);for(let H=0,K=We.length;H<K;H++)_e=We[H],b.format!==tn?ge!==null?Be?D&&t.compressedTexSubImage2D(r.TEXTURE_2D,H,0,0,_e.width,_e.height,ge,_e.data):t.compressedTexImage2D(r.TEXTURE_2D,H,Le,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Be?D&&t.texSubImage2D(r.TEXTURE_2D,H,0,0,_e.width,_e.height,ge,Ae,_e.data):t.texImage2D(r.TEXTURE_2D,H,Le,_e.width,_e.height,0,ge,Ae,_e.data)}else if(b.isDataArrayTexture)if(Be){if(at&&t.texStorage3D(r.TEXTURE_2D_ARRAY,he,Le,ee.width,ee.height,ee.depth),D)if(b.layerUpdates.size>0){const H=cc(ee.width,ee.height,b.format,b.type);for(const K of b.layerUpdates){const de=ee.data.subarray(K*H/ee.data.BYTES_PER_ELEMENT,(K+1)*H/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,K,ee.width,ee.height,1,ge,Ae,de)}b.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ge,Ae,ee.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Le,ee.width,ee.height,ee.depth,0,ge,Ae,ee.data);else if(b.isData3DTexture)Be?(at&&t.texStorage3D(r.TEXTURE_3D,he,Le,ee.width,ee.height,ee.depth),D&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ge,Ae,ee.data)):t.texImage3D(r.TEXTURE_3D,0,Le,ee.width,ee.height,ee.depth,0,ge,Ae,ee.data);else if(b.isFramebufferTexture){if(at)if(Be)t.texStorage2D(r.TEXTURE_2D,he,Le,ee.width,ee.height);else{let H=ee.width,K=ee.height;for(let de=0;de<he;de++)t.texImage2D(r.TEXTURE_2D,de,Le,H,K,0,ge,Ae,null),H>>=1,K>>=1}}else if(We.length>0){if(Be&&at){const H=Se(We[0]);t.texStorage2D(r.TEXTURE_2D,he,Le,H.width,H.height)}for(let H=0,K=We.length;H<K;H++)_e=We[H],Be?D&&t.texSubImage2D(r.TEXTURE_2D,H,0,0,ge,Ae,_e):t.texImage2D(r.TEXTURE_2D,H,Le,ge,Ae,_e);b.generateMipmaps=!1}else if(Be){if(at){const H=Se(ee);t.texStorage2D(r.TEXTURE_2D,he,Le,H.width,H.height)}D&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ge,Ae,ee)}else t.texImage2D(r.TEXTURE_2D,0,Le,ge,Ae,ee);g(b)&&p(j),xe.__version=Y.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function te(C,b,F){if(b.image.length!==6)return;const j=tt(C,b),J=b.source;t.bindTexture(r.TEXTURE_CUBE_MAP,C.__webglTexture,r.TEXTURE0+F);const Y=n.get(J);if(J.version!==Y.__version||j===!0){t.activeTexture(r.TEXTURE0+F);const xe=ze.getPrimaries(ze.workingColorSpace),ce=b.colorSpace===un?null:ze.getPrimaries(b.colorSpace),me=b.colorSpace===un||xe===ce?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);const Ye=b.isCompressedTexture||b.image[0].isCompressedTexture,ee=b.image[0]&&b.image[0].isDataTexture,ge=[];for(let K=0;K<6;K++)!Ye&&!ee?ge[K]=_(b.image[K],!0,i.maxCubemapSize):ge[K]=ee?b.image[K].image:b.image[K],ge[K]=ht(b,ge[K]);const Ae=ge[0],Le=s.convert(b.format,b.colorSpace),_e=s.convert(b.type),We=y(b.internalFormat,Le,_e,b.colorSpace),Be=b.isVideoTexture!==!0,at=Y.__version===void 0||j===!0,D=J.dataReady;let he=A(b,Ae);Oe(r.TEXTURE_CUBE_MAP,b);let H;if(Ye){Be&&at&&t.texStorage2D(r.TEXTURE_CUBE_MAP,he,We,Ae.width,Ae.height);for(let K=0;K<6;K++){H=ge[K].mipmaps;for(let de=0;de<H.length;de++){const ue=H[de];b.format!==tn?Le!==null?Be?D&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,de,0,0,ue.width,ue.height,Le,ue.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,de,We,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?D&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,de,0,0,ue.width,ue.height,Le,_e,ue.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,de,We,ue.width,ue.height,0,Le,_e,ue.data)}}}else{if(H=b.mipmaps,Be&&at){H.length>0&&he++;const K=Se(ge[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,he,We,K.width,K.height)}for(let K=0;K<6;K++)if(ee){Be?D&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ge[K].width,ge[K].height,Le,_e,ge[K].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,We,ge[K].width,ge[K].height,0,Le,_e,ge[K].data);for(let de=0;de<H.length;de++){const Ne=H[de].image[K].image;Be?D&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,de+1,0,0,Ne.width,Ne.height,Le,_e,Ne.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,de+1,We,Ne.width,Ne.height,0,Le,_e,Ne.data)}}else{Be?D&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Le,_e,ge[K]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,We,Le,_e,ge[K]);for(let de=0;de<H.length;de++){const ue=H[de];Be?D&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,de+1,0,0,Le,_e,ue.image[K]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,de+1,We,Le,_e,ue.image[K])}}}g(b)&&p(r.TEXTURE_CUBE_MAP),Y.__version=J.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ye(C,b,F,j,J,Y){const xe=s.convert(F.format,F.colorSpace),ce=s.convert(F.type),me=y(F.internalFormat,xe,ce,F.colorSpace),Ye=n.get(b),ee=n.get(F);if(ee.__renderTarget=b,!Ye.__hasExternalTextures){const ge=Math.max(1,b.width>>Y),Ae=Math.max(1,b.height>>Y);J===r.TEXTURE_3D||J===r.TEXTURE_2D_ARRAY?t.texImage3D(J,Y,me,ge,Ae,b.depth,0,xe,ce,null):t.texImage2D(J,Y,me,ge,Ae,0,xe,ce,null)}t.bindFramebuffer(r.FRAMEBUFFER,C),Ve(b)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,j,J,ee.__webglTexture,0,Xe(b)):(J===r.TEXTURE_2D||J>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,j,J,ee.__webglTexture,Y),t.bindFramebuffer(r.FRAMEBUFFER,null)}function le(C,b,F){if(r.bindRenderbuffer(r.RENDERBUFFER,C),b.depthBuffer){const j=b.depthTexture,J=j&&j.isDepthTexture?j.type:null,Y=v(b.stencilBuffer,J),xe=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ce=Xe(b);Ve(b)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ce,Y,b.width,b.height):F?r.renderbufferStorageMultisample(r.RENDERBUFFER,ce,Y,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,Y,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,xe,r.RENDERBUFFER,C)}else{const j=b.textures;for(let J=0;J<j.length;J++){const Y=j[J],xe=s.convert(Y.format,Y.colorSpace),ce=s.convert(Y.type),me=y(Y.internalFormat,xe,ce,Y.colorSpace),Ye=Xe(b);F&&Ve(b)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ye,me,b.width,b.height):Ve(b)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ye,me,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,me,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function we(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(b.depthTexture);j.__renderTarget=b,(!j.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),q(b.depthTexture,0);const J=j.__webglTexture,Y=Xe(b);if(b.depthTexture.format===Rs)Ve(b)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,J,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,J,0);else if(b.depthTexture.format===Cs)Ve(b)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,J,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function $e(C){const b=n.get(C),F=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){const j=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),j){const J=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,j.removeEventListener("dispose",J)};j.addEventListener("dispose",J),b.__depthDisposeCallback=J}b.__boundDepthTexture=j}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");we(b.__webglFramebuffer,C)}else if(F){b.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[j]),b.__webglDepthbuffer[j]===void 0)b.__webglDepthbuffer[j]=r.createRenderbuffer(),le(b.__webglDepthbuffer[j],C,!1);else{const J=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Y=b.__webglDepthbuffer[j];r.bindRenderbuffer(r.RENDERBUFFER,Y),r.framebufferRenderbuffer(r.FRAMEBUFFER,J,r.RENDERBUFFER,Y)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),le(b.__webglDepthbuffer,C,!1);else{const j=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,J=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,J),r.framebufferRenderbuffer(r.FRAMEBUFFER,j,r.RENDERBUFFER,J)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ce(C,b,F){const j=n.get(C);b!==void 0&&ye(j.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),F!==void 0&&$e(C)}function gt(C){const b=C.texture,F=n.get(C),j=n.get(b);C.addEventListener("dispose",w);const J=C.textures,Y=C.isWebGLCubeRenderTarget===!0,xe=J.length>1;if(xe||(j.__webglTexture===void 0&&(j.__webglTexture=r.createTexture()),j.__version=b.version,o.memory.textures++),Y){F.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(b.mipmaps&&b.mipmaps.length>0){F.__webglFramebuffer[ce]=[];for(let me=0;me<b.mipmaps.length;me++)F.__webglFramebuffer[ce][me]=r.createFramebuffer()}else F.__webglFramebuffer[ce]=r.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){F.__webglFramebuffer=[];for(let ce=0;ce<b.mipmaps.length;ce++)F.__webglFramebuffer[ce]=r.createFramebuffer()}else F.__webglFramebuffer=r.createFramebuffer();if(xe)for(let ce=0,me=J.length;ce<me;ce++){const Ye=n.get(J[ce]);Ye.__webglTexture===void 0&&(Ye.__webglTexture=r.createTexture(),o.memory.textures++)}if(C.samples>0&&Ve(C)===!1){F.__webglMultisampledFramebuffer=r.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ce=0;ce<J.length;ce++){const me=J[ce];F.__webglColorRenderbuffer[ce]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,F.__webglColorRenderbuffer[ce]);const Ye=s.convert(me.format,me.colorSpace),ee=s.convert(me.type),ge=y(me.internalFormat,Ye,ee,me.colorSpace,C.isXRRenderTarget===!0),Ae=Xe(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ae,ge,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ce,r.RENDERBUFFER,F.__webglColorRenderbuffer[ce])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(F.__webglDepthRenderbuffer=r.createRenderbuffer(),le(F.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Y){t.bindTexture(r.TEXTURE_CUBE_MAP,j.__webglTexture),Oe(r.TEXTURE_CUBE_MAP,b);for(let ce=0;ce<6;ce++)if(b.mipmaps&&b.mipmaps.length>0)for(let me=0;me<b.mipmaps.length;me++)ye(F.__webglFramebuffer[ce][me],C,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,me);else ye(F.__webglFramebuffer[ce],C,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);g(b)&&p(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){for(let ce=0,me=J.length;ce<me;ce++){const Ye=J[ce],ee=n.get(Ye);t.bindTexture(r.TEXTURE_2D,ee.__webglTexture),Oe(r.TEXTURE_2D,Ye),ye(F.__webglFramebuffer,C,Ye,r.COLOR_ATTACHMENT0+ce,r.TEXTURE_2D,0),g(Ye)&&p(r.TEXTURE_2D)}t.unbindTexture()}else{let ce=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ce=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ce,j.__webglTexture),Oe(ce,b),b.mipmaps&&b.mipmaps.length>0)for(let me=0;me<b.mipmaps.length;me++)ye(F.__webglFramebuffer[me],C,b,r.COLOR_ATTACHMENT0,ce,me);else ye(F.__webglFramebuffer,C,b,r.COLOR_ATTACHMENT0,ce,0);g(b)&&p(ce),t.unbindTexture()}C.depthBuffer&&$e(C)}function ft(C){const b=C.textures;for(let F=0,j=b.length;F<j;F++){const J=b[F];if(g(J)){const Y=x(C),xe=n.get(J).__webglTexture;t.bindTexture(Y,xe),p(Y),t.unbindTexture()}}}const He=[],I=[];function Kt(C){if(C.samples>0){if(Ve(C)===!1){const b=C.textures,F=C.width,j=C.height;let J=r.COLOR_BUFFER_BIT;const Y=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,xe=n.get(C),ce=b.length>1;if(ce)for(let me=0;me<b.length;me++)t.bindFramebuffer(r.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,xe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let me=0;me<b.length;me++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(J|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(J|=r.STENCIL_BUFFER_BIT)),ce){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,xe.__webglColorRenderbuffer[me]);const Ye=n.get(b[me]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Ye,0)}r.blitFramebuffer(0,0,F,j,0,0,F,j,J,r.NEAREST),a===!0&&(He.length=0,I.length=0,He.push(r.COLOR_ATTACHMENT0+me),C.depthBuffer&&C.resolveDepthBuffer===!1&&(He.push(Y),I.push(Y),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,I)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,He))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ce)for(let me=0;me<b.length;me++){t.bindFramebuffer(r.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.RENDERBUFFER,xe.__webglColorRenderbuffer[me]);const Ye=n.get(b[me]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,xe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.TEXTURE_2D,Ye,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&a){const b=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}}function Xe(C){return Math.min(i.maxSamples,C.samples)}function Ve(C){const b=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function be(C){const b=o.render.frame;u.get(C)!==b&&(u.set(C,b),C.update())}function ht(C,b){const F=C.colorSpace,j=C.format,J=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||F!==Ot&&F!==un&&(ze.getTransfer(F)===it?(j!==tn||J!==Bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),b}function Se(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=O,this.setTexture2D=q,this.setTexture2DArray=W,this.setTexture3D=$,this.setTextureCube=z,this.rebindTextures=Ce,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=ft,this.updateMultisampleRenderTarget=Kt,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Ve}function l_(r,e){function t(n,i=un){let s;const o=ze.getTransfer(i);if(n===Bn)return r.UNSIGNED_BYTE;if(n===Fa)return r.UNSIGNED_SHORT_4_4_4_4;if(n===ka)return r.UNSIGNED_SHORT_5_5_5_1;if(n===rh)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===ih)return r.BYTE;if(n===sh)return r.SHORT;if(n===ws)return r.UNSIGNED_SHORT;if(n===Ba)return r.INT;if(n===fi)return r.UNSIGNED_INT;if(n===pn)return r.FLOAT;if(n===yn)return r.HALF_FLOAT;if(n===oh)return r.ALPHA;if(n===ah)return r.RGB;if(n===tn)return r.RGBA;if(n===lh)return r.LUMINANCE;if(n===ch)return r.LUMINANCE_ALPHA;if(n===Rs)return r.DEPTH_COMPONENT;if(n===Cs)return r.DEPTH_STENCIL;if(n===Ga)return r.RED;if(n===za)return r.RED_INTEGER;if(n===hh)return r.RG;if(n===Ha)return r.RG_INTEGER;if(n===Va)return r.RGBA_INTEGER;if(n===xr||n===Mr||n===Sr||n===br)if(o===it)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===xr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===br)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===xr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===br)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ko||n===$o||n===Jo||n===Zo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ko)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$o)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qo||n===ea||n===ta)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Qo||n===ea)return o===it?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ta)return o===it?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===na||n===ia||n===sa||n===ra||n===oa||n===aa||n===la||n===ca||n===ha||n===ua||n===da||n===fa||n===pa||n===ma)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===na)return o===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ia)return o===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sa)return o===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ra)return o===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===oa)return o===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===aa)return o===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===la)return o===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ca)return o===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ha)return o===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ua)return o===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===da)return o===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fa)return o===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pa)return o===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ma)return o===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tr||n===ga||n===_a)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Tr)return o===it?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ga)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_a)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uh||n===va||n===ya||n===xa)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Tr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===va)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ya)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xa)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===As?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}const c_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h_=`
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

}`;class u_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Tt,s=e.properties.get(i);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new bt({vertexShader:c_,fragmentShader:h_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ne(new Gt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class d_ extends $i{constructor(e,t){super();const n=this;let i=null,s=1,o=null,l="local-floor",a=1,c=null,u=null,h=null,d=null,f=null,m=null;const _=new u_,g=t.getContextAttributes();let p=null,x=null;const y=[],v=[],A=new se;let T=null;const w=new zt;w.viewport=new Ze;const R=new zt;R.viewport=new Ze;const S=[w,R],M=new bf;let L=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let te=y[X];return te===void 0&&(te=new po,y[X]=te),te.getTargetRaySpace()},this.getControllerGrip=function(X){let te=y[X];return te===void 0&&(te=new po,y[X]=te),te.getGripSpace()},this.getHand=function(X){let te=y[X];return te===void 0&&(te=new po,y[X]=te),te.getHandSpace()};function B(X){const te=v.indexOf(X.inputSource);if(te===-1)return;const ye=y[te];ye!==void 0&&(ye.update(X.inputSource,X.frame,c||o),ye.dispatchEvent({type:X.type,data:X.inputSource}))}function V(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",q);for(let X=0;X<y.length;X++){const te=v[X];te!==null&&(v[X]=null,y[X].disconnect(te))}L=null,O=null,_.reset(),e.setRenderTarget(p),f=null,d=null,h=null,i=null,x=null,tt.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){l=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",V),i.addEventListener("inputsourceschange",q),g.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(A),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,le=null,we=null;g.depth&&(we=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=g.stencil?Cs:Rs,le=g.stencil?As:fi);const $e={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:s};h=new XRWebGLBinding(i,t),d=h.createProjectionLayer($e),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new nn(d.textureWidth,d.textureHeight,{format:tn,type:Bn,depthTexture:new Lh(d.textureWidth,d.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ye={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,ye),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new nn(f.framebufferWidth,f.framebufferHeight,{format:tn,type:Bn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await i.requestReferenceSpace(l),tt.setContext(i),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function q(X){for(let te=0;te<X.removed.length;te++){const ye=X.removed[te],le=v.indexOf(ye);le>=0&&(v[le]=null,y[le].disconnect(ye))}for(let te=0;te<X.added.length;te++){const ye=X.added[te];let le=v.indexOf(ye);if(le===-1){for(let $e=0;$e<y.length;$e++)if($e>=v.length){v.push(ye),le=$e;break}else if(v[$e]===null){v[$e]=ye,le=$e;break}if(le===-1)break}const we=y[le];we&&we.connect(ye)}}const W=new P,$=new P;function z(X,te,ye){W.setFromMatrixPosition(te.matrixWorld),$.setFromMatrixPosition(ye.matrixWorld);const le=W.distanceTo($),we=te.projectionMatrix.elements,$e=ye.projectionMatrix.elements,Ce=we[14]/(we[10]-1),gt=we[14]/(we[10]+1),ft=(we[9]+1)/we[5],He=(we[9]-1)/we[5],I=(we[8]-1)/we[0],Kt=($e[8]+1)/$e[0],Xe=Ce*I,Ve=Ce*Kt,be=le/(-I+Kt),ht=be*-I;if(te.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(ht),X.translateZ(be),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),we[10]===-1)X.projectionMatrix.copy(te.projectionMatrix),X.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const Se=Ce+be,C=gt+be,b=Xe-ht,F=Ve+(le-ht),j=ft*gt/C*Se,J=He*gt/C*Se;X.projectionMatrix.makePerspective(b,F,j,J,Se,C),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function ie(X,te){te===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(te.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let te=X.near,ye=X.far;_.texture!==null&&(_.depthNear>0&&(te=_.depthNear),_.depthFar>0&&(ye=_.depthFar)),M.near=R.near=w.near=te,M.far=R.far=w.far=ye,(L!==M.near||O!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,O=M.far),w.layers.mask=X.layers.mask|2,R.layers.mask=X.layers.mask|4,M.layers.mask=w.layers.mask|R.layers.mask;const le=X.parent,we=M.cameras;ie(M,le);for(let $e=0;$e<we.length;$e++)ie(we[$e],le);we.length===2?z(M,w,R):M.projectionMatrix.copy(w.projectionMatrix),oe(X,M,le)};function oe(X,te,ye){ye===null?X.matrix.copy(te.matrixWorld):(X.matrix.copy(ye.matrixWorld),X.matrix.invert(),X.matrix.multiply(te.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(te.projectionMatrix),X.projectionMatrixInverse.copy(te.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Wi*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return a},this.setFoveation=function(X){a=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let Me=null;function Oe(X,te){if(u=te.getViewerPose(c||o),m=te,u!==null){const ye=u.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let le=!1;ye.length!==M.cameras.length&&(M.cameras.length=0,le=!0);for(let Ce=0;Ce<ye.length;Ce++){const gt=ye[Ce];let ft=null;if(f!==null)ft=f.getViewport(gt);else{const I=h.getViewSubImage(d,gt);ft=I.viewport,Ce===0&&(e.setRenderTargetTextures(x,I.colorTexture,I.depthStencilTexture),e.setRenderTarget(x))}let He=S[Ce];He===void 0&&(He=new zt,He.layers.enable(Ce),He.viewport=new Ze,S[Ce]=He),He.matrix.fromArray(gt.transform.matrix),He.matrix.decompose(He.position,He.quaternion,He.scale),He.projectionMatrix.fromArray(gt.projectionMatrix),He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He.viewport.set(ft.x,ft.y,ft.width,ft.height),Ce===0&&(M.matrix.copy(He.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),le===!0&&M.cameras.push(He)}const we=i.enabledFeatures;if(we&&we.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&h){const Ce=h.getDepthInformation(ye[0]);Ce&&Ce.isValid&&Ce.texture&&_.init(e,Ce,i.renderState)}}for(let ye=0;ye<y.length;ye++){const le=v[ye],we=y[ye];le!==null&&we!==void 0&&we.update(le,te,c||o)}Me&&Me(X,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),m=null}const tt=new Bh;tt.setAnimationLoop(Oe),this.setAnimationLoop=function(X){Me=X},this.dispose=function(){}}}const oi=new Mn,f_=new De;function p_(r,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Mh(r)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,x,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),h(g,p)):p.isMeshPhongMaterial?(s(g,p),u(g,p)):p.isMeshStandardMaterial?(s(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),_(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&l(g,p)):p.isPointsMaterial?a(g,p,x,y):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ut&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ut&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const x=e.get(p),y=x.envMap,v=x.envMapRotation;y&&(g.envMap.value=y,oi.copy(v),oi.x*=-1,oi.y*=-1,oi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),g.envMapRotation.value.setFromMatrix4(f_.makeRotationFromEuler(oi)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function l(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function a(g,p,x,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,x){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ut&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const x=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function m_(r,e,t,n){let i={},s={},o=[];const l=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function a(x,y){const v=y.program;n.uniformBlockBinding(x,v)}function c(x,y){let v=i[x.id];v===void 0&&(m(x),v=u(x),i[x.id]=v,x.addEventListener("dispose",g));const A=y.program;n.updateUBOMapping(x,A);const T=e.render.frame;s[x.id]!==T&&(d(x),s[x.id]=T)}function u(x){const y=h();x.__bindingPointIndex=y;const v=r.createBuffer(),A=x.__size,T=x.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,A,T),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,v),v}function h(){for(let x=0;x<l;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const y=i[x.id],v=x.uniforms,A=x.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let T=0,w=v.length;T<w;T++){const R=Array.isArray(v[T])?v[T]:[v[T]];for(let S=0,M=R.length;S<M;S++){const L=R[S];if(f(L,T,S,A)===!0){const O=L.__offset,B=Array.isArray(L.value)?L.value:[L.value];let V=0;for(let q=0;q<B.length;q++){const W=B[q],$=_(W);typeof W=="number"||typeof W=="boolean"?(L.__data[0]=W,r.bufferSubData(r.UNIFORM_BUFFER,O+V,L.__data)):W.isMatrix3?(L.__data[0]=W.elements[0],L.__data[1]=W.elements[1],L.__data[2]=W.elements[2],L.__data[3]=0,L.__data[4]=W.elements[3],L.__data[5]=W.elements[4],L.__data[6]=W.elements[5],L.__data[7]=0,L.__data[8]=W.elements[6],L.__data[9]=W.elements[7],L.__data[10]=W.elements[8],L.__data[11]=0):(W.toArray(L.__data,V),V+=$.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,O,L.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(x,y,v,A){const T=x.value,w=y+"_"+v;if(A[w]===void 0)return typeof T=="number"||typeof T=="boolean"?A[w]=T:A[w]=T.clone(),!0;{const R=A[w];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return A[w]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function m(x){const y=x.uniforms;let v=0;const A=16;for(let w=0,R=y.length;w<R;w++){const S=Array.isArray(y[w])?y[w]:[y[w]];for(let M=0,L=S.length;M<L;M++){const O=S[M],B=Array.isArray(O.value)?O.value:[O.value];for(let V=0,q=B.length;V<q;V++){const W=B[V],$=_(W),z=v%A,ie=z%$.boundary,oe=z+ie;v+=ie,oe!==0&&A-oe<$.storage&&(v+=A-oe),O.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=v,v+=$.storage}}}const T=v%A;return T>0&&(v+=A-T),x.__size=v,x.__cache={},this}function _(x){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function g(x){const y=x.target;y.removeEventListener("dispose",g);const v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),r.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function p(){for(const x in i)r.deleteBuffer(i[x]);o=[],i={},s={}}return{bind:a,update:c,dispose:p}}class g_{constructor(e={}){const{canvas:t=id(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const x=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let A=!1;this._outputColorSpace=ot;let T=0,w=0,R=null,S=-1,M=null;const L=new Ze,O=new Ze;let B=null;const V=new Q(0);let q=0,W=t.width,$=t.height,z=1,ie=null,oe=null;const Me=new Ze(0,0,W,$),Oe=new Ze(0,0,W,$);let tt=!1;const X=new ja;let te=!1,ye=!1;const le=new De,we=new De,$e=new P,Ce=new Ze,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ft=!1;function He(){return R===null?z:1}let I=n;function Kt(E,N){return t.getContext(E,N)}try{const E={alpha:!0,depth:i,stencil:s,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Na}`),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",ue,!1),I===null){const N="webgl2";if(I=Kt(N,E),I===null)throw Kt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Xe,Ve,be,ht,Se,C,b,F,j,J,Y,xe,ce,me,Ye,ee,ge,Ae,Le,_e,We,Be,at,D;function he(){Xe=new wg(I),Xe.init(),Be=new l_(I,Xe),Ve=new yg(I,Xe,e,Be),be=new o_(I,Xe),Ve.reverseDepthBuffer&&d&&be.buffers.depth.setReversed(!0),ht=new Cg(I),Se=new q0,C=new a_(I,Xe,be,Se,Ve,Be,ht),b=new Mg(v),F=new Eg(v),j=new Uf(I),at=new _g(I,j),J=new Ag(I,j,ht,at),Y=new Lg(I,J,j,ht),Le=new Pg(I,Ve,C),ee=new xg(Se),xe=new Y0(v,b,F,Xe,Ve,at,ee),ce=new p_(v,Se),me=new K0,Ye=new t_(Xe),Ae=new gg(v,b,F,be,Y,f,a),ge=new s_(v,Y,Ve),D=new m_(I,ht,Ve,be),_e=new vg(I,Xe,ht),We=new Rg(I,Xe,ht),ht.programs=xe.programs,v.capabilities=Ve,v.extensions=Xe,v.properties=Se,v.renderLists=me,v.shadowMap=ge,v.state=be,v.info=ht}he();const H=new d_(v,I);this.xr=H,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const E=Xe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Xe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(E){E!==void 0&&(z=E,this.setSize(W,$,!1))},this.getSize=function(E){return E.set(W,$)},this.setSize=function(E,N,k=!0){if(H.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=E,$=N,t.width=Math.floor(E*z),t.height=Math.floor(N*z),k===!0&&(t.style.width=E+"px",t.style.height=N+"px"),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(W*z,$*z).floor()},this.setDrawingBufferSize=function(E,N,k){W=E,$=N,z=k,t.width=Math.floor(E*k),t.height=Math.floor(N*k),this.setViewport(0,0,E,N)},this.getCurrentViewport=function(E){return E.copy(L)},this.getViewport=function(E){return E.copy(Me)},this.setViewport=function(E,N,k,G){E.isVector4?Me.set(E.x,E.y,E.z,E.w):Me.set(E,N,k,G),be.viewport(L.copy(Me).multiplyScalar(z).round())},this.getScissor=function(E){return E.copy(Oe)},this.setScissor=function(E,N,k,G){E.isVector4?Oe.set(E.x,E.y,E.z,E.w):Oe.set(E,N,k,G),be.scissor(O.copy(Oe).multiplyScalar(z).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(E){be.setScissorTest(tt=E)},this.setOpaqueSort=function(E){ie=E},this.setTransparentSort=function(E){oe=E},this.getClearColor=function(E){return E.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(E=!0,N=!0,k=!0){let G=0;if(E){let U=!1;if(R!==null){const Z=R.texture.format;U=Z===Va||Z===Ha||Z===za}if(U){const Z=R.texture.type,ae=Z===Bn||Z===fi||Z===ws||Z===As||Z===Fa||Z===ka,pe=Ae.getClearColor(),ve=Ae.getClearAlpha(),Ie=pe.r,Pe=pe.g,Te=pe.b;ae?(m[0]=Ie,m[1]=Pe,m[2]=Te,m[3]=ve,I.clearBufferuiv(I.COLOR,0,m)):(_[0]=Ie,_[1]=Pe,_[2]=Te,_[3]=ve,I.clearBufferiv(I.COLOR,0,_))}else G|=I.COLOR_BUFFER_BIT}N&&(G|=I.DEPTH_BUFFER_BIT),k&&(G|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),Ae.dispose(),me.dispose(),Ye.dispose(),Se.dispose(),b.dispose(),F.dispose(),Y.dispose(),at.dispose(),D.dispose(),xe.dispose(),H.dispose(),H.removeEventListener("sessionstart",sl),H.removeEventListener("sessionend",rl),Qn.stop()};function K(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const E=ht.autoReset,N=ge.enabled,k=ge.autoUpdate,G=ge.needsUpdate,U=ge.type;he(),ht.autoReset=E,ge.enabled=N,ge.autoUpdate=k,ge.needsUpdate=G,ge.type=U}function ue(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ne(E){const N=E.target;N.removeEventListener("dispose",Ne),pt(N)}function pt(E){It(E),Se.remove(E)}function It(E){const N=Se.get(E).programs;N!==void 0&&(N.forEach(function(k){xe.releaseProgram(k)}),E.isShaderMaterial&&xe.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,k,G,U,Z){N===null&&(N=gt);const ae=U.isMesh&&U.matrixWorld.determinant()<0,pe=Wh(E,N,k,G,U);be.setMaterial(G,ae);let ve=k.index,Ie=1;if(G.wireframe===!0){if(ve=J.getWireframeAttribute(k),ve===void 0)return;Ie=2}const Pe=k.drawRange,Te=k.attributes.position;let qe=Pe.start*Ie,Qe=(Pe.start+Pe.count)*Ie;Z!==null&&(qe=Math.max(qe,Z.start*Ie),Qe=Math.min(Qe,(Z.start+Z.count)*Ie)),ve!==null?(qe=Math.max(qe,0),Qe=Math.min(Qe,ve.count)):Te!=null&&(qe=Math.max(qe,0),Qe=Math.min(Qe,Te.count));const _t=Qe-qe;if(_t<0||_t===1/0)return;at.setup(U,G,pe,k,ve);let mt,Ke=_e;if(ve!==null&&(mt=j.get(ve),Ke=We,Ke.setIndex(mt)),U.isMesh)G.wireframe===!0?(be.setLineWidth(G.wireframeLinewidth*He()),Ke.setMode(I.LINES)):Ke.setMode(I.TRIANGLES);else if(U.isLine){let Ee=G.linewidth;Ee===void 0&&(Ee=1),be.setLineWidth(Ee*He()),U.isLineSegments?Ke.setMode(I.LINES):U.isLineLoop?Ke.setMode(I.LINE_LOOP):Ke.setMode(I.LINE_STRIP)}else U.isPoints?Ke.setMode(I.POINTS):U.isSprite&&Ke.setMode(I.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Er("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ke.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Xe.get("WEBGL_multi_draw"))Ke.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const Ee=U._multiDrawStarts,Pt=U._multiDrawCounts,et=U._multiDrawCount,on=ve?j.get(ve).bytesPerElement:1,mi=Se.get(G).currentProgram.getUniforms();for(let Xt=0;Xt<et;Xt++)mi.setValue(I,"_gl_DrawID",Xt),Ke.render(Ee[Xt]/on,Pt[Xt])}else if(U.isInstancedMesh)Ke.renderInstances(qe,_t,U.count);else if(k.isInstancedBufferGeometry){const Ee=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Pt=Math.min(k.instanceCount,Ee);Ke.renderInstances(qe,_t,Pt)}else Ke.render(qe,_t)};function nt(E,N,k){E.transparent===!0&&E.side===yt&&E.forceSinglePass===!1?(E.side=Ut,E.needsUpdate=!0,Bs(E,N,k),E.side=On,E.needsUpdate=!0,Bs(E,N,k),E.side=yt):Bs(E,N,k)}this.compile=function(E,N,k=null){k===null&&(k=E),p=Ye.get(k),p.init(N),y.push(p),k.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),E!==k&&E.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),p.setupLights();const G=new Set;return E.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const Z=U.material;if(Z)if(Array.isArray(Z))for(let ae=0;ae<Z.length;ae++){const pe=Z[ae];nt(pe,k,U),G.add(pe)}else nt(Z,k,U),G.add(Z)}),p=y.pop(),G},this.compileAsync=function(E,N,k=null){const G=this.compile(E,N,k);return new Promise(U=>{function Z(){if(G.forEach(function(ae){Se.get(ae).currentProgram.isReady()&&G.delete(ae)}),G.size===0){U(E);return}setTimeout(Z,10)}Xe.get("KHR_parallel_shader_compile")!==null?Z():setTimeout(Z,10)})};let rn=null;function Tn(E){rn&&rn(E)}function sl(){Qn.stop()}function rl(){Qn.start()}const Qn=new Bh;Qn.setAnimationLoop(Tn),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(E){rn=E,H.setAnimationLoop(E),E===null?Qn.stop():Qn.start()},H.addEventListener("sessionstart",sl),H.addEventListener("sessionend",rl),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),H.enabled===!0&&H.isPresenting===!0&&(H.cameraAutoUpdate===!0&&H.updateCamera(N),N=H.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,N,R),p=Ye.get(E,y.length),p.init(N),y.push(p),we.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),X.setFromProjectionMatrix(we),ye=this.localClippingEnabled,te=ee.init(this.clippingPlanes,ye),g=me.get(E,x.length),g.init(),x.push(g),H.enabled===!0&&H.isPresenting===!0){const Z=v.xr.getDepthSensingMesh();Z!==null&&Wr(Z,N,-1/0,v.sortObjects)}Wr(E,N,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(ie,oe),ft=H.enabled===!1||H.isPresenting===!1||H.hasDepthSensing()===!1,ft&&Ae.addToRenderList(g,E),this.info.render.frame++,te===!0&&ee.beginShadows();const k=p.state.shadowsArray;ge.render(k,E,N),te===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=g.opaque,U=g.transmissive;if(p.setupLights(),N.isArrayCamera){const Z=N.cameras;if(U.length>0)for(let ae=0,pe=Z.length;ae<pe;ae++){const ve=Z[ae];al(G,U,E,ve)}ft&&Ae.render(E);for(let ae=0,pe=Z.length;ae<pe;ae++){const ve=Z[ae];ol(g,E,ve,ve.viewport)}}else U.length>0&&al(G,U,E,N),ft&&Ae.render(E),ol(g,E,N);R!==null&&w===0&&(C.updateMultisampleRenderTarget(R),C.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(v,E,N),at.resetDefaultState(),S=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],te===!0&&ee.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function Wr(E,N,k,G){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)k=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||X.intersectsSprite(E)){G&&Ce.setFromMatrixPosition(E.matrixWorld).applyMatrix4(we);const ae=Y.update(E),pe=E.material;pe.visible&&g.push(E,ae,pe,k,Ce.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||X.intersectsObject(E))){const ae=Y.update(E),pe=E.material;if(G&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ce.copy(E.boundingSphere.center)):(ae.boundingSphere===null&&ae.computeBoundingSphere(),Ce.copy(ae.boundingSphere.center)),Ce.applyMatrix4(E.matrixWorld).applyMatrix4(we)),Array.isArray(pe)){const ve=ae.groups;for(let Ie=0,Pe=ve.length;Ie<Pe;Ie++){const Te=ve[Ie],qe=pe[Te.materialIndex];qe&&qe.visible&&g.push(E,ae,qe,k,Ce.z,Te)}}else pe.visible&&g.push(E,ae,pe,k,Ce.z,null)}}const Z=E.children;for(let ae=0,pe=Z.length;ae<pe;ae++)Wr(Z[ae],N,k,G)}function ol(E,N,k,G){const U=E.opaque,Z=E.transmissive,ae=E.transparent;p.setupLightsView(k),te===!0&&ee.setGlobalState(v.clippingPlanes,k),G&&be.viewport(L.copy(G)),U.length>0&&Os(U,N,k),Z.length>0&&Os(Z,N,k),ae.length>0&&Os(ae,N,k),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function al(E,N,k,G){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new nn(1,1,{generateMipmaps:!0,type:Xe.has("EXT_color_buffer_half_float")||Xe.has("EXT_color_buffer_float")?yn:Bn,minFilter:fn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ze.workingColorSpace}));const Z=p.state.transmissionRenderTarget[G.id],ae=G.viewport||L;Z.setSize(ae.z*v.transmissionResolutionScale,ae.w*v.transmissionResolutionScale);const pe=v.getRenderTarget();v.setRenderTarget(Z),v.getClearColor(V),q=v.getClearAlpha(),q<1&&v.setClearColor(16777215,.5),v.clear(),ft&&Ae.render(k);const ve=v.toneMapping;v.toneMapping=Zn;const Ie=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),te===!0&&ee.setGlobalState(v.clippingPlanes,G),Os(E,k,G),C.updateMultisampleRenderTarget(Z),C.updateRenderTargetMipmap(Z),Xe.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let Te=0,qe=N.length;Te<qe;Te++){const Qe=N[Te],_t=Qe.object,mt=Qe.geometry,Ke=Qe.material,Ee=Qe.group;if(Ke.side===yt&&_t.layers.test(G.layers)){const Pt=Ke.side;Ke.side=Ut,Ke.needsUpdate=!0,ll(_t,k,G,mt,Ke,Ee),Ke.side=Pt,Ke.needsUpdate=!0,Pe=!0}}Pe===!0&&(C.updateMultisampleRenderTarget(Z),C.updateRenderTargetMipmap(Z))}v.setRenderTarget(pe),v.setClearColor(V,q),Ie!==void 0&&(G.viewport=Ie),v.toneMapping=ve}function Os(E,N,k){const G=N.isScene===!0?N.overrideMaterial:null;for(let U=0,Z=E.length;U<Z;U++){const ae=E[U],pe=ae.object,ve=ae.geometry,Ie=ae.group;let Pe=ae.material;Pe.allowOverride===!0&&G!==null&&(Pe=G),pe.layers.test(k.layers)&&ll(pe,N,k,ve,Pe,Ie)}}function ll(E,N,k,G,U,Z){E.onBeforeRender(v,N,k,G,U,Z),E.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),U.onBeforeRender(v,N,k,G,E,Z),U.transparent===!0&&U.side===yt&&U.forceSinglePass===!1?(U.side=Ut,U.needsUpdate=!0,v.renderBufferDirect(k,N,G,U,E,Z),U.side=On,U.needsUpdate=!0,v.renderBufferDirect(k,N,G,U,E,Z),U.side=yt):v.renderBufferDirect(k,N,G,U,E,Z),E.onAfterRender(v,N,k,G,U,Z)}function Bs(E,N,k){N.isScene!==!0&&(N=gt);const G=Se.get(E),U=p.state.lights,Z=p.state.shadowsArray,ae=U.state.version,pe=xe.getParameters(E,U.state,Z,N,k),ve=xe.getProgramCacheKey(pe);let Ie=G.programs;G.environment=E.isMeshStandardMaterial?N.environment:null,G.fog=N.fog,G.envMap=(E.isMeshStandardMaterial?F:b).get(E.envMap||G.environment),G.envMapRotation=G.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,Ie===void 0&&(E.addEventListener("dispose",Ne),Ie=new Map,G.programs=Ie);let Pe=Ie.get(ve);if(Pe!==void 0){if(G.currentProgram===Pe&&G.lightsStateVersion===ae)return hl(E,pe),Pe}else pe.uniforms=xe.getUniforms(E),E.onBeforeCompile(pe,v),Pe=xe.acquireProgram(pe,ve),Ie.set(ve,Pe),G.uniforms=pe.uniforms;const Te=G.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Te.clippingPlanes=ee.uniform),hl(E,pe),G.needsLights=Yh(E),G.lightsStateVersion=ae,G.needsLights&&(Te.ambientLightColor.value=U.state.ambient,Te.lightProbe.value=U.state.probe,Te.directionalLights.value=U.state.directional,Te.directionalLightShadows.value=U.state.directionalShadow,Te.spotLights.value=U.state.spot,Te.spotLightShadows.value=U.state.spotShadow,Te.rectAreaLights.value=U.state.rectArea,Te.ltc_1.value=U.state.rectAreaLTC1,Te.ltc_2.value=U.state.rectAreaLTC2,Te.pointLights.value=U.state.point,Te.pointLightShadows.value=U.state.pointShadow,Te.hemisphereLights.value=U.state.hemi,Te.directionalShadowMap.value=U.state.directionalShadowMap,Te.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Te.spotShadowMap.value=U.state.spotShadowMap,Te.spotLightMatrix.value=U.state.spotLightMatrix,Te.spotLightMap.value=U.state.spotLightMap,Te.pointShadowMap.value=U.state.pointShadowMap,Te.pointShadowMatrix.value=U.state.pointShadowMatrix),G.currentProgram=Pe,G.uniformsList=null,Pe}function cl(E){if(E.uniformsList===null){const N=E.currentProgram.getUniforms();E.uniformsList=wr.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function hl(E,N){const k=Se.get(E);k.outputColorSpace=N.outputColorSpace,k.batching=N.batching,k.batchingColor=N.batchingColor,k.instancing=N.instancing,k.instancingColor=N.instancingColor,k.instancingMorph=N.instancingMorph,k.skinning=N.skinning,k.morphTargets=N.morphTargets,k.morphNormals=N.morphNormals,k.morphColors=N.morphColors,k.morphTargetsCount=N.morphTargetsCount,k.numClippingPlanes=N.numClippingPlanes,k.numIntersection=N.numClipIntersection,k.vertexAlphas=N.vertexAlphas,k.vertexTangents=N.vertexTangents,k.toneMapping=N.toneMapping}function Wh(E,N,k,G,U){N.isScene!==!0&&(N=gt),C.resetTextureUnits();const Z=N.fog,ae=G.isMeshStandardMaterial?N.environment:null,pe=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ot,ve=(G.isMeshStandardMaterial?F:b).get(G.envMap||ae),Ie=G.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Pe=!!k.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Te=!!k.morphAttributes.position,qe=!!k.morphAttributes.normal,Qe=!!k.morphAttributes.color;let _t=Zn;G.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(_t=v.toneMapping);const mt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Ke=mt!==void 0?mt.length:0,Ee=Se.get(G),Pt=p.state.lights;if(te===!0&&(ye===!0||E!==M)){const Bt=E===M&&G.id===S;ee.setState(G,E,Bt)}let et=!1;G.version===Ee.__version?(Ee.needsLights&&Ee.lightsStateVersion!==Pt.state.version||Ee.outputColorSpace!==pe||U.isBatchedMesh&&Ee.batching===!1||!U.isBatchedMesh&&Ee.batching===!0||U.isBatchedMesh&&Ee.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Ee.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Ee.instancing===!1||!U.isInstancedMesh&&Ee.instancing===!0||U.isSkinnedMesh&&Ee.skinning===!1||!U.isSkinnedMesh&&Ee.skinning===!0||U.isInstancedMesh&&Ee.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Ee.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Ee.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Ee.instancingMorph===!1&&U.morphTexture!==null||Ee.envMap!==ve||G.fog===!0&&Ee.fog!==Z||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==ee.numPlanes||Ee.numIntersection!==ee.numIntersection)||Ee.vertexAlphas!==Ie||Ee.vertexTangents!==Pe||Ee.morphTargets!==Te||Ee.morphNormals!==qe||Ee.morphColors!==Qe||Ee.toneMapping!==_t||Ee.morphTargetsCount!==Ke)&&(et=!0):(et=!0,Ee.__version=G.version);let on=Ee.currentProgram;et===!0&&(on=Bs(G,N,U));let mi=!1,Xt=!1,ts=!1;const ut=on.getUniforms(),$t=Ee.uniforms;if(be.useProgram(on.program)&&(mi=!0,Xt=!0,ts=!0),G.id!==S&&(S=G.id,Xt=!0),mi||M!==E){be.buffers.depth.getReversed()?(le.copy(E.projectionMatrix),rd(le),od(le),ut.setValue(I,"projectionMatrix",le)):ut.setValue(I,"projectionMatrix",E.projectionMatrix),ut.setValue(I,"viewMatrix",E.matrixWorldInverse);const Wt=ut.map.cameraPosition;Wt!==void 0&&Wt.setValue(I,$e.setFromMatrixPosition(E.matrixWorld)),Ve.logarithmicDepthBuffer&&ut.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ut.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,Xt=!0,ts=!0)}if(U.isSkinnedMesh){ut.setOptional(I,U,"bindMatrix"),ut.setOptional(I,U,"bindMatrixInverse");const Bt=U.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),ut.setValue(I,"boneTexture",Bt.boneTexture,C))}U.isBatchedMesh&&(ut.setOptional(I,U,"batchingTexture"),ut.setValue(I,"batchingTexture",U._matricesTexture,C),ut.setOptional(I,U,"batchingIdTexture"),ut.setValue(I,"batchingIdTexture",U._indirectTexture,C),ut.setOptional(I,U,"batchingColorTexture"),U._colorsTexture!==null&&ut.setValue(I,"batchingColorTexture",U._colorsTexture,C));const Jt=k.morphAttributes;if((Jt.position!==void 0||Jt.normal!==void 0||Jt.color!==void 0)&&Le.update(U,k,on),(Xt||Ee.receiveShadow!==U.receiveShadow)&&(Ee.receiveShadow=U.receiveShadow,ut.setValue(I,"receiveShadow",U.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&($t.envMap.value=ve,$t.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&N.environment!==null&&($t.envMapIntensity.value=N.environmentIntensity),Xt&&(ut.setValue(I,"toneMappingExposure",v.toneMappingExposure),Ee.needsLights&&Xh($t,ts),Z&&G.fog===!0&&ce.refreshFogUniforms($t,Z),ce.refreshMaterialUniforms($t,G,z,$,p.state.transmissionRenderTarget[E.id]),wr.upload(I,cl(Ee),$t,C)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(wr.upload(I,cl(Ee),$t,C),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ut.setValue(I,"center",U.center),ut.setValue(I,"modelViewMatrix",U.modelViewMatrix),ut.setValue(I,"normalMatrix",U.normalMatrix),ut.setValue(I,"modelMatrix",U.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const Bt=G.uniformsGroups;for(let Wt=0,Xr=Bt.length;Wt<Xr;Wt++){const ei=Bt[Wt];D.update(ei,on),D.bind(ei,on)}}return on}function Xh(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function Yh(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,N,k){const G=Se.get(E);G.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Se.get(E.texture).__webglTexture=N,Se.get(E.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:k,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,N){const k=Se.get(E);k.__webglFramebuffer=N,k.__useDefaultFramebuffer=N===void 0};const qh=I.createFramebuffer();this.setRenderTarget=function(E,N=0,k=0){R=E,T=N,w=k;let G=!0,U=null,Z=!1,ae=!1;if(E){const ve=Se.get(E);if(ve.__useDefaultFramebuffer!==void 0)be.bindFramebuffer(I.FRAMEBUFFER,null),G=!1;else if(ve.__webglFramebuffer===void 0)C.setupRenderTarget(E);else if(ve.__hasExternalTextures)C.rebindTextures(E,Se.get(E.texture).__webglTexture,Se.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Te=E.depthTexture;if(ve.__boundDepthTexture!==Te){if(Te!==null&&Se.has(Te)&&(E.width!==Te.image.width||E.height!==Te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(E)}}const Ie=E.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(ae=!0);const Pe=Se.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Pe[N])?U=Pe[N][k]:U=Pe[N],Z=!0):E.samples>0&&C.useMultisampledRTT(E)===!1?U=Se.get(E).__webglMultisampledFramebuffer:Array.isArray(Pe)?U=Pe[k]:U=Pe,L.copy(E.viewport),O.copy(E.scissor),B=E.scissorTest}else L.copy(Me).multiplyScalar(z).floor(),O.copy(Oe).multiplyScalar(z).floor(),B=tt;if(k!==0&&(U=qh),be.bindFramebuffer(I.FRAMEBUFFER,U)&&G&&be.drawBuffers(E,U),be.viewport(L),be.scissor(O),be.setScissorTest(B),Z){const ve=Se.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+N,ve.__webglTexture,k)}else if(ae){const ve=Se.get(E.texture),Ie=N;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,ve.__webglTexture,k,Ie)}else if(E!==null&&k!==0){const ve=Se.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ve.__webglTexture,k)}S=-1},this.readRenderTargetPixels=function(E,N,k,G,U,Z,ae){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=Se.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ae!==void 0&&(pe=pe[ae]),pe){be.bindFramebuffer(I.FRAMEBUFFER,pe);try{const ve=E.texture,Ie=ve.format,Pe=ve.type;if(!Ve.textureFormatReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ve.textureTypeReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-G&&k>=0&&k<=E.height-U&&I.readPixels(N,k,G,U,Be.convert(Ie),Be.convert(Pe),Z)}finally{const ve=R!==null?Se.get(R).__webglFramebuffer:null;be.bindFramebuffer(I.FRAMEBUFFER,ve)}}},this.readRenderTargetPixelsAsync=async function(E,N,k,G,U,Z,ae){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=Se.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ae!==void 0&&(pe=pe[ae]),pe)if(N>=0&&N<=E.width-G&&k>=0&&k<=E.height-U){be.bindFramebuffer(I.FRAMEBUFFER,pe);const ve=E.texture,Ie=ve.format,Pe=ve.type;if(!Ve.textureFormatReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ve.textureTypeReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Te=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Te),I.bufferData(I.PIXEL_PACK_BUFFER,Z.byteLength,I.STREAM_READ),I.readPixels(N,k,G,U,Be.convert(Ie),Be.convert(Pe),0);const qe=R!==null?Se.get(R).__webglFramebuffer:null;be.bindFramebuffer(I.FRAMEBUFFER,qe);const Qe=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await sd(I,Qe,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Te),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Z),I.deleteBuffer(Te),I.deleteSync(Qe),Z}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,N=null,k=0){const G=Math.pow(2,-k),U=Math.floor(E.image.width*G),Z=Math.floor(E.image.height*G),ae=N!==null?N.x:0,pe=N!==null?N.y:0;C.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,k,0,0,ae,pe,U,Z),be.unbindTexture()};const jh=I.createFramebuffer(),Kh=I.createFramebuffer();this.copyTextureToTexture=function(E,N,k=null,G=null,U=0,Z=null){Z===null&&(U!==0?(Er("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Z=U,U=0):Z=0);let ae,pe,ve,Ie,Pe,Te,qe,Qe,_t;const mt=E.isCompressedTexture?E.mipmaps[Z]:E.image;if(k!==null)ae=k.max.x-k.min.x,pe=k.max.y-k.min.y,ve=k.isBox3?k.max.z-k.min.z:1,Ie=k.min.x,Pe=k.min.y,Te=k.isBox3?k.min.z:0;else{const Jt=Math.pow(2,-U);ae=Math.floor(mt.width*Jt),pe=Math.floor(mt.height*Jt),E.isDataArrayTexture?ve=mt.depth:E.isData3DTexture?ve=Math.floor(mt.depth*Jt):ve=1,Ie=0,Pe=0,Te=0}G!==null?(qe=G.x,Qe=G.y,_t=G.z):(qe=0,Qe=0,_t=0);const Ke=Be.convert(N.format),Ee=Be.convert(N.type);let Pt;N.isData3DTexture?(C.setTexture3D(N,0),Pt=I.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(C.setTexture2DArray(N,0),Pt=I.TEXTURE_2D_ARRAY):(C.setTexture2D(N,0),Pt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,N.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,N.unpackAlignment);const et=I.getParameter(I.UNPACK_ROW_LENGTH),on=I.getParameter(I.UNPACK_IMAGE_HEIGHT),mi=I.getParameter(I.UNPACK_SKIP_PIXELS),Xt=I.getParameter(I.UNPACK_SKIP_ROWS),ts=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,mt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,mt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ie),I.pixelStorei(I.UNPACK_SKIP_ROWS,Pe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Te);const ut=E.isDataArrayTexture||E.isData3DTexture,$t=N.isDataArrayTexture||N.isData3DTexture;if(E.isDepthTexture){const Jt=Se.get(E),Bt=Se.get(N),Wt=Se.get(Jt.__renderTarget),Xr=Se.get(Bt.__renderTarget);be.bindFramebuffer(I.READ_FRAMEBUFFER,Wt.__webglFramebuffer),be.bindFramebuffer(I.DRAW_FRAMEBUFFER,Xr.__webglFramebuffer);for(let ei=0;ei<ve;ei++)ut&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Se.get(E).__webglTexture,U,Te+ei),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Se.get(N).__webglTexture,Z,_t+ei)),I.blitFramebuffer(Ie,Pe,ae,pe,qe,Qe,ae,pe,I.DEPTH_BUFFER_BIT,I.NEAREST);be.bindFramebuffer(I.READ_FRAMEBUFFER,null),be.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(U!==0||E.isRenderTargetTexture||Se.has(E)){const Jt=Se.get(E),Bt=Se.get(N);be.bindFramebuffer(I.READ_FRAMEBUFFER,jh),be.bindFramebuffer(I.DRAW_FRAMEBUFFER,Kh);for(let Wt=0;Wt<ve;Wt++)ut?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Jt.__webglTexture,U,Te+Wt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Jt.__webglTexture,U),$t?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Bt.__webglTexture,Z,_t+Wt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Bt.__webglTexture,Z),U!==0?I.blitFramebuffer(Ie,Pe,ae,pe,qe,Qe,ae,pe,I.COLOR_BUFFER_BIT,I.NEAREST):$t?I.copyTexSubImage3D(Pt,Z,qe,Qe,_t+Wt,Ie,Pe,ae,pe):I.copyTexSubImage2D(Pt,Z,qe,Qe,Ie,Pe,ae,pe);be.bindFramebuffer(I.READ_FRAMEBUFFER,null),be.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else $t?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(Pt,Z,qe,Qe,_t,ae,pe,ve,Ke,Ee,mt.data):N.isCompressedArrayTexture?I.compressedTexSubImage3D(Pt,Z,qe,Qe,_t,ae,pe,ve,Ke,mt.data):I.texSubImage3D(Pt,Z,qe,Qe,_t,ae,pe,ve,Ke,Ee,mt):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Z,qe,Qe,ae,pe,Ke,Ee,mt.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Z,qe,Qe,mt.width,mt.height,Ke,mt.data):I.texSubImage2D(I.TEXTURE_2D,Z,qe,Qe,ae,pe,Ke,Ee,mt);I.pixelStorei(I.UNPACK_ROW_LENGTH,et),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,on),I.pixelStorei(I.UNPACK_SKIP_PIXELS,mi),I.pixelStorei(I.UNPACK_SKIP_ROWS,Xt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ts),Z===0&&N.generateMipmaps&&I.generateMipmap(Pt),be.unbindTexture()},this.copyTextureToTexture3D=function(E,N,k=null,G=null,U=0){return Er('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,N,k,G,U)},this.initRenderTarget=function(E){Se.get(E).__webglFramebuffer===void 0&&C.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?C.setTextureCube(E,0):E.isData3DTexture?C.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?C.setTexture2DArray(E,0):C.setTexture2D(E,0),be.unbindTexture()},this.resetState=function(){T=0,w=0,R=null,be.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=ze._getUnpackColorSpace()}}function Rt(r,e=!1){const t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},l=r[0].morphTargetsRelative,a=new dt;let c=0;for(let u=0;u<r.length;++u){const h=r[u];let d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(l!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in h.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f])}if(e){let f;if(t)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;a.addGroup(c,f,u),c+=f}}if(t){let u=0;const h=[];for(let d=0;d<r.length;++d){const f=r[d].index;for(let m=0;m<f.count;++m)h.push(f.getX(m)+u);u+=r[d].attributes.position.count}a.setIndex(h)}for(const u in s){const h=Dc(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;a.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h===0)break;a.morphAttributes=a.morphAttributes||{},a.morphAttributes[u]=[];for(let d=0;d<h;++d){const f=[];for(let _=0;_<o[u].length;++_)f.push(o[u][_][d]);const m=Dc(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;a.morphAttributes[u].push(m)}}return a}function Dc(r){let e,t,n,i=-1,s=0;for(let c=0;c<r.length;++c){const u=r[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const o=new e(s),l=new xt(o,t,n);let a=0;for(let c=0;c<r.length;++c){const u=r[c];if(u.isInterleavedBufferAttribute){const h=a/t;for(let d=0,f=u.count;d<f;d++)for(let m=0;m<t;m++){const _=u.getComponent(d,m);l.setComponent(d+h,m,_)}}else o.set(u.array,a);a+=u.count*t}return i!==void 0&&(l.gpuType=i),l}function Nc(r,e){if(e===Ru)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Ma||e===dh){let t=r.getIndex();if(t===null){const o=[],l=r.getAttribute("position");if(l!==void 0){for(let a=0;a<l.count;a++)o.push(a);r.setIndex(o),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=t.count-2,i=[];if(e===Ma)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}class __ extends pi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new S_(t)}),this.register(function(t){return new b_(t)}),this.register(function(t){return new I_(t)}),this.register(function(t){return new D_(t)}),this.register(function(t){return new N_(t)}),this.register(function(t){return new E_(t)}),this.register(function(t){return new w_(t)}),this.register(function(t){return new A_(t)}),this.register(function(t){return new R_(t)}),this.register(function(t){return new M_(t)}),this.register(function(t){return new C_(t)}),this.register(function(t){return new T_(t)}),this.register(function(t){return new L_(t)}),this.register(function(t){return new P_(t)}),this.register(function(t){return new y_(t)}),this.register(function(t){return new U_(t)}),this.register(function(t){return new O_(t)})}load(e,t,n,i){const s=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=Es.extractUrlBase(e);o=Es.resolveURL(c,this.path)}else o=Es.extractUrlBase(e);this.manager.itemStart(e);const l=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},a=new Br(this.manager);a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(c){try{s.parse(c,o,function(u){t(u),s.manager.itemEnd(e)},l)}catch(u){l(u)}},n,l)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s;const o={},l={},a=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(a.decode(new Uint8Array(e,0,4))===Hh){try{o[Ge.KHR_BINARY_GLTF]=new B_(e)}catch(h){i&&i(h);return}s=JSON.parse(o[Ge.KHR_BINARY_GLTF].content)}else s=JSON.parse(a.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new $_(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[h.name]=h,o[h.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){const h=s.extensionsUsed[u],d=s.extensionsRequired||[];switch(h){case Ge.KHR_MATERIALS_UNLIT:o[h]=new x_;break;case Ge.KHR_DRACO_MESH_COMPRESSION:o[h]=new F_(s,this.dracoLoader);break;case Ge.KHR_TEXTURE_TRANSFORM:o[h]=new k_;break;case Ge.KHR_MESH_QUANTIZATION:o[h]=new G_;break;default:d.indexOf(h)>=0&&l[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(l),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}}function v_(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}const Ge={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class y_{constructor(e){this.parser=e,this.name=Ge.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const s=t.json,a=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let c;const u=new Q(16777215);a.color!==void 0&&u.setRGB(a.color[0],a.color[1],a.color[2],Ot);const h=a.range!==void 0?a.range:0;switch(a.type){case"directional":c=new Ra(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Aa(u),c.distance=h;break;case"spot":c=new yf(u),c.distance=h,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle!==void 0?a.spot.innerConeAngle:0,a.spot.outerConeAngle=a.spot.outerConeAngle!==void 0?a.spot.outerConeAngle:Math.PI/4,c.angle=a.spot.outerConeAngle,c.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+a.type)}return c.position.set(0,0,0),In(c,a),a.intensity!==void 0&&(c.intensity=a.intensity),c.name=t.createUniqueName(a.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,s=n.json.nodes[e],l=(s.extensions&&s.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(a){return n._getNodeRef(t.cache,l,a)})}}class x_{constructor(){this.name=Ge.KHR_MATERIALS_UNLIT}getMaterialType(){return Re}extendParams(e,t,n){const i=[];e.color=new Q(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Ot),e.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,ot))}return Promise.all(i)}}class M_{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}}class S_{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const l=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new se(l,l)}return Promise.all(s)}}class b_{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class T_{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}}class E_{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];t.sheenColor=new Q(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const l=o.sheenColorFactor;t.sheenColor.setRGB(l[0],l[1],l[2],Ot)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,ot)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}}class w_{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}}class A_{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const l=o.attenuationColor||[1,1,1];return t.attenuationColor=new Q().setRGB(l[0],l[1],l[2],Ot),Promise.all(s)}}class R_{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class C_{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const l=o.specularColorFactor||[1,1,1];return t.specularColor=new Q().setRGB(l[0],l[1],l[2],Ot),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,ot)),Promise.all(s)}}class P_{constructor(e){this.parser=e,this.name=Ge.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}}class L_{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}}class I_{constructor(e){this.parser=e,this.name=Ge.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}}class D_{constructor(e){this.parser=e,this.name=Ge.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],l=i.images[o.source];let a=n.textureLoader;if(l.uri){const c=n.options.manager.getHandler(l.uri);c!==null&&(a=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,a);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class N_{constructor(e){this.parser=e,this.name=Ge.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],l=i.images[o.source];let a=n.textureLoader;if(l.uri){const c=n.options.manager.getHandler(l.uri);c!==null&&(a=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,a);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class U_{constructor(e){this.name=Ge.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(l){const a=i.byteOffset||0,c=i.byteLength||0,u=i.count,h=i.byteStride,d=new Uint8Array(l,a,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,i.mode,i.filter),f})})}else return null}}class O_{constructor(e){this.name=Ge.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==Qt.TRIANGLES&&c.mode!==Qt.TRIANGLE_STRIP&&c.mode!==Qt.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,l=[],a={};for(const c in o)l.push(this.parser.getDependency("accessor",o[c]).then(u=>(a[c]=u,a[c])));return l.length<1?null:(l.push(this.parser.createNodeMesh(e)),Promise.all(l).then(c=>{const u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(const m of h){const _=new De,g=new P,p=new Fn,x=new P(1,1,1),y=new Ta(m.geometry,m.material,d);for(let v=0;v<d;v++)a.TRANSLATION&&g.fromBufferAttribute(a.TRANSLATION,v),a.ROTATION&&p.fromBufferAttribute(a.ROTATION,v),a.SCALE&&x.fromBufferAttribute(a.SCALE,v),y.setMatrixAt(v,_.compose(g,p,x));for(const v in a)if(v==="_COLOR_0"){const A=a[v];y.instanceColor=new ba(A.array,A.itemSize,A.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&m.geometry.setAttribute(v,a[v]);ct.prototype.copy.call(y,m),this.parser.assignFinalMaterial(y),f.push(y)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}}const Hh="glTF",ms=12,Uc={JSON:1313821514,BIN:5130562};class B_{constructor(e){this.name=Ge.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,ms),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Hh)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-ms,s=new DataView(e,ms);let o=0;for(;o<i;){const l=s.getUint32(o,!0);o+=4;const a=s.getUint32(o,!0);if(o+=4,a===Uc.JSON){const c=new Uint8Array(e,ms+o,l);this.content=n.decode(c)}else if(a===Uc.BIN){const c=ms+o;this.body=e.slice(c,c+l)}o+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class F_{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ge.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,l={},a={},c={};for(const u in o){const h=La[u]||u.toLowerCase();l[h]=o[u]}for(const u in e.attributes){const h=La[u]||u.toLowerCase();if(o[u]!==void 0){const d=n.accessors[e.attributes[u]],f=Gi[d.componentType];c[h]=f.name,a[h]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(h,d){i.decodeDracoFile(u,function(f){for(const m in f.attributes){const _=f.attributes[m],g=a[m];g!==void 0&&(_.normalized=g)}h(f)},l,c,Ot,d)})})}}class k_{constructor(){this.name=Ge.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class G_{constructor(){this.name=Ge.KHR_MESH_QUANTIZATION}}class Vh extends Us{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=l*2,c=l*3,u=i-t,h=(n-t)/u,d=h*h,f=d*h,m=e*c,_=m-c,g=-2*f+3*d,p=f-d,x=1-g,y=p-d+h;for(let v=0;v!==l;v++){const A=o[_+v+l],T=o[_+v+a]*u,w=o[m+v+l],R=o[m+v]*u;s[v]=x*A+y*T+g*w+p*R}return s}}const z_=new Fn;class H_ extends Vh{interpolate_(e,t,n,i){const s=super.interpolate_(e,t,n,i);return z_.fromArray(s).normalize().toArray(s),s}}const Qt={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Gi={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Oc={9728:Vt,9729:Ht,9984:nh,9985:yr,9986:_s,9987:fn},Bc={33071:$n,33648:Cr,10497:xn},Lo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},La={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Yn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},V_={CUBICSPLINE:void 0,LINEAR:Ls,STEP:Ps},Io={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function W_(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new lt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:On})),r.DefaultMaterial}function ai(r,e,t){for(const n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function In(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function X_(r,e,t){let n=!1,i=!1,s=!1;for(let c=0,u=e.length;c<u;c++){const h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const o=[],l=[],a=[];for(let c=0,u=e.length;c<u;c++){const h=e[c];if(n){const d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):r.attributes.position;o.push(d)}if(i){const d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):r.attributes.normal;l.push(d)}if(s){const d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):r.attributes.color;a.push(d)}}return Promise.all([Promise.all(o),Promise.all(l),Promise.all(a)]).then(function(c){const u=c[0],h=c[1],d=c[2];return n&&(r.morphAttributes.position=u),i&&(r.morphAttributes.normal=h),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function Y_(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function q_(r){let e;const t=r.extensions&&r.extensions[Ge.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Do(t.attributes):e=r.indices+":"+Do(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+Do(r.targets[n]);return e}function Do(r){let e="";const t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function Ia(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function j_(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const K_=new De;class $_{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new v_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){const l=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(l)===!0;const a=l.match(/Version\/(\d+)/);i=n&&a?parseInt(a[1],10):-1,s=l.indexOf("Firefox")>-1,o=s?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new Oh(this.options.manager):this.textureLoader=new Sf(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Br(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const l={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return ai(s,l,i),In(l,i),Promise.all(n._invokeAll(function(a){return a.afterRoot&&a.afterRoot(l)})).then(function(){for(const a of l.scenes)a.updateMatrixWorld();e(l)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){const o=t[i].joints;for(let l=0,a=o.length;l<a;l++)e[o[l]].isBone=!0}for(let i=0,s=e.length;i<s;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),s=(o,l)=>{const a=this.associations.get(o);a!=null&&this.associations.set(l,a);for(const[c,u]of o.children.entries())s(u,l.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ge.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,o){n.load(Es.resolveURL(t.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=Lo[i.type],l=Gi[i.componentType],a=i.normalized===!0,c=new l(i.count*o);return Promise.resolve(new xt(c,o,a))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){const l=o[0],a=Lo[i.type],c=Gi[i.componentType],u=c.BYTES_PER_ELEMENT,h=u*a,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let _,g;if(f&&f!==h){const p=Math.floor(d/f),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let y=t.cache.get(x);y||(_=new c(l,p*f,i.count*f/u),y=new Eh(_,f/u),t.cache.add(x,y)),g=new Ns(y,a,d%f/u,m)}else l===null?_=new c(i.count*a):_=new c(l,d,i.count*a),g=new xt(_,a,m);if(i.sparse!==void 0){const p=Lo.SCALAR,x=Gi[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,A=new x(o[1],y,i.sparse.count*p),T=new c(o[2],v,i.sparse.count*a);l!==null&&(g=new xt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let w=0,R=A.length;w<R;w++){const S=A[w];if(g.setX(S,T[w*a]),a>=2&&g.setY(S,T[w*a+1]),a>=3&&g.setZ(S,T[w*a+2]),a>=4&&g.setW(S,T[w*a+3]),a>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){const t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s];let l=this.textureLoader;if(o.uri){const a=n.manager.getHandler(o.uri);a!==null&&(l=a)}return this.loadTextureImage(e,s,l)}loadTextureImage(e,t,n){const i=this,s=this.json,o=s.textures[e],l=s.images[t],a=(l.uri||l.bufferView)+":"+o.sampler;if(this.textureCache[a])return this.textureCache[a];const c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||l.name||"",u.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(u.name=l.uri);const d=(s.samplers||{})[o.sampler]||{};return u.magFilter=Oc[d.magFilter]||Ht,u.minFilter=Oc[d.minFilter]||fn,u.wrapS=Bc[d.wrapS]||xn,u.wrapT=Bc[d.wrapT]||xn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Vt&&u.minFilter!==Ht,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[a]=c,c}loadImageSource(e,t){const n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const o=i.images[e],l=self.URL||self.webkitURL;let a=o.uri||"",c=!1;if(o.bufferView!==void 0)a=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;const d=new Blob([h],{type:o.mimeType});return a=l.createObjectURL(d),a});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(a).then(function(h){return new Promise(function(d,f){let m=d;t.isImageBitmapLoader===!0&&(m=function(_){const g=new Tt(_);g.needsUpdate=!0,d(g)}),t.load(Es.resolveURL(h,s.path),m,void 0,f)})}).then(function(h){return c===!0&&l.revokeObjectURL(a),In(h,o),h.userData.mimeType=o.mimeType||j_(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",a),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){const s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[Ge.KHR_TEXTURE_TRANSFORM]){const l=n.extensions!==void 0?n.extensions[Ge.KHR_TEXTURE_TRANSFORM]:void 0;if(l){const a=s.associations.get(o);o=s.extensions[Ge.KHR_TEXTURE_TRANSFORM].extendTexture(o,l),s.associations.set(o,a)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const l="PointsMaterial:"+n.uuid;let a=this.cache.get(l);a||(a=new Ph,gn.prototype.copy.call(a,n),a.color.copy(n.color),a.map=n.map,a.sizeAttenuation=!1,this.cache.add(l,a)),n=a}else if(e.isLine){const l="LineBasicMaterial:"+n.uuid;let a=this.cache.get(l);a||(a=new Ch,gn.prototype.copy.call(a,n),a.color.copy(n.color),a.map=n.map,this.cache.add(l,a)),n=a}if(i||s||o){let l="ClonedMaterial:"+n.uuid+":";i&&(l+="derivative-tangents:"),s&&(l+="vertex-colors:"),o&&(l+="flat-shading:");let a=this.cache.get(l);a||(a=n.clone(),s&&(a.vertexColors=!0),o&&(a.flatShading=!0),i&&(a.normalScale&&(a.normalScale.y*=-1),a.clearcoatNormalScale&&(a.clearcoatNormalScale.y*=-1)),this.cache.add(l,a),this.associations.set(a,this.associations.get(n))),n=a}e.material=n}getMaterialType(){return lt}loadMaterial(e){const t=this,n=this.json,i=this.extensions,s=n.materials[e];let o;const l={},a=s.extensions||{},c=[];if(a[Ge.KHR_MATERIALS_UNLIT]){const h=i[Ge.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(l,s,t))}else{const h=s.pbrMetallicRoughness||{};if(l.color=new Q(1,1,1),l.opacity=1,Array.isArray(h.baseColorFactor)){const d=h.baseColorFactor;l.color.setRGB(d[0],d[1],d[2],Ot),l.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(l,"map",h.baseColorTexture,ot)),l.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,l.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(l,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(l,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,l)})))}s.doubleSided===!0&&(l.side=yt);const u=s.alphaMode||Io.OPAQUE;if(u===Io.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,u===Io.MASK&&(l.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Re&&(c.push(t.assignTexture(l,"normalMap",s.normalTexture)),l.normalScale=new se(1,1),s.normalTexture.scale!==void 0)){const h=s.normalTexture.scale;l.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&o!==Re&&(c.push(t.assignTexture(l,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Re){const h=s.emissiveFactor;l.emissive=new Q().setRGB(h[0],h[1],h[2],Ot)}return s.emissiveTexture!==void 0&&o!==Re&&c.push(t.assignTexture(l,"emissiveMap",s.emissiveTexture,ot)),Promise.all(c).then(function(){const h=new o(l);return s.name&&(h.name=s.name),In(h,s),t.associations.set(h,{materials:e}),s.extensions&&ai(i,h,s),h})}createUniqueName(e){const t=rt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function s(l){return n[Ge.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,t).then(function(a){return Fc(a,l,t)})}const o=[];for(let l=0,a=e.length;l<a;l++){const c=e[l],u=q_(c),h=i[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[Ge.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=Fc(new dt,c,t),i[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,s=n.meshes[e],o=s.primitives,l=[];for(let a=0,c=o.length;a<c;a++){const u=o[a].material===void 0?W_(this.cache):this.getDependency("material",o[a].material);l.push(u)}return l.push(t.loadGeometries(o)),Promise.all(l).then(function(a){const c=a.slice(0,a.length-1),u=a[a.length-1],h=[];for(let f=0,m=u.length;f<m;f++){const _=u[f],g=o[f];let p;const x=c[f];if(g.mode===Qt.TRIANGLES||g.mode===Qt.TRIANGLE_STRIP||g.mode===Qt.TRIANGLE_FAN||g.mode===void 0)p=s.isSkinnedMesh===!0?new Ld(_,x):new ne(_,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Qt.TRIANGLE_STRIP?p.geometry=Nc(p.geometry,dh):g.mode===Qt.TRIANGLE_FAN&&(p.geometry=Nc(p.geometry,Ma));else if(g.mode===Qt.LINES)p=new Od(_,x);else if(g.mode===Qt.LINE_STRIP)p=new Ka(_,x);else if(g.mode===Qt.LINE_LOOP)p=new Bd(_,x);else if(g.mode===Qt.POINTS)p=new Fd(_,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&Y_(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),In(p,s),g.extensions&&ai(i,p,g),t.assignFinalMaterial(p),h.push(p)}for(let f=0,m=h.length;f<m;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return s.extensions&&ai(i,h[0],s),h[0];const d=new Mt;s.extensions&&ai(i,d,s),t.associations.set(d,{meshes:e});for(let f=0,m=h.length;f<m;f++)d.add(h[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new zt(nd.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Hr(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),In(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),o=i,l=[],a=[];for(let c=0,u=o.length;c<u;c++){const h=o[c];if(h){l.push(h);const d=new De;s!==null&&d.fromArray(s.array,c*16),a.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new qa(l,a)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,o=[],l=[],a=[],c=[],u=[];for(let h=0,d=i.channels.length;h<d;h++){const f=i.channels[h],m=i.samplers[f.sampler],_=f.target,g=_.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,x=i.parameters!==void 0?i.parameters[m.output]:m.output;_.node!==void 0&&(o.push(this.getDependency("node",g)),l.push(this.getDependency("accessor",p)),a.push(this.getDependency("accessor",x)),c.push(m),u.push(_))}return Promise.all([Promise.all(o),Promise.all(l),Promise.all(a),Promise.all(c),Promise.all(u)]).then(function(h){const d=h[0],f=h[1],m=h[2],_=h[3],g=h[4],p=[];for(let x=0,y=d.length;x<y;x++){const v=d[x],A=f[x],T=m[x],w=_[x],R=g[x];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();const S=n._createAnimationTracks(v,A,T,w,R);if(S)for(let M=0;M<S.length;M++)p.push(S[M])}return new hf(s,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(l){if(l.isMesh)for(let a=0,c=i.weights.length;a<c;a++)l.morphTargetInfluences[a]=i.weights[a]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),o=[],l=i.children||[];for(let c=0,u=l.length;c<u;c++)o.push(n.getDependency("node",l[c]));const a=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),a]).then(function(c){const u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,K_)});for(let f=0,m=h.length;f<m;f++)u.add(h[f]);return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],o=s.name?i.createUniqueName(s.name):"",l=[],a=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return a&&l.push(a),s.camera!==void 0&&l.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){l.push(c)}),this.nodeCache[e]=Promise.all(l).then(function(c){let u;if(s.isBone===!0?u=new Ah:c.length>1?u=new Mt:c.length===1?u=c[0]:u=new ct,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(s.name&&(u.userData.name=s.name,u.name=o),In(u,s),s.extensions&&ai(n,u,s),s.matrix!==void 0){const h=new De;h.fromArray(s.matrix),u.applyMatrix4(h)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);return i.associations.has(u)||i.associations.set(u,{}),i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,s=new Mt;n.name&&(s.name=i.createUniqueName(n.name)),In(s,n),n.extensions&&ai(t,s,n);const o=n.nodes||[],l=[];for(let a=0,c=o.length;a<c;a++)l.push(i.getDependency("node",o[a]));return Promise.all(l).then(function(a){for(let u=0,h=a.length;u<h;u++)s.add(a[u]);const c=u=>{const h=new Map;for(const[d,f]of i.associations)(d instanceof gn||d instanceof Tt)&&h.set(d,f);return u.traverse(d=>{const f=i.associations.get(d);f!=null&&h.set(d,f)}),h};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){const o=[],l=e.name?e.name:e.uuid,a=[];Yn[s.path]===Yn.weights?e.traverse(function(d){d.morphTargetInfluences&&a.push(d.name?d.name:d.uuid)}):a.push(l);let c;switch(Yn[s.path]){case Yn.weights:c=Yi;break;case Yn.rotation:c=qi;break;case Yn.translation:case Yn.scale:c=ji;break;default:switch(n.itemSize){case 1:c=Yi;break;case 2:case 3:default:c=ji;break}break}const u=i.interpolation!==void 0?V_[i.interpolation]:Ls,h=this._getArrayFromAccessor(n);for(let d=0,f=a.length;d<f;d++){const m=new c(a[d]+"."+Yn[s.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Ia(t.constructor),i=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof qi?H_:Vh;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function J_(r,e,t){const n=e.attributes,i=new Sn;if(n.POSITION!==void 0){const l=t.json.accessors[n.POSITION],a=l.min,c=l.max;if(a!==void 0&&c!==void 0){if(i.set(new P(a[0],a[1],a[2]),new P(c[0],c[1],c[2])),l.normalized){const u=Ia(Gi[l.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const l=new P,a=new P;for(let c=0,u=s.length;c<u;c++){const h=s[c];if(h.POSITION!==void 0){const d=t.json.accessors[h.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(a.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),a.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),a.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){const _=Ia(Gi[d.componentType]);a.multiplyScalar(_)}l.max(a)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(l)}r.boundingBox=i;const o=new bn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function Fc(r,e,t){const n=e.attributes,i=[];function s(o,l){return t.getDependency("accessor",o).then(function(a){r.setAttribute(l,a)})}for(const o in n){const l=La[o]||o.toLowerCase();l in r.attributes||i.push(s(n[o],l))}if(e.indices!==void 0&&!r.index){const o=t.getDependency("accessor",e.indices).then(function(l){r.setIndex(l)});i.push(o)}return ze.workingColorSpace!==Ot&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ze.workingColorSpace}" not supported.`),In(r,e),J_(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?X_(r,e.targets,t):r})}const No=new WeakMap;class Z_ extends pi{constructor(e){super(e),this.decoderPath="",this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){return this.decoderPath=e,this}setDecoderConfig(e){return this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,i){const s=new Br(this.manager);s.setPath(this.path),s.setResponseType("arraybuffer"),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,o=>{this.parse(o,t,i)},n,i)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,ot,n).catch(n)}decodeDracoFile(e,t,n,i,s=Ot,o=()=>{}){const l={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:i||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:s};return this.decodeGeometry(e,l).then(t).catch(o)}decodeGeometry(e,t){const n=JSON.stringify(t);if(No.has(e)){const a=No.get(e);if(a.key===n)return a.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let i;const s=this.workerNextTaskID++,o=e.byteLength,l=this._getWorker(s,o).then(a=>(i=a,new Promise((c,u)=>{i._callbacks[s]={resolve:c,reject:u},i.postMessage({type:"decode",id:s,taskConfig:t,buffer:e},[e])}))).then(a=>this._createGeometry(a.geometry));return l.catch(()=>!0).then(()=>{i&&s&&this._releaseTask(i,s)}),No.set(e,{key:n,promise:l}),l}_createGeometry(e){const t=new dt;e.index&&t.setIndex(new xt(e.index.array,1));for(let n=0;n<e.attributes.length;n++){const i=e.attributes[n],s=i.name,o=i.array,l=i.itemSize,a=new xt(o,l);s==="color"&&(this._assignVertexColorSpace(a,i.vertexColorSpace),a.normalized=!(o instanceof Float32Array)),t.setAttribute(s,a)}return t}_assignVertexColorSpace(e,t){if(t!==ot)return;const n=new Q;for(let i=0,s=e.count;i<s;i++)n.fromBufferAttribute(e,i),ze.toWorkingColorSpace(n,ot),e.setXYZ(i,n.r,n.g,n.b)}_loadLibrary(e,t){const n=new Br(this.manager);return n.setPath(this.decoderPath),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((i,s)=>{n.load(e,i,void 0,s)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;const e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[];return e?t.push(this._loadLibrary("draco_decoder.js","text")):(t.push(this._loadLibrary("draco_wasm_wrapper.js","text")),t.push(this._loadLibrary("draco_decoder.wasm","arraybuffer"))),this.decoderPending=Promise.all(t).then(n=>{const i=n[0];e||(this.decoderConfig.wasmBinary=n[1]);const s=Q_.toString(),o=["/* draco decoder */",i,"","/* worker */",s.substring(s.indexOf("{")+1,s.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([o]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){const i=new Worker(this.workerSourceURL);i._callbacks={},i._taskCosts={},i._taskLoad=0,i.postMessage({type:"init",decoderConfig:this.decoderConfig}),i.onmessage=function(s){const o=s.data;switch(o.type){case"decode":i._callbacks[o.id].resolve(o);break;case"error":i._callbacks[o.id].reject(o);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+o.type+'"')}},this.workerPool.push(i)}else this.workerPool.sort(function(i,s){return i._taskLoad>s._taskLoad?-1:1});const n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}}function Q_(){let r,e;onmessage=function(o){const l=o.data;switch(l.type){case"init":r=l.decoderConfig,e=new Promise(function(u){r.onModuleLoaded=function(h){u({draco:h})},DracoDecoderModule(r)});break;case"decode":const a=l.buffer,c=l.taskConfig;e.then(u=>{const h=u.draco,d=new h.Decoder;try{const f=t(h,d,new Int8Array(a),c),m=f.attributes.map(_=>_.array.buffer);f.index&&m.push(f.index.array.buffer),self.postMessage({type:"decode",id:l.id,geometry:f},m)}catch(f){console.error(f),self.postMessage({type:"error",id:l.id,error:f.message})}finally{h.destroy(d)}});break}};function t(o,l,a,c){const u=c.attributeIDs,h=c.attributeTypes;let d,f;const m=l.GetEncodedGeometryType(a);if(m===o.TRIANGULAR_MESH)d=new o.Mesh,f=l.DecodeArrayToMesh(a,a.byteLength,d);else if(m===o.POINT_CLOUD)d=new o.PointCloud,f=l.DecodeArrayToPointCloud(a,a.byteLength,d);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!f.ok()||d.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+f.error_msg());const _={index:null,attributes:[]};for(const g in u){const p=self[h[g]];let x,y;if(c.useUniqueIDs)y=u[g],x=l.GetAttributeByUniqueId(d,y);else{if(y=l.GetAttributeId(d,o[u[g]]),y===-1)continue;x=l.GetAttribute(d,y)}const v=i(o,l,d,g,p,x);g==="color"&&(v.vertexColorSpace=c.vertexColorSpace),_.attributes.push(v)}return m===o.TRIANGULAR_MESH&&(_.index=n(o,l,d)),o.destroy(d),_}function n(o,l,a){const u=a.num_faces()*3,h=u*4,d=o._malloc(h);l.GetTrianglesUInt32Array(a,h,d);const f=new Uint32Array(o.HEAPF32.buffer,d,u).slice();return o._free(d),{array:f,itemSize:1}}function i(o,l,a,c,u,h){const d=h.num_components(),m=a.num_points()*d,_=m*u.BYTES_PER_ELEMENT,g=s(o,u),p=o._malloc(_);l.GetAttributeDataArrayForAllPoints(a,h,g,_,p);const x=new u(o.HEAPF32.buffer,p,m).slice();return o._free(p),{name:c,array:x,itemSize:d}}function s(o,l){switch(l){case Float32Array:return o.DT_FLOAT32;case Int8Array:return o.DT_INT8;case Int16Array:return o.DT_INT16;case Int32Array:return o.DT_INT32;case Uint8Array:return o.DT_UINT8;case Uint16Array:return o.DT_UINT16;case Uint32Array:return o.DT_UINT32}}}const Ar={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class es{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const ev=new Hr(-1,1,1,-1,0,1);class tv extends dt{constructor(){super(),this.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new je([0,2,0,0,2,0],2))}}const nv=new tv;class il{constructor(e){this._mesh=new ne(nv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ev)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class iv extends es{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof bt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ds.clone(e.uniforms),this.material=new bt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new il(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class kc extends es{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,l;this.inverse?(o=0,l=1):(o=1,l=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),s.buffers.stencil.setClear(l),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class sv extends es{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class rv{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new se);this._width=n.width,this._height=n.height,t=new nn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:yn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new iv(Ar),this.copyPass.material.blending=Nn,this.clock=new Tf}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,s=this.passes.length;i<s;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const l=this.renderer.getContext(),a=this.renderer.state.buffers.stencil;a.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),a.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}kc!==void 0&&(o instanceof kc?n=!0:o instanceof sv&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new se);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class ov extends es{constructor(e,t,n=null,i=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Q}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}}const av={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Q(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Ki extends es{constructor(e,t=1,n,i){super(),this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new se(e.x,e.y):new se(256,256),this.clearColor=new Q(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new nn(s,o,{type:yn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const h=new nn(s,o,{type:yn});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const d=new nn(s,o,{type:yn});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),o=Math.round(o/2)}const l=av;this.highPassUniforms=Ds.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new bt({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];const a=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(a[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new se(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ds.clone(Ar.uniforms),this.blendMaterial=new bt({uniforms:this.copyUniforms,vertexShader:Ar.vertexShader,fragmentShader:Ar.fragmentShader,blending:Ct,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Q,this._oldClearAlpha=1,this._basic=new Re,this._fsQuad=new il(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new se(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let l=this.renderTargetBright;for(let a=0;a<this.nMips;a++)this._fsQuad.material=this.separableBlurMaterials[a],this.separableBlurMaterials[a].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[a].uniforms.direction.value=Ki.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[a]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[a].uniforms.colorTexture.value=this.renderTargetsHorizontal[a].texture,this.separableBlurMaterials[a].uniforms.direction.value=Ki.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[a]),e.clear(),this._fsQuad.render(e),l=this.renderTargetsVertical[a];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new bt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new se(.5,.5)},direction:{value:new se(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(e){return new bt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Ki.BlurDirectionX=new se(1,0);Ki.BlurDirectionY=new se(0,1);const _r={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class lv extends es{constructor(){super(),this.uniforms=Ds.clone(_r.uniforms),this.material=new ef({name:_r.name,uniforms:this.uniforms,vertexShader:_r.vertexShader,fragmentShader:_r.fragmentShader}),this._fsQuad=new il(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ze.getTransfer(this._outputColorSpace)===it&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Kc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===$c?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Jc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Oa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Qc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===eh?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Zc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Gc=new Map,zc=new Map,cv=new Oh;function hv(r){const e=zc.get(r);if(e)return e;const t=cv.load(`wraps/${r}-rough.webp`);return t.flipY=!1,t.colorSpace=un,t.anisotropy=16,t.generateMipmaps=!0,t.minFilter=fn,t.magFilter=Ht,t.wrapS=xn,t.wrapT=xn,zc.set(r,t),t}function uv(r,e){return r.flipY=!1,r.colorSpace=ot,r.anisotropy=16,r.generateMipmaps=!0,r.minFilter=fn,r.magFilter=Ht,r.wrapS=xn,r.wrapT=xn,r}function qn(r,e,t,n,i,s){r.save(),r.beginPath(),r.rect(t,n,i,s),r.clip(),r.fillStyle="#090d1e",r.fillRect(t,n,i,s),r.fillStyle="rgba(255,255,255,0.045)";for(let o=t;o<t+i;o+=8)for(let l=n;l<n+s;l+=8){const a=(l>>3&1)*4;r.fillRect(o+a,l,3.5,3.5)}r.restore(),e.save(),e.beginPath(),e.rect(t,n,i,s),e.clip(),e.fillStyle="rgb(162,162,162)",e.fillRect(t,n,i,s),e.fillStyle="rgb(112,112,112)";for(let o=t;o<t+i;o+=8)for(let l=n;l<n+s;l+=8){const a=(l>>3&1)*4;e.fillRect(o+a,l,3.5,3.5)}e.restore()}function dv(r,e){r.save(),e.save(),r.strokeStyle="rgba(0,0,0,0.42)",r.lineWidth=2,r.beginPath(),r.moveTo(355,16),r.lineTo(355,232),r.stroke(),e.strokeStyle="rgb(240,240,240)",e.lineWidth=2.5,e.beginPath(),e.moveTo(355,16),e.lineTo(355,232),e.stroke();for(const t of[52,174]){r.fillStyle="rgba(6, 10, 22, 0.72)",r.beginPath(),r.roundRect(382,t,58,22,5),r.fill(),r.strokeStyle="rgba(255,255,255,0.22)",r.lineWidth=1.2,r.stroke(),r.fillStyle="rgba(148,163,184,0.35)";for(let n=390;n<=426;n+=11)r.fillRect(n,t+3,3,16);e.fillStyle="rgb(230,230,230)",e.beginPath(),e.roundRect(382,t,58,22,5),e.fill()}r.strokeStyle="rgba(0,0,0,0.38)",r.lineWidth=1.8;for(const t of[146,366])r.beginPath(),r.moveTo(t,286),r.lineTo(t,470),r.stroke(),e.strokeStyle="rgb(238,238,238)",e.lineWidth=2.2,e.beginPath(),e.moveTo(t,286),e.lineTo(t,470),e.stroke();r.fillStyle="rgba(255,255,255,0.20)",r.fillRect(0,326,512,2.5),r.fillStyle="rgba(0,0,0,0.22)",r.fillRect(0,329,512,2.5),r.fillStyle="rgba(15,23,42,0.75)",r.beginPath(),r.roundRect(216,336,26,6,3),r.fill(),r.fillStyle="rgba(226,232,240,0.65)",r.fillRect(218,337,22,2),r.fillStyle="rgba(255,255,255,0.28)";for(let t=160;t<=352;t+=32)r.beginPath(),r.arc(t,466,1.8,0,Math.PI*2),r.fill();r.restore(),e.restore()}function Hc(r,e){const t=r||"67lord";if(t==="clean")return null;const n=`${t}|${e.toLowerCase()}`,i=Gc.get(n);if(i)return i;const s=document.createElement("canvas");s.width=1024,s.height=1024;const o=s.getContext("2d");o.scale(2,2);const l=document.createElement("canvas");l.width=1024,l.height=1024;const a=l.getContext("2d");a.scale(2,2),o.fillStyle=e,o.fillRect(0,0,512,512),a.fillStyle="rgb(62,62,62)",a.fillRect(0,0,512,512),a.fillStyle="rgba(110,110,110,0.22)";for(let h=0;h<420;h++){const d=h*79.7%512,f=h*53.3%512;a.fillRect(d,f,2.5,2.5)}const c=o.createLinearGradient(0,0,0,512);if(c.addColorStop(0,"rgba(255,255,255,0.16)"),c.addColorStop(.5,"rgba(0,0,0,0.0)"),c.addColorStop(1,"rgba(0,0,0,0.22)"),o.fillStyle=c,o.fillRect(0,0,512,512),t==="67lord")qn(o,a,0,86,512,76),o.fillStyle="#ffd000",o.fillRect(0,78,512,8),o.fillRect(0,162,512,8),o.fillStyle="#ff2a9d",o.fillRect(0,120,512,8),a.fillStyle="rgb(34,34,34)",a.fillRect(0,78,512,8),a.fillRect(0,162,512,8),a.fillRect(0,120,512,8),qn(o,a,0,368,512,144),o.fillStyle="#ff2a9d",o.fillRect(0,356,512,14),o.fillStyle="#ffd000",o.fillRect(0,348,512,8),a.fillStyle="rgb(32,32,32)",a.fillRect(0,348,512,22),o.fillStyle="#ffffff",o.beginPath(),o.arc(194,396,30,0,Math.PI*2),o.fill(),o.strokeStyle="#0a0f24",o.lineWidth=4.5,o.stroke(),a.fillStyle="rgb(40,40,40)",a.beginPath(),a.arc(194,396,30,0,Math.PI*2),a.fill(),o.fillStyle="#0a0f24",o.font="900 30px system-ui, sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillText("67",194,398),o.fillStyle="#ffd000",o.font="900 29px system-ui, sans-serif",o.textAlign="left",o.fillText("67LORD",232,388),o.fillStyle="#38bdf8",o.font="800 13px system-ui, sans-serif",o.fillText("PLANET DUMB TURBO",233,412),a.fillStyle="rgb(28,28,28)",a.fillRect(230,372,134,48);else if(t==="lavatrice"){o.fillStyle="#f8fafc",o.fillRect(0,80,512,88),o.fillStyle="#00e5ff",o.fillRect(0,112,512,24),a.fillStyle="rgb(115,115,115)",a.fillRect(0,80,512,88),a.fillStyle="rgb(28,28,28)",a.fillRect(0,112,512,24),o.fillStyle="#f8fafc",o.beginPath(),o.moveTo(0,370);for(let h=0;h<=512;h+=32)o.lineTo(h,366+Math.sin(h*.045)*12);o.lineTo(512,512),o.lineTo(0,512),o.closePath(),o.fill(),a.fillStyle="rgb(120,120,120)",a.fillRect(0,366,512,146),o.strokeStyle="#00e5ff",o.lineWidth=6,o.beginPath();for(let h=0;h<=512;h+=16){const d=366+Math.sin(h*.045)*12;h===0?o.moveTo(h,d):o.lineTo(h,d)}o.stroke(),o.strokeStyle="#00e5ff",o.lineWidth=3.5;for(const[h,d,f]of[[152,336,12],[176,322,8],[356,334,13],[380,318,9]])o.beginPath(),o.arc(h,d,f,0,Math.PI*2),o.stroke();o.fillStyle="#082f49",o.font="900 30px system-ui, sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillText("LAVATRICE",256,405),o.fillStyle="#0284c7",o.font="800 15px system-ui, sans-serif",o.fillText("67LORD SPIN CYCLE",256,430),a.fillStyle="rgb(30,30,30)",a.fillRect(160,384,192,56)}else if(t==="fridge-war"){o.fillStyle="rgba(224, 242, 254, 0.28)",a.fillStyle="rgb(168,168,168)";for(let h=0;h<16;h++){const d=h*73%480,f=h*41%210;o.fillRect(d,f,56,26),a.fillRect(d,f,56,26)}qn(o,a,0,96,512,56),o.fillStyle="#39ff14",o.fillRect(0,90,512,6),o.fillRect(0,152,512,6),a.fillStyle="rgb(26,26,26)",a.fillRect(0,90,512,6),a.fillRect(0,152,512,6),o.fillStyle="rgba(224, 242, 254, 0.22)",a.fillStyle="rgb(168,168,168)";for(let h=0;h<12;h++){const d=h*67%470,f=275+h*39%180;o.fillRect(d,f,50,24),a.fillRect(d,f,50,24)}qn(o,a,0,366,512,78),o.fillStyle="#39ff14",o.fillRect(0,360,512,6),o.fillRect(0,444,512,6),a.fillStyle="rgb(26,26,26)",a.fillRect(0,360,512,6),a.fillRect(0,444,512,6),o.fillStyle="#f0f9ff",o.font="900 24px system-ui, sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillText("FRIDGE CIVIL WAR",256,394),o.fillStyle="#39ff14",o.font="800 14px system-ui, sans-serif",o.fillText("REBEL BROCCOLI • #67",256,420),a.fillStyle="rgb(30,30,30)",a.fillRect(140,378,232,54)}else if(t==="banana-thief"){qn(o,a,0,88,512,72),o.fillStyle="#ffd000",o.fillRect(0,118,512,12),a.fillStyle="rgb(28,28,28)",a.fillRect(0,118,512,12),qn(o,a,0,356,512,92),o.fillStyle="#ffd000",a.fillStyle="rgb(36,36,36)";for(let h=-40;h<560;h+=32)o.beginPath(),o.moveTo(h,356),o.lineTo(h+14,356),o.lineTo(h+2,370),o.lineTo(h-12,370),o.closePath(),o.fill();a.fillRect(0,356,512,14),o.fillStyle="#ffd000",o.font="900 24px system-ui, sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillText("SELF-CHECKOUT",256,396),o.fillStyle="#ff3b30",o.font="900 16px system-ui, sans-serif",o.fillText("ONE BANANA?! • #67",256,424),a.fillStyle="rgb(28,28,28)",a.fillRect(148,380,216,54)}else if(t==="cyber-67"){o.strokeStyle="rgba(255, 42, 157, 0.72)",o.lineWidth=2.5;for(let h=0;h<=512;h+=32)o.beginPath(),o.moveTo(h,0),o.lineTo(h,512),o.stroke();for(let h=0;h<=512;h+=32)o.beginPath(),o.moveTo(0,h),o.lineTo(512,h),o.stroke();qn(o,a,0,96,512,56),o.fillStyle="#00f0ff",o.fillRect(0,92,512,5),o.fillRect(0,152,512,5),a.fillStyle="rgb(26,26,26)",a.fillRect(0,92,512,5),a.fillRect(0,152,512,5),qn(o,a,0,362,512,82),o.fillStyle="#00f0ff",o.fillRect(0,358,512,5),o.fillStyle="#ff2a9d",o.fillRect(0,444,512,5),a.fillStyle="rgb(26,26,26)",a.fillRect(0,358,512,5),a.fillRect(0,444,512,5),o.fillStyle="#00f0ff",o.font="900 30px system-ui, sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillText("67 TURBO",256,392),o.fillStyle="#ff2a9d",o.font="800 14px system-ui, sans-serif",o.fillText("13-HR VOICE MSG",256,420),a.fillStyle="rgb(28,28,28)",a.fillRect(162,376,188,56)}dv(o,a);const u={map:uv(new jt(s)),roughnessMap:hv(t)};return Gc.set(n,u),u}function fv(r){const e=new Ca(r),t=new Th;t.background=new Q("#090720");const n=new ne(new di(28,16,12),new Re({color:"#110d30",side:Ut}));t.add(n);const i=new ne(new Gt(44,44),new Re({color:"#070b1a"}));i.rotation.x=-Math.PI/2,i.position.y=-4,t.add(i);const s=new Re({color:new Q("#e0f4ff").multiplyScalar(2.6)});for(const m of[-9,-3,3,9]){const _=new ne(new St(1.1,.25,22),s);_.position.set(m,12.5,0),t.add(_)}const o=new Re({color:new Q("#00f0ff").multiplyScalar(3.2)}),l=new ne(new St(.4,5,20),o);l.position.set(-16,5,0),t.add(l);const a=new Re({color:new Q("#ff6a00").multiplyScalar(3.2)}),c=new ne(new St(.4,5,20),a);c.position.set(16,5,0),t.add(c);const u=new Re({color:new Q("#ff2a9d").multiplyScalar(2.4)}),h=new ne(new St(28,2.2,.4),u);h.position.set(0,4,-16),t.add(h);const d=new ne(new St(22,4,.4),new Re({color:new Q("#dbeafe").multiplyScalar(1.35)}));d.position.set(0,6.5,16),t.add(d);const f=e.fromScene(t,.036).texture;return e.dispose(),f}function Uo(r,e,t=.88,n){const i={uTime:n?n.uTime:{value:0},uBallPos:n?n.uBallPos:{value:new P(0,6,0)},uBallColor:n?n.uBallColor:{value:new Q("#00f0ff")},uBaseColor:{value:new Q(r)},uAccentColor:{value:new Q(e)},uOpacity:{value:t}};return new bt({uniforms:i,transparent:t<.99,side:yt,depthWrite:t>=.99,vertexShader:`
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uBallPos;
      uniform vec3 uBallColor;
      uniform vec3 uBaseColor;
      uniform vec3 uAccentColor;
      uniform float uOpacity;

      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;

      // Fast analytic 2D hexagonal grid edge distance
      float hexDist(vec2 p) {
        p = abs(p);
        float c = dot(p, normalize(vec2(1.0, 1.73205)));
        return max(c, p.x);
      }

      float hexEdge(vec2 uv) {
        vec2 r = vec2(1.0, 1.73205);
        vec2 h = r * 0.5;
        vec2 a = mod(uv, r) - h;
        vec2 b = mod(uv - h, r) - h;
        vec2 gv = dot(a, a) < dot(b, b) ? a : b;
        float d = 0.5 - hexDist(gv);
        return smoothstep(0.065, 0.015, d);
      }

      void main() {
        // Tri-planar projection along arena surface
        vec3 an = abs(vWorldNormal);
        vec2 uv = an.x > 0.6
          ? vWorldPos.zy
          : (an.y > 0.6 ? vWorldPos.xz : vWorldPos.xy);

        float hex = hexEdge(uv * 0.55);

        // Proximity pulse from the ball!
        float distBall = length(vWorldPos - uBallPos);
        float proximity = exp(-distBall * 0.16);
        float wave = 0.5 + 0.5 * sin(distBall * 1.4 - uTime * 6.0);
        float reactive = proximity * (0.65 + 0.35 * wave);

        // Subtle scrolling ambient scanline
        float scan = 0.5 + 0.5 * sin(vWorldPos.x * 0.25 + vWorldPos.y * 0.35 - uTime * 1.6);

        vec3 col = uBaseColor * (0.78 + 0.18 * scan);
        col += uAccentColor * hex * (0.28 + 0.12 * scan);
        col += uBallColor * hex * reactive * 2.1;
        col += uBallColor * proximity * 0.32;

        float alpha = clamp(uOpacity + hex * reactive * 0.45, 0.0, 1.0);
        gl_FragColor = vec4(col, alpha);
      }
    `})}function pv(r){return new bt({uniforms:{uTime:{value:0},uColor:{value:new Q(r)},uImpactPos:{value:new P(0,7,0)},uImpactAge:{value:10}},transparent:!0,side:yt,blending:Ct,depthWrite:!1,vertexShader:`
      varying vec3 vWorldPos;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uColor;
      uniform vec3 uImpactPos;
      uniform float uImpactAge;

      varying vec3 vWorldPos;
      varying vec2 vUv;

      float hexEdge(vec2 uv) {
        vec2 r = vec2(1.0, 1.73205);
        vec2 h = r * 0.5;
        vec2 a = mod(uv, r) - h;
        vec2 b = mod(uv - h, r) - h;
        vec2 gv = dot(a, a) < dot(b, b) ? a : b;
        vec2 p = abs(gv);
        float d = 0.5 - max(dot(p, normalize(vec2(1.0, 1.73205))), p.x);
        return smoothstep(0.08, 0.02, d);
      }

      void main() {
        float hex = hexEdge(vWorldPos.zy * 0.85 + vec2(0.0, uTime * 0.12));
        float edgeGlow = smoothstep(0.0, 0.14, vUv.x) * smoothstep(1.0, 0.86, vUv.x)
                       * smoothstep(0.0, 0.14, vUv.y) * smoothstep(1.0, 0.86, vUv.y);
        float frameBorder = 1.0 - edgeGlow;

        // Expanding ripple wave on goal impact!
        float d = length(vWorldPos - uImpactPos);
        float rippleRadius = uImpactAge * 14.0;
        float rippleBand = exp(-abs(d - rippleRadius) * 1.1) * exp(-uImpactAge * 1.6);
        float impactFlash = exp(-uImpactAge * 3.5);

        float scan = 0.5 + 0.5 * sin(vWorldPos.y * 2.2 - uTime * 4.0);
        float intensity = 0.18 + hex * (0.48 + 0.18 * scan) + frameBorder * 0.42 + rippleBand * 2.6 + impactFlash * 0.9;

        vec3 col = uColor * intensity + vec3(1.0) * (rippleBand * 0.85 + impactFlash * 0.35);
        float alpha = clamp(0.16 + hex * 0.42 + frameBorder * 0.35 + rippleBand * 0.75 + impactFlash * 0.4, 0.0, 0.95);
        gl_FragColor = vec4(col, alpha);
      }
    `})}function mv(r,e){return new bt({uniforms:{uTime:e,uColor:{value:new Q(r)},uIntensity:{value:1}},transparent:!0,side:yt,blending:Ct,depthWrite:!1,vertexShader:`
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vNormalView = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uColor;
      uniform float uIntensity;

      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewDir;

      void main() {
        // vUv.y = 1 near thruster nozzle, 0 at exhaust tip
        float along = vUv.y;
        float mach = 0.5 + 0.5 * sin(along * 22.0 + uTime * 38.0);
        float flicker = 0.78 + 0.22 * sin(vUv.x * 18.84 + uTime * 28.0);
        float rimSoft = pow(abs(dot(vNormalView, vViewDir)), 0.55);

        // White-hot core near nozzle tapering into vivid plasma color
        float hotCore = smoothstep(0.45, 0.96, along) * (0.7 + 0.3 * mach);
        vec3 col = mix(uColor * 1.45, vec3(1.0, 0.98, 0.95) * 1.9, hotCore);
        float alpha = smoothstep(0.0, 0.35, along) * smoothstep(1.0, 0.88, along) * rimSoft * flicker * uIntensity;
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
      }
    `})}function gv(){const r=document.createElement("canvas");r.width=1024,r.height=512;const e=r.getContext("2d");e.fillStyle="rgb(185,185,185)",e.fillRect(0,0,1024,512);for(let n=0;n<16;n++)e.fillStyle=n%2===0?"rgb(168,168,168)":"rgb(202,202,202)",e.fillRect(n*64,0,64,512);e.strokeStyle="rgb(75,75,75)",e.lineWidth=3;for(let n=0;n<=1024;n+=64)e.beginPath(),e.moveTo(n,0),e.lineTo(n,512),e.stroke();for(let n=0;n<=512;n+=64)e.beginPath(),e.moveTo(0,n),e.lineTo(1024,n),e.stroke();e.fillStyle="rgb(34,34,34)",e.fillRect(0,12,1024,12),e.fillRect(0,488,1024,12),e.strokeStyle="rgb(38,38,38)",e.lineWidth=8,e.strokeRect(10,106,150,300),e.strokeRect(864,106,150,300),e.fillStyle="rgb(44,44,44)",e.beginPath(),e.arc(512,256,102,0,Math.PI*2),e.fill(),e.strokeStyle="rgb(24,24,24)",e.lineWidth=10,e.beginPath(),e.moveTo(512,16),e.lineTo(512,496),e.stroke(),e.beginPath(),e.arc(512,256,98,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(512,256,76,0,Math.PI*2),e.stroke();const t=new jt(r);return t.colorSpace=un,t.anisotropy=8,t}function _v(){const r=document.createElement("canvas");r.width=512,r.height=512;const e=r.getContext("2d"),t=document.createElement("canvas");t.width=512,t.height=512;const n=t.getContext("2d"),i=e.createRadialGradient(256,256,12,256,256,256);i.addColorStop(0,"#1f234c"),i.addColorStop(.58,"#121432"),i.addColorStop(.88,"#0b0d24"),i.addColorStop(1,"#1b1d45"),e.fillStyle=i,e.fillRect(0,0,512,512),n.fillStyle="rgb(74,74,74)",n.fillRect(0,0,512,512);for(let l=24;l<248;l+=5)e.strokeStyle=l%20===0?"rgba(125,211,252,0.14)":"rgba(255,255,255,0.035)",e.lineWidth=l%20===0?1.8:1,e.beginPath(),e.arc(256,256,l,0,Math.PI*2),e.stroke(),n.strokeStyle=l%10===0?"rgb(42,42,42)":"rgb(96,96,96)",n.lineWidth=1.5,n.beginPath(),n.arc(256,256,l,0,Math.PI*2),n.stroke();e.strokeStyle="rgba(0, 240, 255, 0.25)",e.lineWidth=2;for(let l=0;l<36;l++){const a=l/36*Math.PI*2,c=l%3===0?206:220;e.beginPath(),e.moveTo(256+Math.cos(a)*c,256+Math.sin(a)*c),e.lineTo(256+Math.cos(a)*238,256+Math.sin(a)*238),e.stroke()}e.fillStyle="rgba(255,255,255,0.06)",e.font="900 96px system-ui, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText("67",256,260);const s=new jt(r);s.colorSpace=ot,s.anisotropy=8;const o=new jt(t);return o.colorSpace=un,o.anisotropy=8,{map:s,roughnessMap:o}}function vv(r){return new bt({uniforms:{uTime:r,uIntensity:{value:0},uColor:{value:new Q("#38bdf8")}},transparent:!0,depthTest:!1,depthWrite:!1,blending:Ct,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uIntensity;
      uniform vec3 uColor;
      varying vec2 vUv;

      float hash(float n) { return fract(sin(n) * 43758.5453123); }

      void main() {
        if (uIntensity < 0.01) discard;
        vec2 p = vUv * 2.0 - 1.0;
        float dist = length(p);
        float angle = atan(p.y, p.x);

        float sector = floor((angle + 3.14159265) * 26.0);
        float rnd = hash(sector);
        float streak = smoothstep(0.52, 0.96, sin(angle * 26.0 + rnd * 6.28));
        float pulse = smoothstep(0.35, 0.98, fract(rnd + uTime * (3.2 + rnd * 2.8)));

        float edgeMask = smoothstep(0.62, 1.18, dist);
        float alpha = edgeMask * streak * pulse * uIntensity * 0.55;
        vec3 col = mix(uColor, vec3(1.0), edgeMask * 0.45);
        gl_FragColor = vec4(col, alpha);
      }
    `})}const gs=420,jn=22,Kn=14,yv=8,Vc=260,xv=150;function Lt(r,e,t,n,i,s){const o=new St(r,e,t);return o.translate(n,i,s),o}class Mv{renderer;composer;bloomPass;scene;camera;loader=new __;isMobile;carTemplates=new Map;loadingPromises=new Map;ballTemplate=null;idlePrefetchStarted=!1;carVisuals=new Map;ballRoot=new Mt;ballMeshGroup=new Mt;ballCoreMat=null;ballRing=null;ballShadow;ballLight;ballHalo;sharedPlumeGeo;sharedSonicGeo;sharedFlipRingGeo;sharedUnderglowGeo;sharedShadowBlobTex;ballTrailXY=new Float32Array(jn*2);ballTrailInit=!1;ballTrailGeo;ballTrailMesh;ballTrailMat;showcaseGroup=new Mt;showcaseRingMat;showcaseKeyLight;showcaseCarVisual=null;showcaseAngle=.62;mode="showcase";sharedTime={value:0};hexSharedUniforms={uTime:this.sharedTime,uBallPos:{value:new P(0,6,0)},uBallColor:{value:new Q("#00f0ff")}};blueGoalFieldMat;orangeGoalFieldMat;speedLinesMat;speedLinesMesh;spotlights=[];crowdMesh;crowdBasePos=[];crowdExcitement=0;crowdAccum=0;boostPadRings=[];lavatriceGroup=new Mt;lavatriceDrum=null;fridgeGroup=new Mt;broccoliGroup=new Mt;replacementMoon=null;jumbotronCanvas;jumbotronCtx;jumbotronTex;lastJumbotronKey="";particles=[];particleMesh;dummy=new ct;tmpColor=new Q;tmpVecA=new P;tmpVecB=new P;tmpQuat=new Fn;unitZ=new P(0,0,1);shockwavePool=[];glowTex;camPos=new P(0,10,36);camTarget=new P(0,7.5,0);showcaseCamGoal=new P(.95,2.18,7.6);currentFov=42;currentRoll=0;speedLineIntensity=0;shakeIntensity=0;clockSec=0;viewportW=0;viewportH=0;resizeObserver=null;replayFrames=[];replaySampleAccum=0;replayPlayhead=0;replayActive=!1;replayScorerLabel="";quality="ultra";drsScale=1;drsFrameAccum=0;drsFrameCount=0;drsLastAdjust=0;sunLight;constructor(e){this.isMobile=typeof window<"u"&&(window.matchMedia?.("(pointer: coarse)").matches||/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)),this.renderer=new g_({canvas:e,antialias:!this.isMobile,powerPreference:"high-performance",alpha:!1,stencil:!1}),this.renderer.outputColorSpace=ot,this.renderer.toneMapping=Oa,this.renderer.toneMappingExposure=1.24,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=this.isMobile?Ua:qc,this.scene=new Th,this.scene.fog=new Ya("#130b2e",.0044),this.camera=new zt(42,window.innerWidth/window.innerHeight,.25,300),this.scene.add(this.camera);const t=new Z_;t.setDecoderPath("draco/"),this.loader.setDRACOLoader(t),this.scene.environment=fv(this.renderer),this.scene.environmentIntensity=1.28;const n=Math.max(1,window.innerWidth),i=Math.max(1,window.innerHeight),s=this.isMobile?.35:.5,o=new nn(n,i,{type:yn,samples:this.isMobile?0:4});this.composer=new rv(this.renderer,o),this.composer.addPass(new ov(this.scene,this.camera)),this.bloomPass=new Ki(new se(Math.max(1,Math.floor(n*s)),Math.max(1,Math.floor(i*s))),.32,.46,1.06),this.composer.addPass(this.bloomPass),this.composer.addPass(new lv),this.applyPixelRatio(),this.glowTex=this.createRadialGlowTexture(),this.sharedShadowBlobTex=this.createShadowBlobTexture(),this.sharedPlumeGeo=new hn(.24,.03,1.85,12,1,!0),this.sharedPlumeGeo.rotateZ(-Math.PI/2),this.sharedPlumeGeo.translate(-.92,0,0),this.sharedSonicGeo=new Nr(.98,1.85,12,1,!0),this.sharedSonicGeo.rotateZ(-Math.PI/2),this.sharedFlipRingGeo=new Ts(.86,1.04,24),this.sharedUnderglowGeo=new Gt(2.9,1.8),this.speedLinesMat=vv(this.sharedTime),this.speedLinesMesh=new ne(new Gt(2,2),this.speedLinesMat),this.speedLinesMesh.frustumCulled=!1,this.speedLinesMesh.renderOrder=999,this.speedLinesMesh.visible=!1,this.scene.add(this.speedLinesMesh),this.buildSkyDome(),this.setupLighting(),this.buildArena(),this.ballShadow=this.createShadowBlob(1.75),this.scene.add(this.ballShadow),this.ballLight=new Aa("#00f0ff",6.5,16),this.ballRoot.add(this.ballLight),this.ballHalo=new ir(new vs({map:this.glowTex,color:"#00f0ff",transparent:!0,opacity:.42,blending:Ct,depthWrite:!1})),this.ballHalo.scale.set(4.8,4.8,1),this.ballRoot.add(this.ballHalo),this.ballRoot.add(this.ballMeshGroup),this.scene.add(this.ballRoot),this.ballTrailGeo=new dt;const l=new Float32Array(jn*2*3),a=[];for(let d=0;d<jn-1;d++){const f=d*2;a.push(f,f+1,f+2,f+1,f+3,f+2)}this.ballTrailGeo.setAttribute("position",new xt(l,3)),this.ballTrailGeo.setIndex(a),this.ballTrailMat=new Re({color:"#00f0ff",transparent:!0,opacity:.68,side:yt,blending:Ct,depthWrite:!1}),this.ballTrailMesh=new ne(this.ballTrailGeo,this.ballTrailMat),this.ballTrailMesh.frustumCulled=!1,this.scene.add(this.ballTrailMesh),this.buildShowcaseTurntable(),this.scene.add(this.showcaseGroup);const c=new Za(.14,0),u=new Re({color:"#ffffff",transparent:!0,opacity:.96,blending:Ct,depthWrite:!1});this.particleMesh=new Ta(c,u,gs),this.particleMesh.instanceMatrix.setUsage(ku),this.particleMesh.frustumCulled=!1;for(let d=0;d<gs;d++)this.particles.push({active:!1,x:0,y:-50,z:0,vx:0,vy:0,vz:0,life:0,maxLife:1,size:.1,r:1,g:1,b:1,gravity:0,stretch:1}),this.dummy.position.set(0,-100,0),this.dummy.scale.set(.001,.001,.001),this.dummy.updateMatrix(),this.particleMesh.setMatrixAt(d,this.dummy.matrix),this.particleMesh.setColorAt(d,this.tmpColor.setRGB(1,1,1));this.scene.add(this.particleMesh);const h=new Ts(.72,1,28);for(let d=0;d<yv;d++){const f=new Re({color:"#00f0ff",transparent:!0,opacity:0,side:yt,blending:Ct,depthWrite:!1}),m=new ne(h,f);m.visible=!1,this.scene.add(m),this.shockwavePool.push({active:!1,mesh:m,mat:f,life:0,maxLife:1,maxScale:5})}window.addEventListener("resize",this.handleResize),window.addEventListener("orientationchange",this.handleDelayedResize),window.visualViewport?.addEventListener("resize",this.handleResize),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>this.handleResize()),this.resizeObserver.observe(e)),e.addEventListener("webglcontextlost",d=>d.preventDefault()),this.handleResize()}async preloadCoreAssets(e,t){t(18,"Building 67LORD Arena..."),await new Promise(l=>setTimeout(l,0)),t(32,"Loading Rocket Ball & Vehicle...");let n=0;const i=l=>{n++,t(32+n*24,l)},s=new Promise(l=>{this.loader.load("models/ball.glb?v=3",a=>{this.ballTemplate=a.scene,this.attachBallModel(),i("Mounting Rocket Ball..."),l()},void 0,()=>{const a=new Ur(fe.BALL_RADIUS,2),c=new sn({color:"#e2e8f0",metalness:.68,roughness:.2,clearcoat:1});this.ballMeshGroup.add(new ne(a,c)),i("Mounting Rocket Ball..."),l()})}),o=this.loadCarModel(e.modelId).then(()=>{i("Painting Sponsor Wrap...")});Hc(e.wrapId??"67lord",e.paintHex),await Promise.all([s,o]),t(86,"Warming GPU Shaders..."),this.setMode("showcase",e),this.renderer.compile(this.scene,this.camera),this.renderFrame(),t(100,"Ready to Launch!")}startIdleGaragePrefetch(e){if(this.idlePrefetchStarted)return;this.idlePrefetchStarted=!0;const t=vr.map(i=>i.id).filter(i=>i!==e),n=()=>{if(t.length===0)return;const i=()=>{if(this.mode==="match"){setTimeout(n,3e3);return}const s=t.shift();s&&this.loadCarModel(s).finally(()=>{setTimeout(n,450)})};"requestIdleCallback"in window?window.requestIdleCallback(i,{timeout:2500}):setTimeout(i,650)};setTimeout(n,1400)}setQuality(e){this.quality=e,this.renderer.shadowMap.enabled=e==="ultra",this.drsScale=1,this.applyPixelRatio()}applyPixelRatio(e,t){const n=this.quality==="ultra"?this.isMobile?1.85:2:1.35,i=Math.max(1,Math.min(window.devicePixelRatio||1,n)*this.drsScale);this.renderer.setPixelRatio(i),this.composer.setPixelRatio(i);const s=this.renderer.domElement,o=Math.max(1,e??Math.round(s.clientWidth||window.innerWidth)),l=Math.max(1,t??Math.round(s.clientHeight||window.innerHeight)),a=this.isMobile?.35:.5;this.bloomPass.resolution.set(Math.max(1,Math.floor(o*a)),Math.max(1,Math.floor(l*a)))}updateDynamicResolution(e){if(this.clockSec<2.2||(this.drsFrameAccum+=e,this.drsFrameCount++,this.drsFrameCount<45))return;const t=this.drsFrameAccum/this.drsFrameCount*1e3;if(this.drsFrameAccum=0,this.drsFrameCount=0,this.clockSec-this.drsLastAdjust<1.6)return;let n=this.drsScale;t>18.5&&this.drsScale>.72?n=Math.max(.72,this.drsScale-.08):t<11&&this.drsScale<1&&(n=Math.min(1,this.drsScale+.06)),Math.abs(n-this.drsScale)>.01&&(this.drsScale=n,this.drsLastAdjust=this.clockSec,this.applyPixelRatio())}handleResize=()=>{const e=this.renderer.domElement,t=Math.max(1,Math.round(e.clientWidth||window.innerWidth)),n=Math.max(1,Math.round(e.clientHeight||window.innerHeight));this.viewportW=t,this.viewportH=n,this.camera.aspect=t/n,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,n,!1),this.composer.setSize(t,n),this.applyPixelRatio(t,n)};handleDelayedResize=()=>{this.handleResize(),setTimeout(this.handleResize,120),setTimeout(this.handleResize,340)};updateShadowFrustum(e){const t=this.sunLight.shadow.camera;e==="showcase"?(t.left=-5.5,t.right=5.5,t.top=5.5,t.bottom=-2.5,t.near=6,t.far=48,this.sunLight.position.set(6,18,12)):(t.left=-23,t.right=23,t.top=19,t.bottom=-2,t.near=4,t.far=72,this.sunLight.position.set(10,32,24)),t.updateProjectionMatrix()}createRadialGlowTexture(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d"),n=t.createRadialGradient(64,64,2,64,64,62);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.28,"rgba(255,255,255,0.7)"),n.addColorStop(.65,"rgba(255,255,255,0.18)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,128,128);const i=new jt(e);return i.colorSpace=ot,i}createShadowBlobTexture(){const e=document.createElement("canvas");e.width=64,e.height=64;const t=e.getContext("2d"),n=t.createRadialGradient(32,32,4,32,32,30);return n.addColorStop(0,"rgba(0, 0, 0, 0.72)"),n.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=n,t.fillRect(0,0,64,64),new jt(e)}buildSkyDome(){const e=document.createElement("canvas");e.width=512,e.height=256;const t=e.getContext("2d"),n=t.createLinearGradient(0,0,0,256);n.addColorStop(0,"#070520"),n.addColorStop(.32,"#170f4a"),n.addColorStop(.56,"#43156d"),n.addColorStop(.74,"#83186d"),n.addColorStop(.86,"#281d5c"),n.addColorStop(1,"#080c24"),t.fillStyle=n,t.fillRect(0,0,512,256);const i=t.createRadialGradient(110,165,10,110,165,175);i.addColorStop(0,"rgba(0, 238, 255, 0.45)"),i.addColorStop(1,"rgba(0, 238, 255, 0)"),t.fillStyle=i,t.fillRect(0,0,512,256);const s=t.createRadialGradient(400,165,10,400,165,175);s.addColorStop(0,"rgba(255, 92, 0, 0.46)"),s.addColorStop(1,"rgba(255, 92, 0, 0)"),t.fillStyle=s,t.fillRect(0,0,512,256),t.fillStyle="rgba(255,255,255,0.85)";for(let h=0;h<180;h++){const d=h*97.3%512,f=h*43.1%120;t.beginPath(),t.arc(d,f,h%6===0?1.6:.85,0,Math.PI*2),t.fill()}const o=new jt(e);o.colorSpace=ot,this.scene.add(new ne(new di(195,20,14),new Re({map:o,side:Ut,fog:!1})));const l=document.createElement("canvas");l.width=256,l.height=256;const a=l.getContext("2d"),c=a.createRadialGradient(128,128,20,128,128,120);c.addColorStop(0,"#fff7cc"),c.addColorStop(.75,"#fde047"),c.addColorStop(1,"#f97316"),a.fillStyle=c,a.beginPath(),a.arc(128,128,118,0,Math.PI*2),a.fill(),a.fillStyle="rgba(180, 83, 9, 0.22)",a.beginPath(),a.arc(72,84,22,0,Math.PI*2),a.fill(),a.beginPath(),a.arc(185,165,26,0,Math.PI*2),a.fill(),a.fillStyle="#1e1b4b",a.beginPath(),a.arc(96,115,11,0,Math.PI*2),a.fill(),a.beginPath(),a.arc(160,115,11,0,Math.PI*2),a.fill(),a.strokeStyle="#1e1b4b",a.lineWidth=8,a.lineCap="round",a.beginPath(),a.moveTo(104,158),a.quadraticCurveTo(128,148,152,160),a.stroke();const u=new ir(new vs({map:new jt(l),transparent:!0,fog:!1}));u.position.set(22,34,-85),u.scale.set(16,16,1),this.replacementMoon=u,this.scene.add(u)}setupLighting(){const e=new _f("#d8eaff","#2c174d",1.45);this.scene.add(e),this.sunLight=new Ra("#fff6e8",2.45),this.sunLight.position.set(10,32,24),this.sunLight.castShadow=!0;const t=this.isMobile?512:1024;this.sunLight.shadow.mapSize.set(t,t),this.sunLight.shadow.bias=-8e-4,this.sunLight.shadow.normalBias=.024,this.updateShadowFrustum("showcase"),this.scene.add(this.sunLight);const n=new Ra("#ff4fd8",1.15);n.position.set(-16,16,-20),this.scene.add(n)}createPitchTexture(){const e=document.createElement("canvas");e.width=1024,e.height=512;const t=e.getContext("2d"),n=t.createLinearGradient(0,0,1024,0);n.addColorStop(0,"#043d66"),n.addColorStop(.25,"#0b3b5b"),n.addColorStop(.5,"#19234f"),n.addColorStop(.75,"#471e38"),n.addColorStop(1,"#6a2312"),t.fillStyle=n,t.fillRect(0,0,1024,512);const i=t.createRadialGradient(40,256,10,40,256,280);i.addColorStop(0,"rgba(0, 240, 255, 0.34)"),i.addColorStop(1,"rgba(0, 240, 255, 0)"),t.fillStyle=i,t.fillRect(0,0,360,512);const s=t.createRadialGradient(984,256,10,984,256,280);s.addColorStop(0,"rgba(255, 106, 0, 0.34)"),s.addColorStop(1,"rgba(255, 106, 0, 0)"),t.fillStyle=s,t.fillRect(664,0,360,512);for(let l=0;l<16;l++)t.fillStyle=l%2===0?"rgba(255, 255, 255, 0.055)":"rgba(0, 0, 0, 0.07)",t.fillRect(l*64,0,64,512);t.strokeStyle="rgba(125, 211, 252, 0.18)",t.lineWidth=2;for(let l=0;l<=1024;l+=64)t.beginPath(),t.moveTo(l,0),t.lineTo(l,512),t.stroke();for(let l=0;l<=512;l+=64)t.beginPath(),t.moveTo(0,l),t.lineTo(1024,l),t.stroke();t.fillStyle="#00f0ff",t.fillRect(0,12,512,10),t.fillRect(0,490,512,10),t.fillStyle="#ff6a00",t.fillRect(512,12,512,10),t.fillRect(512,490,512,10),t.strokeStyle="rgba(0, 240, 255, 0.68)",t.lineWidth=5,t.strokeRect(10,106,150,300),t.strokeStyle="rgba(255, 115, 0, 0.68)",t.strokeRect(864,106,150,300),t.fillStyle="rgba(255, 255, 255, 0.14)",t.font="900 108px system-ui, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("67",512,260),t.strokeStyle="rgba(255, 255, 255, 0.85)",t.lineWidth=6,t.beginPath(),t.moveTo(512,16),t.lineTo(512,496),t.stroke(),t.strokeStyle="#ff2a9d",t.lineWidth=6,t.beginPath(),t.arc(512,256,98,0,Math.PI*2),t.stroke(),t.strokeStyle="#00f0ff",t.lineWidth=4,t.beginPath(),t.arc(512,256,76,0,Math.PI*2),t.stroke();const o=new jt(e);return o.colorSpace=ot,o.anisotropy=8,o}buildArena(){const e=Je.HALF_W,t=Je.HEIGHT,n=Je.CORNER_R,i=Je.DEPTH_Z,s=i*.5,o=new lt({map:this.createPitchTexture(),roughnessMap:gv(),roughness:1,metalness:.42}),l=new ne(new Gt(e*2-n*2+1.5,i+1.5),o);l.rotation.x=-Math.PI/2,l.receiveShadow=!0,this.scene.add(l);const a=[];for(const p of[-15,-7,7,15]){const x=p<0?"#00f0ff":"#ff7b00",y=new hn(.95,1.15,.08,6);y.translate(p,.02,0),a.push(y);const v=new ne(new Ts(.58,.86,6),new Re({color:new Q(x).multiplyScalar(1.6),side:yt,transparent:!0,opacity:.92}));v.rotation.x=-Math.PI/2,v.position.set(p,.07,0),this.scene.add(v),this.boostPadRings.push(v)}this.scene.add(new ne(Rt(a),new lt({color:"#111827",metalness:.85,roughness:.2}))),a.forEach(p=>p.dispose());const c=Uo("#130b33","#7c3aed",.42,this.hexSharedUniforms),u=new ne(new Gt(e*2-n*2+1.5,i),c);u.rotation.x=Math.PI/2,u.position.set(0,t,0),this.scene.add(u);const h=[[-e+n,n,Math.PI,"#082545","#00f0ff"],[e-n,n,Math.PI*1.5,"#3b150e","#ff6a00"],[e-n,t-n,0,"#301038","#ff2a9d"],[-e+n,t-n,Math.PI*.5,"#111f4f","#00f0ff"]];for(const[p,x,y,v,A]of h){const w=new dt,R=[],S=[];for(let L=0;L<=12;L++){const O=y+L/12*(Math.PI*.5),B=p+Math.cos(O)*n,V=x+Math.sin(O)*n;R.push(B,V,-s,B,V,s)}for(let L=0;L<12;L++){const O=L*2;S.push(O,O+1,O+2,O+1,O+3,O+2)}w.setAttribute("position",new je(R,3)),w.setIndex(S),w.computeVertexNormals();const M=new ne(w,Uo(v,A,.94,this.hexSharedUniforms));M.receiveShadow=!0,this.scene.add(M)}const d=t-n-Je.GOAL_TOP;for(const p of[-1,1]){const x=p*e,y=Uo(p<0?"#09203d":"#3a1510",p<0?"#00f0ff":"#ff6a00",.95,this.hexSharedUniforms),v=[];v.push(Lt(.4,d,i,x+p*.2,Je.GOAL_TOP+d*.5,0)),v.length>0&&(this.scene.add(new ne(Rt(v),y)),v.forEach(A=>A.dispose()))}const f=[],m=[],_=[],g=[];for(let p=-16;p<=16;p+=8){f.push(Lt(.45,.32,i+.6,p,t+.18,0)),f.push(Lt(.36,t,.36,p,t*.5,-s-.25));const x=Lt(.16,.09,i,p,t-.02,0);p<0?m.push(x):p>0?_.push(x):g.push(x)}this.scene.add(new ne(Rt(f),new lt({color:"#1f2347",metalness:.85,roughness:.22}))),this.scene.add(new ne(Rt(m),new Re({color:new Q("#00f0ff").multiplyScalar(1.65)}))),this.scene.add(new ne(Rt(_),new Re({color:new Q("#ff6a00").multiplyScalar(1.65)}))),this.scene.add(new ne(Rt(g),new Re({color:new Q("#ff2a9d").multiplyScalar(1.65)}))),[...f,...m,..._,...g].forEach(p=>p.dispose()),this.blueGoalFieldMat=this.buildGoal(-1,"#00f0ff",i*.82),this.orangeGoalFieldMat=this.buildGoal(1,"#ff6a00",i*.82),this.buildTubeNeonRim(e,t,n,s-.1),this.buildTubeNeonRim(e,t,n,-s+.1),this.buildStadiumBackdrop(e,t,s),this.build67LordMascots(s)}build67LordMascots(e){const t=this.lavatriceGroup;t.position.set(-15.5,4.6,-e-6),t.rotation.y=.26;const n=new lt({color:"#f1f5f9",metalness:.22,roughness:.2}),i=new lt({color:"#cbd5e1",metalness:.9,roughness:.16}),s=new lt({color:"#0f172a",metalness:.55,roughness:.34}),o=new Re({color:new Q("#00f0ff").multiplyScalar(1.7)}),l=new Re({color:new Q("#ff2a9d").multiplyScalar(1.7)});t.add(new ne(new St(5.6,7.2,4.2),n));const a=new ne(new St(5.7,1.3,4.3),s);a.position.set(0,2.75,.05),t.add(a);const c=new ne(new hn(.42,.42,.3,12),i);c.rotation.x=Math.PI/2,c.position.set(0,2.75,2.25),t.add(c);for(const T of[-1.45,1.45]){const w=new ne(new di(.56,10,8),new Re({color:"#ffffff"}));w.position.set(T,2.85,2.22),t.add(w);const R=new ne(new di(.28,8,6),new Re({color:"#06b6d4"}));R.position.set(T+.08,2.82,2.66),t.add(R)}const u=new ne(new Oi(1.95,.32,10,24),i);u.position.set(0,-.5,2.15),t.add(u);const h=new Mt;h.position.set(0,-.5,2.08);const d=document.createElement("canvas");d.width=256,d.height=256;const f=d.getContext("2d");f.fillStyle="#082f49",f.fillRect(0,0,256,256);for(let T=0;T<6;T++)f.fillStyle=T%2===0?"#00f0ff":"#ff2a9d",f.beginPath(),f.moveTo(128,128),f.arc(128,128,118,T*Math.PI/3,T*Math.PI/3+.55),f.closePath(),f.fill();f.fillStyle="#ffffff",f.beginPath(),f.arc(128,128,34,0,Math.PI*2),f.fill(),f.fillStyle="#082f49",f.font="900 32px system-ui, sans-serif",f.textAlign="center",f.textBaseline="middle",f.fillText("67",128,130),h.add(new ne(new Ja(1.82,24),new Re({map:new jt(d)}))),this.lavatriceDrum=h,t.add(h),t.add(this.createSponsorBoard("LAVATRICE","67LORD SPIN KING","#00f0ff","#071b33",6.4,1.75,0,4.9,.5)),this.scene.add(t);const m=this.fridgeGroup;m.position.set(15.8,5.2,-e-6),m.rotation.y=-.26;const _=new lt({color:"#94a3b8",metalness:.84,roughness:.22});m.add(new ne(new St(4.8,8.2,3.6),_));const g=[Lt(.12,8,.12,0,0,1.82),Lt(1.2,1.6,.2,-1.25,.2,1.84)];m.add(new ne(Rt(g),s)),g.forEach(T=>T.dispose());const p=[Lt(.16,3.4,.25,-.45,.4,1.95),Lt(.16,3.4,.25,.45,.4,1.95)];m.add(new ne(Rt(p),i)),p.forEach(T=>T.dispose());const x=new ne(new St(.9,.18,.22),o);x.position.set(-1.25,.8,1.86),m.add(x);for(const T of[-1,1]){const w=new ne(new St(.9,.35,.2),l);w.position.set(T*1.15,2.5,1.86),m.add(w);const R=new ne(new St(1.15,.22,.24),s);R.position.set(T*1.12,2.95,1.9),R.rotation.z=T*-.22,m.add(R)}m.add(this.createSponsorBoard("NEW FRIDGE","FRIDGE CIVIL WAR S2","#ff6a00","#2b1008",6.4,1.75,0,5.4,.4)),this.scene.add(m);const y=this.broccoliGroup;y.position.set(11.6,2.6,-e-5.2),y.add(new ne(new hn(.45,.58,1.8,8),new lt({color:"#84cc16",roughness:.6})));const v=[];for(const[T,w,R,S]of[[0,1.25,0,1.15],[-.75,1.05,.2,.75],[.75,1.05,.2,.75],[0,1.55,.3,.7]]){const M=new Ur(S,1);M.translate(T,w,R),v.push(M)}y.add(new ne(Rt(v),new lt({color:"#16a34a",roughness:.7,flatShading:!0}))),v.forEach(T=>T.dispose());const A=new ne(new Oi(.62,.12,6,16),new Re({color:"#ff2442"}));A.rotation.x=Math.PI/2,A.position.set(0,.62,0),y.add(A),this.scene.add(y),this.scene.add(this.createSponsorBoard("67LORD RACING","SUBSCRIBE @GREATLORD67","#ffd000","#160d33",10.5,2.4,-14.5,15.8,-e-10.5)),this.scene.add(this.createSponsorBoard("SELF-CHECKOUT","UNEXPECTED BANANA?!","#ff2a9d","#1c0b2e",10.5,2.4,14.5,15.8,-e-10.5))}createSponsorBoard(e,t,n,i,s,o,l,a,c){const u=document.createElement("canvas");u.width=512,u.height=128;const h=u.getContext("2d");h.fillStyle=i,h.fillRect(0,0,512,128),h.strokeStyle=n,h.lineWidth=10,h.strokeRect(5,5,502,118),h.textAlign="center",h.fillStyle=n,h.font="900 50px system-ui, sans-serif",h.fillText(e,256,62),h.fillStyle="#f8fafc",h.font="800 24px system-ui, sans-serif",h.fillText(t,256,102);const d=new jt(u);d.colorSpace=ot;const f=new ne(new Gt(s,o),new Re({map:d}));return f.position.set(l,a,c),f}buildGoal(e,t,n){const i=Je.HALF_W,s=Je.GOAL_BOTTOM,o=Je.GOAL_TOP,l=o-s,a=Je.GOAL_DEPTH,c=new Mt,u=new lt({color:t,emissive:t,emissiveIntensity:3.2,roughness:.15,metalness:.5}),h=new lt({color:"#111827",metalness:.88,roughness:.2}),d=[],f=new hn(.26,.26,n,10);f.rotateX(Math.PI/2),f.translate(e*i,o,0),d.push(f);const m=new hn(.26,.26,n,10);m.rotateX(Math.PI/2),m.translate(e*i,s,0),d.push(m);for(const y of[-n*.5,n*.5]){const v=new hn(.2,.2,l,10);v.translate(e*i,s+l*.5,y),d.push(v)}c.add(new ne(Rt(d),u)),d.forEach(y=>y.dispose());const _=[Lt(a,.28,n,e*(i+a*.5),s-.14,0),Lt(a,.28,n,e*(i+a*.5),o+.14,0)];c.add(new ne(Rt(_),h)),_.forEach(y=>y.dispose());const g=pv(t),p=new ne(new Gt(n,l),g);p.rotation.y=Math.PI/2,p.position.set(e*(i+a),s+l*.5,0),c.add(p);const x=new ne(new Gt(a,l),g);return x.position.set(e*(i+a*.5),s+l*.5,-n*.5),c.add(x),this.scene.add(c),g}buildTubeNeonRim(e,t,n,i){const s=(o,l)=>{const a=[],c=[];if(o<0){a.push(new P(0,0,i));for(let d=0;d<=10;d++){const f=Math.PI*1.5-d/10*(Math.PI*.5);a.push(new P(-e+n+Math.cos(f)*n,n+Math.sin(f)*n,i))}a.push(new P(-e,Je.GOAL_BOTTOM,i)),c.push(new P(-e,Je.GOAL_TOP,i));for(let d=0;d<=10;d++){const f=Math.PI-d/10*(Math.PI*.5);c.push(new P(-e+n+Math.cos(f)*n,t-n+Math.sin(f)*n,i))}c.push(new P(0,t,i))}else{a.push(new P(0,0,i));for(let d=0;d<=10;d++){const f=Math.PI*1.5+d/10*(Math.PI*.5);a.push(new P(e-n+Math.cos(f)*n,n+Math.sin(f)*n,i))}a.push(new P(e,Je.GOAL_BOTTOM,i)),c.push(new P(e,Je.GOAL_TOP,i));for(let d=0;d<=10;d++){const f=d/10*(Math.PI*.5);c.push(new P(e-n+Math.cos(f)*n,t-n+Math.sin(f)*n,i))}c.push(new P(0,t,i))}const u=new Or(new wa(a),22,.12,6,!1),h=new Or(new wa(c),22,.12,6,!1);this.scene.add(new ne(Rt([u,h]),new Re({color:new Q(l).multiplyScalar(1.75)}))),u.dispose(),h.dispose()};s(-1,"#00f0ff"),s(1,"#ff6a00")}buildStadiumBackdrop(e,t,n){const i=new Mt,s=new lt({color:"#131338",roughness:.5,metalness:.52}),o=new Re({color:new Q("#00f0ff").multiplyScalar(1.6)}),l=new Re({color:new Q("#ff6a00").multiplyScalar(1.6)}),a=new Re({color:new Q("#ff2a9d").multiplyScalar(1.6)}),c=new lt({color:"#1e1b4b",metalness:.8,roughness:.25}),u=new Re({color:new Q("#f0f9ff").multiplyScalar(1.8)}),h=[],d=[],f=[],m=[],_=[],g=[];for(let T=0;T<4;T++){const w=2.2+T*4.4,R=-n-9.5-T*4.2;h.push(Lt(e*2.9,1.5,2.8,0,w,R));const S=Lt(e*1.42,.24,.24,-e*.72,w+.76,R+1.45);T%2===0?d.push(S):m.push(S),f.push(Lt(e*1.42,.24,.24,e*.72,w+.76,R+1.45))}for(let T=-9;T<=9;T++){const w=16+Math.abs(T*37)%21*1.45,R=3.2+Math.abs(T*13)%4,S=T*6.8,M=-n-40-Math.abs(T)%3*7;h.push(Lt(R,w,4,S,w*.5-4,M));const L=Lt(R*.85,.4,.4,S,w-4.2,M+2.1);T%3===0?m.push(L):T<0?d.push(L):f.push(L)}const p=new Nr(8.8,36,12,1,!0);p.translate(0,-18,0);for(const T of[-26,-12,12,26]){_.push(Lt(.95,31,.95,T,15.5,-n-20)),g.push(Lt(4.4,1.3,.7,T,30.2,-n-19.3));const w=new ir(new vs({map:this.glowTex,color:T<0?"#00f0ff":"#ff8c42",transparent:!0,opacity:.65,blending:Ct,depthWrite:!1}));w.position.set(T,30.2,-n-18.6),w.scale.set(12,6.5,1),i.add(w);const R=new ne(p,new Re({color:T<0?"#00f0ff":"#ff55aa",transparent:!0,opacity:.062,side:yt,blending:Ct,depthWrite:!1}));R.position.set(T,30,-n-19),R.rotation.x=.34,R.rotation.z=T<0?-.25:.25,i.add(R),this.spotlights.push(R)}i.add(new ne(Rt(h),s)),i.add(new ne(Rt(d),o)),i.add(new ne(Rt(f),l)),i.add(new ne(Rt(m),a)),i.add(new ne(Rt(_),c)),i.add(new ne(Rt(g),u)),[...h,...d,...f,...m,..._,...g].forEach(T=>T.dispose());const x=new di(.26,6,5),y=new Re({color:"#ffffff"});this.crowdMesh=new Ta(x,y,Vc);for(let T=0;T<Vc;T++){const w=T%4,R=T*19.37%(e*2.6)-e*1.3,S=3.25+w*4.4+T%3*.16,M=-n-8.8-w*4.2,L=R<0,O=new Q(T%7===0?"#ff2a9d":L?T%2===0?"#00f0ff":"#38bdf8":T%2===0?"#ff6a00":"#ffd000");this.crowdBasePos.push({x:R,y:S,z:M,phase:T*.73}),this.dummy.position.set(R,S,M),this.dummy.scale.setScalar(1),this.dummy.updateMatrix(),this.crowdMesh.setMatrixAt(T,this.dummy.matrix),this.crowdMesh.setColorAt(T,O)}i.add(this.crowdMesh),this.jumbotronCanvas=document.createElement("canvas"),this.jumbotronCanvas.width=512,this.jumbotronCanvas.height=192,this.jumbotronCtx=this.jumbotronCanvas.getContext("2d"),this.jumbotronTex=new jt(this.jumbotronCanvas),this.jumbotronTex.colorSpace=ot,this.updateJumbotron(0,0,"67LORD ARENA");const v=new ne(new St(17.8,7,.8),new lt({color:"#111827",metalness:.88,roughness:.18}));v.position.set(0,t*.62,-n-12.6),i.add(v);const A=new ne(new Gt(16.8,6.1),new Re({map:this.jumbotronTex}));A.position.set(0,t*.62,-n-12.15),i.add(A),this.scene.add(i)}updateJumbotron(e,t,n){const i=`${e}-${t}-${n}`;if(i===this.lastJumbotronKey)return;this.lastJumbotronKey=i;const s=this.jumbotronCtx;s.fillStyle="#090722",s.fillRect(0,0,512,192);const o=s.createLinearGradient(0,0,235,0);o.addColorStop(0,"rgba(0, 240, 255, 0.55)"),o.addColorStop(1,"rgba(0, 240, 255, 0)"),s.fillStyle=o,s.fillRect(0,0,240,192);const l=s.createLinearGradient(272,0,512,0);l.addColorStop(0,"rgba(255, 106, 0, 0)"),l.addColorStop(1,"rgba(255, 106, 0, 0.55)"),s.fillStyle=l,s.fillRect(272,0,240,192),s.strokeStyle="#ff2a9d",s.lineWidth=4,s.strokeRect(4,4,504,184),s.textAlign="center",s.fillStyle="#fde047",s.font="900 22px system-ui, sans-serif",s.fillText(n,256,38),s.fillStyle="#00f0ff",s.font="900 96px system-ui, sans-serif",s.fillText(String(e),132,142),s.fillStyle="#ffffff",s.font="900 58px system-ui, sans-serif",s.fillText(":",256,132),s.fillStyle="#ff7b1a",s.font="900 96px system-ui, sans-serif",s.fillText(String(t),380,142),this.jumbotronTex.needsUpdate=!0}buildShowcaseTurntable(){const{map:e,roughnessMap:t}=_v(),n=new lt({color:"#10122c",metalness:.85,roughness:.28}),i=new lt({map:e,roughnessMap:t,roughness:1,metalness:.74}),s=new ne(new hn(3.25,3.75,.28,40),[n,i,n]);s.position.set(0,.14,0),s.receiveShadow=!0,this.showcaseGroup.add(s),this.showcaseRingMat=new Re({color:new Q("#00f0ff").multiplyScalar(1.85)});const o=new ne(new Oi(3.32,.08,10,56),this.showcaseRingMat);o.rotation.x=Math.PI/2,o.position.set(0,.29,0),this.showcaseGroup.add(o);const l=new ne(new Oi(2.55,.028,8,44),new Re({color:new Q("#ff2a9d").multiplyScalar(1.5)}));l.rotation.x=Math.PI/2,l.position.set(0,.285,0),this.showcaseGroup.add(l);const a=new ne(new Gt(11.5,11.5),new Re({map:this.glowTex,color:"#ff2a9d",transparent:!0,opacity:.34,blending:Ct,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.y=.03,this.showcaseGroup.add(a),this.showcaseKeyLight=new Aa("#7dd3fc",24,16,1.4),this.showcaseKeyLight.position.set(4.2,4.4,4.5),this.showcaseGroup.add(this.showcaseKeyLight)}createShadowBlob(e){const t=new ne(new Gt(e*2,e*2),new Re({map:this.sharedShadowBlobTex,transparent:!0,depthWrite:!1}));return t.rotation.x=-Math.PI/2,t.position.y=.035,t}attachBallModel(){if(!this.ballTemplate)return;this.ballMeshGroup.clear(),this.ballRing=null;const e=this.ballTemplate.clone(!0);e.scale.setScalar(fe.BALL_RADIUS),e.traverse(t=>{if((t.name.toLowerCase().includes("ring")||t.name.toLowerCase().includes("torus"))&&(this.ballRing=t),t.isMesh){const n=t;n.castShadow=!0;const i=s=>{const o=s.clone();if(o.name.includes("BallGlow"))return o.emissiveIntensity=2.4,this.ballCoreMat=o,o;const l=o.name.includes("Dark");return new lt({color:l?"#14192b":"#e4edf8",metalness:l?.84:.72,roughness:l?.24:.16,flatShading:!1})};Array.isArray(n.material)?n.material=n.material.map(i):n.material&&(n.material=i(n.material))}}),this.ballMeshGroup.add(e)}loadCarModel(e){if(this.carTemplates.has(e))return Promise.resolve();const t=this.loadingPromises.get(e);if(t)return t;const n=new Promise(i=>{this.loader.load(`models/${e}.glb?v=7`,s=>{s.scene.updateMatrixWorld(!0);const o=new Sn().setFromObject(s.scene),l=Number.isFinite(o.min.y)?o.min.y:0;this.carTemplates.set(e,{scene:s.scene,minY:l}),this.loadingPromises.delete(e),this.showcaseCarVisual&&this.showcaseCarVisual.modelId===e&&this.mountCarModel(this.showcaseCarVisual,e,this.showcaseCarVisual.paintHex,this.showcaseCarVisual.boostHex,this.showcaseCarVisual.wrapId);for(const a of this.carVisuals.values())a.modelId===e&&this.mountCarModel(a,e,a.paintHex,a.boostHex,a.wrapId);i()},void 0,()=>{this.loadingPromises.delete(e),i()})});return this.loadingPromises.set(e,n),n}createCarVisual(e,t,n,i=!0){const s=new Mt,o=new Mt,l=new Mt;l.position.y=-.52,o.add(l),s.add(o);const a=mv(n.boostColor,this.sharedTime),c=new ne(this.sharedPlumeGeo,a);c.position.set(-1.24,.42,.24),c.visible=!1,l.add(c);const u=new ne(this.sharedPlumeGeo,a);u.position.set(-1.24,.42,-.24),u.visible=!1,l.add(u);const h=new ne(this.sharedUnderglowGeo,new Re({map:this.glowTex,color:new Q(n.boostColor).multiplyScalar(1.4),transparent:!0,opacity:.72,blending:Ct,depthWrite:!1}));h.rotation.x=-Math.PI/2,h.position.set(-1.45,.06,0),h.scale.set(1.3,1.3,1),h.visible=!1,l.add(h);const d=new dt,f=new Float32Array(Kn*2*3),m=[];for(let w=0;w<Kn-1;w++){const R=w*2;m.push(R,R+1,R+2,R+1,R+3,R+2)}d.setAttribute("position",new xt(f,3)),d.setIndex(m);const _=new Re({color:new Q(n.boostColor).multiplyScalar(1.4),transparent:!0,opacity:0,side:yt,blending:Ct,depthWrite:!1}),g=new ne(d,_);g.frustumCulled=!1,i&&this.scene.add(g);const p=new ne(this.sharedUnderglowGeo,new Re({map:this.glowTex,color:n.paintHex,transparent:!0,opacity:.46,blending:Ct,depthWrite:!1}));p.rotation.x=-Math.PI/2,p.position.y=.04,l.add(p);const x=new ne(this.sharedFlipRingGeo,new Re({color:new Q(t==="blue"?"#00f0ff":"#ff8c00").multiplyScalar(1.5),transparent:!0,opacity:.68,side:yt,blending:Ct,depthWrite:!1}));x.rotation.x=-Math.PI/2,x.position.y=.05,l.add(x);const y=new ne(this.sharedSonicGeo,new Re({color:"#e0f2fe",transparent:!0,opacity:.24,side:yt,blending:Ct,depthWrite:!1}));y.position.set(.6,.48,0),y.visible=!1,l.add(y);const v=this.createShadowBlob(1.4);i&&this.scene.add(v);const A=this.createNameplate(e,t);i&&this.scene.add(A);const T={root:s,bodyPivot:o,modelOffset:l,modelRoot:null,clonedMaterials:[],modelId:n.modelId,paintHex:n.paintHex,boostHex:n.boostColor,wrapId:n.wrapId??"67lord",wheelFront:null,wheelBack:null,legsA:null,legsB:null,thrusterMat:null,flameOuterL:c,flameOuterR:u,flameMat:a,boostGlowFloor:h,boostRibbonMesh:g,boostRibbonGeo:d,boostRibbonMat:_,boostRibbonXY:new Float32Array(Kn*2),boostRibbonActive:0,underglow:p,flipRing:x,sonicCone:y,shadowBlob:v,nameSprite:A,cachedName:e};return this.mountCarModel(T,n.modelId,n.paintHex,n.boostColor,T.wrapId),T}disposeCarVisual(e){for(const n of e.clonedMaterials)n.dispose();e.clonedMaterials.length=0,e.flameMat.dispose(),e.boostRibbonGeo.dispose(),e.boostRibbonMat.dispose(),e.boostGlowFloor.material.dispose(),e.underglow.material.dispose(),e.flipRing.material.dispose(),e.sonicCone.material.dispose(),e.shadowBlob.geometry.dispose(),e.shadowBlob.material.dispose();const t=e.nameSprite.material;t.map?.dispose(),t.dispose()}createNameplate(e,t){const n=document.createElement("canvas");n.width=256,n.height=64;const i=n.getContext("2d"),s=i.createLinearGradient(16,0,240,0);t==="blue"?(s.addColorStop(0,"rgba(0, 240, 255, 0.94)"),s.addColorStop(1,"rgba(59, 130, 246, 0.94)")):(s.addColorStop(0,"rgba(255, 106, 0, 0.94)"),s.addColorStop(1,"rgba(255, 42, 157, 0.94)")),i.fillStyle=s,i.beginPath(),i.roundRect(16,14,224,36,18),i.fill(),i.strokeStyle="rgba(255,255,255,0.65)",i.lineWidth=2,i.stroke(),i.fillStyle="#050816",i.font="900 21px system-ui, sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(e.slice(0,14).toUpperCase(),128,33);const o=new jt(n);o.colorSpace=ot;const l=new ir(new vs({map:o,transparent:!0,depthTest:!1}));return l.scale.set(3,.74,1),l}mountCarModel(e,t,n,i,s){e.modelId=t,e.paintHex=n,e.boostHex=i,e.wrapId=s;for(const d of e.clonedMaterials)d.dispose();e.clonedMaterials.length=0,e.modelRoot&&(e.modelOffset.remove(e.modelRoot),e.modelRoot=null,e.wheelFront=null,e.wheelBack=null,e.legsA=null,e.legsB=null,e.thrusterMat=null);const o=this.carTemplates.get(t);if(!o){this.loadCarModel(t);const d=new lt({color:n,metalness:.65,roughness:.22});e.clonedMaterials.push(d);const f=new ne(new St(2.3,.7,1.15),d);f.position.y=.45,e.modelRoot=f,e.modelOffset.add(f);return}e.modelOffset.position.y=-.52-o.minY;const l=t==="mega-hummer"||t==="hex-crawler"?.68:.36;e.flameOuterL.position.y=l,e.flameOuterR.position.y=l;const a=o.scene.clone(!0),c=new Q(n),u=new Q(i),h=Hc(s,n);a.traverse(d=>{if(d.name.includes("wheel_front")&&(e.wheelFront=d),d.name.includes("wheel_back")&&(e.wheelBack=d),d.name.includes("legs_a")&&(e.legsA=d),d.name.includes("legs_b")&&(e.legsB=d),d.isMesh){const f=d;f.castShadow=!0,f.receiveShadow=!0;const m=!!f.geometry.attributes.color,_=g=>{const p=g;let x;if(p.name.includes("CarPaint_Primary"))x=new sn({name:p.name,color:h?new Q("#ffffff"):c,map:h?h.map:null,roughnessMap:h?h.roughnessMap:null,metalness:h?.42:.56,roughness:h?1:.24,clearcoat:this.isMobile?.55:.85,clearcoatRoughness:.16,vertexColors:m,flatShading:!1});else if(p.name.includes("CarGlass"))x=new lt({name:p.name,color:new Q("#070b14"),metalness:.14,roughness:.08,flatShading:!1});else if(p.name.includes("CarTrim_Dark"))x=new lt({name:p.name,color:new Q("#141926"),metalness:.35,roughness:.52,vertexColors:m,flatShading:!1});else if(p.name.includes("CarPaint_Accent"))x=new lt({name:p.name,color:new Q("#273248"),metalness:.72,roughness:.28,vertexColors:m,flatShading:!1});else if(p.name.includes("CarTire"))x=new lt({name:p.name,color:new Q("#141720"),metalness:.04,roughness:.86,vertexColors:m,flatShading:!1});else if(p.name.includes("CarRim"))x=new lt({name:p.name,color:new Q("#dce3ee"),metalness:.9,roughness:.18,vertexColors:m,flatShading:!1});else if(p.name.includes("CarHeadlight")){const y=p.clone();y.emissive.set("#f8fafc"),y.emissiveIntensity=1.45,x=y}else if(p.name.includes("CarTaillight")){const y=p.clone();y.emissive.set("#ff1a3c"),y.emissiveIntensity=1.85,x=y}else if(p.name.includes("CarThrusterGlow")){const y=p.clone();y.color.copy(u),y.emissive.copy(u),y.emissiveIntensity=2.8,e.thrusterMat=y,x=y}else x=p.clone();return e.clonedMaterials.push(x),x};Array.isArray(f.material)?f.material=f.material.map(_):f.material&&(f.material=_(f.material))}}),e.flameMat.uniforms.uColor.value.copy(u),e.boostRibbonMat.color.copy(u).multiplyScalar(1.4),e.boostGlowFloor.material.color.copy(u).multiplyScalar(1.4),e.underglow.material.color.copy(c),e.modelRoot=a,e.modelOffset.add(a)}setMode(e,t){this.mode=e,this.updateShadowFrustum(e),this.showcaseGroup.visible=e==="showcase",this.showcaseKeyLight&&(this.showcaseKeyLight.visible=e==="showcase"),this.ballRoot.visible=e==="match",this.ballShadow.visible=e==="match",this.ballTrailMesh.visible=e==="match",e==="showcase"&&(this.ballTrailInit=!1,this.speedLinesMesh.visible=!1,this.speedLineIntensity=0,this.currentFov=42,this.camera.fov=42,this.camera.updateProjectionMatrix());for(const n of this.carVisuals.values())n.root.visible=e==="match",n.shadowBlob.visible=e==="match",n.nameSprite.visible=e==="match",n.boostRibbonMesh.visible=e==="match";e==="showcase"&&t&&this.updateShowcaseCar(t)}updateShowcaseCar(e){const n=.28+fe.CAR_GROUND_R*1.38,i=e.wrapId??"67lord";this.showcaseCarVisual?(this.showcaseCarVisual.modelId!==e.modelId||this.showcaseCarVisual.paintHex!==e.paintHex||this.showcaseCarVisual.boostHex!==e.boostColor||this.showcaseCarVisual.wrapId!==i)&&(this.showcaseCarVisual.root.position.y=n,this.mountCarModel(this.showcaseCarVisual,e.modelId,e.paintHex,e.boostColor,i)):(this.showcaseCarVisual=this.createCarVisual("SHOWCASE","blue",e,!1),this.showcaseCarVisual.flipRing.visible=!1,this.showcaseCarVisual.root.position.set(0,n,0),this.showcaseCarVisual.root.scale.setScalar(1.38),this.showcaseGroup.add(this.showcaseCarVisual.root)),this.showcaseRingMat&&this.showcaseRingMat.color.set(e.paintHex).multiplyScalar(1.85)}isInReplay(){return{active:this.replayActive,scorer:this.replayScorerLabel}}previewGoalExplosion(e){this.triggerThemedGoalExplosion(0,1.5,0,e,"blue")}triggerThemedGoalExplosion(e,t,n,i,s){if(i==="lavatrice")this.spawnShockwave(e,t,n,"#00f0ff",20,.9),this.spawnShockwave(e,t,n,"#e0f2fe",13.5,.65),this.spawnBurst(e,t,n,"#00f0ff",95,22,1,4.8),this.spawnBurst(e,t,n,"#ffffff",75,16,1,6.2);else if(i==="bananas")this.spawnShockwave(e,t,n,"#ffd000",21,.88),this.spawnShockwave(e,t,n,"#ff2442",14,.58),this.spawnBurst(e,t,n,"#ffd000",110,27,2.8,-14),this.spawnBurst(e,t,n,"#ff2442",65,21,3.2,-10);else if(i==="fridge")this.spawnShockwave(e,t,n,"#bae6fd",19.5,.9),this.spawnShockwave(e,t,n,"#39ff14",13,.65),this.spawnBurst(e,t,n,"#e0f2fe",90,24,3.4,-7),this.spawnBurst(e,t,n,"#39ff14",85,22,2.4,-12);else{const o=s==="orange"?"#ff6a00":"#00f0ff",l=s==="orange"?"#ffd000":"#ff2a9d";this.spawnShockwave(e,t,n,o,21,.92),this.spawnShockwave(e,t,n,l,14.5,.68),this.spawnShockwave(e,t,n,"#ffd000",9,.45),this.spawnBurst(e,t,n,o,110,28,3.4,-12),this.spawnBurst(e,t,n,l,80,22,3,-12)}}handleEvents(e){for(const t of e)if(t.type==="hit"&&t.x!==void 0&&t.y!==void 0){const n=t.shotType==="gold"?"#ffd000":t.shotType==="purple"?"#c084fc":t.shotType==="red"?"#ff2a9d":t.team==="blue"?"#00f0ff":"#ff7b00",i=t.shotType&&t.shotType!=="normal"?36:16;this.spawnBurst(t.x,t.y,0,n,i,13+(t.power??.5)*12,2.8),t.shotType&&t.shotType!=="normal"?(this.spawnShockwave(t.x,t.y,0,n,5.8,.36),this.shakeIntensity=Math.max(this.shakeIntensity,.5),this.crowdExcitement=Math.max(this.crowdExcitement,.55)):this.shakeIntensity=Math.max(this.shakeIntensity,.16*(t.power??.5))}else if(t.type==="flip_reset"&&t.x!==void 0&&t.y!==void 0)this.spawnShockwave(t.x,t.y,0,"#00f5ff",3.8,.34),this.spawnBurst(t.x,t.y,0,"#00f5ff",22,11,2.6);else if(t.type==="callout"&&t.x!==void 0&&t.y!==void 0){const n=t.callout==="EPIC SAVE"||t.callout==="SAVE"?"#39ff14":"#38bdf8";this.spawnShockwave(t.x,t.y,0,n,4.6,.38),this.crowdExcitement=Math.max(this.crowdExcitement,.65)}else if(t.type==="demo"&&t.x!==void 0&&t.y!==void 0)this.spawnShockwave(t.x,t.y,0,"#ff6a00",8.5,.52),this.spawnShockwave(t.x,t.y,0,"#ff2442",5.2,.36),this.spawnBurst(t.x,t.y,0,"#ff6a00",55,22,3.2,-9),this.spawnBurst(t.x,t.y,0,"#ffd000",40,18,2.6,-6),this.shakeIntensity=Math.max(this.shakeIntensity,1.15),this.crowdExcitement=Math.max(this.crowdExcitement,.85);else if(t.type==="dodge"&&t.x!==void 0&&t.y!==void 0)this.spawnBurst(t.x,t.y,0,"#ffffff",12,8,2.2);else if(t.type==="goal"&&t.x!==void 0&&t.y!==void 0){this.triggerThemedGoalExplosion(t.x,t.y,0,t.explosionStyle??"cyber67",t.team),this.shakeIntensity=1.6,this.crowdExcitement=1,this.replayScorerLabel=t.playerName||"";const n=t.x<0?this.blueGoalFieldMat:this.orangeGoalFieldMat;n.uniforms.uImpactPos.value.set(t.x,t.y,0),n.uniforms.uImpactAge.value=0}}spawnBurst(e,t,n,i,s,o,l=2.4,a=-12){const c=this.tmpColor.set(i);let u=0;for(let h=0;h<gs&&u<s;h++){const d=this.particles[h];if(!d.active){d.active=!0,d.x=e,d.y=t,d.z=n;const f=Math.random()*Math.PI*2,m=(Math.random()-.5)*1.15,_=o*(.35+Math.random()*.78);d.vx=Math.cos(f)*Math.cos(m)*_,d.vy=Math.sin(f)*Math.cos(m)*_,d.vz=Math.sin(m)*_*.7,d.maxLife=.28+Math.random()*.5,d.life=d.maxLife,d.size=.68+Math.random()*1.15,d.r=Math.min(2.2,c.r*1.55),d.g=Math.min(2.2,c.g*1.55),d.b=Math.min(2.2,c.b*1.55),d.gravity=a,d.stretch=l,u++}}}spawnBoostParticle(e){const t=this.tmpColor.set(e.cosmetics.boostColor),n=-Math.cos(e.angle)*1.35,i=-Math.sin(e.angle)*1.35;for(let s=0;s<2;s++)for(let o=0;o<gs;o++){const l=this.particles[o];if(!l.active){l.active=!0,l.x=e.x+n+(Math.random()-.5)*.16,l.y=e.y+i+(Math.random()-.5)*.16,l.z=(s===0?.24:-.24)+(Math.random()-.5)*.1,l.vx=e.vx*.2+n*(7.5+Math.random()*6)+(Math.random()-.5)*1.6,l.vy=e.vy*.2+i*(7.5+Math.random()*6)+(Math.random()-.5)*1.6,l.vz=(Math.random()-.5)*1.2,l.maxLife=.18+Math.random()*.16,l.life=l.maxLife,l.size=.65+Math.random()*.8,l.r=Math.min(2,(t.r+.16)*1.45),l.g=Math.min(2,(t.g+.16)*1.45),l.b=Math.min(2,(t.b+.16)*1.45),l.gravity=0,l.stretch=3.2;break}}}spawnShockwave(e,t,n,i,s,o){let l=this.shockwavePool.find(a=>!a.active);l||(l=this.shockwavePool.reduce((a,c)=>a.life<c.life?a:c)),l.active=!0,l.life=o,l.maxLife=o,l.maxScale=s,l.mat.color.set(i).multiplyScalar(1.65),l.mat.opacity=.95,l.mesh.position.set(e,t,n+.15),l.mesh.scale.setScalar(.5),l.mesh.visible=!0}animateCrawlerLegs(e,t,n){if(!(!e.legsA||!e.legsB))if(n)e.legsA.rotation.z=-.32,e.legsB.rotation.z=-.32,e.legsA.position.y=.58,e.legsB.position.y=.58;else{const i=Math.sin(t*2.4);e.legsA.rotation.z=i*.24,e.legsB.rotation.z=-i*.24,e.legsA.position.y=.56+Math.max(0,i)*.12,e.legsB.position.y=.56+Math.max(0,-i)*.12}}updateCarBoostRibbon(e,t,n,i){const s=e.boostRibbonXY,o=t.x-Math.cos(t.angle)*1.42,l=t.y-Math.sin(t.angle)*1.42;if(n){if(e.boostRibbonActive<=.01)for(let u=0;u<Kn;u++)s[u*2]=o,s[u*2+1]=l;e.boostRibbonActive=Math.min(1,e.boostRibbonActive+i*9)}else e.boostRibbonActive=Math.max(0,e.boostRibbonActive-i*5.5);if(e.boostRibbonActive<=.01){e.boostRibbonMesh.visible=!1;return}for(let u=Kn-1;u>0;u--)s[u*2]=s[(u-1)*2],s[u*2+1]=s[(u-1)*2+1];s[0]=o,s[1]=l;const a=e.boostRibbonGeo.getAttribute("position"),c=.42*e.boostRibbonActive;for(let u=0;u<Kn;u++){const h=s[u*2],d=s[u*2+1],f=Math.min(u+1,Kn-1),m=h-s[f*2],_=d-s[f*2+1],g=Math.hypot(m,_)||1,p=-_/g,x=m/g,y=(1-u/(Kn-1))*c;a.setXYZ(u*2,h+p*y,d+x*y,-.06),a.setXYZ(u*2+1,h-p*y,d-x*y,-.06)}a.needsUpdate=!0,e.boostRibbonMat.opacity=.56*e.boostRibbonActive,e.boostRibbonMesh.visible=!0}renderFrame(){this.quality==="ultra"?this.composer.render():this.renderer.render(this.scene,this.camera)}render(e,t,n){const i=this.renderer.domElement,s=Math.round(i.clientWidth),o=Math.round(i.clientHeight);if(s>0&&o>0&&(s!==this.viewportW||o!==this.viewportH)&&this.handleResize(),this.clockSec+=e,this.sharedTime.value=this.clockSec,this.updateDynamicResolution(e),this.updateStadiumAmbient(e),this.updateParticles(e),this.updateShockwaves(e),this.mode==="showcase"){if(this.showcaseAngle+=e*.48,this.showcaseCarVisual&&(this.showcaseCarVisual.root.rotation.y=this.showcaseAngle,this.showcaseCarVisual.wheelFront&&(this.showcaseCarVisual.wheelFront.rotation.z-=e*3.2),this.showcaseCarVisual.wheelBack&&(this.showcaseCarVisual.wheelBack.rotation.z-=e*3.2),this.animateCrawlerLegs(this.showcaseCarVisual,this.clockSec*2.8,!1)),this.showcaseKeyLight){const m=this.clockSec*.65;this.showcaseKeyLight.position.set(Math.cos(m)*5.2,4.2+Math.sin(m*1.4)*.6,Math.sin(m)*5.2+2.2)}const d=Math.sin(this.clockSec*.35)*.35,f=Math.cos(this.clockSec*.28)*.08;this.tmpVecA.set(this.showcaseCamGoal.x+d,this.showcaseCamGoal.y+f,this.showcaseCamGoal.z),this.camera.position.lerp(this.tmpVecA,Math.min(1,e*5)),this.camera.lookAt(0,.72,0),this.updateJumbotron(0,0,"67LORD ARENA"),this.renderFrame();return}if(!t){this.renderFrame();return}const l=Math.floor(Math.max(0,t.timeRemaining)/60),a=Math.floor(Math.max(0,t.timeRemaining)%60),c=t.mode==="freeplay"?"FREEPLAY TRAINING":t.isOvertime?`OVERTIME +${l}:${a.toString().padStart(2,"0")}`:`67LORD ARENA • ${l}:${a.toString().padStart(2,"0")}`;if(this.updateJumbotron(t.scoreBlue,t.scoreOrange,c),t.phase==="playing"&&t.mode!=="freeplay")this.replayActive=!1,this.replaySampleAccum+=e,this.replaySampleAccum>=1/60&&(this.replaySampleAccum=0,this.replayFrames.push({ballX:t.ball.x,ballY:t.ball.y,ballRotX:t.ball.rotX,ballRotZ:t.ball.rotZ,cars:t.cars.map(d=>({id:d.id,x:d.x,y:d.y,angle:d.angle,facing:d.facing,airRollAngle:d.airRollAngle,isBoosting:d.isBoosting,wheelSpin:d.wheelSpin,hidden:(d.respawnTimer??0)>0}))}),this.replayFrames.length>xv&&this.replayFrames.shift());else if(t.phase==="goal"&&t.mode!=="freeplay"&&t.phaseTimer<fe.GOAL_CELEBRATION_TIME-.95&&this.replayFrames.length>24){this.replayActive||(this.replayActive=!0,this.replayPlayhead=Math.max(0,this.replayFrames.length-115)),this.replayPlayhead=Math.min(this.replayFrames.length-1,this.replayPlayhead+e*36);const d=this.replayFrames[Math.floor(this.replayPlayhead)];if(d){for(const _ of d.cars){const g=this.carVisuals.get(_.id);g&&(g.root.visible=!_.hidden,g.shadowBlob.visible=!_.hidden,g.nameSprite.visible=!_.hidden,_.hidden||(g.root.position.set(_.x,_.y,0),g.root.rotation.set(0,0,_.angle),g.bodyPivot.rotation.set((_.facing<0?Math.PI:0)+_.airRollAngle,0,0),g.nameSprite.position.set(_.x,_.y+1.95,0),g.flameOuterL.visible=_.isBoosting,g.flameOuterR.visible=_.isBoosting,g.boostGlowFloor.visible=_.isBoosting,g.wheelFront&&(g.wheelFront.rotation.z=-_.wheelSpin),g.wheelBack&&(g.wheelBack.rotation.z=-_.wheelSpin)))}this.ballRoot.position.set(d.ballX,d.ballY,0),this.ballMeshGroup.rotation.set(d.ballRotX,0,d.ballRotZ),this.hexSharedUniforms.uBallPos.value.set(d.ballX,d.ballY,0);const f=Math.min(1,e*6.5),m=-Math.sign(d.ballX||1)*5.5;this.camTarget.x+=(d.ballX*.82-this.camTarget.x)*f,this.camTarget.y+=(Math.max(5,d.ballY*.78+1.2)-this.camTarget.y)*f,this.camPos.x+=(this.camTarget.x*.75+m-this.camPos.x)*f,this.camPos.y+=(this.camTarget.y+2.4-this.camPos.y)*f,this.camPos.z+=(19.5-this.camPos.z)*f,this.camera.position.set(this.camPos.x,this.camPos.y,this.camPos.z),this.camera.lookAt(this.camTarget.x,this.camTarget.y-.3,0),this.renderFrame();return}}else t.phase!=="goal"&&this.replayActive&&(this.replayActive=!1,this.replayFrames.length=0);const u=new Set;let h=null;for(const d of t.cars){u.add(d.id),d.id===n&&(h=d);const f=d.cosmetics.wrapId??"67lord";let m=this.carVisuals.get(d.id);if(!m)m=this.createCarVisual(d.name,d.team,d.cosmetics,!0),this.carVisuals.set(d.id,m),this.scene.add(m.root);else if((m.modelId!==d.cosmetics.modelId||m.paintHex!==d.cosmetics.paintHex||m.wrapId!==f)&&this.mountCarModel(m,d.cosmetics.modelId,d.cosmetics.paintHex,d.cosmetics.boostColor,f),m.cachedName!==d.name){const y=m.nameSprite.material;y.map?.dispose(),y.dispose(),this.scene.remove(m.nameSprite),m.nameSprite=this.createNameplate(d.name,d.team),this.scene.add(m.nameSprite),m.cachedName=d.name}const _=(d.respawnTimer??0)>0;if(m.root.visible=!_,m.shadowBlob.visible=!_,m.nameSprite.visible=!_,_){m.boostRibbonMesh.visible=!1;continue}m.root.position.set(d.x,d.y,0),m.root.rotation.set(0,0,d.angle);const g=d.facing<0?Math.PI:0;m.bodyPivot.rotation.set(g+d.airRollAngle,0,0),m.nameSprite.position.set(d.x,d.y+1.95,0),m.wheelFront&&(m.wheelFront.rotation.z=-d.wheelSpin),m.wheelBack&&(m.wheelBack.rotation.z=-d.wheelSpin),this.animateCrawlerLegs(m,d.wheelSpin,!d.grounded);const p=d.isBoosting&&t.phase!=="countdown";if(m.flameOuterL.visible=p,m.flameOuterR.visible=p,m.boostGlowFloor.visible=p,p){const y=.85+Math.random()*.55;m.flameOuterL.scale.set(y,1,1),m.flameOuterR.scale.set(y,1,1),m.flameMat.uniforms.uIntensity.value=1.05+Math.random()*.25,m.thrusterMat&&(m.thrusterMat.emissiveIntensity=6.8),this.spawnBoostParticle(d)}else m.thrusterMat&&(m.thrusterMat.emissiveIntensity=2.4);this.updateCarBoostRibbon(m,d,p,e),m.flipRing.visible=!d.grounded&&d.hasFlip,m.sonicCone.visible=d.supersonic&&t.phase==="playing",m.sonicCone.visible&&(m.sonicCone.rotation.x+=e*16);const x=Math.max(.32,1-Math.max(0,d.y-fe.CAR_GROUND_R)/20);m.shadowBlob.position.set(d.x,.035,0),m.shadowBlob.scale.setScalar(x),m.shadowBlob.material.opacity=x*.68}for(const[d,f]of this.carVisuals.entries())u.has(d)||(this.scene.remove(f.root),this.scene.remove(f.shadowBlob),this.scene.remove(f.nameSprite),this.scene.remove(f.boostRibbonMesh),this.disposeCarVisual(f),this.carVisuals.delete(d));this.syncBall(t.ball,e),!h&&t.cars.length>0&&(h=t.cars[0]),this.updateMatchCamera(e,t.ball,h),this.renderFrame()}updateStadiumAmbient(e){this.blueGoalFieldMat.uniforms.uTime.value=this.clockSec,this.orangeGoalFieldMat.uniforms.uTime.value=this.clockSec,this.blueGoalFieldMat.uniforms.uImpactAge.value=Math.min(20,this.blueGoalFieldMat.uniforms.uImpactAge.value+e),this.orangeGoalFieldMat.uniforms.uImpactAge.value=Math.min(20,this.orangeGoalFieldMat.uniforms.uImpactAge.value+e);const t=this.crowdExcitement;this.lavatriceDrum&&(this.lavatriceDrum.rotation.z-=e*(3.2+t*14)),this.lavatriceGroup.position.y=4.6+Math.abs(Math.sin(this.clockSec*(2.6+t*8)))*(.32+t*1.1),this.lavatriceGroup.rotation.z=Math.sin(this.clockSec*(2.2+t*5))*(.04+t*.09),this.fridgeGroup.position.y=5.2+Math.abs(Math.sin(this.clockSec*(1.8+t*6)+1.1))*(.18+t*.7),this.broccoliGroup.position.y=2.6+Math.abs(Math.sin(this.clockSec*(4.5+t*10)))*(.45+t*1.2),this.broccoliGroup.rotation.y=this.clockSec*(1.5+t*6),this.replacementMoon&&(this.replacementMoon.position.y=34+Math.sin(this.clockSec*.5)*.7);for(let n=0;n<this.spotlights.length;n++){const i=this.spotlights[n],s=n<2?-.22:.22;i.rotation.z=s+Math.sin(this.clockSec*(.45+n*.12)+n)*.14}for(let n=0;n<this.boostPadRings.length;n++){const i=.94+Math.sin(this.clockSec*4+n)*.08;this.boostPadRings[n].scale.setScalar(i)}if(this.crowdExcitement=Math.max(0,this.crowdExcitement-e*.35),this.crowdAccum+=e,this.crowdAccum>=.033){this.crowdAccum=0;const n=.15+this.crowdExcitement*.7,i=2.8+this.crowdExcitement*9;this.dummy.rotation.set(0,0,0);for(let s=0;s<this.crowdBasePos.length;s++){const o=this.crowdBasePos[s],l=Math.abs(Math.sin(this.clockSec*i+o.phase))*n;this.dummy.position.set(o.x,o.y+l,o.z);const a=.85+Math.sin(this.clockSec*3.5+o.phase)*.2+this.crowdExcitement*.35;this.dummy.scale.setScalar(a),this.dummy.updateMatrix(),this.crowdMesh.setMatrixAt(s,this.dummy.matrix)}this.crowdMesh.instanceMatrix.needsUpdate=!0}}syncBall(e,t){this.ballRoot.position.set(e.x,e.y,0),this.ballMeshGroup.rotation.set(e.rotX,0,e.rotZ),this.ballRing&&(this.ballRing.rotation.x+=t*2.2,this.ballRing.rotation.y+=t*3.1);const n=e.lastShotType==="gold"&&e.hitFlash>.08?"#ffd000":e.lastShotType==="purple"&&e.hitFlash>.08?"#c084fc":e.lastShotType==="red"&&e.hitFlash>.08?"#ff2a9d":e.lastTouchTeam==="blue"?"#00f0ff":e.lastTouchTeam==="orange"?"#ff6a00":"#7dd3fc";this.hexSharedUniforms.uBallPos.value.set(e.x,e.y,0),this.hexSharedUniforms.uBallColor.value.set(n),this.ballCoreMat&&(this.ballCoreMat.emissive.set(n),this.ballCoreMat.emissiveIntensity=2.3+e.hitFlash*4),this.ballLight.color.set(n),this.ballLight.intensity=5.2+e.hitFlash*6,this.ballHalo.material.color.set(n),this.ballHalo.material.opacity=.36+e.hitFlash*.34;const i=Math.max(.28,1-e.y/21);this.ballShadow.position.set(e.x,.035,0),this.ballShadow.scale.setScalar(i),this.ballShadow.material.opacity=i*.72;const s=this.ballTrailXY;if(this.ballTrailInit){for(let c=jn-1;c>0;c--)s[c*2]=s[(c-1)*2],s[c*2+1]=s[(c-1)*2+1];s[0]=e.x,s[1]=e.y}else{for(let c=0;c<jn;c++)s[c*2]=e.x,s[c*2+1]=e.y;this.ballTrailInit=!0}const o=this.ballTrailGeo.getAttribute("position"),l=Math.min(1,Math.hypot(e.vx,e.vy)/25),a=.48+l*.8;for(let c=0;c<jn;c++){const u=s[c*2],h=s[c*2+1],d=Math.min(c+1,jn-1),f=u-s[d*2],m=h-s[d*2+1],_=Math.hypot(f,m)||1,g=-m/_,p=f/_,x=(1-c/(jn-1))*a;o.setXYZ(c*2,u+g*x,h+p*x,-.05),o.setXYZ(c*2+1,u-g*x,h-p*x,-.05)}o.needsUpdate=!0,this.ballTrailMat.color.set(n).multiplyScalar(1.35),this.ballTrailMat.opacity=.28+l*.52}updateMatchCamera(e,t,n){const i=Math.max(-4.5,Math.min(4.5,t.vx*.16)),s=Math.max(-2.2,Math.min(2.6,t.vy*.1)),o=n?(t.x+i)*.62+n.x*.38:t.x+i,l=n?(t.y+s)*.6+n.y*.4:t.y+s,a=n?Math.abs(t.x-n.x):10,c=n?Math.abs(t.y-n.y):8,u=this.camera.aspect<1.3?11.5:this.camera.aspect<1.85?3.5:0,h=Math.min(44,Math.max(24.5,25+a*.46+c*.36+u)),d=Math.max(-15.5,Math.min(15.5,o*.72)),f=Math.max(5.6,Math.min(14.2,l*.66+2.8)),m=Math.min(1,e*6.8);this.camTarget.x+=(d-this.camTarget.x)*m,this.camTarget.y+=(f-this.camTarget.y)*m;const _=-this.camTarget.x*.34,g=n?Math.max(-3.6,Math.min(3.6,(n.x-t.x)*.22)):0,p=Math.max(-16.5,Math.min(16.5,this.camTarget.x+_+g)),y=4.2-Math.max(0,Math.min(1,(l-5)/11))*3,v=Math.max(6.8,Math.min(15.2,this.camTarget.y+y));this.camPos.x+=(p-this.camPos.x)*Math.min(1,e*5.2),this.camPos.y+=(v-this.camPos.y)*Math.min(1,e*5.5),this.camPos.z+=(h-this.camPos.z)*Math.min(1,e*4.8);const A=n?Math.hypot(n.vx,n.vy):0,w=42+(n&&n.supersonic?1:n&&n.isBoosting?.58:Math.max(0,(A-14)/14))*7;Math.abs(w-this.currentFov)>.02&&(this.currentFov+=(w-this.currentFov)*Math.min(1,e*6.5),this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix());const R=n&&n.supersonic?1:n&&n.isBoosting&&A>14?.45:0;this.speedLineIntensity+=(R-this.speedLineIntensity)*Math.min(1,e*8),this.speedLinesMat.uniforms.uIntensity.value=this.speedLineIntensity,n&&this.speedLineIntensity>.02&&this.speedLinesMat.uniforms.uColor.value.set(n.cosmetics.boostColor),this.speedLinesMesh.visible=this.speedLineIntensity>.015;const S=n?Math.max(-.055,Math.min(.055,-n.vx*.0018)):0;this.currentRoll+=(S-this.currentRoll)*Math.min(1,e*5);let M=0,L=0;this.shakeIntensity>.01&&(M=(Math.random()-.5)*this.shakeIntensity,L=(Math.random()-.5)*this.shakeIntensity,this.shakeIntensity=Math.max(0,this.shakeIntensity-e*3.4)),this.camera.position.set(this.camPos.x+M,this.camPos.y+L,this.camPos.z),this.camera.lookAt(this.camTarget.x,this.camTarget.y-.65,0),this.camera.rotation.z+=this.currentRoll}updateParticles(e){let t=!1;for(let n=0;n<gs;n++){const i=this.particles[n];if(!i.active)continue;if(t=!0,i.life-=e,i.life<=0){i.active=!1,this.dummy.position.set(0,-100,0),this.dummy.scale.set(.001,.001,.001),this.dummy.updateMatrix(),this.particleMesh.setMatrixAt(n,this.dummy.matrix);continue}i.vy+=i.gravity*e,i.x+=i.vx*e,i.y+=i.vy*e,i.z+=i.vz*e;const s=i.life/i.maxLife,o=i.size*s;this.tmpVecA.set(i.vx,i.vy,i.vz);const l=this.tmpVecA.length();if(l>.5){this.tmpVecB.copy(this.tmpVecA).multiplyScalar(1/l),this.tmpQuat.setFromUnitVectors(this.unitZ,this.tmpVecB),this.dummy.quaternion.copy(this.tmpQuat);const a=Math.min(4.8,1+l/12*i.stretch);this.dummy.scale.set(o*.55,o*.55,o*a)}else this.dummy.quaternion.identity(),this.dummy.scale.setScalar(o);this.dummy.position.set(i.x,i.y,i.z),this.dummy.updateMatrix(),this.particleMesh.setMatrixAt(n,this.dummy.matrix),this.particleMesh.setColorAt(n,this.tmpColor.setRGB(i.r,i.g,i.b))}t&&(this.particleMesh.instanceMatrix.needsUpdate=!0,this.particleMesh.instanceColor&&(this.particleMesh.instanceColor.needsUpdate=!0))}updateShockwaves(e){for(let t=0;t<this.shockwavePool.length;t++){const n=this.shockwavePool[t];if(!n.active)continue;if(n.life-=e,n.life<=0){n.active=!1,n.mesh.visible=!1;continue}const i=1-n.life/n.maxLife,s=.5+i*n.maxScale;n.mesh.scale.setScalar(s),n.mat.opacity=(1-i)*.9}}}class Sv{joystickZone;joystickBase;joystickKnob;joystickArrow;actionCluster;btnJump;btnBoost;btnCombo;btnRoll;stickPointerId=null;stickOriginX=0;stickOriginY=0;stickZoneRect=null;touchMoveX=0;touchMoveY=0;stickMaxRadius=46;stickFollowRadius=56;lastLeftTapMs=0;airRollTapActive=!1;rightPointers=new Map;jumpPointers=new Set;boostPointers=new Set;comboPointers=new Set;rollPointers=new Set;keys=new Set;pendingJumpPress=!1;prevPadJump=!1;seq=0;onFirstGesture;hasGestured=!1;constructor(e){this.joystickZone=e.joystickZone,this.joystickBase=e.joystickBase,this.joystickKnob=e.joystickKnob,this.joystickArrow=e.joystickArrow??null,this.actionCluster=e.actionCluster,this.btnJump=e.btnJump,this.btnBoost=e.btnBoost,this.btnCombo=e.btnCombo,this.btnRoll=e.btnRoll??null,this.onFirstGesture=e.onFirstGesture,this.bindTouchJoystick(),this.bindRightActionCluster(),this.bindKeyboard()}notifyGesture(){this.hasGestured||(this.hasGestured=!0,this.onFirstGesture?.())}hapticTick(e=8){if(typeof navigator<"u"&&"vibrate"in navigator)try{navigator.vibrate(e)}catch{}}positionStickBase(e,t){const n=this.stickZoneRect??this.joystickZone.getBoundingClientRect(),i=Math.max(66,Math.min(n.width-66,e-n.left)),s=Math.max(66,Math.min(n.height-66,t-n.top));this.stickOriginX=n.left+i,this.stickOriginY=n.top+s,this.joystickBase.style.left=`${i-62}px`,this.joystickBase.style.top=`${s-62}px`,this.joystickBase.style.bottom="auto"}bindTouchJoystick(){const e=this.joystickZone;e.addEventListener("pointerdown",n=>{if(this.notifyGesture(),this.stickPointerId!==null)return;n.preventDefault(),this.stickPointerId=n.pointerId,e.setPointerCapture(n.pointerId),this.stickZoneRect=e.getBoundingClientRect();const i=performance.now();i-this.lastLeftTapMs<260&&(this.airRollTapActive=!0,this.joystickBase.classList.add("air-roll"),this.hapticTick(12)),this.lastLeftTapMs=i,this.positionStickBase(n.clientX,n.clientY),this.joystickBase.classList.add("active"),this.updateStick(n.clientX,n.clientY)}),e.addEventListener("pointermove",n=>{n.pointerId===this.stickPointerId&&(n.preventDefault(),this.updateStick(n.clientX,n.clientY))});const t=n=>{n.pointerId===this.stickPointerId&&this.resetStickVisuals()};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t)}resetStickVisuals(){this.stickPointerId=null,this.touchMoveX=0,this.touchMoveY=0,this.airRollTapActive=!1,this.joystickBase.classList.remove("active","air-roll"),this.joystickKnob.style.transform="translate3d(0px, 0px, 0px)",this.joystickArrow&&(this.joystickArrow.style.opacity="0")}updateStick(e,t){let n=e-this.stickOriginX,i=t-this.stickOriginY,s=Math.hypot(n,i);if(s>this.stickFollowRadius&&s>1){const d=s-this.stickFollowRadius,f=n/s,m=i/s;this.positionStickBase(this.stickOriginX+f*d,this.stickOriginY+m*d),n=e-this.stickOriginX,i=t-this.stickOriginY,s=Math.hypot(n,i)}const o=Math.min(this.stickMaxRadius,s),l=Math.atan2(i,n),a=s>2?Math.cos(l)*o:0,c=s>2?Math.sin(l)*o:0;this.joystickKnob.style.transform=`translate3d(${a.toFixed(1)}px, ${c.toFixed(1)}px, 0px)`;const u=o/this.stickMaxRadius;if(u<.08){this.touchMoveX=0,this.touchMoveY=0,this.joystickArrow&&(this.joystickArrow.style.opacity="0");return}const h=Math.min(1,Math.pow((u-.08)/.92,.88));this.touchMoveX=Math.cos(l)*h,this.touchMoveY=-Math.sin(l)*h,this.joystickArrow&&(this.joystickArrow.style.opacity=h>.16?"1":"0",this.joystickArrow.style.transform=`rotate(${l*180/Math.PI}deg)`)}hitTestActionButton(e,t){const n=[["boost",this.btnBoost],["jump",this.btnJump],["combo",this.btnCombo],["roll",this.btnRoll]];let i=null,s=1/0;for(const[o,l]of n){if(!l||l.hidden)continue;const a=l.getBoundingClientRect();if(a.width===0||a.height===0)continue;const c=a.left+a.width*.5,u=a.top+a.height*.5,h=Math.max(a.width,a.height)*.58,d=Math.hypot(e-c,t-u);d<=h&&d<s&&(s=d,i=o)}return i}setPointerAction(e,t){const n=this.rightPointers.get(e)??null;n!==t&&(n==="jump"?this.jumpPointers.delete(e):n==="boost"?this.boostPointers.delete(e):n==="combo"?this.comboPointers.delete(e):n==="roll"&&this.rollPointers.delete(e),this.rightPointers.set(e,t),t==="jump"?(this.jumpPointers.size===0&&(this.pendingJumpPress=!0,this.hapticTick(8)),this.jumpPointers.add(e)):t==="combo"?(this.comboPointers.size===0&&(this.pendingJumpPress=!0,this.hapticTick(10)),this.comboPointers.add(e)):t==="boost"?(this.boostPointers.size===0&&this.hapticTick(6),this.boostPointers.add(e)):t==="roll"&&(this.rollPointers.size===0&&this.hapticTick(6),this.rollPointers.add(e)),this.syncActionButtonClasses())}syncActionButtonClasses(){this.btnJump.classList.toggle("pressed",this.jumpPointers.size>0),this.btnBoost.classList.toggle("pressed",this.boostPointers.size>0),this.btnCombo.classList.toggle("pressed",this.comboPointers.size>0),this.btnRoll&&this.btnRoll.classList.toggle("pressed",this.rollPointers.size>0||this.airRollTapActive)}bindRightActionCluster(){const e=this.actionCluster;e.addEventListener("pointerdown",n=>{this.notifyGesture(),n.preventDefault();try{e.setPointerCapture(n.pointerId)}catch{}const i=this.hitTestActionButton(n.clientX,n.clientY);this.setPointerAction(n.pointerId,i)}),e.addEventListener("pointermove",n=>{if(!this.rightPointers.has(n.pointerId))return;n.preventDefault();const i=this.hitTestActionButton(n.clientX,n.clientY);this.setPointerAction(n.pointerId,i)});const t=n=>{this.rightPointers.has(n.pointerId)&&(this.setPointerAction(n.pointerId,null),this.rightPointers.delete(n.pointerId))};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t)}clearAllInputs(){this.keys.clear(),this.rightPointers.clear(),this.jumpPointers.clear(),this.boostPointers.clear(),this.comboPointers.clear(),this.rollPointers.clear(),this.prevPadJump=!1,this.resetStickVisuals(),this.syncActionButtonClasses()}bindKeyboard(){const e=()=>{const t=document.activeElement;return t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA")};window.addEventListener("keydown",t=>{if(e())return;this.notifyGesture();const n=t.code;["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n)&&t.preventDefault(),this.keys.has(n)||(n==="Space"||n==="KeyK"||n==="KeyZ"||n==="KeyE"||n==="KeyL"||n==="KeyC")&&(this.pendingJumpPress=!0),this.keys.add(n)}),window.addEventListener("keyup",t=>{this.keys.delete(t.code)}),window.addEventListener("blur",()=>this.clearAllInputs()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.clearAllInputs()})}sample(){let e=this.touchMoveX,t=this.touchMoveY,n=this.jumpPointers.size>0||this.comboPointers.size>0,i=this.boostPointers.size>0||this.comboPointers.size>0,s=this.rollPointers.size>0||this.airRollTapActive,o=0,l=0;if((this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(o-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(o+=1),(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(l+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(l-=1),o!==0||l!==0){const h=Math.hypot(o,l);e=o/h,t=l/h}(this.keys.has("Space")||this.keys.has("KeyK")||this.keys.has("KeyZ"))&&(n=!0),(this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||this.keys.has("KeyJ")||this.keys.has("KeyX"))&&(i=!0),(this.keys.has("KeyE")||this.keys.has("KeyL")||this.keys.has("KeyC"))&&(n=!0,i=!0),this.keys.has("KeyQ")&&(s=!0);const a=navigator.getGamepads?navigator.getGamepads():[];let c=!1;for(const h of a){if(!h)continue;const d=Math.abs(h.axes[0]??0)>.16?h.axes[0]:0,f=Math.abs(h.axes[1]??0)>.16?-h.axes[1]:0;(d!==0||f!==0)&&(e=d,t=f),h.buttons[0]?.pressed&&(n=!0,c=!0),(h.buttons[1]?.pressed||h.buttons[7]?.pressed)&&(i=!0),h.buttons[2]?.pressed&&(n=!0,i=!0,c=!0),(h.buttons[4]?.pressed||h.buttons[5]?.pressed)&&(s=!0);break}c&&!this.prevPadJump&&(this.pendingJumpPress=!0),this.prevPadJump=c;const u=this.pendingJumpPress;return this.pendingJumpPress=!1,{moveX:e,moveY:t,jump:n,jumpPressed:u,boost:i,airRoll:s,seq:++this.seq}}}class bv{ws=null;pingTimer=null;serverBaseUrl;callbacks;playerId=null;roomCode=null;constructor(e,t){this.serverBaseUrl=e,this.callbacks=t}setServerUrl(e){this.serverBaseUrl=e.trim().replace(/\/+$/,"")}getServerUrl(){return this.serverBaseUrl}httpUrl(e){return this.serverBaseUrl?`${this.serverBaseUrl}${e}`:e}wsUrl(e){return this.serverBaseUrl?`${this.serverBaseUrl.replace(/^http:/i,"ws:").replace(/^https:/i,"wss:")}${e}`:`${window.location.protocol==="https:"?"wss:":"ws:"}//${window.location.host}${e}`}async checkHealth(){try{const e=await fetch(this.httpUrl("/health"),{signal:AbortSignal.timeout(4e3)});return e.ok?await e.json():{ok:!1}}catch{return{ok:!1}}}async listRooms(){const e=await fetch(this.httpUrl("/api/rooms"),{signal:AbortSignal.timeout(4e3)});if(!e.ok)throw new Error("Failed to load rooms");return(await e.json()).rooms??[]}async createRoom(e){const t=await fetch(this.httpUrl("/api/rooms"),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)});if(!t.ok)throw new Error("Could not create room");return await t.json()}async quickMatch(e){const t=await fetch(this.httpUrl("/api/quickmatch"),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({mode:e})});if(!t.ok)throw new Error("Quick match unavailable");return await t.json()}connectRoom(e,t,n,i="1v1"){this.disconnect();const s=e.trim().toUpperCase();this.roomCode=s;const o=new WebSocket(this.wsUrl(`/ws/${encodeURIComponent(s)}?mode=${i}`));this.ws=o,o.addEventListener("open",()=>{this.send({type:"join",name:t,cosmetics:n}),this.pingTimer=setInterval(()=>{this.send({type:"ping",t:performance.now()})},2e3)}),o.addEventListener("message",l=>{if(typeof l.data!="string")return;let a;try{a=JSON.parse(l.data)}catch{return}switch(a.type){case"welcome":this.playerId=a.playerId,this.roomCode=a.roomCode,this.callbacks.onWelcome(a);break;case"lobby_update":this.callbacks.onLobbyUpdate(a);break;case"snapshot":this.callbacks.onSnapshot(a.state,a.events);break;case"quick_chat":this.callbacks.onQuickChat(a);break;case"pong":this.callbacks.onPing(Math.round(performance.now()-a.t));break}}),o.addEventListener("close",()=>{this.ws===o&&(this.cleanup(),this.callbacks.onDisconnect("Disconnected from room"))}),o.addEventListener("error",()=>{this.ws===o&&(this.cleanup(),this.callbacks.onDisconnect("Connection error"))})}sendInput(e){this.send({type:"input",input:e})}setTeam(e){this.send({type:"set_team",team:e})}setReady(e){this.send({type:"set_ready",ready:e})}setConfig(e){this.send({type:"set_config",...e})}startMatch(){this.send({type:"start_match"})}rematch(){this.send({type:"rematch"})}sendQuickChat(e){this.send({type:"quick_chat",text:e})}get isConnected(){return this.ws!==null&&this.ws.readyState===WebSocket.OPEN}disconnect(){const e=this.ws;this.cleanup(),e&&(e.onclose=null,e.onerror=null,e.close())}cleanup(){this.pingTimer&&(clearInterval(this.pingTimer),this.pingTimer=null),this.ws=null,this.playerId=null,this.roomCode=null}send(e){this.ws&&this.ws.readyState===WebSocket.OPEN&&this.ws.send(JSON.stringify(e))}}const Wc=["jump","dodge","hit-soft","hit-power","flip-reset","callout","post-clang","countdown","kickoff","boost-ignite","boost-loop","goal-explosion","demo-boom"];class Tv{ctx=null;dead=!1;watchdogTimer;masterGain=null;musicBus=null;musicDuck=null;sfxGain=null;sfxBuffers=new Map;sfxRawBytes=new Map;sfxLoading=!1;boostLoopSrc=null;boostLoopGain=null;wasBoosting=!1;manifest={padSeconds:.25,tracks:{}};musicRawBytes=new Map;decodedMusic=new Map;loadingMood=null;activeMusic=null;lyriaReadyCount=0;synthTimer=null;synthOutlet=null;nextNoteTime=0;stepIdx=0;currentMood="menu";musicVol=.62;sfxVol=.85;muted=!1;constructor(){if(this.loadManifest(),typeof window<"u"){for(const e of["touchend","pointerup","click","keydown"])window.addEventListener(e,()=>this.unlock(),{capture:!0,passive:!0});document.addEventListener("visibilitychange",()=>{!this.ctx||this.ctx.state==="closed"||(document.hidden?this.ctx.suspend().catch(()=>{}):this.ctx.resume().catch(()=>{}))})}}async loadManifest(){try{const e=await fetch("audio/tracks.json");if(!e.ok)return;const t=await e.json();this.manifest=t,this.lyriaReadyCount=Object.keys(t.tracks??{}).length,this.ctx&&this.lyriaReadyCount>0&&!this.activeMusic&&this.startMood(this.currentMood)}catch{this.lyriaReadyCount=0}}unlock(){try{if(this.ctx&&(this.dead||this.ctx.state==="closed")){const n=this.ctx;this.ctx=null,this.activeMusic=null,this.synthOutlet=null,this.boostLoopSrc=null,this.sfxBuffers.clear(),this.sfxLoading=!1,n.state!=="closed"&&n.close().catch(()=>{})}if(this.dead=!1,!this.ctx){const n=window.AudioContext||window.webkitAudioContext;if(!n)return;this.ctx=new n,this.buildAudioGraph(this.ctx),this.startMood(this.currentMood),this.preloadSfxBuffers(this.ctx)}const e=this.ctx,t=e.currentTime;e.state!=="running"&&e.resume().catch(()=>{});try{const n=e.createBuffer(1,1,22050),i=e.createBufferSource();i.buffer=n,i.connect(e.destination),i.start(0)}catch{}!this.activeMusic&&!this.loadingMood&&!this.synthTimer&&this.startMood(this.currentMood),clearTimeout(this.watchdogTimer),this.watchdogTimer=setTimeout(()=>{this.dead=e===this.ctx&&!document.hidden&&e.currentTime===t},700)}catch{}}buildAudioGraph(e){const t=e.createDynamicsCompressor();t.threshold.value=-10,t.knee.value=18,t.ratio.value=4,t.attack.value=.008,t.release.value=.16,t.connect(e.destination),this.masterGain=e.createGain(),this.masterGain.gain.value=this.muted?0:1,this.masterGain.connect(t),this.musicDuck=e.createGain(),this.musicDuck.gain.value=1,this.musicDuck.connect(this.masterGain),this.musicBus=e.createGain(),this.musicBus.gain.value=this.musicVol*.72,this.musicBus.connect(this.musicDuck);const n=e.createBiquadFilter();n.type="lowpass",n.frequency.value=6400,n.connect(this.masterGain),this.sfxGain=e.createGain(),this.sfxGain.gain.value=this.sfxVol*.56,this.sfxGain.connect(n),this.boostLoopGain=e.createGain(),this.boostLoopGain.gain.value=1e-4,this.boostLoopGain.connect(this.sfxGain)}async prefetchCoreAudio(){await this.loadManifest();const e=this.manifest.tracks?.menu?.url;e&&!this.musicRawBytes.has("menu")&&fetch(e.replace(/^\/+/,"")).then(t=>t.ok?t.arrayBuffer():null).then(t=>{t&&this.musicRawBytes.set("menu",t)}).catch(()=>{}),await Promise.all(Wc.map(async t=>{if(!this.sfxRawBytes.has(t))try{const n=await fetch(`audio/sfx/${t}.mp3`);if(!n.ok)return;this.sfxRawBytes.set(t,await n.arrayBuffer())}catch{}}))}async preloadSfxBuffers(e){this.sfxLoading||(this.sfxLoading=!0,await Promise.all(Wc.map(async t=>{try{let n=this.sfxRawBytes.get(t);if(n)n=n.slice(0);else{const s=await fetch(`audio/sfx/${t}.mp3`);if(!s.ok)return;n=await s.arrayBuffer(),this.sfxRawBytes.set(t,n.slice(0))}const i=await e.decodeAudioData(n);if(this.sfxBuffers.set(t,i),t==="boost-loop"&&e===this.ctx&&this.boostLoopGain&&!this.boostLoopSrc){const s=e.createBufferSource();s.buffer=i,s.loop=!0,s.connect(this.boostLoopGain),s.start(),this.boostLoopSrc=s}}catch{}})))}playBuffer(e,t=1,n=.06,i=1){if(!this.ctx||!this.sfxGain||this.muted)return!1;const s=this.sfxBuffers.get(e);if(!s)return!1;const o=this.ctx.createBufferSource();o.buffer=s,o.playbackRate.value=i*(1+(Math.random()*2-1)*n);const l=this.ctx.createGain();return l.gain.value=t,o.connect(l).connect(this.sfxGain),o.start(),!0}setBoostActive(e,t=.5){if(!this.ctx||!this.boostLoopGain)return;const n=this.ctx.currentTime;e&&!this.wasBoosting&&!this.muted&&this.playBuffer("boost-ignite",.48,.05),this.wasBoosting=e;const i=e&&!this.muted?.3:1e-4;this.boostLoopGain.gain.setTargetAtTime(i,n,.045),this.boostLoopSrc&&this.boostLoopSrc.playbackRate.setTargetAtTime(.88+t*.44,n,.06)}setMood(e){this.currentMood===e&&(this.activeMusic?.mood===e||this.synthTimer)||(this.currentMood=e,this.ctx&&this.startMood(e))}duckMusic(e,t){if(!this.ctx||!this.musicDuck)return;const n=this.ctx.currentTime,i=Math.pow(10,-e/20);this.musicDuck.gain.cancelScheduledValues(n),this.musicDuck.gain.setTargetAtTime(i,n,.02),this.musicDuck.gain.setTargetAtTime(1,n+t,.35)}startMood(e){const t=this.manifest.tracks?.[e];if(t&&this.ctx&&this.musicBus){this.stopSynth(),this.playLyriaLoop(e,t.url,t.loopSeconds);return}this.fadeOutActiveLyria(),this.startSynth(e)}fadeOutActiveLyria(){if(!this.activeMusic||!this.ctx)return;const e=this.activeMusic;this.activeMusic=null;const t=this.ctx.currentTime;e.gain.gain.cancelScheduledValues(t),e.gain.gain.setTargetAtTime(1e-4,t,.35),setTimeout(()=>{try{e.src.stop(),e.src.disconnect(),e.gain.disconnect()}catch{}},1800)}async playLyriaLoop(e,t,n){if(!this.ctx||!this.musicBus||this.activeMusic?.mood===e||this.loadingMood===e)return;this.loadingMood=e;let i=this.decodedMusic.get(e);if(!i)try{let a=this.musicRawBytes.get(e);if(a)a=a.slice(0);else{const c=await fetch(t.replace(/^\/+/,""));if(!c.ok)throw new Error("missing");a=await c.arrayBuffer(),this.musicRawBytes.set(e,a.slice(0))}i=await this.ctx.decodeAudioData(a),this.decodedMusic.set(e,i)}catch{this.loadingMood===e&&(this.loadingMood=null),this.startSynth(e);return}if(this.loadingMood===e&&(this.loadingMood=null),this.currentMood!==e||!this.ctx||!this.musicBus)return;this.fadeOutActiveLyria();const s=this.manifest.padSeconds??.25,o=this.ctx.createBufferSource();o.buffer=i,o.loop=!0,o.loopStart=Math.min(s,i.duration*.2),o.loopEnd=Math.min(i.duration,o.loopStart+(n||Math.max(1,i.duration-s*2)));const l=this.ctx.createGain();l.gain.setValueAtTime(1e-4,this.ctx.currentTime),l.gain.setTargetAtTime(1,this.ctx.currentTime,.45),o.connect(l).connect(this.musicBus),o.start(0,o.loopStart),this.activeMusic={mood:e,src:o,gain:l}}stopSynth(){if(this.synthTimer&&(clearInterval(this.synthTimer),this.synthTimer=null),this.synthOutlet&&this.ctx){const e=this.synthOutlet;this.synthOutlet=null,e.gain.gain.setTargetAtTime(1e-4,this.ctx.currentTime,.28),setTimeout(()=>{for(const t of[e.gain,...e.nodes])try{t.disconnect()}catch{}},1500)}}startSynth(e){if(this.stopSynth(),!this.ctx||!this.musicBus)return;const t=this.ctx,n=e==="overtime"?146:e==="arena"?128:114,i=t.createGain();i.gain.setValueAtTime(1e-4,t.currentTime),i.gain.setTargetAtTime(1,t.currentTime,.4);const s=t.createBiquadFilter();s.type="lowpass",s.frequency.value=e==="menu"?2400:3800;const o=t.createDelay(1);o.delayTime.value=60/n*.75;const l=t.createGain();l.gain.value=.24,i.connect(s),s.connect(this.musicBus),s.connect(o),o.connect(l),l.connect(o),l.connect(this.musicBus),this.synthOutlet={gain:i,nodes:[s,o,l]},this.stepIdx=0,this.nextNoteTime=t.currentTime+.08,this.synthTimer=setInterval(()=>this.scheduleSynthLookahead(e,n),90)}scheduleSynthLookahead(e,t){const n=this.ctx;if(!n||!this.synthOutlet||this.muted||n.state!=="running")return;const i=60/t/4;this.nextNoteTime<n.currentTime-.3&&(this.nextNoteTime=n.currentTime+.05);const s=e==="overtime"?[73.42,73.42,87.31,65.41]:e==="arena"?[110,87.31,130.81,98]:[87.31,69.3,103.83,77.78],o=e==="overtime"?[1,1.2,1.5,2,1.5,1.2,1.8,2]:[1,1.5,2,1.2,1.5,2,2.4,2];for(;this.nextNoteTime<n.currentTime+.36;){const l=this.nextNoteTime,a=this.stepIdx++%32,c=s[Math.floor(a/8)],u=this.synthOutlet.gain;if(e==="overtime"?a%8===0||a%8===5:a%4===0){const h=n.createOscillator(),d=n.createGain();h.frequency.setValueAtTime(148,l),h.frequency.exponentialRampToValueAtTime(38,l+.11),d.gain.setValueAtTime(.48,l),d.gain.exponentialRampToValueAtTime(.001,l+.14),h.connect(d).connect(u),h.start(l),h.stop(l+.15)}if(a%8===0)for(const h of[2,2.4,3]){const d=n.createOscillator(),f=n.createGain();d.type="triangle",d.frequency.setValueAtTime(c*h,l),f.gain.setValueAtTime(1e-4,l),f.gain.linearRampToValueAtTime(.048,l+.18),f.gain.exponentialRampToValueAtTime(.001,l+i*7.8),d.connect(f).connect(u),d.start(l),d.stop(l+i*8)}if(a%2===0||e==="arena"&&a%4===2){const h=n.createOscillator(),d=n.createBiquadFilter(),f=n.createGain();h.type="sawtooth",h.frequency.setValueAtTime(c,l),d.type="lowpass",d.frequency.setValueAtTime(e==="overtime"?620:440,l),f.gain.setValueAtTime(a%4===0?.11:.21,l),f.gain.exponentialRampToValueAtTime(.001,l+.14),h.connect(d).connect(f).connect(u),h.start(l),h.stop(l+.15)}if(e!=="menu"||a%2===0){const h=n.createOscillator(),d=n.createGain();h.type=e==="menu"?"triangle":"sawtooth",h.frequency.setValueAtTime(c*4*o[a%o.length],l),d.gain.setValueAtTime(.055,l),d.gain.exponentialRampToValueAtTime(.001,l+.13),h.connect(d).connect(u),h.start(l),h.stop(l+.14)}this.nextNoteTime+=i}}setMusicVolume(e){this.musicVol=Math.max(0,Math.min(1,e)),this.musicBus&&(this.musicBus.gain.value=this.musicVol*.72)}setSfxVolume(e){this.sfxVol=Math.max(0,Math.min(1,e)),this.sfxGain&&(this.sfxGain.gain.value=this.sfxVol*.56)}toggleMute(){return this.muted=!this.muted,this.masterGain&&(this.masterGain.gain.value=this.muted?0:1),this.muted}playEvents(e){if(!(!this.ctx||!this.sfxGain||this.muted))for(const t of e)switch(t.type){case"jump":this.playBuffer("jump",.72,.08);break;case"dodge":this.playBuffer("dodge",.85,.07);break;case"flip_reset":this.playBuffer("flip-reset",.9,.04);break;case"hit":t.shotType&&t.shotType!=="normal"?(this.playBuffer("hit-power",.95,.05),this.duckMusic(4,.25)):this.playBuffer("hit-soft",.55+(t.power??.5)*.4,.1);break;case"post_hit":this.playBuffer("post-clang",.75,.06);break;case"countdown":this.playBuffer("countdown",.7,.01,t.value===1?1.12:1);break;case"kickoff":this.playBuffer("kickoff",.9,.01);break;case"goal":this.duckMusic(5,1.25),this.playBuffer("goal-explosion",.95,.02);break;case"demo":this.duckMusic(4.5,.55),this.playBuffer("demo-boom",.95,.04);break;case"callout":this.playBuffer("callout",.72,.02);break;case"overtime":this.setMood("overtime"),this.playBuffer("kickoff",.95,.01,1.15);break}}}let Oo=!1;function Ev(r){if(!("serviceWorker"in navigator))return;const e=navigator.serviceWorker,t=!!e.controller,n=()=>{Oo&&r()&&(Oo=!1,location.reload())};e.addEventListener("controllerchange",()=>{t&&(Oo=!0,n())}),e.register("./sw.js").then(i=>{const s=()=>{document.hidden||(i.update().catch(()=>{}),n())};s(),document.addEventListener("visibilitychange",s)}).catch(()=>{})}const Xc={chill:"Chill Bot",rookie:"Rookie Bot",pro:"Pro Bot",allstar:"All-Star Bot"};class wv{renderer;controls;sound;net;playerName=localStorage.getItem("ts_name")||"ACE PILOT";botDifficulty=localStorage.getItem("ts_diff_v2")||"chill";cosmetics=this.loadCosmetics();appMode="home";matchState=null;localPlayerId="local-p1";accumulator=0;lastFrameMs=performance.now();bannerTimeout=null;onlineInputTimer=0;onlineLobbyPlayers=[];onlineRoomMode="1v1";onlineFillBots=!0;onlineReady=!1;portraitDismissed=!1;lastHudBlue=-1;lastHudOrange=-1;lastHudTimer="";lastHudSub="";lastHudOt=!1;lastHudBoost=-1;lastHudFlip=null;homeOverlay=document.getElementById("home-overlay");hudOverlay=document.getElementById("hud-overlay");rotateBanner=document.getElementById("rotate-banner");scoreBlueEl=document.getElementById("score-blue");scoreOrangeEl=document.getElementById("score-orange");timerEl=document.getElementById("match-timer");timerSubEl=document.getElementById("match-sub");boostFillEl=document.getElementById("boost-bar-fill");boostValEl=document.getElementById("boost-value");flipPillEl=document.getElementById("flip-pill");pingEl=document.getElementById("hud-ping");centerBanner=document.getElementById("center-banner");bannerKicker=document.getElementById("banner-kicker");bannerMain=document.getElementById("banner-main");bannerSub=document.getElementById("banner-sub");replayBadgeEl=document.getElementById("replay-badge");replayScorerEl=document.getElementById("replay-scorer");lastReplayActive=!1;postmatchCard=document.getElementById("postmatch-card");chatFeed=document.getElementById("chat-feed");quickChatBar=document.getElementById("quick-chat-bar");garageDialog=document.getElementById("garage-dialog");lobbyDialog=document.getElementById("lobby-dialog");settingsDialog=document.getElementById("settings-dialog");constructor(){const e=document.getElementById("game-canvas");this.renderer=new Mv(e),this.sound=new Tv,this.controls=new Sv({joystickZone:document.getElementById("joystick-zone"),joystickBase:document.getElementById("joystick-base"),joystickKnob:document.getElementById("joystick-knob"),joystickArrow:document.getElementById("joystick-arrow"),actionCluster:document.getElementById("action-cluster"),btnJump:document.getElementById("btn-jump"),btnBoost:document.getElementById("btn-boost"),btnCombo:document.getElementById("btn-air-jump-boost"),btnRoll:document.getElementById("btn-air-roll"),onFirstGesture:()=>this.sound.unlock()});const t=localStorage.getItem("ts_server_url")??"";this.net=new bv(t,{onWelcome:n=>{this.localPlayerId=n.playerId,this.onlineRoomMode=n.mode,this.onlineFillBots=n.fillBots,this.onlineLobbyPlayers=n.players,this.onlineReady=!1,this.showActiveLobbyView(n.roomCode),n.state.phase!=="lobby"&&this.enterOnlineMatch(n.state)},onLobbyUpdate:n=>{this.onlineLobbyPlayers=n.players,this.onlineRoomMode=n.mode,this.onlineFillBots=n.fillBots,this.renderActiveLobbyPlayers()},onSnapshot:(n,i)=>{n.phase!=="lobby"&&this.appMode!=="online"&&this.enterOnlineMatch(n),this.matchState=n,i.length>0&&this.handleGameEvents(i)},onQuickChat:n=>this.pushChatToast(n.playerName,n.text,n.team),onPing:n=>{this.pingEl.hidden=!1,this.pingEl.textContent=`${n} ms`},onDisconnect:()=>{this.appMode==="online"&&(this.returnToHome(),this.showBanner("DISCONNECTED","LOST CONNECTION","Returning to main menu",2200)),this.showLobbyBrowserView()}}),this.initDialogLightDismissFallback(),this.bindUi(),this.renderGarageUi(),this.syncDifficultyUi(),this.updateHomeCarCaption(),this.renderQuickChats(),this.updateOrientationHint(),window.addEventListener("resize",()=>this.updateOrientationHint()),Ev(()=>this.appMode==="home"),this.bootAndStart()}async bootAndStart(){const e=document.getElementById("boot-loader"),t=document.getElementById("boot-bar-fill"),n=document.getElementById("boot-status"),i=document.getElementById("boot-pct"),s=(o,l)=>{const a=Math.max(5,Math.min(100,Math.round(o)));t&&(t.style.width=`${a}%`),n&&(n.textContent=l),i&&(i.textContent=`${a}%`)};try{await Promise.all([this.renderer.preloadCoreAssets(this.cosmetics,s),this.sound.prefetchCoreAudio()])}catch{this.renderer.setMode("showcase",this.cosmetics)}s(100,"Ready!"),e&&(e.classList.add("done"),setTimeout(()=>e.remove(),420)),this.lastFrameMs=performance.now(),requestAnimationFrame(this.loop),this.renderer.startIdleGaragePrefetch(this.cosmetics.modelId)}loadCosmetics(){try{const e=localStorage.getItem("ts_cosmetics");if(e){const t=JSON.parse(e);return t.wrapId||(t.wrapId="67lord"),t}}catch{}return Ui("blue","apex-gt","67lord")}saveCosmetics(){localStorage.setItem("ts_cosmetics",JSON.stringify(this.cosmetics)),this.renderer.updateShowcaseCar(this.cosmetics),this.updateHomeCarCaption()}setDifficulty(e){this.botDifficulty=e,localStorage.setItem("ts_diff_v2",e),this.syncDifficultyUi()}syncDifficultyUi(){for(const t of document.querySelectorAll("[data-home-diff]"))t.classList.toggle("active",t.dataset.homeDiff===this.botDifficulty);for(const t of document.querySelectorAll("[data-diff]"))t.classList.toggle("active",t.dataset.diff===this.botDifficulty);const e=document.getElementById("play-1v1-sub");e&&(e.textContent=`2:00 • ${Xc[this.botDifficulty]}`)}updateHomeCarCaption(){const e=vr.find(n=>n.id===this.cosmetics.modelId)??vr[0],t=Yr.find(n=>n.id===(this.cosmetics.wrapId??"67lord"))??Yr[0];document.getElementById("home-car-badge").textContent=e.badge,document.getElementById("home-car-name").textContent=e.name,document.getElementById("home-car-desc").textContent=t.name}initDialogLightDismissFallback(){if(!("closedBy"in HTMLDialogElement.prototype)){const e=(t,n)=>{const i=n.getBoundingClientRect();return t.clientX<i.left||t.clientX>i.right||t.clientY<i.top||t.clientY>i.bottom};for(const t of document.querySelectorAll('dialog[closedby="any"]')){let n=!1;t.addEventListener("pointerdown",i=>{n=e(i,t)}),t.addEventListener("pointerup",i=>{n&&e(i,t)&&t.close()})}}for(const e of document.querySelectorAll("[data-close-dialog]"))e.addEventListener("click",()=>{e.closest("dialog")?.close()})}bindUi(){const e=document.getElementById("pilot-name-input");e.value=this.playerName,e.addEventListener("input",()=>{this.playerName=e.value.trim().slice(0,16)||"ACE PILOT",localStorage.setItem("ts_name",this.playerName)});for(const c of document.querySelectorAll("[data-home-diff]"))c.addEventListener("click",()=>{this.sound.unlock(),this.setDifficulty(c.dataset.homeDiff||"chill")});document.getElementById("btn-dismiss-rotate").addEventListener("click",()=>{this.portraitDismissed=!0,this.rotateBanner.hidden=!0}),document.getElementById("btn-play-1v1").addEventListener("click",()=>{this.sound.unlock(),this.startLocalMatch("1v1")}),document.getElementById("btn-play-2v2").addEventListener("click",()=>{this.sound.unlock(),this.startLocalMatch("2v2")}),document.getElementById("btn-play-freeplay").addEventListener("click",()=>{this.sound.unlock(),this.startLocalMatch("freeplay")}),document.getElementById("btn-open-garage").addEventListener("click",()=>{this.sound.unlock(),this.garageDialog.showModal()}),document.getElementById("btn-open-settings").addEventListener("click",()=>{this.sound.unlock(),this.settingsDialog.showModal()}),document.getElementById("btn-play-online").addEventListener("click",()=>{this.sound.unlock(),this.lobbyDialog.showModal(),this.refreshServerStatus()}),document.getElementById("btn-hud-menu").addEventListener("click",()=>this.returnToHome()),document.getElementById("btn-pm-menu").addEventListener("click",()=>this.returnToHome()),document.getElementById("btn-rematch").addEventListener("click",()=>{this.postmatchCard.hidden=!0,this.appMode==="online"?this.net.rematch():this.matchState&&this.startLocalMatch(this.matchState.mode)}),document.getElementById("btn-hud-reset").addEventListener("click",()=>{this.appMode==="local"&&this.matchState&&Rr(this.matchState)});const t=document.getElementById("btn-hud-audio");t.addEventListener("click",()=>{const c=this.sound.toggleMute();t.textContent=c?"🔇":"🔊"}),document.getElementById("btn-quick-chat-toggle").addEventListener("click",()=>{this.quickChatBar.hidden=!this.quickChatBar.hidden});const n=document.getElementById("range-music");n.addEventListener("input",()=>this.sound.setMusicVolume(Number(n.value)/100));const i=document.getElementById("range-sfx");i.addEventListener("input",()=>this.sound.setSfxVolume(Number(i.value)/100));for(const c of document.querySelectorAll("[data-gfx]"))c.addEventListener("click",()=>{document.querySelectorAll("[data-gfx]").forEach(u=>u.classList.remove("active")),c.classList.add("active"),this.renderer.setQuality(c.dataset.gfx==="balanced"?"balanced":"ultra")});const s=document.getElementById("toggle-fast-aerial");s.addEventListener("change",()=>{document.getElementById("btn-air-jump-boost").hidden=!s.checked});const o=document.getElementById("toggle-air-roll");o?.addEventListener("change",()=>{const c=document.getElementById("btn-air-roll");c&&(c.hidden=!o.checked)});const l=document.getElementById("server-url-input");l.value=this.net.getServerUrl();const a=()=>{this.net.setServerUrl(l.value),localStorage.setItem("ts_server_url",this.net.getServerUrl()),this.refreshServerStatus()};document.getElementById("btn-refresh-rooms").addEventListener("click",a),document.getElementById("btn-reload-list").addEventListener("click",()=>void this.refreshServerStatus()),document.getElementById("btn-quickmatch-1v1").addEventListener("click",()=>void this.joinQuickMatch("1v1")),document.getElementById("btn-quickmatch-2v2").addEventListener("click",()=>void this.joinQuickMatch("2v2")),document.getElementById("btn-create-room").addEventListener("click",async()=>{try{const c=await this.net.createRoom({name:`${this.playerName}'s Arena`,mode:"1v1",isPublic:!0,fillBots:!0});this.net.connectRoom(c.code,this.playerName,this.cosmetics,c.mode)}catch{this.setServerStatus("Server unreachable — enter a hosted server URL or play offline modes.",!0)}}),document.getElementById("btn-join-code").addEventListener("click",()=>{const u=document.getElementById("room-code-input").value.trim().toUpperCase();u.length>=2&&this.net.connectRoom(u,this.playerName,this.cosmetics,"1v1")}),document.getElementById("btn-leave-room").addEventListener("click",()=>{this.net.disconnect(),this.showLobbyBrowserView(),this.refreshServerStatus()}),document.getElementById("btn-join-blue").addEventListener("click",()=>this.net.setTeam("blue")),document.getElementById("btn-join-orange").addEventListener("click",()=>this.net.setTeam("orange")),document.getElementById("btn-toggle-mode").addEventListener("click",()=>{this.net.setConfig({mode:this.onlineRoomMode==="1v1"?"2v2":"1v1"})}),document.getElementById("btn-toggle-bots").addEventListener("click",()=>{this.net.setConfig({fillBots:!this.onlineFillBots})}),document.getElementById("btn-lobby-ready").addEventListener("click",()=>{this.onlineReady=!this.onlineReady,this.net.setReady(this.onlineReady),document.getElementById("btn-lobby-ready").textContent=this.onlineReady?"✓ READY":"READY UP"}),document.getElementById("btn-lobby-start").addEventListener("click",()=>this.net.startMatch())}renderGarageUi(){const e=document.getElementById("garage-car-grid");e.innerHTML="";for(const o of vr){const l=document.createElement("button");l.type="button",l.className=`car-card ${this.cosmetics.modelId===o.id?"active":""}`,l.innerHTML=`
        <span class="car-badge">${o.badge}</span>
        <strong>${o.name}</strong>
        <small>${o.desc}</small>
      `,l.addEventListener("click",()=>{this.cosmetics.modelId=o.id,this.saveCosmetics(),this.renderGarageUi()}),e.appendChild(l)}const t=document.getElementById("garage-wrap-row");t.innerHTML="";for(const o of Yr){const l=document.createElement("button");l.type="button",l.className=`seg-btn ${(this.cosmetics.wrapId??"67lord")===o.id?"active":""}`,l.textContent=o.name,l.title=o.sponsor,l.addEventListener("click",()=>{this.cosmetics.wrapId=o.id,this.saveCosmetics(),this.renderGarageUi()}),t.appendChild(l)}const n=document.getElementById("garage-paint-row");n.innerHTML="";for(const o of Jh){const l=document.createElement("button");l.type="button",l.className=`swatch-btn ${this.cosmetics.paintHex.toLowerCase()===o.hex.toLowerCase()?"active":""}`,l.style.background=o.hex,l.setAttribute("aria-label",o.name),l.title=o.name,l.addEventListener("click",()=>{this.cosmetics.paintHex=o.hex,this.saveCosmetics(),this.renderGarageUi()}),n.appendChild(l)}const i=document.getElementById("garage-boost-row");i.innerHTML="";for(const o of Zh){const l=document.createElement("button");l.type="button",l.className=`swatch-btn ${this.cosmetics.boostColor.toLowerCase()===o.hex.toLowerCase()?"active":""}`,l.style.background=o.hex,l.setAttribute("aria-label",o.name),l.title=o.name,l.addEventListener("click",()=>{this.cosmetics.boostColor=o.hex,this.saveCosmetics(),this.renderGarageUi()}),i.appendChild(l)}const s=document.getElementById("garage-explosion-row");if(s){s.innerHTML="";const o=this.cosmetics.explosionStyle||"cyber67";for(const l of $h){const a=document.createElement("button");a.type="button",a.className=`seg-btn ${o===l.id?"active":""}`,a.textContent=l.name,a.title=l.desc,a.addEventListener("click",()=>{this.cosmetics.explosionStyle=l.id,this.saveCosmetics(),this.renderGarageUi(),this.renderer.previewGoalExplosion(l.id)}),s.appendChild(a)}}for(const o of document.querySelectorAll("[data-diff]"))o.classList.toggle("active",o.dataset.diff===this.botDifficulty),o.onclick=()=>this.setDifficulty(o.dataset.diff||"chill")}renderQuickChats(){this.quickChatBar.innerHTML="";for(const e of Qh){const t=document.createElement("button");t.type="button",t.className="qc-btn",t.textContent=e,t.addEventListener("click",()=>{this.quickChatBar.hidden=!0,this.appMode==="online"?this.net.sendQuickChat(e):this.pushChatToast(this.playerName,e,"blue")}),this.quickChatBar.appendChild(t)}}setServerStatus(e,t=!1){const n=document.getElementById("server-status");n.textContent=e,n.className=`server-status ${t?"err":"ok"}`}async refreshServerStatus(){const e=await this.net.checkHealth();if(!e.ok){this.setServerStatus("Offline — enter a live server URL above or play Solo / 2v2 / Freeplay.",!0),document.getElementById("public-room-list").innerHTML='<div class="room-item-meta">No server connected.</div>';return}this.setServerStatus(`Online • ${e.rooms??0} active rooms`);try{const t=await this.net.listRooms();this.renderPublicRoomList(t)}catch{document.getElementById("public-room-list").innerHTML=""}}renderPublicRoomList(e){const t=document.getElementById("public-room-list");if(t.innerHTML="",e.length===0){t.innerHTML='<div class="room-item-meta">No open rooms yet — hit Quick Match or Create Room!</div>';return}for(const n of e){const i=document.createElement("div");i.className="room-item";const s=document.createElement("div"),o=document.createElement("strong");o.textContent=n.name;const l=document.createElement("span");l.className="car-badge",l.textContent=n.code;const a=document.createElement("div");a.className="room-item-meta",a.textContent=`${n.mode.toUpperCase()} • ${n.players}/${n.maxPlayers} players • ${n.phase}`,s.append(o," ",l,a),i.appendChild(s);const c=document.createElement("button");c.type="button",c.className="btn btn-primary",c.textContent="Join",c.addEventListener("click",()=>{this.net.connectRoom(n.code,this.playerName,this.cosmetics,n.mode)}),i.appendChild(c),t.appendChild(i)}}async joinQuickMatch(e){try{const t=await this.net.quickMatch(e);this.net.connectRoom(t.code,this.playerName,this.cosmetics,t.mode)}catch{this.setServerStatus("Server unreachable — enter a hosted server URL.",!0)}}showActiveLobbyView(e){document.getElementById("lobby-browser-view").hidden=!0,document.getElementById("lobby-room-view").hidden=!1,document.getElementById("active-room-code").textContent=e,this.renderActiveLobbyPlayers()}showLobbyBrowserView(){document.getElementById("lobby-browser-view").hidden=!1,document.getElementById("lobby-room-view").hidden=!0}renderActiveLobbyPlayers(){const e=document.getElementById("lobby-blue-list"),t=document.getElementById("lobby-orange-list");e.innerHTML="",t.innerHTML="";for(const i of this.onlineLobbyPlayers){const s=document.createElement("li"),o=document.createElement("span");o.textContent=`${i.name}${i.isHost?" ★":""}`;const l=document.createElement("span");l.textContent=i.ready?"✓ READY":"...",s.append(o,l),i.team==="blue"?e.appendChild(s):t.appendChild(s)}document.getElementById("btn-toggle-mode").textContent=this.onlineRoomMode.toUpperCase();const n=document.getElementById("btn-toggle-bots");n.textContent=`Bots: ${this.onlineFillBots?"ON":"OFF"}`,n.classList.toggle("active",this.onlineFillBots)}enterOnlineMatch(e){this.lobbyDialog.close(),this.appMode="online",this.matchState=e,this.homeOverlay.hidden=!0,this.hudOverlay.hidden=!1,this.postmatchCard.hidden=!0,document.getElementById("btn-hud-reset").hidden=!0,this.renderer.setMode("match"),this.sound.setMood("arena")}startLocalMatch(e){this.net.disconnect(),this.appMode="local",this.localPlayerId="local-p1";const t=tu(e),n=is("local-p1",this.playerName,"blue",0,!1,{...this.cosmetics});t.cars.push(n),e==="1v1"?t.cars.push(is("bot-o1",Fs[0],"orange",0,!0,Ui("orange","mega-hummer","lavatrice"),this.botDifficulty)):e==="2v2"&&(t.cars.push(is("bot-b2",Fs[2],"blue",1,!0,Ui("blue","hex-crawler","cyber-67"),this.botDifficulty)),t.cars.push(is("bot-o1",Fs[1],"orange",0,!0,Ui("orange","mega-hummer","fridge-war"),this.botDifficulty)),t.cars.push(is("bot-o2",Fs[3],"orange",1,!0,Ui("orange","hyper-viper","banana-thief"),this.botDifficulty))),Rr(t),this.matchState=t,this.accumulator=0,this.homeOverlay.hidden=!0,this.hudOverlay.hidden=!1,this.postmatchCard.hidden=!0,this.pingEl.hidden=!0,document.getElementById("btn-hud-reset").hidden=e!=="freeplay",this.renderer.setMode("match"),this.sound.setMood("arena"),e!=="freeplay"?this.showBanner("KICKOFF","3",`${e.toUpperCase()} • ${Xc[this.botDifficulty].toUpperCase()}`,950):this.showBanner("FREEPLAY","GO!","Hold BOOST to Fly • Practice Aerials & Flip Resets",1600)}returnToHome(){this.net.disconnect(),this.appMode="home",this.matchState=null,this.homeOverlay.hidden=!1,this.hudOverlay.hidden=!0,this.postmatchCard.hidden=!0,this.centerBanner.hidden=!0,this.sound.setBoostActive(!1),this.sound.setMood("menu"),this.renderer.setMode("showcase",this.cosmetics)}handleGameEvents(e){this.sound.playEvents(e),this.renderer.handleEvents(e);for(const t of e)if(t.type==="countdown"&&t.value)this.showBanner("GET READY",String(t.value),"",850);else if(t.type==="kickoff")this.showBanner("","GO!","",700);else if(t.type==="flip_reset"&&t.playerId===this.localPlayerId)this.showBanner("AIR MECHANIC","FLIP RESET!","+35 BOOST",900);else if(t.type==="callout"&&t.callout){const n=t.playerName?t.playerName.toUpperCase():"NICE PLAY",i=t.callout==="EPIC SAVE"?"+75 PTS":t.callout==="SAVE"?"+50 PTS":"+20 PTS";this.showBanner(n,`${t.callout}!`,i,1050)}else if(t.type==="demo")this.showBanner("SUPERSONIC DEMOLITION","BOOM!",`${t.playerName||"PILOT"} ✕ ${t.victimName||"RIVAL"}`,1350);else if(t.type==="hit"&&t.playerId===this.localPlayerId&&t.shotType&&t.shotType!=="normal"){const n=t.shotType==="gold"?"GOLD SHOT!":t.shotType==="purple"?"PURPLE SHOT!":"POWER SHOT!";this.showBanner("",n,"",700)}else if(t.type==="goal"){const n=t.team==="blue"?"BLUE SCORES!":"ORANGE SCORES!",i=t.callout==="LONG GOAL"?" • LONG GOAL!":"";this.showBanner(n,`${t.playerName||"GOAL!"}`,`${t.power??80} KM/H${i}`,1600)}else t.type==="overtime"?this.showBanner("SUDDEN DEATH","OVERTIME!","NEXT GOAL WINS",2200):t.type==="match_end"&&this.showPostMatch()}showBanner(e,t,n,i){this.bannerKicker.textContent=e,this.bannerMain.textContent=t,this.bannerSub.textContent=n,this.bannerSub.hidden=!n,this.centerBanner.hidden=!1,this.bannerTimeout&&clearTimeout(this.bannerTimeout),this.bannerTimeout=setTimeout(()=>{this.centerBanner.hidden=!0},i)}showPostMatch(){if(!this.matchState)return;const t=this.matchState.cars.find(l=>l.id===this.localPlayerId)?.team??"blue",n=t==="blue"&&this.matchState.scoreBlue>this.matchState.scoreOrange||t==="orange"&&this.matchState.scoreOrange>this.matchState.scoreBlue,i=document.getElementById("pm-result");i.textContent=n?"🏆 VICTORY!":"DEFEAT",i.style.color=n?"#00f0ff":"#ff6a00",document.getElementById("pm-score").textContent=`${this.matchState.scoreBlue} — ${this.matchState.scoreOrange}`;const s=document.getElementById("pm-stats");s.innerHTML="";const o=[...this.matchState.cars].sort((l,a)=>a.score-l.score);for(const l of o){const a=document.createElement("div");a.className="pm-stat-row";const c=document.createElement("span");c.textContent=`${l.name} (${l.team.toUpperCase()})`;const u=document.createElement("span");u.textContent=`${l.goals}G • ${l.shots}S • ${l.score} PTS`,a.append(c,u),s.appendChild(a)}this.sound.setBoostActive(!1),this.postmatchCard.hidden=!1}pushChatToast(e,t,n){const i=document.createElement("div");i.className=`chat-msg ${n}`,i.textContent=`${e}: ${t}`,this.chatFeed.appendChild(i),setTimeout(()=>i.remove(),4e3)}updateOrientationHint(){const e=window.matchMedia("(pointer: coarse)").matches,t=window.innerHeight>window.innerWidth*1.05;this.rotateBanner.hidden=!(e&&t&&!this.portraitDismissed)}updateHud(){if(!this.matchState)return;this.matchState.scoreBlue!==this.lastHudBlue&&(this.lastHudBlue=this.matchState.scoreBlue,this.scoreBlueEl.textContent=String(this.matchState.scoreBlue)),this.matchState.scoreOrange!==this.lastHudOrange&&(this.lastHudOrange=this.matchState.scoreOrange,this.scoreOrangeEl.textContent=String(this.matchState.scoreOrange));let e="∞",t="FREEPLAY",n=!1;if(this.matchState.mode!=="freeplay"){const o=Math.max(0,Math.ceil(this.matchState.timeRemaining)),l=Math.floor(o/60),a=o%60;n=this.matchState.isOvertime,e=`${n?"+":""}${l}:${a.toString().padStart(2,"0")}`,t=n?"OVERTIME":this.matchState.mode.toUpperCase()}e!==this.lastHudTimer&&(this.lastHudTimer=e,this.timerEl.textContent=e),n!==this.lastHudOt&&(this.lastHudOt=n,this.timerEl.classList.toggle("overtime",n)),t!==this.lastHudSub&&(this.lastHudSub=t,this.timerSubEl.textContent=t);const i=this.matchState.cars.find(o=>o.id===this.localPlayerId)??this.matchState.cars[0];if(i){const o=Math.round(i.boost);o!==this.lastHudBoost&&(this.lastHudBoost=o,this.boostValEl.textContent=String(o),this.boostFillEl.style.transform=`scaleX(${(i.boost/100).toFixed(3)})`),i.hasFlip!==this.lastHudFlip&&(this.lastHudFlip=i.hasFlip,this.flipPillEl.classList.toggle("ready",i.hasFlip),this.flipPillEl.textContent=i.hasFlip?"FLIP READY":"NO FLIP");const l=Math.min(1,Math.hypot(i.vx,i.vy)/fe.MAX_SPEED);this.sound.setBoostActive(i.isBoosting&&this.matchState.phase==="playing",l)}const s=this.renderer.isInReplay();s.active!==this.lastReplayActive&&(this.lastReplayActive=s.active,this.replayBadgeEl.hidden=!s.active,s.active&&(this.replayScorerEl.textContent=s.scorer?`• ${s.scorer}`:""))}loop=e=>{const t=Math.min(.05,(e-this.lastFrameMs)/1e3);if(this.lastFrameMs=e,this.appMode==="local"&&this.matchState){const n=this.controls.sample();let i=n.jumpPressed;for(this.accumulator+=t;this.accumulator>=fe.FIXED_DT;){this.accumulator-=fe.FIXED_DT;const s={"local-p1":{...n,jumpPressed:i}};i=!1;for(const l of this.matchState.cars)l.isBot&&(s[l.id]=iu(this.matchState,l));const o=nu(this.matchState,s,fe.FIXED_DT);o.length>0&&this.handleGameEvents(o)}this.updateHud()}else if(this.appMode==="online"&&this.matchState){const n=this.controls.sample();if(this.onlineInputTimer+=t,(n.jumpPressed||this.onlineInputTimer>=1/60)&&(this.onlineInputTimer=0,this.net.sendInput(n)),this.matchState.phase==="playing"){const i=Math.min(t,.016);this.matchState.ball.x+=this.matchState.ball.vx*i,this.matchState.ball.y=Math.max(fe.BALL_RADIUS,this.matchState.ball.y+this.matchState.ball.vy*i)}this.updateHud()}this.renderer.render(t,this.matchState,this.localPlayerId),requestAnimationFrame(this.loop)}}new wv;
