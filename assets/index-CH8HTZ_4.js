(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const Ts=3200,As=2400,mt=32,Cd=220,Pd=2800,zt={tanker:{kind:"tanker",faction:"survivors",name:"Oil Tanker",tab:"vehicles",cost:420,hp:200,speed:74,damage:0,range:0,cooldown:1,sight:140,radius:14,buildTime:8,tech:1,armor:"light",weapon:"none",producer:"power",splash:0,vsInf:1,vsArmor:1,harvest:!0,turret:!1},rifleman:{kind:"rifleman",faction:"survivors",name:"Rifleman",tab:"infantry",cost:80,hp:52,speed:58,damage:8,range:118,cooldown:.55,sight:170,radius:8,buildTime:3.2,tech:1,armor:"infantry",weapon:"bullet",producer:"barracks",splash:0,vsInf:1.15,vsArmor:.45,harvest:!1,turret:!1},flamer:{kind:"flamer",faction:"survivors",name:"Flamer",tab:"infantry",cost:150,hp:74,speed:52,damage:16,range:62,cooldown:.28,sight:150,radius:8,buildTime:4.5,tech:2,armor:"infantry",weapon:"flame",producer:"barracks",splash:18,vsInf:1.4,vsArmor:.7,harvest:!1,turret:!1},sniper:{kind:"sniper",faction:"survivors",name:"Sniper",tab:"infantry",cost:170,hp:40,speed:50,damage:30,range:210,cooldown:1.35,sight:230,radius:8,buildTime:5,tech:2,armor:"infantry",weapon:"sniper",producer:"barracks",splash:0,vsInf:1.8,vsArmor:.35,harvest:!1,turret:!1},dirtbike:{kind:"dirtbike",faction:"survivors",name:"Dirt Bike",tab:"vehicles",cost:130,hp:64,speed:148,damage:7,range:96,cooldown:.4,sight:210,radius:10,buildTime:4,tech:1,armor:"light",weapon:"mg",producer:"machineshop",splash:0,vsInf:1.2,vsArmor:.4,harvest:!1,turret:!1},atv:{kind:"atv",faction:"survivors",name:"ATV",tab:"vehicles",cost:240,hp:130,speed:102,damage:11,range:124,cooldown:.32,sight:180,radius:12,buildTime:6,tech:2,armor:"light",weapon:"mg",producer:"machineshop",splash:0,vsInf:1.25,vsArmor:.55,harvest:!1,turret:!0},anaconda:{kind:"anaconda",faction:"survivors",name:"Anaconda Tank",tab:"vehicles",cost:480,hp:300,speed:64,damage:34,range:156,cooldown:1.15,sight:190,radius:16,buildTime:9,tech:2,armor:"heavy",weapon:"shell",producer:"machineshop",splash:22,vsInf:.85,vsArmor:1.25,harvest:!1,turret:!0},juggernaut:{kind:"juggernaut",faction:"survivors",name:"Juggernaut",tab:"vehicles",cost:980,hp:580,speed:42,damage:52,range:178,cooldown:1.45,sight:200,radius:20,buildTime:14,tech:3,armor:"heavy",weapon:"shell",producer:"machineshop",splash:36,vsInf:1,vsArmor:1.35,harvest:!1,turret:!0},mutant_tanker:{kind:"mutant_tanker",faction:"evolved",name:"Mutant Tanker",tab:"vehicles",cost:420,hp:210,speed:72,damage:0,range:0,cooldown:1,sight:140,radius:14,buildTime:8,tech:1,armor:"light",weapon:"none",producer:"windpower",splash:0,vsInf:1,vsArmor:1,harvest:!0,turret:!1},berserker:{kind:"berserker",faction:"evolved",name:"Berserker",tab:"infantry",cost:75,hp:58,speed:74,damage:11,range:42,cooldown:.42,sight:160,radius:8,buildTime:3,tech:1,armor:"infantry",weapon:"melee",producer:"mutantpit",splash:0,vsInf:1.3,vsArmor:.55,harvest:!1,turret:!1},shotgunner:{kind:"shotgunner",faction:"evolved",name:"Shotgunner",tab:"infantry",cost:115,hp:68,speed:54,damage:18,range:78,cooldown:.85,sight:160,radius:8,buildTime:4,tech:1,armor:"infantry",weapon:"bullet",producer:"mutantpit",splash:10,vsInf:1.45,vsArmor:.4,harvest:!1,turret:!1},rioter:{kind:"rioter",faction:"evolved",name:"Rioter",tab:"infantry",cost:155,hp:78,speed:50,damage:15,range:64,cooldown:.3,sight:150,radius:8,buildTime:4.6,tech:2,armor:"infantry",weapon:"flame",producer:"mutantpit",splash:16,vsInf:1.35,vsArmor:.75,harvest:!1,turret:!1},scorpion:{kind:"scorpion",faction:"evolved",name:"Giant Scorpion",tab:"vehicles",cost:300,hp:220,speed:98,damage:22,range:36,cooldown:.7,sight:180,radius:15,buildTime:7,tech:2,armor:"heavy",weapon:"melee",producer:"beast",splash:0,vsInf:1.2,vsArmor:1.05,harvest:!1,turret:!1},beetle:{kind:"beetle",faction:"evolved",name:"War Beetle",tab:"vehicles",cost:430,hp:250,speed:56,damage:28,range:168,cooldown:1.25,sight:190,radius:16,buildTime:9,tech:2,armor:"heavy",weapon:"acid",producer:"beast",splash:26,vsInf:1.1,vsArmor:1.1,harvest:!1,turret:!0},mastodon:{kind:"mastodon",faction:"evolved",name:"Mastodon",tab:"vehicles",cost:1020,hp:640,speed:40,damage:46,range:170,cooldown:1.2,sight:200,radius:22,buildTime:15,tech:3,armor:"heavy",weapon:"shell",producer:"beast",splash:30,vsInf:1.05,vsArmor:1.3,harvest:!1,turret:!0}},Pt={outpost:{kind:"outpost",faction:"survivors",name:"Outpost",tab:"buildings",cost:1500,hp:1400,sight:240,tw:3,th:3,buildTime:16,tech:1,weapon:"none",damage:0,range:0,cooldown:1,splash:0,produces:[],dropoff:!0,hq:!0,lab:!1},power:{kind:"power",faction:"survivors",name:"Power Station",tab:"buildings",cost:700,hp:700,sight:180,tw:3,th:2,buildTime:10,tech:1,weapon:"none",damage:0,range:0,cooldown:1,splash:0,produces:["tanker"],dropoff:!0,hq:!1,lab:!1},barracks:{kind:"barracks",faction:"survivors",name:"Barracks",tab:"buildings",cost:400,hp:620,sight:170,tw:2,th:2,buildTime:8,tech:1,weapon:"none",damage:0,range:0,cooldown:1,splash:0,produces:["rifleman","flamer","sniper"],dropoff:!1,hq:!1,lab:!1},machineshop:{kind:"machineshop",faction:"survivors",name:"Machine Shop",tab:"buildings",cost:800,hp:820,sight:170,tw:3,th:3,buildTime:12,tech:1,weapon:"none",damage:0,range:0,cooldown:1,splash:0,produces:["dirtbike","atv","anaconda","juggernaut"],dropoff:!1,hq:!1,lab:!1},lab:{kind:"lab",faction:"survivors",name:"Research Lab",tab:"buildings",cost:900,hp:560,sight:170,tw:2,th:2,buildTime:12,tech:1,weapon:"none",damage:0,range:0,cooldown:1,splash:0,produces:[],dropoff:!1,hq:!1,lab:!0},derrick:{kind:"derrick",faction:"survivors",name:"Oil Derrick",tab:"buildings",cost:500,hp:480,sight:150,tw:2,th:2,buildTime:7,tech:1,weapon:"none",damage:0,range:0,cooldown:1,splash:0,produces:[],dropoff:!1,hq:!1,lab:!1},mgtower:{kind:"mgtower",faction:"survivors",name:"MG Tower",tab:"defenses",cost:350,hp:420,sight:200,tw:1,th:1,buildTime:6,tech:1,weapon:"mg",damage:9,range:150,cooldown:.28,splash:0,produces:[],dropoff:!1,hq:!1,lab:!1},cannontower:{kind:"cannontower",faction:"survivors",name:"Cannon Tower",tab:"defenses",cost:650,hp:560,sight:210,tw:2,th:2,buildTime:9,tech:2,weapon:"shell",damage:36,range:190,cooldown:1.3,splash:24,produces:[],dropoff:!1,hq:!1,lab:!1},clanhall:{kind:"clanhall",faction:"evolved",name:"Clan Hall",tab:"buildings",cost:1500,hp:1450,sight:240,tw:3,th:3,buildTime:16,tech:1,weapon:"none",damage:0,range:0,cooldown:1,splash:0,produces:[],dropoff:!0,hq:!0,lab:!1},windpower:{kind:"windpower",faction:"evolved",name:"Wind Power",tab:"buildings",cost:700,hp:680,sight:180,tw:3,th:2,buildTime:10,tech:1,weapon:"none",damage:0,range:0,cooldown:1,splash:0,produces:["mutant_tanker"],dropoff:!0,hq:!1,lab:!1},mutantpit:{kind:"mutantpit",faction:"evolved",name:"Mutant Pit",tab:"buildings",cost:400,hp:640,sight:170,tw:2,th:2,buildTime:8,tech:1,weapon:"none",damage:0,range:0,cooldown:1,splash:0,produces:["berserker","shotgunner","rioter"],dropoff:!1,hq:!1,lab:!1},beast:{kind:"beast",faction:"evolved",name:"Beast Enclosure",tab:"buildings",cost:800,hp:840,sight:170,tw:3,th:3,buildTime:12,tech:1,weapon:"none",damage:0,range:0,cooldown:1,splash:0,produces:["scorpion","beetle","mastodon"],dropoff:!1,hq:!1,lab:!1},alchemy:{kind:"alchemy",faction:"evolved",name:"Alchemy Tent",tab:"buildings",cost:900,hp:540,sight:170,tw:2,th:2,buildTime:12,tech:1,weapon:"none",damage:0,range:0,cooldown:1,splash:0,produces:[],dropoff:!1,hq:!1,lab:!0},spiketurret:{kind:"spiketurret",faction:"evolved",name:"Spike Turret",tab:"defenses",cost:350,hp:440,sight:200,tw:1,th:1,buildTime:6,tech:1,weapon:"mg",damage:10,range:145,cooldown:.3,splash:0,produces:[],dropoff:!1,hq:!1,lab:!1},acidmortar:{kind:"acidmortar",faction:"evolved",name:"Acid Mortar",tab:"defenses",cost:650,hp:540,sight:210,tw:2,th:2,buildTime:9,tech:2,weapon:"acid",damage:32,range:200,cooldown:1.4,splash:28,produces:[],dropoff:!1,hq:!1,lab:!1}};function Ld(s){return Object.values(zt).filter(t=>t.faction===s)}function Id(s){return Object.values(Pt).filter(t=>t.faction===s||t.kind==="derrick")}function Dd(s){return s==="survivors"?"outpost":"clanhall"}function Pr(s){return s==="survivors"?"power":"windpower"}function Lr(s){return s==="survivors"?"tanker":"mutant_tanker"}function ch(s){return s==="survivors"?"barracks":"mutantpit"}function Nd(s){return s==="survivors"?"machineshop":"beast"}function Ud(s){return s==="survivors"?"lab":"alchemy"}function hh(s){return s==="survivors"?"mgtower":"spiketurret"}function Fd(s){return s==="survivors"?"cannontower":"acidmortar"}function Od(s){return s==="survivors"?"rifleman":"berserker"}function Bd(s){return s==="survivors"?"dirtbike":"berserker"}function Qe(s,t,e){return Math.max(t,Math.min(e,s))}function pa(s,t,e){return s+(t-s)*e}function Ie(s,t,e,n){const i=s-e,r=t-n;return Math.hypot(i,r)}function Xn(s,t,e,n){const i=s-e,r=t-n;return i*i+r*r}function Bl(s,t,e,n){return Math.atan2(n-t,e-s)}function kd(s,t){let e=t-s;for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;return e}function ma(s,t,e){const n=kd(s,t);return Math.abs(n)<=e?t:s+Math.sign(n)*e}class zd{s;constructor(t){this.s=t>>>0||1}next(){return this.s=Math.imul(this.s,1664525)+1013904223>>>0,this.s/4294967296}range(t,e){return t+(e-t)*this.next()}int(t,e){return Math.floor(this.range(t,e+1))}pick(t){return t[Math.floor(this.next()*t.length)]}}function mn(s,t){const e=Math.sin(s*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function Gd(s,t){const e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n,a=i*i*(3-2*i),o=r*r*(3-2*r),l=mn(e,n),c=mn(e+1,n),h=mn(e,n+1),d=mn(e+1,n+1);return pa(pa(l,c,a),pa(h,d,a),o)}function fe(s,t){let e=0,n=.5,i=1;for(let r=0;r<5;r++)e+=Gd(s*i,t*i)*n,n*=.5,i*=2;return e}class Hd{thinkT=0;waveT=18;expandT=4;game;constructor(t){this.game=t}update(t){const e=this.game;if(e.paused||e.winner!==null||(this.thinkT-=t,this.waveT-=t,this.expandT-=t,this.thinkT>0))return;const n=e.enemy.difficulty;this.thinkT=n==="brutal"?.45:n==="normal"?.7:1.05,this.economy(),this.tech(),this.army(),this.defend(),this.waveT<=0&&this.attackWave()}pace(t){return t==="easy"?{tankerCap:2,armyCap:10,wave:8}:t==="brutal"?{tankerCap:4,armyCap:28,wave:16}:{tankerCap:3,armyCap:18,wave:12}}economy(){const t=this.game,e=t.enemy,n=t.buildings.filter(f=>!f.dead&&f.team===1&&f.kind==="derrick"),i=t.units.filter(f=>!f.dead&&f.team===1&&zt[f.kind].harvest),r=t.buildings.filter(f=>!f.dead&&f.team===1&&Pt[f.kind].produces.includes(Lr(e.faction))),a=this.pace(e.difficulty).tankerCap,o=this.techReserve();this.expandT<=0&&n.length<(e.difficulty==="easy"?2:4)&&(!e.buildKind&&!e.readyBuilding&&e.credits>=Pt.derrick.cost+Math.min(o,200)&&t.startBuilding(1,"derrick"),this.expandT=e.difficulty==="brutal"?10:14);const l=Math.min(a,Math.max(1,n.length+(n.length>0?1:0)));i.length<l&&r[0]&&r[0].queue.length<2&&e.credits>=zt[Lr(e.faction)].cost+(i.length===0?0:Math.min(o,250))&&t.train(r[0].id,Lr(e.faction)),!t.buildings.some(f=>!f.dead&&f.team===1&&f.kind===Pr(e.faction))&&!e.buildKind&&!e.readyBuilding&&e.credits>=Pt[Pr(e.faction)].cost&&t.startBuilding(1,Pr(e.faction));const h=ch(e.faction),d=Nd(e.faction),u=Ud(e.faction);!t.buildings.some(f=>!f.dead&&f.team===1&&f.kind===h)&&e.credits>=Pt[h].cost&&!e.buildKind&&!e.readyBuilding&&t.startBuilding(1,h),t.time>18&&!t.buildings.some(f=>!f.dead&&f.team===1&&f.kind===d)&&e.credits>=Pt[d].cost&&!e.buildKind&&!e.readyBuilding&&t.startBuilding(1,d),t.time>28&&!t.buildings.some(f=>!f.dead&&f.team===1&&Pt[f.kind].lab)&&e.credits>=Pt[u].cost&&!e.buildKind&&!e.readyBuilding&&t.startBuilding(1,u)}tech(){const t=this.game;t.enemy.tech<3&&t.upgradeTech(1)}techReserve(){const t=this.game;return t.buildings.some(n=>!n.dead&&n.team===1&&Pt[n.kind].lab&&n.construct>=1)?t.enemy.tech===1?700:t.enemy.tech===2?1200:200:t.time>20?900:200}army(){const t=this.game,e=t.enemy,n=this.pace(e.difficulty).armyCap;if(t.units.filter(o=>!o.dead&&o.team===1&&!zt[o.kind].harvest).length>=n)return;const r=this.techReserve(),a=t.buildings.filter(o=>!o.dead&&o.team===1&&o.construct>=1&&Pt[o.kind].produces.length);for(const o of a){if(o.queue.length>=3)continue;const l=Pt[o.kind].produces.filter(h=>{const d=zt[h];return!d.harvest&&d.tech<=e.tech&&e.credits>=d.cost+r});if(!l.length)continue;const c=Vd(l,e.tech,t.time,e.difficulty);t.train(o.id,c)}}defend(){const t=this.game,e=t.enemy,n=t.buildings.filter(l=>!l.dead&&l.team===1&&Pt[l.kind].weapon!=="none"),i=t.buildings.some(l=>!l.dead&&l.team===1&&Pt[l.kind].lab),r=i?e.difficulty==="brutal"?5:e.difficulty==="normal"?3:2:2;if(n.length>=r||e.buildKind||e.readyBuilding)return;const a=e.tech>=2&&n.length>=2?Fd(e.faction):hh(e.faction),o=i&&e.tech<3?this.techReserve():i?250:1e3;e.credits>=Pt[a].cost+o&&t.startBuilding(1,a)}attackWave(){const t=this.game,e=t.enemy,n=this.pace(e.difficulty),i=t.units.filter(l=>!l.dead&&l.team===1&&!zt[l.kind].harvest&&zt[l.kind].weapon!=="none");if(this.waveT=e.difficulty==="brutal"?22:e.difficulty==="easy"?38:28,i.length<n.wave)return;const a=t.buildings.find(l=>!l.dead&&l.team===0&&l.kind==="derrick")??t.buildings.find(l=>!l.dead&&l.team===0&&Pt[l.kind].hq)??t.buildings.find(l=>!l.dead&&l.team===0)??t.units.find(l=>!l.dead&&l.team===0);if(!a)return;const o=i.slice().sort((l,c)=>Xn(l.x,l.y,a.x,a.y)-Xn(c.x,c.y,a.x,a.y)).map(l=>l.id);t.issueMove(o,a.x,a.y,!0)}}function Vd(s,t,e,n){const i=s.filter(r=>zt[r].armor==="heavy");return t>=3&&i.length&&(n==="brutal"||e>180)&&Math.random()<.35||t>=2&&i.length&&Math.random()<.4?i[Math.floor(Math.random()*i.length)]:s[Math.floor(Math.random()*s.length)]}const dh="kknd-audio-settings";function Wd(){try{const s=localStorage.getItem(dh);if(!s)return{musicVol:.55,sfxVol:.8,muted:!1};const t=JSON.parse(s);return{musicVol:kl(t.musicVol??.55),sfxVol:kl(t.sfxVol??.8),muted:!!t.muted}}catch{return{musicVol:.55,sfxVol:.8,muted:!1}}}function kl(s){return Math.max(0,Math.min(1,s))}class Xd{ctx=null;master=null;musicGain=null;sfxGain=null;muted=!1;musicVol=.55;sfxVol=.8;faction="survivors";musicTimer=null;step=0;started=!1;usingMp3=!1;mp3Source=null;voices=0;lastPlay=new Map;lastAlert=0;constructor(){const t=Wd();this.musicVol=t.musicVol,this.sfxVol=t.sfxVol,this.muted=t.muted}save(){const t={musicVol:this.musicVol,sfxVol:this.sfxVol,muted:this.muted};localStorage.setItem(dh,JSON.stringify(t))}ensure(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const t=new AudioContext;this.ctx=t,this.master=t.createGain(),this.sfxGain=t.createGain(),this.musicGain=t.createGain();const e=t.createDynamicsCompressor();e.threshold.value=-14,e.knee.value=16,e.ratio.value=5,e.attack.value=.004,e.release.value=.14,this.sfxGain.connect(e),e.connect(this.master),this.musicGain.connect(this.master),this.master.connect(t.destination),this.apply()}apply(){!this.master||!this.musicGain||!this.sfxGain||(this.master.gain.value=this.muted?0:1,this.musicGain.gain.value=this.musicVol,this.sfxGain.gain.value=this.sfxVol)}startMusic(){this.ensure(),!this.started&&(this.started=!0,this.beginMusic())}stopMusic(){if(this.musicTimer!==null&&(window.clearTimeout(this.musicTimer),this.musicTimer=null),this.mp3Source){try{this.mp3Source.stop()}catch{}this.mp3Source.disconnect(),this.mp3Source=null}this.started=!1,this.usingMp3=!1,this.step=0}async beginMusic(){if(!(!this.ctx||!this.musicGain)){try{const t=await fetch("./audio/kknd_theme.mp3");if(t.ok){const e=await t.arrayBuffer(),n=await this.ctx.decodeAudioData(e.slice(0));if(!this.started||!this.ctx||!this.musicGain)return;const i=this.ctx.createBufferSource();i.buffer=n,i.loop=!0,n.duration>2&&(i.loopStart=.02,i.loopEnd=Math.max(1,n.duration-.02)),i.connect(this.musicGain),i.start(),this.mp3Source=i,this.usingMp3=!0;return}}catch{}this.started&&!this.usingMp3&&this.tickMusic()}}tickMusic(){if(!this.ctx||!this.musicGain||!this.started||this.usingMp3)return;const t=this.ctx.currentTime,e=.24,n=this.step%16;this.drone(t,49,.5,.08),this.drone(t,73.4,.5,.04),this.drone(t+.02,98,.22,.025),n%4===0&&this.kick(t),n%2===1&&this.hat(t,.045),(n===4||n===12)&&this.snare(t),(n===2||n===6||n===10||n===14)&&this.metal(t,140+n*19%110),n===0&&this.bass(t,41.2),n===3&&this.bass(t,46.2),n===8&&this.bass(t,36.7),n===11&&this.bass(t,41.2),(n===7||n===15)&&this.stab(t,n===7?110:98),this.step++,this.musicTimer=window.setTimeout(()=>this.tickMusic(),e*1e3)}envGain(t,e,n){const i=this.ctx.createGain(),r=this.ctx.currentTime;return i.gain.setValueAtTime(1e-4,r),i.gain.exponentialRampToValueAtTime(t,r+.01),i.gain.exponentialRampToValueAtTime(1e-4,r+e),i.connect(n),i}drone(t,e,n,i){const r=this.ctx.createOscillator();r.type="sawtooth",r.frequency.setValueAtTime(e,t);const a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.value=240;const o=this.envGain(i,n,this.musicGain);r.connect(a),a.connect(o),r.start(t),r.stop(t+n)}kick(t){const e=this.ctx.createOscillator();e.type="sine",e.frequency.setValueAtTime(150,t),e.frequency.exponentialRampToValueAtTime(38,t+.2);const n=this.envGain(.28,.22,this.musicGain);e.connect(n),e.start(t),e.stop(t+.24)}snare(t){this.noiseBurst(t,.13,.14,1600,this.musicGain)}hat(t,e){this.noiseBurst(t,.035,e,7e3,this.musicGain)}metal(t,e){const n=this.ctx.createOscillator();n.type="square",n.frequency.setValueAtTime(e,t);const i=this.envGain(.035,.1,this.musicGain);n.connect(i),n.start(t),n.stop(t+.12)}bass(t,e){const n=this.ctx.createOscillator();n.type="sawtooth",n.frequency.setValueAtTime(e,t);const i=this.ctx.createBiquadFilter();i.type="lowpass",i.frequency.setValueAtTime(420,t),i.frequency.exponentialRampToValueAtTime(90,t+.22);const r=this.envGain(.16,.24,this.musicGain);n.connect(i),i.connect(r),n.start(t),n.stop(t+.26)}stab(t,e){const n=this.ctx.createOscillator();n.type="square",n.frequency.setValueAtTime(e,t),n.frequency.exponentialRampToValueAtTime(e*.7,t+.18);const i=this.envGain(.05,.18,this.musicGain);n.connect(i),n.start(t),n.stop(t+.2)}noiseBurst(t,e,n,i,r){const a=this.ctx.createBuffer(1,Math.floor(this.ctx.sampleRate*e),this.ctx.sampleRate),o=a.getChannelData(0);for(let d=0;d<o.length;d++)o[d]=Math.random()*2-1;const l=this.ctx.createBufferSource();l.buffer=a;const c=this.ctx.createBiquadFilter();c.type="bandpass",c.frequency.value=i;const h=this.ctx.createGain();h.gain.setValueAtTime(n,t),h.gain.exponentialRampToValueAtTime(1e-4,t+e),l.connect(c),c.connect(h),h.connect(r),l.start(t),l.stop(t+e)}sfx(t,e=this.faction){if(this.ensure(),!this.ctx||!this.sfxGain||this.muted)return;const n=performance.now(),i=this.throttleMs(t),r=this.lastPlay.get(t)??0;if(n-r<i)return;if(t==="alert"){if(n-this.lastAlert<8e3)return;this.lastAlert=n}if(this.voices>10&&t!=="boom"&&t!=="alert"&&t!=="win"&&t!=="lose")return;this.lastPlay.set(t,n),this.voices++,window.setTimeout(()=>{this.voices=Math.max(0,this.voices-1)},280);const a=this.ctx.currentTime,o=this.sfxGain;t==="shot"?(this.noiseBurst(a,.05,.22,2800,o),this.tone(a,320,.05,.1,"square",o)):t==="mg"?(this.noiseBurst(a,.035,.16,3200,o),this.tone(a,480,.03,.07,"square",o)):t==="sniper"?(this.noiseBurst(a,.08,.28,4200,o),this.tone(a,180,.12,.12,"sawtooth",o),this.tone(a+.02,90,.16,.1,"sine",o)):t==="shell"?(this.tone(a,70,.22,.28,"sawtooth",o),this.tone(a,42,.28,.22,"sine",o),this.noiseBurst(a,.16,.22,700,o)):t==="mastodon"?(this.tone(a,58,.26,.3,"sawtooth",o),this.tone(a+.05,52,.24,.24,"square",o),this.noiseBurst(a,.18,.2,500,o)):t==="boom"?(this.tone(a,48,.42,.38,"sine",o),this.tone(a,72,.28,.18,"sawtooth",o),this.noiseBurst(a,.4,.32,380,o),this.noiseBurst(a+.04,.22,.16,1400,o)):t==="flame"?(this.noiseBurst(a,.16,.18,800,o),this.noiseBurst(a,.12,.1,1600,o)):t==="acid"?(this.noiseBurst(a,.18,.2,1100,o),this.tone(a,220,.14,.08,"triangle",o),this.tone(a+.06,140,.16,.07,"sine",o)):t==="claw"?(this.noiseBurst(a,.06,.2,1800,o),this.tone(a,160,.07,.12,"square",o),this.tone(a+.04,90,.08,.1,"sawtooth",o)):t==="melee"?(this.noiseBurst(a,.05,.14,1200,o),this.tone(a,140,.06,.08,"triangle",o)):t==="click"?(this.tone(a,740,.035,.08,"square",o),this.noiseBurst(a,.03,.08,2400,o)):t==="ack"||t==="order"?e==="evolved"?(this.tone(a,110,.1,.12,"sawtooth",o),this.tone(a+.08,82,.12,.1,"square",o),this.noiseBurst(a,.08,.08,600,o)):(this.noiseBurst(a,.04,.1,1800,o),this.tone(a+.03,t==="order"?520:380,.06,.09,"triangle",o),this.tone(a+.09,t==="order"?680:510,.07,.08,"triangle",o)):t==="build"?(this.tone(a,180,.08,.1,"square",o),this.tone(a+.07,260,.1,.09,"square",o)):t==="ready"?(this.tone(a,440,.08,.1,"triangle",o),this.tone(a+.09,660,.1,.1,"triangle",o),this.tone(a+.18,880,.12,.08,"sine",o)):t==="place"?(this.tone(a,90,.14,.18,"sine",o),this.noiseBurst(a,.1,.14,500,o),this.tone(a+.06,140,.1,.1,"square",o)):t==="cash"?(this.tone(a,880,.05,.08,"triangle",o),this.tone(a+.05,1174,.07,.07,"triangle",o)):t==="alert"?(this.tone(a,620,.14,.14,"square",o),this.tone(a+.16,420,.18,.14,"square",o),this.tone(a+.34,620,.14,.12,"square",o)):t==="win"?(this.tone(a,330,.16,.12,"triangle",o),this.tone(a+.14,440,.16,.12,"triangle",o),this.tone(a+.28,660,.28,.14,"triangle",o)):t==="lose"&&(this.tone(a,220,.2,.12,"sawtooth",o),this.tone(a+.18,165,.28,.12,"sawtooth",o),this.tone(a+.4,110,.36,.1,"sine",o))}throttleMs(t){return t==="mg"?45:t==="shot"||t==="flame"?55:t==="boom"?70:t==="cash"?180:t==="click"?30:40}tone(t,e,n,i,r,a){const o=this.ctx.createOscillator();o.type=r,o.frequency.setValueAtTime(e,t);const l=this.ctx.createGain();l.gain.setValueAtTime(i,t),l.gain.exponentialRampToValueAtTime(1e-4,t+n),o.connect(l),l.connect(a),o.start(t),o.stop(t+n+.02)}}function qd(s,t,e){const n=s.canvas.width,i=s.canvas.height;s.fillStyle="#070605",s.fillRect(0,0,n,i);const r=n/t.map.w,a=i/t.map.h;for(let o=0;o<t.map.rows;o++)for(let l=0;l<t.map.cols;l++){const c=o*t.map.cols+l;if(!t.fogExp[c])s.fillStyle="#000";else{const h=t.map.tiles[c];s.fillStyle=h===3?"#b08a52":h===1?"#4a463e":h===2?"#a78448":h===4?"#1a1008":"#c49a52",t.fogVis[c]||(s.fillStyle=h===3?"#4a3a24":"#4a3820")}s.fillRect(l*mt*r,o*mt*a,mt*r+.5,mt*a+.5)}for(const o of t.map.oil)t.exploredAt(o.x,o.y)&&(s.fillStyle=o.rich?"#c4a040":"#6a5020",s.beginPath(),s.arc(o.x*r,o.y*a,3,0,Math.PI*2),s.fill());for(const o of t.buildings)o.dead||o.team===1&&!t.exploredAt(o.x,o.y)||(s.fillStyle=o.team===0?"#7aa0bc":"#e07050",s.fillRect(o.x*r-2,o.y*a-2,4,4));for(const o of t.units)o.dead||o.team===1&&!t.visibleAt(o.x,o.y)||(s.fillStyle=o.team===0?"#d8e6f0":"#f0b0a0",s.fillRect(o.x*r-1,o.y*a-1,2,2));if(e&&e.length===4){s.strokeStyle="#e8d8a0",s.lineWidth=1.4,s.beginPath(),s.moveTo(e[0].x*r,e[0].y*a);for(let o=1;o<4;o++)s.lineTo(e[o].x*r,e[o].y*a);s.closePath(),s.stroke()}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const tl="188",Yd=0,zl=1,Kd=2,Rs=1,Zd=2,Ss=3,wi=0,tn=1,rn=2,Qi=0,Cs=1,Gl=2,Hl=3,Vl=4,$d=5,Ji=100,Jd=101,Qd=102,jd=103,tu=104,eu=200,nu=201,iu=202,su=203,uh=204,fh=205,ru=206,au=207,ou=208,lu=209,cu=210,hu=211,du=212,uu=213,fu=214,so=0,ro=1,ao=2,Ns=3,oo=4,lo=5,co=6,ho=7,ph=0,pu=1,mu=2,Jn=0,mh=1,gh=2,_h=3,sa=4,xh=5,vh=6,Mh=7,yh=300,ci=301,Ti=302,Ir=303,Dr=304,Us=1e3,$n=1001,uo=1002,Ee=1003,ga=1004,Wl=1005,qe=1006,gu=1007,ts=1008,an=1009,Sh=1010,bh=1011,Fs=1012,el=1013,Bn=1014,wn=1015,kn=1016,nl=1017,il=1018,es=1020,Eh=35902,wh=35899,Th=1021,Ah=1022,Un=1023,ti=1026,Kn=1027,Rh=1028,sl=1029,Ai=1030,rl=1031,al=1033,Nr=33776,Ur=33777,Fr=33778,Or=33779,fo=35840,po=35841,mo=35842,go=35843,_o=36196,xo=37492,vo=37496,Mo=37488,yo=37489,Gr=37490,So=37491,bo=37808,Eo=37809,wo=37810,To=37811,Ao=37812,Ro=37813,Co=37814,Po=37815,Lo=37816,Io=37817,Do=37818,No=37819,Uo=37820,Fo=37821,Oo=36492,Bo=36494,ko=36495,zo=36283,Go=36284,Hr=36285,Ho=36286,_u=3200,Vo=0,xu=1,Nn="",ke="srgb",Vr="srgb-linear",Wr="linear",oe="srgb",_a=7680,vu=519,Mu=512,yu=513,Su=514,Ch=515,bu=516,Eu=517,Ph=518,Lh=519,Ih=35044,Xl="300 es",Tn=2e3,Os=2001;function wu(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Xr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Tu(){const s=Xr("canvas");return s.style.display="block",s}const ql={};function qr(...s){const t="THREE."+s.shift();console.log(t,...s)}function Dh(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Bt(...s){s=Dh(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function se(...s){s=Dh(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function An(...s){const t=s.join(" ");t in ql||(ql[t]=!0,Bt(...s))}function Au(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Ru={[so]:so,[ao]:co,[oo]:oo,[Ns]:lo,[ro]:ro,[co]:ao,[ho]:ho,[lo]:Ns};class Ci{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xa=Math.PI/180,Wo=180/Math.PI;function Pi(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(We[s&255]+We[s>>8&255]+We[s>>16&255]+We[s>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]).toLowerCase()}function $t(s,t,e){return Math.max(t,Math.min(e,s))}function Cu(s,t){return(s%t+t)%t}function va(s,t,e){return(1-e)*s+e*t}function Xo(s){return Math.pow(2,Math.floor(Math.log2(s)))}function ra(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nh(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;const e=ra(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Uh(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;const e=ra(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}class yt{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class as{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=r[a+0],f=r[a+1],_=r[a+2],x=r[a+3];if(d!==x||l!==u||c!==f||h!==_){let m=l*u+c*f+h*_+d*x;m<0&&(u=-u,f=-f,_=-_,x=-x,m=-m);let g=1-o;if(m<.9995){const M=Math.acos(m),w=Math.sin(M);g=Math.sin(g*M)/w,o=Math.sin(o*M)/w,l=l*g+u*o,c=c*g+f*o,h=h*g+_*o,d=d*g+x*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+_*o,d=d*g+x*o;const M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[a],u=r[a+1],f=r[a+2],_=r[a+3];return t[e]=o*_+h*d+l*f-c*u,t[e+1]=l*_+h*u+c*d-o*f,t[e+2]=c*_+h*f+o*u-l*d,t[e+3]=h*_-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(r/2),u=l(n/2),f=l(i/2),_=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*_,this._y=c*f*d-u*h*_,this._z=c*h*_+u*f*d,this._w=c*h*d-u*f*_;break;case"YXZ":this._x=u*h*d+c*f*_,this._y=c*f*d-u*h*_,this._z=c*h*_-u*f*d,this._w=c*h*d+u*f*_;break;case"ZXY":this._x=u*h*d-c*f*_,this._y=c*f*d+u*h*_,this._z=c*h*_+u*f*d,this._w=c*h*d-u*f*_;break;case"ZYX":this._x=u*h*d-c*f*_,this._y=c*f*d+u*h*_,this._z=c*h*_-u*f*d,this._w=c*h*d+u*f*_;break;case"YZX":this._x=u*h*d+c*f*_,this._y=c*f*d+u*h*_,this._z=c*h*_-u*f*d,this._w=c*h*d-u*f*_;break;case"XZY":this._x=u*h*d-c*f*_,this._y=c*f*d-u*h*_,this._z=c*h*_+u*f*d,this._w=c*h*d+u*f*_;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=i+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ma.copy(this).projectOnVector(t),this.sub(Ma)}reflect(t){return this.sub(Ma.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ma=new L,Yl=new as;class Ht{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],_=n[8],x=i[0],m=i[3],g=i[6],M=i[1],w=i[4],b=i[7],T=i[2],E=i[5],p=i[8];return r[0]=a*x+o*M+l*T,r[3]=a*m+o*w+l*E,r[6]=a*g+o*b+l*p,r[1]=c*x+h*M+d*T,r[4]=c*m+h*w+d*E,r[7]=c*g+h*b+d*p,r[2]=u*x+f*M+_*T,r[5]=u*m+f*w+_*E,r[8]=u*g+f*b+_*p,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,_=e*d+n*u+i*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/_;return t[0]=d*x,t[1]=(i*c-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=u*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return An("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ya.makeScale(t,e)),this}rotate(t){return An("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ya.makeRotation(-t)),this}translate(t,e){return An("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ya.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ya=new Ht,Kl=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zl=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pu(){const s={enabled:!0,workingColorSpace:Vr,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===oe&&(i.r=Qn(i.r),i.g=Qn(i.g),i.b=Qn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===oe&&(i.r=ji(i.r),i.g=ji(i.g),i.b=ji(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Nn?Wr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Vr]:{primaries:t,whitePoint:n,transfer:Wr,toXYZ:Kl,fromXYZ:Zl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:t,whitePoint:n,transfer:oe,toXYZ:Kl,fromXYZ:Zl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}}),s}const ne=Pu();function Qn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ji(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Di;class Lu{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Di===void 0&&(Di=Xr("canvas")),Di.width=t.width,Di.height=t.height;const i=Di.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Di}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Xr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Qn(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Qn(e[n]/255)*255):e[n]=Qn(e[n]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Iu=0;class ol{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=Pi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Sa(i[a].image)):r.push(Sa(i[a]))}else r=Sa(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Sa(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Lu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}let Du=0;const ba=new L;class Ye extends Ci{constructor(t=Ye.DEFAULT_IMAGE,e=Ye.DEFAULT_MAPPING,n=$n,i=$n,r=qe,a=ts,o=Un,l=an,c=Ye.DEFAULT_ANISOTROPY,h=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Du++}),this.uuid=Pi(),this.name="",this.source=new ol(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ba).x}get height(){return this.source.getSize(ba).y}get depth(){return this.source.getSize(ba).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Us:t.x=t.x-Math.floor(t.x);break;case $n:t.x=t.x<0?0:1;break;case uo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Us:t.y=t.y-Math.floor(t.y);break;case $n:t.y=t.y<0?0:1;break;case uo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=yh;Ye.DEFAULT_ANISOTROPY=1;class Me{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=$t(t.w,-1,1);this.w=2*Math.acos(e);const n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],_=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(_+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(c+1)/2,b=(f+1)/2,T=(g+1)/2,E=(h+u)/4,p=(d+x)/4,S=(_+m)/4;return w>b&&w>T?w<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(w),i=E/n,r=p/n):b>T?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=E/i,r=S/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=p/r,i=S/r),this.set(n,i,r,e),this}let M=Math.sqrt((m-_)*(m-_)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-_)/M,this.y=(d-x)/M,this.z=(u-h)/M,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Nu extends Ci{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e),this.textures=[];const i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Ye({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new ol(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class On extends Nu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Fh extends Ye{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Uu extends Ye{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class ce{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,r,a,o,l,c,h,d,u,f,_,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,d,u,f,_,x,m)}set(t,e,n,i,r,a,o,l,c,h,d,u,f,_,x,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=_,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ce().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,i=1/Ni.setFromMatrixColumn(t,0).length(),r=1/Ni.setFromMatrixColumn(t,1).length(),a=1/Ni.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=a*h,f=a*d,_=o*h,x=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+_*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=_+f*c,e[10]=a*l}else if(t.order==="YXZ"){const u=l*h,f=l*d,_=c*h,x=c*d;e[0]=u+x*o,e[4]=_*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-_,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*h,f=l*d,_=c*h,x=c*d;e[0]=u-x*o,e[4]=-a*d,e[8]=_+f*o,e[1]=f+_*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*h,f=a*d,_=o*h,x=o*d;e[0]=l*h,e[4]=_*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,f=a*c,_=o*l,x=o*c;e[0]=l*h,e[4]=x-u*d,e[8]=_*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+_,e[10]=u-x*d}else if(t.order==="XZY"){const u=a*l,f=a*c,_=o*l,x=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=a*h,e[9]=f*d-_,e[2]=_*d-f,e[6]=o*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fu,t,Ou)}lookAt(t,e,n){const i=this.elements;return nn.subVectors(t,e),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),ii.crossVectors(n,nn),ii.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),ii.crossVectors(n,nn)),ii.normalize(),$s.crossVectors(nn,ii),i[0]=ii.x,i[4]=$s.x,i[8]=nn.x,i[1]=ii.y,i[5]=$s.y,i[9]=nn.y,i[2]=ii.z,i[6]=$s.z,i[10]=nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],_=n[2],x=n[6],m=n[10],g=n[14],M=n[3],w=n[7],b=n[11],T=n[15],E=i[0],p=i[4],S=i[8],C=i[12],R=i[1],D=i[5],F=i[9],N=i[13],H=i[2],V=i[6],J=i[10],k=i[14],j=i[3],X=i[7],tt=i[11],Mt=i[15];return r[0]=a*E+o*R+l*H+c*j,r[4]=a*p+o*D+l*V+c*X,r[8]=a*S+o*F+l*J+c*tt,r[12]=a*C+o*N+l*k+c*Mt,r[1]=h*E+d*R+u*H+f*j,r[5]=h*p+d*D+u*V+f*X,r[9]=h*S+d*F+u*J+f*tt,r[13]=h*C+d*N+u*k+f*Mt,r[2]=_*E+x*R+m*H+g*j,r[6]=_*p+x*D+m*V+g*X,r[10]=_*S+x*F+m*J+g*tt,r[14]=_*C+x*N+m*k+g*Mt,r[3]=M*E+w*R+b*H+T*j,r[7]=M*p+w*D+b*V+T*X,r[11]=M*S+w*F+b*J+T*tt,r[15]=M*C+w*N+b*k+T*Mt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],_=t[3],x=t[7],m=t[11],g=t[15],M=l*f-c*u,w=o*f-c*d,b=o*u-l*d,T=a*f-c*h,E=a*u-l*h,p=a*d-o*h;return e*(x*M-m*w+g*b)-n*(_*M-m*T+g*E)+i*(_*w-x*T+g*p)-r*(_*b-x*E+m*p)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],_=t[12],x=t[13],m=t[14],g=t[15],M=e*o-n*a,w=e*l-i*a,b=e*c-r*a,T=n*l-i*o,E=n*c-r*o,p=i*c-r*l,S=h*x-d*_,C=h*m-u*_,R=h*g-f*_,D=d*m-u*x,F=d*g-f*x,N=u*g-f*m,H=M*N-w*F+b*D+T*R-E*C+p*S;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/H;return t[0]=(o*N-l*F+c*D)*V,t[1]=(i*F-n*N-r*D)*V,t[2]=(x*p-m*E+g*T)*V,t[3]=(u*E-d*p-f*T)*V,t[4]=(l*R-a*N-c*C)*V,t[5]=(e*N-i*R+r*C)*V,t[6]=(m*b-_*p-g*w)*V,t[7]=(h*p-u*b+f*w)*V,t[8]=(a*F-o*R+c*S)*V,t[9]=(n*R-e*F-r*S)*V,t[10]=(_*E-x*b+g*M)*V,t[11]=(d*b-h*E-f*M)*V,t[12]=(o*C-a*D-l*S)*V,t[13]=(e*D-n*C+i*S)*V,t[14]=(x*w-_*T-m*M)*V,t[15]=(h*T-d*w+u*M)*V,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,_=r*d,x=a*h,m=a*d,g=o*d,M=l*c,w=l*h,b=l*d,T=n.x,E=n.y,p=n.z;return i[0]=(1-(x+g))*T,i[1]=(f+b)*T,i[2]=(_-w)*T,i[3]=0,i[4]=(f-b)*E,i[5]=(1-(u+g))*E,i[6]=(m+M)*E,i[7]=0,i[8]=(_+w)*p,i[9]=(m-M)*p,i[10]=(1-(u+x))*p,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ni.set(i[0],i[1],i[2]).length();const o=Ni.set(i[4],i[5],i[6]).length(),l=Ni.set(i[8],i[9],i[10]).length();r<0&&(a=-a),vn.copy(this);const c=1/a,h=1/o,d=1/l;return vn.elements[0]*=c,vn.elements[1]*=c,vn.elements[2]*=c,vn.elements[4]*=h,vn.elements[5]*=h,vn.elements[6]*=h,vn.elements[8]*=d,vn.elements[9]*=d,vn.elements[10]*=d,e.setFromRotationMatrix(vn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=Tn,l=!1){const c=this.elements,h=2*r/(e-t),d=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i);let _,x;if(l)_=r/(a-r),x=a*r/(a-r);else if(o===Tn)_=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Os)_=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Tn,l=!1){const c=this.elements,h=2/(e-t),d=2/(n-i),u=-(e+t)/(e-t),f=-(n+i)/(n-i);let _,x;if(l)_=1/(a-r),x=a/(a-r);else if(o===Tn)_=-2/(a-r),x=-(a+r)/(a-r);else if(o===Os)_=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ni=new L,vn=new ce,Fu=new L(0,0,0),Ou=new L(1,1,1),ii=new L,$s=new L,nn=new L,$l=new ce,Jl=new as;class hi{constructor(t=0,e=0,n=0,i=hi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin($t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-$t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $l.makeRotationFromQuaternion(t),this.setFromRotationMatrix($l,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jl.setFromEuler(this),this.setFromQuaternion(Jl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hi.DEFAULT_ORDER="XYZ";class ll{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Bu=0;const Ql=new L,Ui=new as,zn=new ce,Js=new L,us=new L,ku=new L,zu=new as,jl=new L(1,0,0),tc=new L(0,1,0),ec=new L(0,0,1),nc={type:"added"},Gu={type:"removed"},Fi={type:"childadded",child:null},Ea={type:"childremoved",child:null};let wa=!0,Ta=!0;class Je extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bu++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Je.DEFAULT_UP.clone();const t=new L,e=new hi,n=new as,i=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ce},normalMatrix:{value:new Ht}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=wa,this.matrixWorldAutoUpdate=Ta,this.matrixWorldNeedsUpdate=!1,this.layers=new ll,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ui.setFromAxisAngle(t,e),this.quaternion.multiply(Ui),this}rotateOnWorldAxis(t,e){return Ui.setFromAxisAngle(t,e),this.quaternion.premultiply(Ui),this}rotateX(t){return this.rotateOnAxis(jl,t)}rotateY(t){return this.rotateOnAxis(tc,t)}rotateZ(t){return this.rotateOnAxis(ec,t)}translateOnAxis(t,e){return Ql.copy(t).applyQuaternion(this.quaternion),this.position.add(Ql.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jl,t)}translateY(t){return this.translateOnAxis(tc,t)}translateZ(t){return this.translateOnAxis(ec,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Js.copy(t):Js.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(us,Js,this.up):zn.lookAt(Js,us,this.up),this.quaternion.setFromRotationMatrix(zn),i&&(zn.extractRotation(i.matrixWorld),Ui.setFromRotationMatrix(zn),this.quaternion.premultiply(Ui.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(se("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nc),Fi.child=t,this.dispatchEvent(Fi),Fi.child=null):se("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gu),Ea.child=t,this.dispatchEvent(Ea),Ea.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nc),Fi.child=t,this.dispatchEvent(Fi),Fi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,t,ku),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,zu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return An('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wa}static set DEFAULT_MATRIX_AUTO_UPDATE(t){An('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wa=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return An('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ta}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){An('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ta=t}}Je.DEFAULT_UP=new L(0,1,0);class Wt extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Hu={type:"move"};class Aa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,_=.005;c.inputState.pinching&&u>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hu)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Wt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Oh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mn={h:0,s:0,l:0},mi={h:0,s:0,l:0};function Ra(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Xt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ne.workingColorSpace){if(t=Cu(t,1),e=$t(e,0,1),n=$t(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ra(a,r,t+1/3),this.g=Ra(a,r,t),this.b=Ra(a,r,t-1/3)}return ne.colorSpaceToWorking(this,i),this}setStyle(t,e=ke){function n(r){r!==void 0&&parseFloat(r)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){const n=Oh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qn(t.r),this.g=Qn(t.g),this.b=Qn(t.b),this}copyLinearToSRGB(t){return this.r=ji(t.r),this.g=ji(t.g),this.b=ji(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return ne.workingToColorSpace(Xe.copy(this),t),Math.round($t(Xe.r*255,0,255))*65536+Math.round($t(Xe.g*255,0,255))*256+Math.round($t(Xe.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(Xe.copy(this),e);const n=Xe.r,i=Xe.g,r=Xe.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=ke){ne.workingToColorSpace(Xe.copy(this),t);const e=Xe.r,n=Xe.g,i=Xe.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Mn),this.setHSL(Mn.h+t,Mn.s+e,Mn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Mn),t.getHSL(mi),Mn.s===0&&(Mn.h=mi.h),mi.s===0&&(mi.h=Mn.h);const n=va(Mn.h,mi.h,e),i=va(Mn.s,mi.s,e),r=va(Mn.l,mi.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xe=new Xt;Xt.NAMES=Oh;class cl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xt(t),this.density=e}clone(){return new cl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Bh extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const yn=new L,Gn=new L,Ca=new L,Hn=new L,Oi=new L,Bi=new L,ic=new L,Pa=new L,La=new L,Ia=new L,Da=new Me,Na=new Me,Ua=new Me;class Zn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),yn.subVectors(t,e),i.cross(yn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){yn.subVectors(i,e),Gn.subVectors(n,e),Ca.subVectors(t,e);const a=yn.dot(yn),o=yn.dot(Gn),l=yn.dot(Ca),c=Gn.dot(Gn),h=Gn.dot(Ca),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(c*l-o*h)*u,_=(a*h-o*l)*u;return r.set(1-f-_,_,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hn.x),l.addScaledVector(a,Hn.y),l.addScaledVector(o,Hn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Da.setScalar(0),Na.setScalar(0),Ua.setScalar(0),Da.fromBufferAttribute(t,e),Na.fromBufferAttribute(t,n),Ua.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Da,r.x),a.addScaledVector(Na,r.y),a.addScaledVector(Ua,r.z),a}static isFrontFacing(t,e,n,i){return yn.subVectors(n,e),Gn.subVectors(t,e),yn.cross(Gn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yn.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),yn.cross(Gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Zn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Zn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return Zn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return Zn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Zn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;Oi.subVectors(i,n),Bi.subVectors(r,n),Pa.subVectors(t,n);const l=Oi.dot(Pa),c=Bi.dot(Pa);if(l<=0&&c<=0)return e.copy(n);La.subVectors(t,i);const h=Oi.dot(La),d=Bi.dot(La);if(h>=0&&d<=h)return e.copy(i);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Oi,a);Ia.subVectors(t,r);const f=Oi.dot(Ia),_=Bi.dot(Ia);if(_>=0&&f<=_)return e.copy(r);const x=f*c-l*_;if(x<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(Bi,o);const m=h*_-f*d;if(m<=0&&d-h>=0&&f-_>=0)return ic.subVectors(r,i),o=(d-h)/(d-h+(f-_)),e.copy(i).addScaledVector(ic,o);const g=1/(m+x+u);return a=x*g,o=u*g,e.copy(n).addScaledVector(Oi,a).addScaledVector(Bi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class os{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Sn):Sn.fromBufferAttribute(r,a),Sn.applyMatrix4(t.matrixWorld),this.expandByPoint(Sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qs.copy(n.boundingBox)),Qs.applyMatrix4(t.matrixWorld),this.union(Qs)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Sn),Sn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(fs),js.subVectors(this.max,fs),ki.subVectors(t.a,fs),zi.subVectors(t.b,fs),Gi.subVectors(t.c,fs),!Fa(Vu,ki,zi,Gi,js)))return!1;si.subVectors(zi,ki),ri.subVectors(Gi,zi),gi.subVectors(ki,Gi);let e=[0,-si.z,si.y,0,-ri.z,ri.y,0,-gi.z,gi.y,si.z,0,-si.x,ri.z,0,-ri.x,gi.z,0,-gi.x,-si.y,si.x,0,-ri.y,ri.x,0,-gi.y,gi.x,0];return Fa(e,ki,zi,Gi,js)?(tr.crossVectors(si,ri),e=[tr.x,tr.y,tr.z],Fa(e,ki,zi,Gi,js)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Vn=[new L,new L,new L,new L,new L,new L,new L,new L],Sn=new L,Qs=new os,ki=new L,zi=new L,Gi=new L,si=new L,ri=new L,gi=new L,fs=new L,js=new L,tr=new L,_i=new L,Vu=[1,0,0,0,1,0,0,0,1];function Fa(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){_i.fromArray(s,r);const o=i.x*Math.abs(_i.x)+i.y*Math.abs(_i.y)+i.z*Math.abs(_i.z),l=t.dot(_i),c=e.dot(_i),h=n.dot(_i);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Ae=new L,er=new yt;let Wu=0;class jn extends Ci{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ih,this.updateRanges=[],this.gpuType=wn,this.version=0,this._normalizationScale=t!==void 0?ra(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)er.fromBufferAttribute(this,e),er.applyMatrix3(t),this.setXY(e,er.x,er.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nh(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Uh(t,this.array)}}class kh extends jn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class zh extends jn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ee extends jn{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Xu=new os,ps=new L,Oa=new L;class aa{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Xu.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ps.subVectors(t,this.center);const e=ps.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ps,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Oa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ps.copy(t.center).add(Oa)),this.expandByPoint(ps.copy(t.center).sub(Oa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let qu=0;const un=new ce,Ba=new Je,Hi=new L,sn=new os,ms=new os,Cn=new L,nr=new L,ir=new L;class Ne extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wu(t)?zh:kh)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return un.makeRotationFromQuaternion(t),this.applyMatrix4(un),this}rotateX(t){return un.makeRotationX(t),this.applyMatrix4(un),this}rotateY(t){return un.makeRotationY(t),this.applyMatrix4(un),this}rotateZ(t){return un.makeRotationZ(t),this.applyMatrix4(un),this}translate(t,e,n){return un.makeTranslation(t,e,n),this.applyMatrix4(un),this}scale(t,e,n){return un.makeScale(t,e,n),this.applyMatrix4(un),this}lookAt(t){return Ba.lookAt(t),Ba.updateMatrix(),this.applyMatrix4(Ba.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ee(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new os);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(nr.addVectors(this.boundingBox.min,sn.min),ir.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(nr),this.boundingBox.expandByPoint(ir)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new aa);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(sn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];ms.setFromBufferAttribute(o),this.morphTargetsRelative?(nr.addVectors(sn.min,ms.min),ir.addVectors(sn.max,ms.max),sn.expandByPoint(nr),sn.expandByPoint(ir)):(sn.expandByPoint(ms.min),sn.expandByPoint(ms.max))}sn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Cn.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Cn));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Cn.fromBufferAttribute(o,c),l&&(Hi.fromBufferAttribute(t,c),Cn.add(Hi)),i=Math.max(i,n.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new jn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new L,l[C]=new L;const h=new L,d=new L,u=new L,f=new yt,_=new yt,x=new yt,m=new L,g=new L;function M(C,R,D){c[C]=c[R]=c[D]=1,h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,D),f.fromBufferAttribute(r,C),_.fromBufferAttribute(r,R),x.fromBufferAttribute(r,D),d.sub(h),u.sub(h),_.sub(f),x.sub(f);const F=1/(_.x*x.y-x.x*_.y);isFinite(F)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(u,-_.y).multiplyScalar(F),g.copy(u).multiplyScalar(_.x).addScaledVector(d,-x.x).multiplyScalar(F),o[C].add(m),o[R].add(m),o[D].add(m),l[C].add(g),l[R].add(g),l[D].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let C=0,R=w.length;C<R;++C){const D=w[C],F=D.start,N=D.count;for(let H=F,V=Math.min(t.count,F+N);H<V;H+=3)M(t.getX(H+0),t.getX(H+1),t.getX(H+2))}const b=new L,T=new L,E=new L,p=new L;function S(C){E.fromBufferAttribute(i,C),p.copy(E);const R=o[C];b.copy(R),b.sub(E.multiplyScalar(E.dot(R))).normalize(),b.lengthSq()===0&&(Math.abs(p.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(p,b).normalize()),T.crossVectors(p,R);const F=T.dot(l[C])<0?-1:1;a.setXYZW(C,b.x,b.y,b.z,F)}for(let C=0,R=n.count;C<R;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new jn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,d=new L;if(t)for(let u=0,f=t.count;u<f;u+=3){const _=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,_),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Cn.fromBufferAttribute(t,e),Cn.normalize(),t.setXYZ(e,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let f=0,_=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let g=0;g<h;g++)u[_++]=c[f++]}return new jn(u,h,d)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ne,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ih,this.updateRanges=[],this.version=0,this.uuid=Pi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=sc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=sc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function sc(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Pi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const Ze=new L;class Yr{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?ra(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){qr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new jn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Yr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){qr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nh(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Uh(t,this.data.array)}}const ka=new L,Ku=new L,Zu=new Ht;class qn{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=ka.subVectors(n,e).cross(Ku.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const i=t.delta(ka),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Zu.getNormalMatrix(t),i=this.coplanarPoint(ka).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let $u=0;class Li extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$u++}),this.uuid=Pi(),this.name="",this.type="Material",this.blending=Cs,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uh,this.blendDst=fh,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_a,this.stencilZFail=_a,this.stencilZPass=_a,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new qn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new yt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new yt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class qo extends Li{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Vi;const gs=new L,Wi=new L,Xi=new L,qi=new yt,_s=new yt,Gh=new ce,sr=new L,xs=new L,rr=new L,rc=new yt,za=new yt,ac=new yt;class oc extends Je{constructor(t=new qo){if(super(),this.isSprite=!0,this.type="Sprite",Vi===void 0){Vi=new Ne;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Yu(e,5);Vi.setIndex([0,1,2,0,2,3]),Vi.setAttribute("position",new Yr(n,3,0,!1)),Vi.setAttribute("uv",new Yr(n,2,3,!1))}this.geometry=Vi,this.material=t,this.center=new yt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&se('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Wi.setFromMatrixScale(this.matrixWorld),Gh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Xi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Wi.multiplyScalar(-Xi.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const a=this.center;ar(sr.set(-.5,-.5,0),Xi,a,Wi,i,r),ar(xs.set(.5,-.5,0),Xi,a,Wi,i,r),ar(rr.set(.5,.5,0),Xi,a,Wi,i,r),rc.set(0,0),za.set(1,0),ac.set(1,1);let o=t.ray.intersectTriangle(sr,xs,rr,!1,gs);if(o===null&&(ar(xs.set(-.5,.5,0),Xi,a,Wi,i,r),za.set(0,1),o=t.ray.intersectTriangle(sr,rr,xs,!1,gs),o===null))return;const l=t.ray.origin.distanceTo(gs);l<t.near||l>t.far||e.push({distance:l,point:gs.clone(),uv:Zn.getInterpolation(gs,sr,xs,rr,rc,za,ac,new yt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}}function ar(s,t,e,n,i,r){qi.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(_s.x=r*qi.x-i*qi.y,_s.y=i*qi.x+r*qi.y):_s.copy(qi),s.copy(t),s.x+=_s.x,s.y+=_s.y,s.applyMatrix4(Gh)}const Wn=new L,Ga=new L,or=new L,lr=new L;class hl{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wn.copy(this.origin).addScaledVector(this.direction,e),Wn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ga.copy(t).add(e).multiplyScalar(.5),or.copy(e).sub(t).normalize(),lr.copy(this.origin).sub(Ga);const r=t.distanceTo(e)*.5,a=-this.direction.dot(or),o=lr.dot(this.direction),l=-lr.dot(or),c=lr.lengthSq(),h=Math.abs(1-a*a);let d,u,f,_;if(h>0)if(d=a*l-o,u=a*o-l,_=r*h,d>=0)if(u>=-_)if(u<=_){const x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-_?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=_?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Ga).addScaledVector(or,u),f}intersectSphere(t,e){if(t.radius<0)return null;Wn.subVectors(t.center,this.origin);const n=Wn.dot(this.direction),i=Wn.dot(Wn)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Wn)!==null}intersectTriangle(t,e,n,i,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,_=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=n.x-a.x,M=n.y-a.y,w=n.z-a.z,b=Math.abs(l),T=Math.abs(c),E=Math.abs(h);let p,S,C,R,D,F,N,H,V,J,k,j;if(b>=T&&b>=E?(C=l,F=d,V=_,j=g,l>=0?(p=c,S=h,R=u,D=f,N=x,H=m,J=M,k=w):(p=h,S=c,R=f,D=u,N=m,H=x,J=w,k=M)):T>=E?(C=c,F=u,V=x,j=M,c>=0?(p=h,S=l,R=f,D=d,N=m,H=_,J=w,k=g):(p=l,S=h,R=d,D=f,N=_,H=m,J=g,k=w)):(C=h,F=f,V=m,j=w,h>=0?(p=l,S=c,R=d,D=u,N=_,H=x,J=g,k=M):(p=c,S=l,R=u,D=d,N=x,H=_,J=M,k=g)),C===0)return null;const X=p/C,tt=S/C,Mt=1/C,St=R-X*F,Qt=D-tt*F,Z=N-X*V,_t=H-tt*V,Et=J-X*j,It=k-tt*j,xt=Et*_t-It*Z,Gt=St*It-Qt*Et,we=Z*Qt-_t*St;if(i){if(xt<0||Gt<0||we<0)return null}else if((xt<0||Gt<0||we<0)&&(xt>0||Gt>0||we>0))return null;const Nt=xt+Gt+we;if(Nt===0)return null;const ae=Mt*(xt*F+Gt*V+we*j);return(Nt>0?ae<0:ae>0)?null:this.at(ae/Nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class bs extends Li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=ph,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const lc=new ce,xi=new hl,cr=new aa,cc=new L,hr=new L,dr=new L,ur=new L,hc=new L,dc=new L,uc=new L,fr=new yt,pr=new yt,mr=new yt,Ha=new Me,gr=new Me,fc=new L,_r=new L;class Be extends Je{constructor(t=new Ne,e=new bs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){const i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const l=this.morphTargetInfluences;if(a&&l){gr.setScalar(0);for(let c=0,h=a.length;c<h;c++){const d=l[c];d!==0&&(Ha.fromBufferAttribute(a[c],e),o?gr.addScaledVector(Ha,d):gr.addScaledVector(Ha.sub(n),d))}n.add(gr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cr.copy(n.boundingSphere),cr.applyMatrix4(r),xi.copy(t.ray).recast(t.near),!(cr.containsPoint(xi.origin)===!1&&(xi.intersectSphere(cr,cc)===null||xi.origin.distanceToSquared(cc)>(t.far-t.near)**2))&&(lc.copy(r).invert(),xi.copy(t.ray).applyMatrix4(lc),!(n.boundingBox!==null&&xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,xi)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,x=u.length;_<x;_++){const m=u[_],g=a[m.materialIndex],M=Math.max(m.start,f.start),w=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=M,T=w;b<T;b+=3){const E=o.getX(b),p=o.getX(b+1),S=o.getX(b+2);i=xr(this,g,t,n,c,h,d,E,p,S),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const _=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=_,g=x;m<g;m+=3){const M=o.getX(m),w=o.getX(m+1),b=o.getX(m+2);i=xr(this,a,t,n,c,h,d,M,w,b),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,x=u.length;_<x;_++){const m=u[_],g=a[m.materialIndex],M=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=M,T=w;b<T;b+=3){const E=b,p=b+1,S=b+2;i=xr(this,g,t,n,c,h,d,E,p,S),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const _=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=_,g=x;m<g;m+=3){const M=m,w=m+1,b=m+2;i=xr(this,a,t,n,c,h,d,M,w,b),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Ju(s,t,e,n,i,r,a,o){let l;if(t.side===tn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===wi,o),l===null)return null;_r.copy(o),_r.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(_r);return c<e.near||c>e.far?null:{distance:c,point:_r.clone(),object:s}}function xr(s,t,e,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,hr),s.getVertexAttribute("position",l,dr),s.getVertexAttribute("position",c,ur);const h=Ju(s,t,e,n,hr,dr,ur,fc);if(h){const d=new L;Zn.getBarycoord(fc,hr,dr,ur,d),i&&(s.getVertexAttribute("uv",o,fr),s.getVertexAttribute("uv",l,pr),s.getVertexAttribute("uv",c,mr),h.uv=new yt().addScaledVector(fr,d.x).addScaledVector(pr,d.y).addScaledVector(mr,d.z)),r&&(s.getVertexAttribute("uv1",o,fr),s.getVertexAttribute("uv1",l,pr),s.getVertexAttribute("uv1",c,mr),h.uv1=new yt().addScaledVector(fr,d.x).addScaledVector(pr,d.y).addScaledVector(mr,d.z)),a&&(s.getVertexAttribute("normal",o,hc),s.getVertexAttribute("normal",l,dc),s.getVertexAttribute("normal",c,uc),h.normal=new L().addScaledVector(hc,d.x).addScaledVector(dc,d.y).addScaledVector(uc,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new L,materialIndex:0};Zn.getNormal(hr,dr,ur,u.normal),h.face=u,h.barycoord=d}return h}class Qu extends Ye{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Ee,h=Ee,d,u){super(null,a,o,l,c,h,i,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const vi=new aa,ju=new yt(.5,.5),vr=new L;class Bs{constructor(t=new qn,e=new qn,n=new qn,i=new qn,r=new qn,a=new qn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Tn,n=!1){const i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],_=r[8],x=r[9],m=r[10],g=r[11],M=r[12],w=r[13],b=r[14],T=r[15];if(i[0].setComponents(c-a,f-h,g-_,T-M).normalize(),i[1].setComponents(c+a,f+h,g+_,T+M).normalize(),i[2].setComponents(c+o,f+d,g+x,T+w).normalize(),i[3].setComponents(c-o,f-d,g-x,T-w).normalize(),n)i[4].setComponents(l,u,m,b).normalize(),i[5].setComponents(c-l,f-u,g-m,T-b).normalize();else if(i[4].setComponents(c-l,f-u,g-m,T-b).normalize(),e===Tn)i[5].setComponents(c+l,f+u,g+m,T+b).normalize();else if(e===Os)i[5].setComponents(l,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vi)}intersectsSprite(t){vi.center.set(0,0,0);const e=ju.distanceTo(t.center);return vi.radius=.7071067811865476+e,vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(vi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(vr.x=i.normal.x>0?t.max.x:t.min.x,vr.y=i.normal.y>0?t.max.y:t.min.y,vr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(vr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const pc=new ce;class dl{constructor(){this.coordinateSystem=Tn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){const r=e[i];pc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Bs),n[i].setFromProjectionMatrix(pc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Bs),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new dl().copy(this)}}class Hh extends Li{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Kr=new L,Zr=new L,mc=new ce,vs=new hl,Mr=new aa,Va=new L,gc=new L;class tf extends Je{constructor(t=new Ne,e=new Hh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Kr.fromBufferAttribute(e,i-1),Zr.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Kr.distanceTo(Zr);t.setAttribute("lineDistance",new ee(n,1))}else Bt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mr.copy(n.boundingSphere),Mr.applyMatrix4(i),Mr.radius+=r,t.ray.intersectsSphere(Mr)===!1)return;mc.copy(i).invert(),vs.copy(t.ray).applyMatrix4(mc);const o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let x=f,m=_-1;x<m;x+=c){const g=h.getX(x),M=h.getX(x+1),w=yr(this,t,vs,l,g,M,x);w&&e.push(w)}if(this.isLineLoop){const x=h.getX(_-1),m=h.getX(f),g=yr(this,t,vs,l,x,m,_-1);g&&e.push(g)}}else{const f=Math.max(0,a.start),_=Math.min(u.count,a.start+a.count);for(let x=f,m=_-1;x<m;x+=c){const g=yr(this,t,vs,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){const x=yr(this,t,vs,l,_-1,f,_-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function yr(s,t,e,n,i,r,a){const o=s.geometry.attributes.position;if(Kr.fromBufferAttribute(o,i),Zr.fromBufferAttribute(o,r),e.distanceSqToSegment(Kr,Zr,Va,gc)>n)return;Va.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Va);if(!(c<t.near||c>t.far))return{distance:c,point:gc.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}class Vh extends Ye{constructor(t=[],e=ci,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class bi extends Ye{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ns extends Ye{constructor(t,e,n=Bn,i,r,a,o=Ee,l=Ee,c,h=ti,d=1){if(h!==ti&&h!==Kn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:d};super(u,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ol(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Wh extends ns{constructor(t,e=Bn,n=ci,i,r,a=Ee,o=Ee,l,c=ti){const h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Xh extends Ye{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ii extends Ne{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,f=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,i,a,2),_("x","z","y",1,-1,t,n,-e,i,a,3),_("x","y","z",1,-1,t,e,n,i,r,4),_("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(d,2));function _(x,m,g,M,w,b,T,E,p,S,C){const R=b/p,D=T/S,F=b/2,N=T/2,H=E/2,V=p+1,J=S+1;let k=0,j=0;const X=new L;for(let tt=0;tt<J;tt++){const Mt=tt*D-N;for(let St=0;St<V;St++){const Qt=St*R-F;X[x]=Qt*M,X[m]=Mt*w,X[g]=H,c.push(X.x,X.y,X.z),X[x]=0,X[m]=0,X[g]=E>0?1:-1,h.push(X.x,X.y,X.z),d.push(St/p),d.push(1-tt/S),k+=1}}for(let tt=0;tt<S;tt++)for(let Mt=0;Mt<p;Mt++){const St=u+Mt+V*tt,Qt=u+Mt+V*(tt+1),Z=u+(Mt+1)+V*(tt+1),_t=u+(Mt+1)+V*tt;l.push(St,Qt,_t),l.push(Qt,Z,_t),j+=6}o.addGroup(f,j,C),f+=j,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ii(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class ul extends Ne{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,_=n*2+r,x=i+1,m=new L,g=new L;for(let M=0;M<=_;M++){let w=0,b=0,T=0,E=0;if(M<=n){const C=M/n,R=C*Math.PI/2;b=-h-t*Math.cos(R),T=t*Math.sin(R),E=-t*Math.cos(R),w=C*d}else if(M<=n+r){const C=(M-n)/r;b=-h+C*e,T=t,E=0,w=d+C*u}else{const C=(M-n-r)/n,R=C*Math.PI/2;b=h+t*Math.sin(R),T=t*Math.cos(R),E=t*Math.sin(R),w=d+u+C*d}const p=Math.max(0,Math.min(1,w/f));let S=0;M===0?S=-.5/i:M===_&&(S=.5/i);for(let C=0;C<=i;C++){const R=C/i,D=R*Math.PI*2,F=Math.sin(D),N=Math.cos(D);g.x=-T*N,g.y=b,g.z=T*F,o.push(g.x,g.y,g.z),m.set(-T*N,E,T*F),m.normalize(),l.push(m.x,m.y,m.z),c.push(R+S,p)}if(M>0){const C=(M-1)*x;for(let R=0;R<i;R++){const D=C+R,F=C+R+1,N=M*x+R,H=M*x+R+1;a.push(D,F,N),a.push(F,H,N)}}}this.setIndex(a),this.setAttribute("position",new ee(o,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ul(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class $r extends Ne{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new L,h=new yt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=n+d/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(o,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $r(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Vs extends Ne{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],d=[],u=[],f=[];let _=0;const x=[],m=n/2;let g=0;M(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new ee(d,3)),this.setAttribute("normal",new ee(u,3)),this.setAttribute("uv",new ee(f,2));function M(){const b=new L,T=new L;let E=0;const p=(e-t)/n;for(let S=0;S<=r;S++){const C=[],R=S/r,D=R*(e-t)+t;for(let F=0;F<=i;F++){const N=F/i,H=N*l+o,V=Math.sin(H),J=Math.cos(H);T.x=D*V,T.y=-R*n+m,T.z=D*J,d.push(T.x,T.y,T.z),b.set(V,p,J).normalize(),u.push(b.x,b.y,b.z),f.push(N,1-R),C.push(_++)}x.push(C)}for(let S=0;S<i;S++)for(let C=0;C<r;C++){const R=x[C][S],D=x[C+1][S],F=x[C+1][S+1],N=x[C][S+1];(t>0||C!==0)&&(h.push(R,D,N),E+=3),(e>0||C!==r-1)&&(h.push(D,F,N),E+=3)}c.addGroup(g,E,0),g+=E}function w(b){const T=_,E=new yt,p=new L;let S=0;const C=b===!0?t:e,R=b===!0?1:-1;for(let F=1;F<=i;F++)d.push(0,m*R,0),u.push(0,R,0),f.push(.5,.5),_++;const D=_;for(let F=0;F<=i;F++){const H=F/i*l+o,V=Math.cos(H),J=Math.sin(H);p.x=C*J,p.y=m*R,p.z=C*V,d.push(p.x,p.y,p.z),u.push(0,R,0),E.x=V*.5+.5,E.y=J*.5*R+.5,f.push(E.x,E.y),_++}for(let F=0;F<i;F++){const N=T+F,H=D+F;b===!0?h.push(H,H+1,N):h.push(H+1,H,N),S+=3}c.addGroup(g,S,b===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vs(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class oi extends Vs{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new oi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class fl extends Ne{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const w=new L,b=new L,T=new L;for(let E=0;E<e.length;E+=3)f(e[E+0],w),f(e[E+1],b),f(e[E+2],T),l(w,b,T,M)}function l(M,w,b,T){const E=T+1,p=[];for(let S=0;S<=E;S++){p[S]=[];const C=M.clone().lerp(b,S/E),R=w.clone().lerp(b,S/E),D=E-S;for(let F=0;F<=D;F++)F===0&&S===E?p[S][F]=C:p[S][F]=C.clone().lerp(R,F/D)}for(let S=0;S<E;S++)for(let C=0;C<2*(E-S)-1;C++){const R=Math.floor(C/2);C%2===0?(u(p[S][R+1]),u(p[S+1][R]),u(p[S][R])):(u(p[S][R+1]),u(p[S+1][R+1]),u(p[S+1][R]))}}function c(M){const w=new L;for(let b=0;b<r.length;b+=3)w.x=r[b+0],w.y=r[b+1],w.z=r[b+2],w.normalize().multiplyScalar(M),r[b+0]=w.x,r[b+1]=w.y,r[b+2]=w.z}function h(){const M=new L;for(let w=0;w<r.length;w+=3){M.x=r[w+0],M.y=r[w+1],M.z=r[w+2];const b=m(M)/2/Math.PI+.5,T=g(M)/Math.PI+.5;a.push(b,1-T)}_(),d()}function d(){for(let M=0;M<a.length;M+=6){const w=a[M+0],b=a[M+2],T=a[M+4],E=Math.max(w,b,T),p=Math.min(w,b,T);E>.9&&p<.1&&(w<.2&&(a[M+0]+=1),b<.2&&(a[M+2]+=1),T<.2&&(a[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function f(M,w){const b=M*3;w.x=t[b+0],w.y=t[b+1],w.z=t[b+2]}function _(){const M=new L,w=new L,b=new L,T=new L,E=new yt,p=new yt,S=new yt;for(let C=0,R=0;C<r.length;C+=9,R+=6){M.set(r[C+0],r[C+1],r[C+2]),w.set(r[C+3],r[C+4],r[C+5]),b.set(r[C+6],r[C+7],r[C+8]),E.set(a[R+0],a[R+1]),p.set(a[R+2],a[R+3]),S.set(a[R+4],a[R+5]),T.copy(M).add(w).add(b).divideScalar(3);const D=m(T);x(E,R+0,M,D),x(p,R+2,w,D),x(S,R+4,b,D)}}function x(M,w,b,T){T<0&&M.x===1&&(a[w]=M.x-1),b.x===0&&b.z===0&&(a[w]=T/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function g(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fl(t.vertices,t.indices,t.radius,t.detail)}}class pl extends fl{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new pl(t.radius,t.detail)}}class ei{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Bt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);const h=n[i],u=n[i+1]-h,f=(a-h)/u;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new yt:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new L,i=[],r=[],a=[],o=new L,l=new ce;for(let f=0;f<=t;f++){const _=f/t;i[f]=this.getTangentAt(_,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const _=Math.acos($t(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,_))}a[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos($t(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(i[_],f*_)),a[_].crossVectors(i[_],r[_])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class qh extends ei{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new yt){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class ef extends qh{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function ml(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,i(a,o,u,f)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const _c=new L,xc=new L,Wa=new ml,Xa=new ml,qa=new ml;class nf extends ei{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new L){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(xc.subVectors(i[0],i[1]).add(i[0]),c=xc);const d=i[o%r],u=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(_c.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=_c),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),_<1e-4&&(_=x),m<1e-4&&(m=x),Wa.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,_,x,m),Xa.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,_,x,m),qa.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,_,x,m)}else this.curveType==="catmullrom"&&(Wa.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Xa.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),qa.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Wa.calc(l),Xa.calc(l),qa.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new L().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function vc(s,t,e,n,i){const r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function sf(s,t){const e=1-s;return e*e*t}function rf(s,t){return 2*(1-s)*s*t}function af(s,t){return s*s*t}function Ps(s,t,e,n){return sf(s,t)+rf(s,e)+af(s,n)}function of(s,t){const e=1-s;return e*e*e*t}function lf(s,t){const e=1-s;return 3*e*e*s*t}function cf(s,t){return 3*(1-s)*s*s*t}function hf(s,t){return s*s*s*t}function Ls(s,t,e,n,i){return of(s,t)+lf(s,e)+cf(s,n)+hf(s,i)}class df extends ei{constructor(t=new yt,e=new yt,n=new yt,i=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new yt){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ls(t,i.x,r.x,a.x,o.x),Ls(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class uf extends ei{constructor(t=new L,e=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new L){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ls(t,i.x,r.x,a.x,o.x),Ls(t,i.y,r.y,a.y,o.y),Ls(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ff extends ei{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class pf extends ei{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class mf extends ei{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Ps(t,i.x,r.x,a.x),Ps(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gl extends ei{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Ps(t,i.x,r.x,a.x),Ps(t,i.y,r.y,a.y),Ps(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gf extends ei{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){const n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(vc(o,l.x,c.x,h.x,d.x),vc(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new yt().fromArray(i))}return this}}var _f=Object.freeze({__proto__:null,ArcCurve:ef,CatmullRomCurve3:nf,CubicBezierCurve:df,CubicBezierCurve3:uf,EllipseCurve:qh,LineCurve:ff,LineCurve3:pf,QuadraticBezierCurve:mf,QuadraticBezierCurve3:gl,SplineCurve:gf});class is extends Ne{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=t/o,u=e/l,f=[],_=[],x=[],m=[];for(let g=0;g<h;g++){const M=g*u-a;for(let w=0;w<c;w++){const b=w*d-r;_.push(b,-M,0),x.push(0,0,1),m.push(w/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<o;M++){const w=M+c*g,b=M+c*(g+1),T=M+1+c*(g+1),E=M+1+c*g;f.push(w,b,E),f.push(b,T,E)}this.setIndex(f),this.setAttribute("position",new ee(_,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new is(t.width,t.height,t.widthSegments,t.heightSegments)}}class Is extends Ne{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let d=t;const u=(e-t)/i,f=new L,_=new yt;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){const g=r+m/n*a;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),_.x=(f.x/e+1)/2,_.y=(f.y/e+1)/2,h.push(_.x,_.y)}d+=u}for(let x=0;x<i;x++){const m=x*(n+1);for(let g=0;g<n;g++){const M=g+m,w=M,b=M+n+1,T=M+n+2,E=M+1;o.push(w,b,E),o.push(b,T,E)}}this.setIndex(o),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Is(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Si extends Ne{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new L,u=new L,f=[],_=[],x=[],m=[];for(let g=0;g<=n;g++){const M=[],w=g/n,b=a+w*o,T=t*Math.cos(b),E=Math.sqrt(t*t-T*T);let p=0;g===0&&a===0?p=.5/e:g===n&&l===Math.PI&&(p=-.5/e);for(let S=0;S<=e;S++){const C=S/e,R=i+C*r;d.x=-E*Math.cos(R),d.y=T,d.z=E*Math.sin(R),_.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(C+p,1-w),M.push(c++)}h.push(M)}for(let g=0;g<n;g++)for(let M=0;M<e;M++){const w=h[g][M+1],b=h[g][M],T=h[g+1][M],E=h[g+1][M+1];(g!==0||a>0)&&f.push(w,b,E),(g!==n-1||l<Math.PI)&&f.push(b,T,E)}this.setIndex(f),this.setAttribute("position",new ee(_,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Si(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ds extends Ne{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);const l=[],c=[],h=[],d=[],u=new L,f=new L,_=new L;for(let x=0;x<=n;x++){const m=a+x/n*o;for(let g=0;g<=i;g++){const M=g/i*r;f.x=(t+e*Math.cos(m))*Math.cos(M),f.y=(t+e*Math.cos(m))*Math.sin(M),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),u.x=t*Math.cos(M),u.y=t*Math.sin(M),_.subVectors(f,u).normalize(),h.push(_.x,_.y,_.z),d.push(g/i),d.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){const g=(i+1)*x+m-1,M=(i+1)*(x-1)+m-1,w=(i+1)*(x-1)+m,b=(i+1)*x+m;l.push(g,M,b),l.push(M,w,b)}this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ds(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class _l extends Ne{constructor(t=new gl(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new L,l=new L,c=new yt;let h=new L;const d=[],u=[],f=[],_=[];x(),this.setIndex(_),this.setAttribute("position",new ee(d,3)),this.setAttribute("normal",new ee(u,3)),this.setAttribute("uv",new ee(f,2));function x(){for(let w=0;w<e;w++)m(w);m(r===!1?e:0),M(),g()}function m(w){h=t.getPointAt(w/e,h);const b=a.normals[w],T=a.binormals[w];for(let E=0;E<=i;E++){const p=E/i*Math.PI*2,S=Math.sin(p),C=-Math.cos(p);l.x=C*b.x+S*T.x,l.y=C*b.y+S*T.y,l.z=C*b.z+S*T.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function g(){for(let w=1;w<=e;w++)for(let b=1;b<=i;b++){const T=(i+1)*(w-1)+(b-1),E=(i+1)*w+(b-1),p=(i+1)*w+b,S=(i+1)*(w-1)+b;_.push(T,E,S),_.push(E,p,S)}}function M(){for(let w=0;w<=e;w++)for(let b=0;b<=i;b++)c.x=w/e,c.y=b/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new _l(new _f[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function ss(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];if(Mc(i))i.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Mc(i[0])){const r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function $e(s){const t={};for(let e=0;e<s.length;e++){const n=ss(s[e]);for(const i in n)t[i]=n[i]}return t}function Mc(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function xf(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Yh(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}const vf={clone:ss,merge:$e};var Mf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ri extends Li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mf,this.fragmentShader=yf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ss(t.uniforms),this.uniformsGroups=xf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Xt().setHex(i.value);break;case"v2":this.uniforms[n].value=new yt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new L().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Me().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ht().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ce().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Sf extends Ri{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class be extends Li{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vo,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Kh extends be{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new yt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return $t(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return An('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){An('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class bf extends Li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_u,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Ef extends Li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Zh extends Je{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class $h extends Zh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Ya=new ce,yc=new L,Sc=new L;class wf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.mapType=an,this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bs,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;yc.setFromMatrixPosition(t.matrixWorld),e.position.copy(yc),Sc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Sc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Ya.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ya,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===Os||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Ya)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Sr=new L,br=new as,Pn=new L;class Jh extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Sr,br,Pn),Pn.x===1&&Pn.y===1&&Pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sr,br,Pn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){const i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Sr,br,Pn),Pn.x===1&&Pn.y===1&&Pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sr,br,Pn.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}}const ai=new L,bc=new yt,Ec=new yt;class En extends Jh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Wo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(xa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wo*2*Math.atan(Math.tan(xa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ai.x,ai.y).multiplyScalar(-t/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ai.x,ai.y).multiplyScalar(-t/ai.z)}getViewSize(t,e){return this.getViewBounds(t,bc,Ec),e.subVectors(Ec,bc)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(xa*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class xl extends Jh{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Tf extends wf{constructor(){super(new xl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Yo extends Zh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.shadow=new Tf}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const Yi=-90,Ki=1;class vl extends Je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new En(Yi,Ki,t,e);i.layers=this.layers,this.add(i);const r=new En(Yi,Ki,t,e);r.layers=this.layers,this.add(r);const a=new En(Yi,Ki,t,e);a.layers=this.layers,this.add(a);const o=new En(Yi,Ki,t,e);o.layers=this.layers,this.add(o);const l=new En(Yi,Ki,t,e);l.layers=this.layers,this.add(l);const c=new En(Yi,Ki,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Os)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Af extends En{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const wc=new ce;class Rf{constructor(t,e,n=0,i=1/0){this.ray=new hl(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new ll,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):se("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return wc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wc),this}intersectObject(t,e=!0,n=[]){return Ko(t,this,n,e),n.sort(Tc),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Ko(t[i],this,n,e);return n.sort(Tc),n}}function Tc(s,t){return s.distance-t.distance}function Ko(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)Ko(r[a],t,e,!0)}}function Ac(s,t,e,n){const i=Cf(n);switch(e){case Th:return s*t;case Rh:return s*t/i.components*i.byteLength;case sl:return s*t/i.components*i.byteLength;case Ai:return s*t*2/i.components*i.byteLength;case rl:return s*t*2/i.components*i.byteLength;case Ah:return s*t*3/i.components*i.byteLength;case Un:return s*t*4/i.components*i.byteLength;case al:return s*t*4/i.components*i.byteLength;case Nr:case Ur:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Fr:case Or:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case po:case go:return Math.max(s,16)*Math.max(t,8)/4;case fo:case mo:return Math.max(s,8)*Math.max(t,8)/2;case _o:case xo:case Mo:case yo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case vo:case Gr:case So:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case bo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Eo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case wo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case To:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ao:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ro:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Co:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Po:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Lo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Io:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Do:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case No:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Uo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Fo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Oo:case Bo:case ko:return Math.ceil(s/4)*Math.ceil(t/4)*16;case zo:case Go:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Hr:case Ho:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Cf(s){switch(s){case an:case Sh:return{byteLength:1,components:1};case Fs:case bh:case kn:return{byteLength:2,components:1};case nl:case il:return{byteLength:2,components:4};case Bn:case el:case wn:return{byteLength:4,components:1};case Eh:case wh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:tl}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=tl);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Qh(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Pf(s){const t=new WeakMap;function e(l,c){const h=l.array,d=l.usage,u=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,d),l.onUploadCallback();let _;if(h instanceof Float32Array)_=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=s.HALF_FLOAT;else if(h instanceof Uint16Array)_=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=s.SHORT;else if(h instanceof Uint32Array)_=s.UNSIGNED_INT;else if(h instanceof Int32Array)_=s.INT;else if(h instanceof Int8Array)_=s.BYTE;else if(h instanceof Uint8Array)_=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){const d=c.array,u=c.updateRanges;if(s.bindBuffer(h,l),u.length===0)s.bufferSubData(h,0,d);else{u.sort(i);let f=0;for(let _=1;_<u.length;_++){const x=u[f],m=u[_];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,u[f]=m)}u.length=f+1;for(let _=0,x=u.length;_<x;_++){const m=u[_];s.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Lf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,If=`#ifdef USE_ALPHAHASH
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
#endif`,Df=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Uf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ff=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Of=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Bf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kf=`#ifdef USE_BATCHING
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
#endif`,zf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wf=`#ifdef USE_IRIDESCENCE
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
#endif`,Xf=`#ifdef USE_BUMPMAP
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
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$f=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,tp=`#define PI 3.141592653589793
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
} // validated`,ep=`vec3 transformedNormal = objectNormal;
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
#endif`,np=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ip=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ap="gl_FragColor = linearToOutputTexel( gl_FragColor );",op=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lp=`#ifdef USE_ENVMAP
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
#endif`,cp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,hp=`#ifdef USE_ENVMAP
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
#endif`,dp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,up=`#ifdef USE_ENVMAP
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
#endif`,fp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_p=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,xp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Sp=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,bp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ap=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
#endif`,Rp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Cp=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Pp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Lp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ip=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Dp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Np=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Up=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Op=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zp=`#if defined( USE_POINTS_UV )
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
#endif`,Gp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wp=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qp=`#ifdef USE_MORPHTARGETS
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
#endif`,Yp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jp=`#ifdef USE_NORMALMAP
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
#endif`,tm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,em=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,im=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,am=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,om=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,um=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,fm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,pm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,mm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
}`,gm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_m=`#ifdef USE_SKINNING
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
#endif`,xm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vm=`#ifdef USE_SKINNING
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
#endif`,Mm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ym=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Em=`#ifdef USE_TRANSMISSION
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
#endif`,wm=`#ifdef USE_TRANSMISSION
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
#endif`,Tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Cm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Pm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lm=`uniform sampler2D t2D;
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
}`,Im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dm=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Um=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fm=`#include <common>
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
}`,Om=`#if DEPTH_PACKING == 3200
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
}`,Bm=`#define DISTANCE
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
}`,km=`#define DISTANCE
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
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hm=`uniform float scale;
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
}`,Vm=`uniform vec3 diffuse;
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
}`,Wm=`#include <common>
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
}`,Xm=`uniform vec3 diffuse;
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
}`,qm=`#define LAMBERT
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
}`,Ym=`#define LAMBERT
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
}`,Km=`#define MATCAP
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
}`,Zm=`#define MATCAP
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
}`,$m=`#define NORMAL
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
}`,Jm=`#define NORMAL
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
}`,Qm=`#define PHONG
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
}`,jm=`#define PHONG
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
}`,t0=`#define STANDARD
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
}`,e0=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}`,n0=`#define TOON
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
}`,i0=`#define TOON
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
}`,s0=`uniform float size;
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
}`,r0=`uniform vec3 diffuse;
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
}`,a0=`#include <common>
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
}`,o0=`uniform vec3 color;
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
}`,l0=`uniform float rotation;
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
}`,c0=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:Lf,alphahash_pars_fragment:If,alphamap_fragment:Df,alphamap_pars_fragment:Nf,alphatest_fragment:Uf,alphatest_pars_fragment:Ff,aomap_fragment:Of,aomap_pars_fragment:Bf,batching_pars_vertex:kf,batching_vertex:zf,begin_vertex:Gf,beginnormal_vertex:Hf,bsdfs:Vf,iridescence_fragment:Wf,bumpmap_pars_fragment:Xf,clipping_planes_fragment:qf,clipping_planes_pars_fragment:Yf,clipping_planes_pars_vertex:Kf,clipping_planes_vertex:Zf,color_fragment:$f,color_pars_fragment:Jf,color_pars_vertex:Qf,color_vertex:jf,common:tp,defaultnormal_vertex:ep,displacementmap_pars_vertex:np,displacementmap_vertex:ip,emissivemap_fragment:sp,emissivemap_pars_fragment:rp,colorspace_fragment:ap,colorspace_pars_fragment:op,envmap_fragment:lp,envmap_common_pars_fragment:cp,envmap_pars_fragment:hp,envmap_pars_vertex:dp,envmap_physical_pars_fragment:Sp,envmap_vertex:up,fog_vertex:fp,fog_pars_vertex:pp,fog_fragment:mp,fog_pars_fragment:gp,gradientmap_pars_fragment:_p,lightmap_pars_fragment:xp,lights_lambert_fragment:vp,lights_lambert_pars_fragment:Mp,lights_pars_begin:yp,lights_toon_fragment:bp,lights_toon_pars_fragment:Ep,lights_phong_fragment:wp,lights_phong_pars_fragment:Tp,lights_physical_fragment:Ap,lights_physical_pars_fragment:Rp,lights_fragment_begin:Cp,lights_fragment_maps:Pp,lights_fragment_end:Lp,lightprobes_pars_fragment:Ip,logdepthbuf_fragment:Dp,logdepthbuf_pars_fragment:Np,logdepthbuf_pars_vertex:Up,logdepthbuf_vertex:Fp,map_fragment:Op,map_pars_fragment:Bp,map_particle_fragment:kp,map_particle_pars_fragment:zp,metalnessmap_fragment:Gp,metalnessmap_pars_fragment:Hp,morphinstance_vertex:Vp,morphcolor_vertex:Wp,morphnormal_vertex:Xp,morphtarget_pars_vertex:qp,morphtarget_vertex:Yp,normal_fragment_begin:Kp,normal_fragment_maps:Zp,normal_pars_fragment:$p,normal_pars_vertex:Jp,normal_vertex:Qp,normalmap_pars_fragment:jp,clearcoat_normal_fragment_begin:tm,clearcoat_normal_fragment_maps:em,clearcoat_pars_fragment:nm,iridescence_pars_fragment:im,opaque_fragment:sm,packing:rm,premultiplied_alpha_fragment:am,project_vertex:om,dithering_fragment:lm,dithering_pars_fragment:cm,roughnessmap_fragment:hm,roughnessmap_pars_fragment:dm,shadowmap_pars_fragment:um,shadowmap_pars_vertex:fm,shadowmap_vertex:pm,shadowmask_pars_fragment:mm,skinbase_vertex:gm,skinning_pars_vertex:_m,skinning_vertex:xm,skinnormal_vertex:vm,specularmap_fragment:Mm,specularmap_pars_fragment:ym,tonemapping_fragment:Sm,tonemapping_pars_fragment:bm,transmission_fragment:Em,transmission_pars_fragment:wm,uv_pars_fragment:Tm,uv_pars_vertex:Am,uv_vertex:Rm,worldpos_vertex:Cm,background_vert:Pm,background_frag:Lm,backgroundCube_vert:Im,backgroundCube_frag:Dm,cube_vert:Nm,cube_frag:Um,depth_vert:Fm,depth_frag:Om,distance_vert:Bm,distance_frag:km,equirect_vert:zm,equirect_frag:Gm,linedashed_vert:Hm,linedashed_frag:Vm,meshbasic_vert:Wm,meshbasic_frag:Xm,meshlambert_vert:qm,meshlambert_frag:Ym,meshmatcap_vert:Km,meshmatcap_frag:Zm,meshnormal_vert:$m,meshnormal_frag:Jm,meshphong_vert:Qm,meshphong_frag:jm,meshphysical_vert:t0,meshphysical_frag:e0,meshtoon_vert:n0,meshtoon_frag:i0,points_vert:s0,points_frag:r0,shadow_vert:a0,shadow_frag:o0,sprite_vert:l0,sprite_frag:c0};class Ml extends On{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Vh(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ii(5,5,5),r=new Ri({name:"CubemapFromEquirect",uniforms:ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:Qi});r.uniforms.tEquirect.value=e;const a=new Be(i,r),o=e.minFilter;return e.minFilter===ts&&(e.minFilter=qe),new vl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}class jh{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new vl(1,10,null),this._boxMesh=new Be(new Ii(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ci||t.mapping===Ti?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){const i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Jr(s,t,e){return new Ml(s,{minFilter:ts,generateMipmaps:t,type:kn,colorSpace:Vr,depthBuffer:e})}function ls(s,t,e){return new Ri({name:s,uniforms:t,vertexShader:Yt.cube_vert,fragmentShader:e,side:tn,blending:Qi,depthTest:!1,depthWrite:!1})}function Rc(s){return ls(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Cc(s){return ls(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const h0=256,Pc=256,d0=512;class u0{constructor(t){this._cubeMapGenerator=new jh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){const i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Xo(6/r),16),h0),o=Math.min(2*a,Pc),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Jr(a,!1,!1),n.texture.minFilter=qe);const d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=f0());const u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,i=t.mapping===ci||t.mapping===Ti?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Xo(i),Pc),d0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Jr(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function f0(){return ls("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const gt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Dn={basic:{uniforms:$e([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:$e([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Xt(0)},envMapIntensity:{value:1}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:$e([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:$e([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:$e([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:$e([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:$e([gt.points,gt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:$e([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:$e([gt.common,gt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:$e([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:$e([gt.sprite,gt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distance:{uniforms:$e([gt.common,gt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distance_vert,fragmentShader:Yt.distance_frag},shadow:{uniforms:$e([gt.lights,gt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Dn.physical={uniforms:$e([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};const Er={r:0,b:0,g:0},p0=new ce,td=new Ht;td.set(-1,0,0,0,1,0,0,0,1);function m0(s,t,e,n,i,r){const a=new Xt(0);let o=i===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,_=null;function x(T){let E=T.isScene===!0?T.background:null;if(E&&E.isTexture){const p=E.mapping;(p===ci||p===Ti||p===Ir||p===Dr)&&T.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=m(T):E=t.get(E)}return E}function m(T){const E=T.background;let p=f.get(T);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(T,p));const S=T.backgroundBlurriness;if(p.texture!==E||p.version!==E.pmremVersion||p.blurriness!==S){const C=E.image;if(!(C&&(E.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;_===null&&(_=new u0(s)),p.renderTarget=_.fromTexture(E,S,p.renderTarget),p.texture!==E&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),E.addEventListener("dispose",p.onTextureDispose),p.texture=E),p.version=E.pmremVersion,p.blurriness=S}return p.renderTarget.texture}function g(T){let E=!1;const p=x(T);p===null?w(a,o):p&&p.isColor&&(w(p,1),E=!0);const S=s.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function M(T,E){const p=x(E);p&&p.isCubeTexture?(c===void 0&&(c=new Be(new Ii(1,1,1),new Ri({name:"BackgroundCubeMaterial",uniforms:ss(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(p0.makeRotationFromEuler(E.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(td),c.material.toneMapped=ne.getTransfer(p.colorSpace)!==oe,(h!==p||d!==p.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=p,d=p.version,u=s.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Be(new is(2,2),new Ri({name:"BackgroundMaterial",uniforms:ss(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=ne.getTransfer(p.colorSpace)!==oe,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||d!==p.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=p,d=p.version,u=s.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function w(T,E){T.getRGB(Er,Yh(s)),e.buffers.color.setClear(Er.r,Er.g,Er.b,E,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(T,E=1){a.set(T),o=E,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,w(a,o)},render:g,addToRenderList:M,dispose:b}}function g0(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let r=i,a=!1;function o(D,F,N,H,V){let J=!1;const k=d(D,H,N,F);r!==k&&(r=k,c(r.object)),J=f(D,H,N,V),J&&_(D,H,N,V),V!==null&&t.update(V,s.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,b(D,F,N,H),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return s.createVertexArray()}function c(D){return s.bindVertexArray(D)}function h(D){return s.deleteVertexArray(D)}function d(D,F,N,H){const V=H.wireframe===!0;let J=n[F.id];J===void 0&&(J={},n[F.id]=J);const k=D.isInstancedMesh===!0?D.id:0;let j=J[k];j===void 0&&(j={},J[k]=j);let X=j[N.id];X===void 0&&(X={},j[N.id]=X);let tt=X[V];return tt===void 0&&(tt=u(l()),X[V]=tt),tt}function u(D){const F=[],N=[],H=[];for(let V=0;V<e;V++)F[V]=0,N[V]=0,H[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:N,attributeDivisors:H,object:D,attributes:{},index:null}}function f(D,F,N,H){const V=r.attributes,J=F.attributes;let k=0;const j=N.getAttributes();for(const X in j)if(j[X].location>=0){const Mt=V[X];let St=J[X];if(St===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(St=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(St=D.instanceColor)),Mt===void 0||Mt.attribute!==St||St&&Mt.data!==St.data)return!0;k++}return r.attributesNum!==k||r.index!==H}function _(D,F,N,H){const V={},J=F.attributes;let k=0;const j=N.getAttributes();for(const X in j)if(j[X].location>=0){let Mt=J[X];Mt===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(Mt=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(Mt=D.instanceColor));const St={};St.attribute=Mt,Mt&&Mt.data&&(St.data=Mt.data),V[X]=St,k++}r.attributes=V,r.attributesNum=k,r.index=H}function x(){const D=r.newAttributes;for(let F=0,N=D.length;F<N;F++)D[F]=0}function m(D){g(D,0)}function g(D,F){const N=r.newAttributes,H=r.enabledAttributes,V=r.attributeDivisors;N[D]=1,H[D]===0&&(s.enableVertexAttribArray(D),H[D]=1),V[D]!==F&&(s.vertexAttribDivisor(D,F),V[D]=F)}function M(){const D=r.newAttributes,F=r.enabledAttributes;for(let N=0,H=F.length;N<H;N++)F[N]!==D[N]&&(s.disableVertexAttribArray(N),F[N]=0)}function w(D,F,N,H,V,J,k){k===!0?s.vertexAttribIPointer(D,F,N,V,J):s.vertexAttribPointer(D,F,N,H,V,J)}function b(D,F,N,H){x();const V=H.attributes,J=N.getAttributes(),k=F.defaultAttributeValues;for(const j in J){const X=J[j];if(X.location>=0){let tt=V[j];if(tt===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(tt=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(tt=D.instanceColor)),tt!==void 0){const Mt=tt.normalized,St=tt.itemSize,Qt=t.get(tt);if(Qt===void 0)continue;const Z=Qt.buffer,_t=Qt.type,Et=Qt.bytesPerElement,It=_t===s.INT||_t===s.UNSIGNED_INT||tt.gpuType===el;if(tt.isInterleavedBufferAttribute){const xt=tt.data,Gt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,we=tt.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Nt=0;Nt<X.locationSize;Nt++)g(X.location+Nt,xt.meshPerAttribute);D.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Nt=0;Nt<X.locationSize;Nt++)m(X.location+Nt);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let Nt=0;Nt<X.locationSize;Nt++)w(X.location+Nt,St/X.locationSize,_t,Mt,Gt*Et,(we+St/X.locationSize*Nt)*Et,It)}else{if(tt.isInstancedBufferAttribute){for(let xt=0;xt<X.locationSize;xt++)g(X.location+xt,tt.meshPerAttribute);D.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let xt=0;xt<X.locationSize;xt++)m(X.location+xt);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let xt=0;xt<X.locationSize;xt++)w(X.location+xt,St/X.locationSize,_t,Mt,St*Et,St/X.locationSize*xt*Et,It)}}else if(k!==void 0){const Mt=k[j];if(Mt!==void 0)switch(Mt.length){case 2:s.vertexAttrib2fv(X.location,Mt);break;case 3:s.vertexAttrib3fv(X.location,Mt);break;case 4:s.vertexAttrib4fv(X.location,Mt);break;default:s.vertexAttrib1fv(X.location,Mt)}}}}M()}function T(){C();for(const D in n){const F=n[D];for(const N in F){const H=F[N];for(const V in H){const J=H[V];for(const k in J)h(J[k].object),delete J[k];delete H[V]}}delete n[D]}}function E(D){if(n[D.id]===void 0)return;const F=n[D.id];for(const N in F){const H=F[N];for(const V in H){const J=H[V];for(const k in J)h(J[k].object),delete J[k];delete H[V]}}delete n[D.id]}function p(D){for(const F in n){const N=n[F];for(const H in N){const V=N[H];if(V[D.id]===void 0)continue;const J=V[D.id];for(const k in J)h(J[k].object),delete J[k];delete V[D.id]}}}function S(D){for(const F in n){const N=n[F],H=D.isInstancedMesh===!0?D.id:0,V=N[H];if(V!==void 0){for(const J in V){const k=V[J];for(const j in k)h(k[j].object),delete k[j];delete V[J]}delete N[H],Object.keys(N).length===0&&delete n[F]}}}function C(){R(),a=!0,r!==i&&(r=i,c(r.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:p,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function _0(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function x0(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const p=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(p){return!(p!==Un&&n.convert(p)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){const S=p===kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==an&&p!==wn&&!S&&n.convert(p)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Bt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),E=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:b,maxSamples:T,samples:E}}function v0(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new qn,o=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const _=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=s.get(d);if(!i||_===null||_.length===0||r&&!m)r?h(null):c();else{const M=r?0:n,w=M*4;let b=g.clippingState||null;l.value=b,b=h(_,u,w,f);for(let T=0;T!==w;++T)b[T]=e[T];g.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,_){const x=d!==null?d.length:0;let m=null;if(x!==0){if(m=l.value,_!==!0||m===null){const g=f+x*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,b=f;w!==x;++w,b+=4)a.copy(d[w]).applyMatrix4(M,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}const Lc=256,M0=3,y0=20,ed=256,nd=16,S0=3,b0=new L,E0=new Xt;class Qr{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new jh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){const{size:a=256,position:o=b0}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,_=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(E0));const m=new vl(n,i,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=_,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Lc,Xo(t))}_fromTexture(t,e){t.mapping===ci||t.mapping===Ti?this._setSize(t.image.length===0?Lc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=Jr(t,!1,!1),n=Math.log2(t)-M0;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Jr(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=w0(),this._integrationMaterial=T0());const e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/nd);for(let a=0;a<=n;a++){const o=Qr.lodToRoughness(a,n);if(a>n-S0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(ed*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=A0());const n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}}function w0(){return ls("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ed}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function T0(){return ls("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:nd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function A0(){return ls("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${y0}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function R0(s){let t=new WeakMap,e=new WeakMap,n=null;function i(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){const f=u.mapping;if(f===Ir||f===Dr)if(t.has(u)){const _=t.get(u).texture;return o(_,u.mapping)}else{const _=u.image;if(_&&_.height>0){const x=new Ml(_.height);return x.fromEquirectangularTexture(s,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const f=u.mapping,_=f===Ir||f===Dr,x=f===ci||f===Ti;if(_||x){let m=e.get(u);const g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Qr(s)),m=_?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{const M=u.image;return _&&M&&M.height>0||x&&M&&l(M)?(n===null&&(n=new Qr(s)),m=_?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===Ir?u.mapping=ci:f===Dr&&(u.mapping=Ti),u}function l(u){let f=0;const _=6;for(let x=0;x<_;x++)u[x]!==void 0&&f++;return f===_}function c(u){const f=u.target;f.removeEventListener("dispose",c);const _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function h(u){const f=u.target;f.removeEventListener("dispose",h);const _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function C0(s){const t={};function e(n){if(t[n]!==void 0)return t[n];const i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&An("WebGLRenderer: "+n+" extension not supported."),i}}}function P0(s,t,e,n){const i={},r=new WeakMap,a=new FinalizationRegistry(_=>delete i[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(const m in _.attributes)t.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete i[_.id],a.unregister(_);const x=r.get(_);x&&(t.remove(x),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(_){const x=_.attributes;for(const m in x)t.update(x[m],s.ARRAY_BUFFER)}function d(_){const x=_.index,m=_.attributes.position;let g=0;if(m===void 0)return;const M=x!==null?x.count:m.count-1,w=m.count>=65535?zh:kh,b=new w(Math.ceil(M/3)*6,1),T=b.array;if(x!==null){const p=x.array;g=x.version;for(let S=0,C=0;S<M;S+=3){const R=p[S+0],D=p[S+1],F=p[S+2];T[C++]=R,T[C++]=D,T[C++]=D,T[C++]=F,T[C++]=F,T[C++]=R}}else{g=m.version;for(let p=0,S=0;p<M;p+=3){const C=p+0,R=p+1,D=p+2;T[S++]=C,T[S++]=R,T[S++]=R,T[S++]=D,T[S++]=D,T[S++]=C}}b.version=g;const E=r.get(_);E&&t.remove(E),r.set(_,b)}function u(_){const x=r.get(_);if(x){const m=_.index;m!==null&&x.version<m.version&&d(_)}else d(_);return r.get(_)}function f(){for(const _ in i){const x=i[_].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function L0(s,t,e){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){s.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(s.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let x=0;for(let m=0;m<f;m++)x+=u[m];e.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function I0(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:se("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function D0(s,t,e){const n=new WeakMap,i=new Me;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let R=function(){S.dispose(),n.delete(o),o.removeEventListener("dispose",R)};var f=R;u!==void 0&&u.texture.dispose();const _=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let b=0;_===!0&&(b=1),x===!0&&(b=2),m===!0&&(b=3);let T=o.attributes.position.count*b,E=1;T>t.maxTextureSize&&(E=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const p=new Float32Array(T*E*4*d),S=new Fh(p,T,E,d);S.type=wn,S.needsUpdate=!0;const C=b*4;for(let D=0;D<d;D++){const F=g[D],N=M[D],H=w[D],V=T*E*4*D;for(let J=0;J<F.count;J++){const k=J*C;_===!0&&(i.fromBufferAttribute(F,J),p[V+k+0]=i.x,p[V+k+1]=i.y,p[V+k+2]=i.z,p[V+k+3]=0),x===!0&&(i.fromBufferAttribute(N,J),p[V+k+4]=i.x,p[V+k+5]=i.y,p[V+k+6]=i.z,p[V+k+7]=0),m===!0&&(i.fromBufferAttribute(H,J),p[V+k+8]=i.x,p[V+k+9]=i.y,p[V+k+10]=i.z,p[V+k+11]=H.itemSize===4?i.w:1)}}u={count:d,texture:S,size:new yt(T,E)},n.set(o,u),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let _=0;for(let m=0;m<c.length;m++)_+=c[m];const x=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(s,"morphTargetBaseInfluence",x),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function N0(s,t,e,n,i){let r=new WeakMap;function a(c){const h=i.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}const U0={[mh]:"LINEAR_TONE_MAPPING",[gh]:"REINHARD_TONE_MAPPING",[_h]:"CINEON_TONE_MAPPING",[sa]:"ACES_FILMIC_TONE_MAPPING",[vh]:"AGX_TONE_MAPPING",[Mh]:"NEUTRAL_TONE_MAPPING",[xh]:"CUSTOM_TONE_MAPPING"};function F0(s,t,e,n,i,r){const a=new On(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Ne;h.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ee([0,2,0,0,2,0],2));const d=new Sf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Be(h,d),f=new xl(-1,1,1,-1,0,1);let _=null,x=null,m=!1,g,M=null,w=[],b=!1,T=performance.now();this.setSize=function(E,p){a.setSize(E,p),o!==null&&o.setSize(E,p),l!==null&&l.setSize(E,p);for(let S=0;S<w.length;S++){const C=w[S];C.setSize&&C.setSize(E,p)}},this.setEffects=function(E){w=E,b=w.length>0&&w[0].isRenderPass===!0;const p=a.width,S=a.height;w.length>0&&o===null&&(o=new On(p,S,{type:kn,depthBuffer:!1,stencilBuffer:!1}),l=new On(p,S,{type:kn,depthBuffer:!1,stencilBuffer:!1}));const C=i===!0&&w.some(R=>R.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new ns(p,S),r===!0&&(c.format=Kn,c.type=es)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let R=0;R<w.length;R++){const D=w[R];D.setSize&&D.setSize(p,S),C&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(E,p){if(m||E.toneMapping===Jn&&w.length===0)return!1;if(M=p,p!==null){const S=p.width,C=p.height;(a.width!==S||a.height!==C)&&this.setSize(S,C)}return b===!1&&E.setRenderTarget(a),g=E.toneMapping,E.toneMapping=Jn,!0},this.hasRenderPass=function(){return b},this.end=function(E){E.toneMapping=g,m=!0;const p=performance.now(),S=(p-T)/1e3;T=p;let C=a,R=o;for(let D=0;D<w.length;D++){const F=w[D];F.enabled!==!1&&(F.render(E,R,C,S),F.needsSwap!==!1&&(C=R,R=R===o?l:o))}if(_!==E.outputColorSpace||x!==E.toneMapping){_=E.outputColorSpace,x=E.toneMapping,d.defines={},ne.getTransfer(_)===oe&&(d.defines.SRGB_TRANSFER="");const D=U0[x];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,E.setRenderTarget(M),E.render(u,f),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}const id=new Ye,sd=new ns(1,1),rd=new Wh(1),ad=new Fh,od=new Uu,ld=new Vh,Ic=[],Dc=[],Nc=new Float32Array(16),Uc=new Float32Array(9),Fc=new Float32Array(4);function cs(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Ic[i];if(r===void 0&&(r=new Float32Array(i),Ic[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ue(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Fe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function oa(s,t){let e=Dc[t];e===void 0&&(e=new Int32Array(t),Dc[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function O0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function B0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;s.uniform2fv(this.addr,t),Fe(e,t)}}function k0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;s.uniform3fv(this.addr,t),Fe(e,t)}}function z0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;s.uniform4fv(this.addr,t),Fe(e,t)}}function G0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,n))return;Fc.set(n),s.uniformMatrix2fv(this.addr,!1,Fc),Fe(e,n)}}function H0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,n))return;Uc.set(n),s.uniformMatrix3fv(this.addr,!1,Uc),Fe(e,n)}}function V0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,n))return;Nc.set(n),s.uniformMatrix4fv(this.addr,!1,Nc),Fe(e,n)}}function W0(s,t){const e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function X0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;s.uniform2iv(this.addr,t),Fe(e,t)}}function q0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;s.uniform3iv(this.addr,t),Fe(e,t)}}function Y0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;s.uniform4iv(this.addr,t),Fe(e,t)}}function K0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Z0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;s.uniform2uiv(this.addr,t),Fe(e,t)}}function $0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;s.uniform3uiv(this.addr,t),Fe(e,t)}}function J0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;s.uniform4uiv(this.addr,t),Fe(e,t)}}function la(s){return s.version===0&&(s.compareFunction=Lh,s.needsUpdate=!0),s}function Q0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=la(sd):r=id,e.setTexture2D(t||r,i)}function j0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||od,i)}function tg(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=la(rd):r=ld,e.setTextureCube(t||r,i)}function eg(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ad,i)}function ng(s){switch(s){case 5126:return O0;case 35664:return B0;case 35665:return k0;case 35666:return z0;case 35674:return G0;case 35675:return H0;case 35676:return V0;case 5124:case 35670:return W0;case 35667:case 35671:return X0;case 35668:case 35672:return q0;case 35669:case 35673:return Y0;case 5125:return K0;case 36294:return Z0;case 36295:return $0;case 36296:return J0;case 35678:case 36198:case 36298:case 36306:case 35682:return Q0;case 35679:case 36299:case 36307:return j0;case 35680:case 36300:case 36308:case 36293:return tg;case 36289:case 36303:case 36311:case 36292:return eg}}function ig(s,t){s.uniform1fv(this.addr,t)}function sg(s,t){const e=cs(t,this.size,2);s.uniform2fv(this.addr,e)}function rg(s,t){const e=cs(t,this.size,3);s.uniform3fv(this.addr,e)}function ag(s,t){const e=cs(t,this.size,4);s.uniform4fv(this.addr,e)}function og(s,t){const e=cs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function lg(s,t){const e=cs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function cg(s,t){const e=cs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function hg(s,t){s.uniform1iv(this.addr,t)}function dg(s,t){s.uniform2iv(this.addr,t)}function ug(s,t){s.uniform3iv(this.addr,t)}function fg(s,t){s.uniform4iv(this.addr,t)}function pg(s,t){s.uniform1uiv(this.addr,t)}function mg(s,t){s.uniform2uiv(this.addr,t)}function gg(s,t){s.uniform3uiv(this.addr,t)}function _g(s,t){s.uniform4uiv(this.addr,t)}function xg(s,t,e){const n=this.cache,i=t.length,r=oa(e,i);Ue(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=la(sd):a=id;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function vg(s,t,e){const n=this.cache,i=t.length,r=oa(e,i);Ue(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||od,r[a])}function Mg(s,t,e){const n=this.cache,i=t.length,r=oa(e,i);Ue(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=la(rd):a=ld;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function yg(s,t,e){const n=this.cache,i=t.length,r=oa(e,i);Ue(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||ad,r[a])}function Sg(s){switch(s){case 5126:return ig;case 35664:return sg;case 35665:return rg;case 35666:return ag;case 35674:return og;case 35675:return lg;case 35676:return cg;case 5124:case 35670:return hg;case 35667:case 35671:return dg;case 35668:case 35672:return ug;case 35669:case 35673:return fg;case 5125:return pg;case 36294:return mg;case 36295:return gg;case 36296:return _g;case 35678:case 36198:case 36298:case 36306:case 35682:return xg;case 35679:case 36299:case 36307:return vg;case 35680:case 36300:case 36308:case 36293:return Mg;case 36289:case 36303:case 36311:case 36292:return yg}}class bg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ng(e.type)}}class Eg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Sg(e.type)}}class wg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const Ka=/(\w+)(\])?(\[|\.)?/g;function Oc(s,t){s.seq.push(t),s.map[t.id]=t}function Tg(s,t,e){const n=s.name,i=n.length;for(Ka.lastIndex=0;;){const r=Ka.exec(n),a=Ka.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Oc(e,c===void 0?new bg(o,s,t):new Eg(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new wg(o),Oc(e,d)),e=d}}}class Br{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Tg(o,l,this)}const i=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function Bc(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Ag=37297;let Rg=0;function Cg(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const kc=new Ht;function Pg(s){ne._getMatrix(kc,ne.workingColorSpace,s);const t=`mat3( ${kc.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(s)){case Wr:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function zc(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Cg(s.getShaderSource(t),o)}else return r}function Lg(s,t){const e=Pg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Ig={[mh]:"Linear",[gh]:"Reinhard",[_h]:"Cineon",[sa]:"ACESFilmic",[vh]:"AgX",[Mh]:"Neutral",[xh]:"Custom"};function Dg(s,t){const e=Ig[t];return e===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const wr=new L;function Ng(){ne.getLuminanceCoefficients(wr);const s=wr.x.toFixed(4),t=wr.y.toFixed(4),e=wr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ug(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Es).join(`
`)}function Fg(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Og(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Es(s){return s!==""}function Gc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Hc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Bg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zo(s){return s.replace(Bg,kg)}function kg(s,t){const e=Yt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Zo(e)}const zg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vc(s){return s.replace(zg,Gg)}function Gg(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Wc(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const Hg={[Rs]:"SHADOWMAP_TYPE_PCF",[Ss]:"SHADOWMAP_TYPE_VSM"};function Vg(s){return Hg[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Wg={[Ti]:"ENVMAP_MODE_REFRACTION"};function Xg(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Wg[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const qg={[ph]:"ENVMAP_BLENDING_MULTIPLY",[pu]:"ENVMAP_BLENDING_MIX",[mu]:"ENVMAP_BLENDING_ADD"};function Yg(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":qg[s.combine]||"ENVMAP_BLENDING_NONE"}function Kg(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Vg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Xg(e),d=Yg(e),u=Ug(e),f=Fg(r),_=i.createProgram();let x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Es).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Es).join(`
`),m.length>0&&(m+=`
`)):(x=[Wc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Es).join(`
`),m=[Wc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Jn?"#define TONE_MAPPING":"",e.toneMapping!==Jn?Yt.tonemapping_pars_fragment:"",e.toneMapping!==Jn?Dg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,Lg("linearToOutputTexel",e.outputColorSpace),Ng(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Es).join(`
`)),a=Zo(a),a=Gc(a,e),a=Hc(a,e),o=Zo(o),o=Gc(o,e),o=Hc(o,e),a=Vc(a),o=Vc(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Xl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=g+x+a,w=g+m+o,b=Bc(i,i.VERTEX_SHADER,M),T=Bc(i,i.FRAGMENT_SHADER,w);i.attachShader(_,b),i.attachShader(_,T),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function E(R){if(s.debug.checkShaderErrors){const D=i.getProgramInfoLog(_)||"",F=i.getShaderInfoLog(b)||"",N=i.getShaderInfoLog(T)||"",H=D.trim(),V=F.trim(),J=N.trim();let k=!0,j=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,b,T);else{const X=zc(i,b,"vertex"),tt=zc(i,T,"fragment");se("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+H+`
`+X+`
`+tt)}else H!==""?Bt("WebGLProgram: Program Info Log:",H):(V===""||J==="")&&(j=!1);j&&(R.diagnostics={runnable:k,programLog:H,vertexShader:{log:V,prefix:x},fragmentShader:{log:J,prefix:m}})}i.deleteShader(b),i.deleteShader(T),p=new Br(i,_),S=Og(i,_)}let p;this.getUniforms=function(){return p===void 0&&E(this),p};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(_,Ag)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Rg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=T,this}let Zg=0;class $g{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Jg(t),e.set(t,n)),n}}class Jg{constructor(t){this.id=Zg++,this.code=t,this.usedTimes=0}}function Qg(s){return s===Ai||s===Gr||s===Hr}function jg(s,t,e,n,i,r){const a=new ll,o=new $g,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return l.add(p),p===0?"uv":`uv${p}`}function _(p,S,C,R,D,F){const N=R.fog,H=D.geometry,V=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?R.environment:null,J=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,k=t.get(p.envMap||V,J),j=u[p.type];let X=n.precision;p.precision!==null&&(X=n.getMaxPrecision(p.precision),X!==p.precision&&Bt("WebGLProgram.getParameters:",p.precision,"not supported, using",X,"instead."));const tt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Mt=tt!==void 0?tt.length:0;let St=0;H.morphAttributes.position!==void 0&&(St=1),H.morphAttributes.normal!==void 0&&(St=2),H.morphAttributes.color!==void 0&&(St=3);let Qt,Z,_t,Et;if(j){const pt=Dn[j];Qt=pt.vertexShader,Z=pt.fragmentShader}else{Qt=p.vertexShader,Z=p.fragmentShader;const pt=o.getVertexShaderStage(p),qt=o.getFragmentShaderStage(p);o.update(p,pt,qt),_t=pt.id,Et=qt.id}const It=s.getRenderTarget(),xt=s.state.buffers.depth.getReversed(),Gt=D.isInstancedMesh===!0,we=D.isBatchedMesh===!0,Nt=!!p.map,ae=!!p.matcap,pe=!!k,jt=pe&&k.isPMREMTexture===!0,ze=!!p.aoMap,ye=!!p.lightMap,ln=!!p.bumpMap&&p.wireframe===!1,me=!!p.normalMap,gn=!!p.displacementMap,Ge=!!p.emissiveMap,en=!!p.metalnessMap,cn=!!p.roughnessMap,hn=p.anisotropy>0,U=p.clearcoat>0,dn=p.diffuseRoughness>0,ge=p.dispersion>0,_e=p.retroreflectivity>0,lt=p.iridescence>0,Pe=p.sheen>0,Ut=p.transmission>0,kt=hn&&!!p.anisotropyMap,A=U&&!!p.clearcoatMap,v=U&&!!p.clearcoatNormalMap,O=U&&!!p.clearcoatRoughnessMap,nt=dn&&!!p.diffuseRoughnessMap,$=lt&&!!p.iridescenceMap,at=lt&&!!p.iridescenceThicknessMap,ct=Pe&&!!p.sheenColorMap,Y=Pe&&!!p.sheenRoughnessMap,K=!!p.specularMap,ot=!!p.specularColorMap,bt=!!p.specularIntensityMap,P=Ut&&!!p.transmissionMap,q=Ut&&!!p.thicknessMap,it=!!p.gradientMap,rt=!!p.alphaMap,ut=p.alphaTest>0,ft=!!p.alphaHash,Ft=!!p.extensions;let st=Jn;p.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(st=s.toneMapping);const Vt=jt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Rt={shaderID:j,shaderType:p.type,shaderName:p.name,vertexShader:Qt,fragmentShader:Z,defines:p.defines,customVertexShaderID:_t,customFragmentShaderID:Et,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:X,batching:we,batchingColor:we&&D._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&D.instanceColor!==null,instancingMorph:Gt&&D.morphTexture!==null,outputColorSpace:It===null?s.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:ne.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Nt,matcap:ae,envMap:pe,envMapMode:pe&&k.mapping,envMapPMREM:jt,envMapMaxLod:jt?Vt.length-1:null,envMapSize:jt?Vt[0].width:null,aoMap:ze,lightMap:ye,bumpMap:ln,normalMap:me,displacementMap:gn,emissiveMap:Ge,normalMapObjectSpace:me&&p.normalMapType===xu,normalMapTangentSpace:me&&p.normalMapType===Vo,packedNormalMap:me&&p.normalMapType===Vo&&Qg(p.normalMap.format),metalnessMap:en,roughnessMap:cn,anisotropy:hn,anisotropyMap:kt,clearcoat:U,clearcoatMap:A,clearcoatNormalMap:v,clearcoatRoughnessMap:O,diffuseRoughness:dn,diffuseRoughnessMap:nt,dispersion:ge,retroreflection:_e,iridescence:lt,iridescenceMap:$,iridescenceThicknessMap:at,sheen:Pe,sheenColorMap:ct,sheenRoughnessMap:Y,specularMap:K,specularColorMap:ot,specularIntensityMap:bt,transmission:Ut,transmissionMap:P,thicknessMap:q,gradientMap:it,opaque:p.transparent===!1&&p.blending===Cs&&p.alphaToCoverage===!1,alphaMap:rt,alphaTest:ut,alphaHash:ft,combine:p.combine,mapUv:Nt&&f(p.map.channel),aoMapUv:ze&&f(p.aoMap.channel),lightMapUv:ye&&f(p.lightMap.channel),bumpMapUv:ln&&f(p.bumpMap.channel),normalMapUv:me&&f(p.normalMap.channel),displacementMapUv:gn&&f(p.displacementMap.channel),emissiveMapUv:Ge&&f(p.emissiveMap.channel),metalnessMapUv:en&&f(p.metalnessMap.channel),roughnessMapUv:cn&&f(p.roughnessMap.channel),anisotropyMapUv:kt&&f(p.anisotropyMap.channel),clearcoatMapUv:A&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:$&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:at&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:Y&&f(p.sheenRoughnessMap.channel),specularMapUv:K&&f(p.specularMap.channel),specularColorMapUv:ot&&f(p.specularColorMap.channel),specularIntensityMapUv:bt&&f(p.specularIntensityMap.channel),transmissionMapUv:P&&f(p.transmissionMap.channel),thicknessMapUv:q&&f(p.thicknessMap.channel),alphaMapUv:rt&&f(p.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(me||hn),vertexNormals:!!H.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!H.attributes.uv&&(Nt||rt),fog:!!N,useFog:p.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||H.attributes.normal===void 0&&me===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:xt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:St,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(pt=>pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:st,decodeVideoTexture:Nt&&p.map.isVideoTexture===!0&&ne.getTransfer(p.map.colorSpace)===oe,decodeVideoTextureEmissive:Ge&&p.emissiveMap.isVideoTexture===!0&&ne.getTransfer(p.emissiveMap.colorSpace)===oe,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===rn,flipSided:p.side===tn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Ft&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&p.extensions.multiDraw===!0||we)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Rt.vertexUv1s=l.has(1),Rt.vertexUv2s=l.has(2),Rt.vertexUv3s=l.has(3),l.clear(),Rt}function x(p){const S=[];if(p.shaderID?S.push(p.shaderID):(S.push(p.customVertexShaderID),S.push(p.customFragmentShaderID)),p.defines!==void 0)for(const C in p.defines)S.push(C),S.push(p.defines[C]);return p.isRawShaderMaterial===!1&&(m(S,p),g(S,p)),S.push(p.customProgramCacheKey),S.join()}function m(p,S){p.push(S.precision),p.push(S.outputColorSpace),p.push(S.envMapMode),p.push(S.envMapPMREM),p.push(S.envMapMaxLod),p.push(S.envMapSize),p.push(S.mapUv),p.push(S.alphaMapUv),p.push(S.lightMapUv),p.push(S.aoMapUv),p.push(S.bumpMapUv),p.push(S.normalMapUv),p.push(S.displacementMapUv),p.push(S.emissiveMapUv),p.push(S.metalnessMapUv),p.push(S.roughnessMapUv),p.push(S.anisotropyMapUv),p.push(S.clearcoatMapUv),p.push(S.clearcoatNormalMapUv),p.push(S.clearcoatRoughnessMapUv),p.push(S.diffuseRoughnessMapUv),p.push(S.iridescenceMapUv),p.push(S.iridescenceThicknessMapUv),p.push(S.sheenColorMapUv),p.push(S.sheenRoughnessMapUv),p.push(S.specularMapUv),p.push(S.specularColorMapUv),p.push(S.specularIntensityMapUv),p.push(S.transmissionMapUv),p.push(S.thicknessMapUv),p.push(S.combine),p.push(S.fogExp2),p.push(S.sizeAttenuation),p.push(S.morphTargetsCount),p.push(S.numSunLights),p.push(S.numDirLights),p.push(S.numPointLights),p.push(S.numSpotLights),p.push(S.numSpotLightMaps),p.push(S.numHemiLights),p.push(S.numRectAreaLights),p.push(S.numSunLightShadows),p.push(S.numDirLightShadows),p.push(S.numPointLightShadows),p.push(S.numSpotLightShadows),p.push(S.numSpotLightShadowsWithMaps),p.push(S.numLightProbeGrids),p.push(S.shadowMapType),p.push(S.toneMapping),p.push(S.numClippingPlanes),p.push(S.numClipIntersection),p.push(S.depthPacking)}function g(p,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function M(p){const S=u[p.type];let C;if(S){const R=Dn[S];C=vf.clone(R.uniforms)}else C=p.uniforms;return C}function w(p,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new Kg(s,S,p,i),c.push(C),h.set(S,C)),C}function b(p){if(--p.usedTimes===0){const S=c.indexOf(p);c[S]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function T(p){o.remove(p)}function E(){o.dispose()}return{getParameters:_,getProgramCacheKey:x,getUniforms:M,acquireProgram:w,releaseProgram:b,releaseShaderCache:T,programs:c,dispose:E}}function t_(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function e_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Xc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function qc(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,_,x,m,g){let M=s[t];return M===void 0?(M={id:u.id,object:u,geometry:f,material:_,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},s[t]=M):(M.id=u.id,M.object=u,M.geometry=f,M.material=_,M.materialVariant=a(u),M.groupOrder=x,M.renderOrder=u.renderOrder,M.z=m,M.group=g),t++,M}function l(u,f,_,x,m,g,M){M.reversedDepth===!0&&(m=-m);const w=o(u,f,_,x,m,g);_.transmission>0?n.push(w):_.transparent===!0?i.push(w):e.push(w)}function c(u,f,_,x,m,g){const M=o(u,f,_,x,m,g);_.transmission>0?n.unshift(M):_.transparent===!0?i.unshift(M):e.unshift(M)}function h(u,f){e.length>1&&e.sort(u||e_),n.length>1&&n.sort(f||Xc),i.length>1&&i.sort(f||Xc)}function d(){for(let u=t,f=s.length;u<f;u++){const _=s[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:h}}function n_(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new qc,s.set(n,[a])):i>=r.length?(a=new qc,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function i_(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new Xt};break;case"SpotLight":e={position:new L,direction:new L,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function s_(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let r_=0;function a_(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function o_(s){const t=new i_,e=s_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new L,r=new ce,a=new ce;function o(c){let h=0,d=0,u=0,f=0,_=0,x=0,m=0,g=0,M=0,w=0,b=0,T=0,E=0,p=0,S=0,C=0;c.sort(a_);for(let D=0,F=c.length;D<F;D++){const N=c[D],H=N.color,V=N.intensity,J=N.distance;let k=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Ai?k=N.shadow.map.texture:k=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=H.r*V,d+=H.g*V,u+=H.b*V;else if(N.isSunLight){const j=t.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const X=N.shadow,tt=e.get(N);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[_]=tt,n.sunShadowMap[_]=k;const Mt=X.getViewportCount();for(let St=0;St<Mt;St++)n.sunShadowMatrix[x+St]=X.getMatrix(St),n.sunShadowCascade[x+St]=X._cascadeData[St];x+=Mt,_++}n.sun[f]=j,f++}else if(N.isDirectionalLight){const j=t.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const X=N.shadow,tt=e.get(N);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,n.directionalShadow[m]=tt,n.directionalShadowMap[m]=k,n.directionalShadowMatrix[m]=N.shadow.matrix,T++}n.directional[m]=j,m++}else if(N.isSpotLight){const j=t.get(N);j.position.setFromMatrixPosition(N.matrixWorld),j.color.copy(H).multiplyScalar(V),j.distance=J,j.coneCos=Math.cos(N.angle),j.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),j.decay=N.decay,n.spot[M]=j;const X=N.shadow;if(N.map&&(n.spotLightMap[S]=N.map,S++,X.updateMatrices(N),N.castShadow&&C++),n.spotLightMatrix[M]=X.matrix,N.castShadow){const tt=e.get(N);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,n.spotShadow[M]=tt,n.spotShadowMap[M]=k,p++}M++}else if(N.isRectAreaLight){const j=t.get(N);j.color.copy(H).multiplyScalar(V),j.halfWidth.set(N.width*.5,0,0),j.halfHeight.set(0,N.height*.5,0),n.rectArea[w]=j,w++}else if(N.isPointLight){const j=t.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),j.distance=N.distance,j.decay=N.decay,N.castShadow){const X=N.shadow,tt=e.get(N);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,tt.shadowCameraNear=X.camera.near,tt.shadowCameraFar=X.camera.far,n.pointShadow[g]=tt,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=N.shadow.matrix,E++}n.point[g]=j,g++}else if(N.isHemisphereLight){const j=t.get(N);j.skyColor.copy(N.color).multiplyScalar(V),j.groundColor.copy(N.groundColor).multiplyScalar(V),n.hemi[b]=j,b++}}w>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const R=n.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==M||R.rectAreaLength!==w||R.hemiLength!==b||R.numSunShadows!==_||R.numDirectionalShadows!==T||R.numPointShadows!==E||R.numSpotShadows!==p||R.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=m,n.spot.length=M,n.rectArea.length=w,n.point.length=g,n.hemi.length=b,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,R.sunLength=f,R.directionalLength=m,R.pointLength=g,R.spotLength=M,R.rectAreaLength=w,R.hemiLength=b,R.numSunShadows=_,R.numDirectionalShadows=T,R.numPointShadows=E,R.numSpotShadows=p,R.numSpotMaps=S,n.version=r_++)}function l(c,h){let d=0,u=0,f=0,_=0,x=0,m=0;const g=h.matrixWorldInverse;for(let M=0,w=c.length;M<w;M++){const b=c[M];if(b.isSunLight){const T=n.sun[d];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(g),d++}else if(b.isDirectionalLight){const T=n.directional[u];T.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(g),u++}else if(b.isSpotLight){const T=n.spot[_];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(g),_++}else if(b.isRectAreaLight){const T=n.rectArea[x];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){const T=n.point[f];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){const T=n.hemi[m];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Yc(s){const t=new o_(s),e=[],n=[],i=[];function r(d){h.camera=d,e.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),i.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function l_(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new Yc(s),t.set(i,[o])):r>=a.length?(o=new Yc(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const c_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,h_=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,d_=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],u_=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Kc=new ce,Ms=new L,Za=new L;function f_(s,t,e){let n=new Bs;const i=new yt,r=new yt,a=new Me,o=new bf,l=new Ef,c={},h=e.maxTextureSize,d={[wi]:tn,[tn]:wi,[rn]:rn},u=new Ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:c_,fragmentShader:h_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const _=new Ne;_.setAttribute("position",new jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Be(_,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rs;let g=this.type;this.render=function(E,p,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Zd&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rs);const C=s.getRenderTarget(),R=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),F=s.state;F.setBlending(Qi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const N=g!==this.type;N&&p.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(V=>V.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,V=E.length;H<V;H++){const J=E[H],k=J.shadow;if(k===void 0){Bt("WebGLShadowMap:",J,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);const j=k.getFrameExtents();i.multiply(j),r.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/j.x),i.x=r.x*j.x,k.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/j.y),i.y=r.y*j.y,k.mapSize.y=r.y));const X=s.state.buffers.depth.getReversed();if(k.camera._reversedDepth=X,k.map===null||N===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Ss){if(J.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new On(i.x,i.y,{format:Ai,type:kn,minFilter:qe,magFilter:qe,generateMipmaps:!1}),k.map.texture.name=J.name+".shadowMap",k.map.depthTexture=new ns(i.x,i.y,wn),k.map.depthTexture.name=J.name+".shadowMapDepth",k.map.depthTexture.format=ti,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ee,k.map.depthTexture.magFilter=Ee}else J.isPointLight?(k.map=new Ml(i.x),k.map.depthTexture=new Wh(i.x,Bn)):(k.map=new On(i.x,i.y),k.map.depthTexture=new ns(i.x,i.y,Bn)),k.map.depthTexture.name=J.name+".shadowMap",k.map.depthTexture.format=ti,this.type===Rs?(k.map.depthTexture.compareFunction=X?Ph:Ch,k.map.depthTexture.minFilter=qe,k.map.depthTexture.magFilter=qe):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ee,k.map.depthTexture.magFilter=Ee);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==i.x||k.map.height!==i.y)&&k.map.setSize(i.x,i.y);const tt=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();J.isPointLight!==!0&&k.updateMatrices(J,S);const Mt=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:S.layers;for(let St=0;St<tt;St++){const Qt=k.getCamera(St);if(J.isPointLight){const Z=k.camera,_t=k.matrix,Et=J.distance||Z.far;Et!==Z.far&&(Z.far=Et,Z.updateProjectionMatrix()),Ms.setFromMatrixPosition(J.matrixWorld),Z.position.copy(Ms),Za.copy(Z.position),Za.add(d_[St]),Z.up.copy(u_[St]),Z.lookAt(Za),Z.updateMatrixWorld(),_t.makeTranslation(-Ms.x,-Ms.y,-Ms.z),Kc.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Kc,Z.coordinateSystem,Z.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)s.setRenderTarget(k.map,St),s.clear();else{St===0&&(s.setRenderTarget(k.map),s.clear());const Z=k.getViewport(St);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),F.viewport(a)}n=k.getFrustum(St),b(p,S,Qt,J,Mt,this.type)}k.isPointLightShadow!==!0&&this.type===Ss&&M(k,S),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(C,R,D)};function M(E,p){const S=t.update(x);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new On(i.x,i.y,{format:Ai,type:kn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(p,null,S,u,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(p,null,S,f,x,null)}function w(E,p,S,C){let R=null;const D=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)R=D;else if(R=S.isPointLight===!0?l:o,s.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){const F=R.uuid,N=p.uuid;let H=c[F];H===void 0&&(H={},c[F]=H);let V=H[N];V===void 0&&(V=R.clone(),H[N]=V,p.addEventListener("dispose",T)),R=V}if(R.visible=p.visible,R.wireframe=p.wireframe,C===Ss?R.side=p.shadowSide!==null?p.shadowSide:p.side:R.side=p.shadowSide!==null?p.shadowSide:d[p.side],R.alphaMap=p.alphaMap,R.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,R.map=p.map,R.clipShadows=p.clipShadows,R.clippingPlanes=p.clippingPlanes,R.clipIntersection=p.clipIntersection,R.displacementMap=p.displacementMap,R.displacementScale=p.displacementScale,R.displacementBias=p.displacementBias,R.wireframeLinewidth=p.wireframeLinewidth,R.linewidth=p.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const F=s.properties.get(R);F.light=S}return R}function b(E,p,S,C,R,D){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===Ss)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);const H=t.update(E),V=E.material;if(Array.isArray(V)){const J=H.groups;for(let k=0,j=J.length;k<j;k++){const X=J[k],tt=V[X.materialIndex];if(tt&&tt.visible){const Mt=w(E,tt,C,D);E.onBeforeShadow(s,E,p,S,H,Mt,X),s.renderBufferDirect(S,null,H,Mt,E,X),E.onAfterShadow(s,E,p,S,H,Mt,X)}}}else if(V.visible){const J=w(E,V,C,D);E.onBeforeShadow(s,E,p,S,H,J,null),s.renderBufferDirect(S,null,H,J,E,null),E.onAfterShadow(s,E,p,S,H,J,null)}}const N=E.children;for(let H=0,V=N.length;H<V;H++)b(N[H],p,S,C,R,D)}function T(E){E.target.removeEventListener("dispose",T);for(const S in c){const C=c[S],R=E.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function p_(s,t){function e(){let P=!1;const q=new Me;let it=null;const rt=new Me(0,0,0,0);return{setMask:function(ut){it!==ut&&!P&&(s.colorMask(ut,ut,ut,ut),it=ut)},setLocked:function(ut){P=ut},setClear:function(ut,ft,Ft,st,Vt){Vt===!0&&(ut*=st,ft*=st,Ft*=st),q.set(ut,ft,Ft,st),rt.equals(q)===!1&&(s.clearColor(ut,ft,Ft,st),rt.copy(q))},reset:function(){P=!1,it=null,rt.set(-1,0,0,0)}}}function n(){let P=!1,q=!1,it=null,rt=null,ut=null;return{setReversed:function(ft){if(q!==ft){const Ft=t.get("EXT_clip_control");ft?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),q=ft;const st=ut;ut=null,this.setClear(st)}},getReversed:function(){return q},setTest:function(ft){ft?xt(s.DEPTH_TEST):Gt(s.DEPTH_TEST)},setMask:function(ft){it!==ft&&!P&&(s.depthMask(ft),it=ft)},setFunc:function(ft){if(q&&(ft=Ru[ft]),rt!==ft){switch(ft){case so:s.depthFunc(s.NEVER);break;case ro:s.depthFunc(s.ALWAYS);break;case ao:s.depthFunc(s.LESS);break;case Ns:s.depthFunc(s.LEQUAL);break;case oo:s.depthFunc(s.EQUAL);break;case lo:s.depthFunc(s.GEQUAL);break;case co:s.depthFunc(s.GREATER);break;case ho:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}rt=ft}},setLocked:function(ft){P=ft},setClear:function(ft){ut!==ft&&(ut=ft,q&&(ft=1-ft),s.clearDepth(ft))},reset:function(){P=!1,it=null,rt=null,ut=null,q=!1}}}function i(){let P=!1,q=null,it=null,rt=null,ut=null,ft=null,Ft=null,st=null,Vt=null;return{setTest:function(Rt){P||(Rt?xt(s.STENCIL_TEST):Gt(s.STENCIL_TEST))},setMask:function(Rt){q!==Rt&&!P&&(s.stencilMask(Rt),q=Rt)},setFunc:function(Rt,pt,qt){(it!==Rt||rt!==pt||ut!==qt)&&(s.stencilFunc(Rt,pt,qt),it=Rt,rt=pt,ut=qt)},setOp:function(Rt,pt,qt){(ft!==Rt||Ft!==pt||st!==qt)&&(s.stencilOp(Rt,pt,qt),ft=Rt,Ft=pt,st=qt)},setLocked:function(Rt){P=Rt},setClear:function(Rt){Vt!==Rt&&(s.clearStencil(Rt),Vt=Rt)},reset:function(){P=!1,q=null,it=null,rt=null,ut=null,ft=null,Ft=null,st=null,Vt=null}}}const r=new e,a=new n,o=new i;let l={};const c=new WeakMap;let h={},d={},u={},f=new WeakMap,_=[],x=null,m=!1,g=null,M=null,w=null,b=null,T=null,E=null,p=null,S=new Xt(0,0,0),C=0,R=!1,D=null,F=null,N=null,H=null,V=null;const J=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,j=0;const X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(X)[1]),k=j>=1):X.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),k=j>=2);let tt=null,Mt={};const St=s.getParameter(s.SCISSOR_BOX),Qt=s.getParameter(s.VIEWPORT),Z=new Me().fromArray(St),_t=new Me().fromArray(Qt);function Et(P,q,it,rt){const ut=new Uint8Array(4),ft=s.createTexture();s.bindTexture(P,ft),s.texParameteri(P,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(P,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ft=0;Ft<it;Ft++)P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY?s.texImage3D(q,0,s.RGBA,1,1,rt,0,s.RGBA,s.UNSIGNED_BYTE,ut):s.texImage2D(q+Ft,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ut);return ft}const It={};It[s.TEXTURE_2D]=Et(s.TEXTURE_2D,s.TEXTURE_2D,1),It[s.TEXTURE_CUBE_MAP]=Et(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[s.TEXTURE_2D_ARRAY]=Et(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),It[s.TEXTURE_3D]=Et(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(s.DEPTH_TEST),a.setFunc(Ns),me(!1),gn(zl),xt(s.CULL_FACE),ye(Qi);function xt(P){h[P]!==!0&&(s.enable(P),h[P]=!0)}function Gt(P){h[P]!==!1&&(s.disable(P),h[P]=!1)}function we(P,q){return P===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===q&&u[s.READ_FRAMEBUFFER]===q?!1:(s.bindFramebuffer(s.FRAMEBUFFER,q),u[s.DRAW_FRAMEBUFFER]=q,u[s.READ_FRAMEBUFFER]=q,!0):u[P]===q?!1:(s.bindFramebuffer(P,q),u[P]=q,!0)}function Nt(P){return P===s.FRAMEBUFFER&&(P=s.DRAW_FRAMEBUFFER),u[P]||null}function ae(P,q){let it=_,rt=!1;if(P){it=f.get(q),it===void 0&&(it=[],f.set(q,it));const ut=P.textures;if(it.length!==ut.length||it[0]!==s.COLOR_ATTACHMENT0){for(let ft=0,Ft=ut.length;ft<Ft;ft++)it[ft]=s.COLOR_ATTACHMENT0+ft;it.length=ut.length,rt=!0}}else it[0]!==s.BACK&&(it[0]=s.BACK,rt=!0);rt&&s.drawBuffers(it)}function pe(P){return x!==P?(s.useProgram(P),x=P,!0):!1}const jt={[Ji]:s.FUNC_ADD,[Jd]:s.FUNC_SUBTRACT,[Qd]:s.FUNC_REVERSE_SUBTRACT};jt[jd]=s.MIN,jt[tu]=s.MAX;const ze={[eu]:s.ZERO,[nu]:s.ONE,[iu]:s.SRC_COLOR,[uh]:s.SRC_ALPHA,[cu]:s.SRC_ALPHA_SATURATE,[ou]:s.DST_COLOR,[ru]:s.DST_ALPHA,[su]:s.ONE_MINUS_SRC_COLOR,[fh]:s.ONE_MINUS_SRC_ALPHA,[lu]:s.ONE_MINUS_DST_COLOR,[au]:s.ONE_MINUS_DST_ALPHA,[hu]:s.CONSTANT_COLOR,[du]:s.ONE_MINUS_CONSTANT_COLOR,[uu]:s.CONSTANT_ALPHA,[fu]:s.ONE_MINUS_CONSTANT_ALPHA};function ye(P,q,it,rt,ut,ft,Ft,st,Vt,Rt){if(P===Qi){m===!0&&(Gt(s.BLEND),m=!1);return}if(m===!1&&(xt(s.BLEND),m=!0),P!==$d){if(P!==g||Rt!==R){if((M!==Ji||T!==Ji)&&(s.blendEquation(s.FUNC_ADD),M=Ji,T=Ji),Rt)switch(P){case Cs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Gl:s.blendFunc(s.ONE,s.ONE);break;case Hl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Vl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:se("WebGLState: Invalid blending: ",P);break}else switch(P){case Cs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Gl:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Hl:se("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vl:se("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:se("WebGLState: Invalid blending: ",P);break}w=null,b=null,E=null,p=null,S.set(0,0,0),C=0,g=P,R=Rt}return}ut=ut||q,ft=ft||it,Ft=Ft||rt,(q!==M||ut!==T)&&(s.blendEquationSeparate(jt[q],jt[ut]),M=q,T=ut),(it!==w||rt!==b||ft!==E||Ft!==p)&&(s.blendFuncSeparate(ze[it],ze[rt],ze[ft],ze[Ft]),w=it,b=rt,E=ft,p=Ft),(st.equals(S)===!1||Vt!==C)&&(s.blendColor(st.r,st.g,st.b,Vt),S.copy(st),C=Vt),g=P,R=!1}function ln(P,q){P.side===rn?Gt(s.CULL_FACE):xt(s.CULL_FACE);let it=P.side===tn;q&&(it=!it),me(it),P.blending===Cs&&P.transparent===!1?ye(Qi):ye(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);const rt=P.stencilWrite;o.setTest(rt),rt&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),en(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?xt(s.SAMPLE_ALPHA_TO_COVERAGE):Gt(s.SAMPLE_ALPHA_TO_COVERAGE)}function me(P){D!==P&&(P?s.frontFace(s.CW):s.frontFace(s.CCW),D=P)}function gn(P){P!==Yd?(xt(s.CULL_FACE),P!==F&&(P===zl?s.cullFace(s.BACK):P===Kd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Gt(s.CULL_FACE),F=P}function Ge(P){P!==N&&(k&&s.lineWidth(P),N=P)}function en(P,q,it){P?(xt(s.POLYGON_OFFSET_FILL),(H!==q||V!==it)&&(H=q,V=it,a.getReversed()&&(q=-q,it=-it),s.polygonOffset(q,it))):Gt(s.POLYGON_OFFSET_FILL)}function cn(P){P?xt(s.SCISSOR_TEST):Gt(s.SCISSOR_TEST)}function hn(P){P===void 0&&(P=s.TEXTURE0+J-1),tt!==P&&(s.activeTexture(P),tt=P)}function U(P,q,it){it===void 0&&(tt===null?it=s.TEXTURE0+J-1:it=tt);let rt=Mt[it];rt===void 0&&(rt={type:void 0,texture:void 0},Mt[it]=rt),(rt.type!==P||rt.texture!==q)&&(tt!==it&&(s.activeTexture(it),tt=it),s.bindTexture(P,q||It[P]),rt.type=P,rt.texture=q)}function dn(){const P=Mt[tt];P!==void 0&&P.type!==void 0&&(s.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function ge(){try{s.compressedTexImage2D(...arguments)}catch(P){se("WebGLState:",P)}}function _e(){try{s.compressedTexImage3D(...arguments)}catch(P){se("WebGLState:",P)}}function lt(){try{s.texSubImage2D(...arguments)}catch(P){se("WebGLState:",P)}}function Pe(){try{s.texSubImage3D(...arguments)}catch(P){se("WebGLState:",P)}}function Ut(){try{s.compressedTexSubImage2D(...arguments)}catch(P){se("WebGLState:",P)}}function kt(){try{s.compressedTexSubImage3D(...arguments)}catch(P){se("WebGLState:",P)}}function A(){try{s.texStorage2D(...arguments)}catch(P){se("WebGLState:",P)}}function v(){try{s.texStorage3D(...arguments)}catch(P){se("WebGLState:",P)}}function O(){try{s.texImage2D(...arguments)}catch(P){se("WebGLState:",P)}}function nt(){try{s.texImage3D(...arguments)}catch(P){se("WebGLState:",P)}}function $(P){return d[P]!==void 0?d[P]:s.getParameter(P)}function at(P,q){d[P]!==q&&(s.pixelStorei(P,q),d[P]=q)}function ct(P){Z.equals(P)===!1&&(s.scissor(P.x,P.y,P.z,P.w),Z.copy(P))}function Y(P){_t.equals(P)===!1&&(s.viewport(P.x,P.y,P.z,P.w),_t.copy(P))}function K(P,q){let it=c.get(q);it===void 0&&(it=new WeakMap,c.set(q,it));let rt=it.get(P);rt===void 0&&(rt=s.getUniformBlockIndex(q,P.name),s.uniformBlockBinding(q,rt,rt),it.set(P,rt))}function ot(P,q,it){const ut=c.get(q).get(P);l[ut]!==it&&(s.bindBufferBase(s.UNIFORM_BUFFER,ut,it),l[ut]=it)}function bt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},tt=null,Mt={},u={},l={},f=new WeakMap,_=[],x=null,m=!1,g=null,M=null,w=null,b=null,T=null,E=null,p=null,S=new Xt(0,0,0),C=0,R=!1,D=null,F=null,N=null,H=null,V=null,Z.set(0,0,s.canvas.width,s.canvas.height),_t.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:Gt,bindFramebuffer:we,getBoundFramebuffer:Nt,drawBuffers:ae,useProgram:pe,setBlending:ye,setMaterial:ln,setFlipSided:me,setCullFace:gn,setLineWidth:Ge,setPolygonOffset:en,setScissorTest:cn,activeTexture:hn,bindTexture:U,unbindTexture:dn,compressedTexImage2D:ge,compressedTexImage3D:_e,texImage2D:O,texImage3D:nt,pixelStorei:at,getParameter:$,updateUBOMapping:K,uniformBlockBinding:ot,texStorage2D:A,texStorage3D:v,texSubImage2D:lt,texSubImage3D:Pe,compressedTexSubImage2D:Ut,compressedTexSubImage3D:kt,scissor:ct,viewport:Y,reset:bt}}function m_(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new yt,h=new WeakMap,d=new Set;let u;const f=new WeakMap,_=new Set,x=new FinalizationRegistry(A=>_.delete(A));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,v){return m?new OffscreenCanvas(A,v):Xr("canvas")}function M(A,v,O){let nt=1;const $=kt(A);if(($.width>O||$.height>O)&&(nt=O/Math.max($.width,$.height)),nt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const at=Math.floor(nt*$.width),ct=Math.floor(nt*$.height);u===void 0&&(u=g(at,ct));const Y=v?g(at,ct):u;return Y.width=at,Y.height=ct,Y.getContext("2d").drawImage(A,0,0,at,ct),Bt("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+at+"x"+ct+")."),Y}else return"data"in A&&Bt("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),A;return A}function w(A){return A.type===wn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function b(A){s.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(A,v,O,nt,$,at=!1){if(A!==null){if(s[A]!==void 0)return s[A];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ct;nt&&(ct=t.get("EXT_texture_norm16"),ct||Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=v;if(v===s.RED&&(O===s.FLOAT&&(Y=s.R32F),O===s.HALF_FLOAT&&(Y=s.R16F),O===s.UNSIGNED_BYTE&&(Y=s.R8),O===s.UNSIGNED_SHORT&&ct&&(Y=ct.R16_EXT),O===s.SHORT&&ct&&(Y=ct.R16_SNORM_EXT)),v===s.RED_INTEGER&&(O===s.UNSIGNED_BYTE&&(Y=s.R8UI),O===s.UNSIGNED_SHORT&&(Y=s.R16UI),O===s.UNSIGNED_INT&&(Y=s.R32UI),O===s.BYTE&&(Y=s.R8I),O===s.SHORT&&(Y=s.R16I),O===s.INT&&(Y=s.R32I)),v===s.RG&&(O===s.FLOAT&&(Y=s.RG32F),O===s.HALF_FLOAT&&(Y=s.RG16F),O===s.UNSIGNED_BYTE&&(Y=s.RG8),O===s.UNSIGNED_SHORT&&ct&&(Y=ct.RG16_EXT),O===s.SHORT&&ct&&(Y=ct.RG16_SNORM_EXT)),v===s.RG_INTEGER&&(O===s.UNSIGNED_BYTE&&(Y=s.RG8UI),O===s.UNSIGNED_SHORT&&(Y=s.RG16UI),O===s.UNSIGNED_INT&&(Y=s.RG32UI),O===s.BYTE&&(Y=s.RG8I),O===s.SHORT&&(Y=s.RG16I),O===s.INT&&(Y=s.RG32I)),v===s.RGB_INTEGER&&(O===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),O===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),O===s.UNSIGNED_INT&&(Y=s.RGB32UI),O===s.BYTE&&(Y=s.RGB8I),O===s.SHORT&&(Y=s.RGB16I),O===s.INT&&(Y=s.RGB32I)),v===s.RGBA_INTEGER&&(O===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),O===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),O===s.UNSIGNED_INT&&(Y=s.RGBA32UI),O===s.BYTE&&(Y=s.RGBA8I),O===s.SHORT&&(Y=s.RGBA16I),O===s.INT&&(Y=s.RGBA32I)),v===s.RGB&&(O===s.UNSIGNED_SHORT&&ct&&(Y=ct.RGB16_EXT),O===s.SHORT&&ct&&(Y=ct.RGB16_SNORM_EXT),O===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),O===s.UNSIGNED_INT_10F_11F_11F_REV&&(Y=s.R11F_G11F_B10F)),v===s.RGBA){const K=at?Wr:ne.getTransfer($);O===s.FLOAT&&(Y=s.RGBA32F),O===s.HALF_FLOAT&&(Y=s.RGBA16F),O===s.UNSIGNED_BYTE&&(Y=K===oe?s.SRGB8_ALPHA8:s.RGBA8),O===s.UNSIGNED_SHORT&&ct&&(Y=ct.RGBA16_EXT),O===s.SHORT&&ct&&(Y=ct.RGBA16_SNORM_EXT),O===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),O===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function p(A,v){let O;return A?v===null||v===Bn||v===es?O=s.DEPTH24_STENCIL8:v===wn?O=s.DEPTH32F_STENCIL8:v===Fs&&(O=s.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Bn||v===es?O=s.DEPTH_COMPONENT24:v===wn?O=s.DEPTH_COMPONENT32F:v===Fs&&(O=s.DEPTH_COMPONENT16),O}function S(A,v){return w(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ee&&A.minFilter!==qe?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function C(A){const v=new WeakRef(A);n.get(A).__ref=v,_.add(v),x.register(A,v,v)}function R(A){const v=n.get(A).__ref;v!==void 0&&(_.delete(v),x.unregister(v))}function D(A){N(A.target)}function F(A){H(A.target)}function N(A){A.removeEventListener("dispose",D),R(A),J(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&d.delete(A)}function H(A){A.removeEventListener("dispose",F),R(A),j(A)}function V(){for(const A of _){const v=A.deref();v!==void 0&&(v.isRenderTarget===!0?H(v):N(v))}_.clear(),d.clear()}function J(A){const v=n.get(A);if(v.__webglInit===void 0)return;const O=A.source,nt=f.get(O);if(nt){const $=nt[v.__cacheKey];$.usedTimes--,$.usedTimes===0&&k(A),Object.keys(nt).length===0&&f.delete(O)}n.remove(A)}function k(A){const v=n.get(A);s.deleteTexture(v.__webglTexture);const O=A.source,nt=f.get(O);delete nt[v.__cacheKey],a.memory.textures--}function j(A){const v=n.get(A);v.__depthDisposeCallback&&v.__depthDisposeCallback();const O=A.depthTexture;if(O&&O.renderTarget===A&&N(O),A.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(v.__webglFramebuffer[$]))for(let at=0;at<v.__webglFramebuffer[$].length;at++)s.deleteFramebuffer(v.__webglFramebuffer[$][at]);else s.deleteFramebuffer(v.__webglFramebuffer[$]);v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer[$])}else{if(Array.isArray(v.__webglFramebuffer))for(let $=0;$<v.__webglFramebuffer.length;$++)s.deleteFramebuffer(v.__webglFramebuffer[$]);else s.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&s.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let $=0;$<v.__webglColorRenderbuffer.length;$++)v.__webglColorRenderbuffer[$]&&s.deleteRenderbuffer(v.__webglColorRenderbuffer[$]);v.__webglDepthRenderbuffer&&s.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const nt=A.textures;for(let $=0,at=nt.length;$<at;$++){const ct=n.get(nt[$]);ct.__webglTexture&&(s.deleteTexture(ct.__webglTexture),a.memory.textures--),n.remove(nt[$])}n.remove(A)}let X=0;function tt(){X=0}function Mt(){return X}function St(A){X=A}function Qt(){const A=X;return A>=i.maxTextures&&Bt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+i.maxTextures),X+=1,A}function Z(A){const v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.mipmapsAutoUpdate),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function _t(A,v){const O=n.get(A);if(A.isVideoTexture&&Pe(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&O.__version!==A.version){const nt=A.image;if(nt===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{ye(O,A,v);return}}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,O.__webglTexture,s.TEXTURE0+v)}function Et(A,v){const O=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){ye(O,A,v);return}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,O.__webglTexture,s.TEXTURE0+v)}function It(A,v){const O=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){ye(O,A,v);return}e.bindTexture(s.TEXTURE_3D,O.__webglTexture,s.TEXTURE0+v)}function xt(A,v){const O=n.get(A);if(A.version>0&&O.__version!==A.version){ln(O,A,v);return}e.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+v)}const Gt={[Us]:s.REPEAT,[$n]:s.CLAMP_TO_EDGE,[uo]:s.MIRRORED_REPEAT},we={[Ee]:s.NEAREST,[ga]:s.NEAREST_MIPMAP_NEAREST,[Wl]:s.NEAREST_MIPMAP_LINEAR,[qe]:s.LINEAR,[gu]:s.LINEAR_MIPMAP_NEAREST,[ts]:s.LINEAR_MIPMAP_LINEAR},Nt={[Mu]:s.NEVER,[Lh]:s.ALWAYS,[yu]:s.LESS,[Ch]:s.LEQUAL,[Su]:s.EQUAL,[Ph]:s.GEQUAL,[bu]:s.GREATER,[Eu]:s.NOTEQUAL};function ae(A,v){let O=v.magFilter,nt=v.minFilter;if(v.type===wn&&v.format!==ti&&v.format!==Kn&&t.has("OES_texture_float_linear")===!1&&((O!==Ee||nt!==Ee&&nt!==ga)&&An("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=Ee,nt=nt!==Ee&&nt!==qe&&v.mipmaps.length>0?ga:Ee),s.texParameteri(A,s.TEXTURE_WRAP_S,Gt[v.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,Gt[v.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,Gt[v.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,we[O]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,we[nt]),v.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Nt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ee||v.minFilter!==Wl&&v.minFilter!==ts||v.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const $=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,i.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function pe(A,v){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",D),C(v));const nt=v.source;let $=f.get(nt);$===void 0&&($={},f.set(nt,$));const at=Z(v);if(at!==A.__cacheKey){$[at]===void 0&&($[at]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,O=!0),$[at].usedTimes++;const ct=$[A.__cacheKey];ct!==void 0&&($[A.__cacheKey].usedTimes--,ct.usedTimes===0&&k(v)),A.__cacheKey=at,A.__webglTexture=$[at].texture}return O}function jt(A,v,O){return Math.floor(Math.floor(A/O)/v)}function ze(A,v,O,nt){const at=A.updateRanges;if(at.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,v.width,v.height,O,nt,v.data);else{at.sort((bt,P)=>bt.start-P.start);let ct=0;for(let bt=1;bt<at.length;bt++){const P=at[ct],q=at[bt],it=P.start+P.count,rt=jt(q.start,v.width,4),ut=jt(P.start,v.width,4);q.start<=it+1&&rt===ut&&jt(q.start+q.count-1,v.width,4)===rt?P.count=Math.max(P.count,q.start+q.count-P.start):(++ct,at[ct]=q)}at.length=ct+1;const Y=e.getParameter(s.UNPACK_ROW_LENGTH),K=e.getParameter(s.UNPACK_SKIP_PIXELS),ot=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,v.width);for(let bt=0,P=at.length;bt<P;bt++){const q=at[bt],it=Math.floor(q.start/4),rt=Math.ceil(q.count/4),ut=it%v.width,ft=Math.floor(it/v.width),Ft=rt,st=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(s.UNPACK_SKIP_ROWS,ft),e.texSubImage2D(s.TEXTURE_2D,0,ut,ft,Ft,st,O,nt,v.data)}A.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Y),e.pixelStorei(s.UNPACK_SKIP_PIXELS,K),e.pixelStorei(s.UNPACK_SKIP_ROWS,ot)}}function ye(A,v,O){let nt=s.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(nt=s.TEXTURE_2D_ARRAY),v.isData3DTexture&&(nt=s.TEXTURE_3D);const $=pe(A,v),at=v.source;e.bindTexture(nt,A.__webglTexture,s.TEXTURE0+O);const ct=n.get(at);if(at.version!==ct.__version||$===!0){if(e.activeTexture(s.TEXTURE0+O),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){const st=ne.getPrimaries(ne.workingColorSpace),Vt=v.colorSpace===Nn?null:ne.getPrimaries(v.colorSpace),Rt=v.colorSpace===Nn||st===Vt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}e.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment);let K=M(v.image,!1,i.maxTextureSize);K=Ut(v,K);const ot=r.convert(v.format,v.colorSpace),bt=r.convert(v.type);let P=E(v.internalFormat,ot,bt,v.normalized,v.colorSpace,v.isVideoTexture);ae(nt,v);let q;const it=v.mipmaps,rt=v.isVideoTexture!==!0,ut=ct.__version===void 0||$===!0,ft=at.dataReady,Ft=S(v,K);if(v.isDepthTexture)P=p(v.format===Kn,v.type),ut&&(rt?e.texStorage2D(s.TEXTURE_2D,1,P,K.width,K.height):e.texImage2D(s.TEXTURE_2D,0,P,K.width,K.height,0,ot,bt,null));else if(v.isDataTexture)if(it.length>0){rt&&ut&&e.texStorage2D(s.TEXTURE_2D,Ft,P,it[0].width,it[0].height);for(let st=0,Vt=it.length;st<Vt;st++)q=it[st],rt?ft&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,q.width,q.height,ot,bt,q.data):e.texImage2D(s.TEXTURE_2D,st,P,q.width,q.height,0,ot,bt,q.data);v.generateMipmaps=!1}else rt?(ut&&e.texStorage2D(s.TEXTURE_2D,Ft,P,K.width,K.height),ft&&ze(v,K,ot,bt)):e.texImage2D(s.TEXTURE_2D,0,P,K.width,K.height,0,ot,bt,K.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){rt&&ut&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ft,P,it[0].width,it[0].height,K.depth);for(let st=0,Vt=it.length;st<Vt;st++)if(q=it[st],v.format!==Un)if(ot!==null)if(rt){if(ft)if(v.layerUpdates.size>0){const Rt=Ac(q.width,q.height,v.format,v.type);for(const pt of v.layerUpdates){const qt=q.data.subarray(pt*Rt/q.data.BYTES_PER_ELEMENT,(pt+1)*Rt/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,pt,q.width,q.height,1,ot,qt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,q.width,q.height,K.depth,ot,q.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,st,P,q.width,q.height,K.depth,0,q.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?ft&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,q.width,q.height,K.depth,ot,bt,q.data):e.texImage3D(s.TEXTURE_2D_ARRAY,st,P,q.width,q.height,K.depth,0,ot,bt,q.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{rt&&ut&&e.texStorage2D(s.TEXTURE_2D,Ft,P,it[0].width,it[0].height);for(let st=0,Vt=it.length;st<Vt;st++)q=it[st],v.format!==Un?ot!==null?rt?ft&&e.compressedTexSubImage2D(s.TEXTURE_2D,st,0,0,q.width,q.height,ot,q.data):e.compressedTexImage2D(s.TEXTURE_2D,st,P,q.width,q.height,0,q.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?ft&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,q.width,q.height,ot,bt,q.data):e.texImage2D(s.TEXTURE_2D,st,P,q.width,q.height,0,ot,bt,q.data)}else if(v.isDataArrayTexture)if(rt){if(ut&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ft,P,K.width,K.height,K.depth),ft)if(v.layerUpdates.size>0){const st=Ac(K.width,K.height,v.format,v.type);for(const Vt of v.layerUpdates){const Rt=K.data.subarray(Vt*st/K.data.BYTES_PER_ELEMENT,(Vt+1)*st/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Vt,K.width,K.height,1,ot,bt,Rt)}v.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ot,bt,K.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,P,K.width,K.height,K.depth,0,ot,bt,K.data);else if(v.isData3DTexture)rt?(ut&&e.texStorage3D(s.TEXTURE_3D,Ft,P,K.width,K.height,K.depth),ft&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ot,bt,K.data)):e.texImage3D(s.TEXTURE_3D,0,P,K.width,K.height,K.depth,0,ot,bt,K.data);else if(v.isFramebufferTexture){if(ut)if(rt)e.texStorage2D(s.TEXTURE_2D,Ft,P,K.width,K.height);else{let st=K.width,Vt=K.height;for(let Rt=0;Rt<Ft;Rt++)e.texImage2D(s.TEXTURE_2D,Rt,P,st,Vt,0,ot,bt,null),st>>=1,Vt>>=1}}else if(v.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){const st=s.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==st){st.appendChild(K),d.add(v),st.onpaint=qt=>{const Te=qt.changedElements;for(const _n of d)Te.includes(_n.image)&&(_n.needsUpdate=!0)},st.requestPaint();return}let Vt;try{Vt=st.getElementImageDefaultSize(K)}catch(qt){if(qt.name!=="InvalidStateError")throw qt;st.requestPaint();return}const Rt=Math.ceil(Vt.width),pt=Math.ceil(Vt.height);if(Rt===0||pt===0)return;(ut||A.__width!==Rt||A.__height!==pt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Rt,pt,0,s.RGBA,s.UNSIGNED_BYTE,null),A.__width=Rt,A.__height=pt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,K,{width:Rt,height:pt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(it.length>0){if(rt&&ut){const st=kt(it[0]);e.texStorage2D(s.TEXTURE_2D,Ft,P,st.width,st.height)}for(let st=0,Vt=it.length;st<Vt;st++)q=it[st],rt?ft&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,ot,bt,q):e.texImage2D(s.TEXTURE_2D,st,P,ot,bt,q);v.generateMipmaps=!1}else if(rt){if(ut){const st=kt(K);e.texStorage2D(s.TEXTURE_2D,Ft,P,st.width,st.height)}ft&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ot,bt,K)}else e.texImage2D(s.TEXTURE_2D,0,P,ot,bt,K);w(v)&&v.mipmapsAutoUpdate===!0&&b(nt),ct.__version=at.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function ln(A,v,O){if(v.image.length!==6)return;const nt=pe(A,v),$=v.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+O);const at=n.get($);if($.version!==at.__version||nt===!0){e.activeTexture(s.TEXTURE0+O);const ct=ne.getPrimaries(ne.workingColorSpace),Y=v.colorSpace===Nn?null:ne.getPrimaries(v.colorSpace),K=v.colorSpace===Nn||ct===Y?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);const ot=v.isCompressedTexture||v.image[0].isCompressedTexture,bt=v.image[0]&&v.image[0].isDataTexture,P=[];for(let pt=0;pt<6;pt++)!ot&&!bt?P[pt]=M(v.image[pt],!0,i.maxCubemapSize):P[pt]=bt?v.image[pt].image:v.image[pt],P[pt]=Ut(v,P[pt]);const q=P[0],it=r.convert(v.format,v.colorSpace),rt=r.convert(v.type);let ut=E(v.internalFormat,it,rt,v.normalized,v.colorSpace);const ft=v.isVideoTexture!==!0,Ft=at.__version===void 0||nt===!0,st=$.dataReady;let Vt=S(v,q);ae(s.TEXTURE_CUBE_MAP,v);let Rt;if(v.isDepthTexture){if(ut=p(v.format===Kn,v.type),Ft)if(ft)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ut,q.width,q.height);else for(let pt=0;pt<6;pt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ut,q.width,q.height,0,it,rt,null)}else if(ot){ft&&Ft&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Vt,ut,q.width,q.height);for(let pt=0;pt<6;pt++){Rt=P[pt].mipmaps;for(let qt=0;qt<Rt.length;qt++){const Te=Rt[qt];v.format!==Un?it!==null?ft?st&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,qt,0,0,Te.width,Te.height,it,Te.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,qt,ut,Te.width,Te.height,0,Te.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ft?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,qt,0,0,Te.width,Te.height,it,rt,Te.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,qt,ut,Te.width,Te.height,0,it,rt,Te.data)}}}else{if(Rt=v.mipmaps,ft&&Ft){Rt.length>0&&Vt++;const pt=kt(P[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Vt,ut,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(bt){ft?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,P[pt].width,P[pt].height,it,rt,P[pt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ut,P[pt].width,P[pt].height,0,it,rt,P[pt].data);for(let qt=0;qt<Rt.length;qt++){const _n=Rt[qt].image[pt].image;ft?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,qt+1,0,0,_n.width,_n.height,it,rt,_n.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,qt+1,ut,_n.width,_n.height,0,it,rt,_n.data)}}else{ft?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,it,rt,P[pt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ut,it,rt,P[pt]);for(let qt=0;qt<Rt.length;qt++){const Te=Rt[qt];ft?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,qt+1,0,0,it,rt,Te.image[pt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,qt+1,ut,it,rt,Te.image[pt])}}}w(v)&&v.mipmapsAutoUpdate===!0&&b(s.TEXTURE_CUBE_MAP),at.__version=$.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function me(A,v,O,nt,$,at){const ct=r.convert(O.format,O.colorSpace),Y=r.convert(O.type),K=E(O.internalFormat,ct,Y,O.normalized,O.colorSpace),ot=n.get(v),bt=n.get(O);if(bt.__renderTarget=v,!ot.__hasExternalTextures){const P=Math.max(1,v.width>>at),q=Math.max(1,v.height>>at);$===s.TEXTURE_3D||$===s.TEXTURE_2D_ARRAY?e.texImage3D($,at,K,P,q,v.depth,0,ct,Y,null):e.texImage2D($,at,K,P,q,0,ct,Y,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),lt(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,nt,$,bt.__webglTexture,0,_e(v)):($===s.TEXTURE_2D||$>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,nt,$,bt.__webglTexture,at),e.bindFramebuffer(s.FRAMEBUFFER,null)}function gn(A,v,O){if(s.bindRenderbuffer(s.RENDERBUFFER,A),v.depthBuffer){const nt=v.depthTexture,$=nt&&nt.isDepthTexture?nt.type:null,at=p(v.stencilBuffer,$),ct=v.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;lt(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_e(v),at,v.width,v.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,_e(v),at,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,at,v.width,v.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ct,s.RENDERBUFFER,A)}else{const nt=v.textures;for(let $=0;$<nt.length;$++){const at=nt[$],ct=r.convert(at.format,at.colorSpace),Y=r.convert(at.type),K=E(at.internalFormat,ct,Y,at.normalized,at.colorSpace);lt(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_e(v),K,v.width,v.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,_e(v),K,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,K,v.width,v.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ge(A,v,O){const nt=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const $=n.get(v.depthTexture);$.__renderTarget=v;const at=nt?v.depthTexture.image[0]:v.depthTexture.image;(!$.__webglTexture||at.width!==v.width||at.height!==v.height)&&(at.width=v.width,at.height=v.height,v.depthTexture.needsUpdate=!0),nt?xt(v.depthTexture,0):_t(v.depthTexture,0);const ct=$.__webglTexture,Y=_e(v),K=nt?s.TEXTURE_CUBE_MAP_POSITIVE_X+O:s.TEXTURE_2D,ot=v.depthTexture.format===Kn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(v.depthTexture.format===ti)lt(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,K,ct,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,ot,K,ct,0);else if(v.depthTexture.format===Kn)lt(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,K,ct,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,ot,K,ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function en(A){const v=n.get(A),O=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){const nt=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),nt){const $=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,nt.removeEventListener("dispose",$)};nt.addEventListener("dispose",$),v.__depthDisposeCallback=$}v.__boundDepthTexture=nt}if(A.depthTexture&&!v.__autoAllocateDepthBuffer)if(O)for(let nt=0;nt<6;nt++)Ge(v.__webglFramebuffer[nt],A,nt);else A.texture.mipmaps.length>0?Ge(v.__webglFramebuffer[0],A,0):Ge(v.__webglFramebuffer,A,0);else if(O){v.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[nt]),v.__webglDepthbuffer[nt]===void 0)v.__webglDepthbuffer[nt]=s.createRenderbuffer(),gn(v.__webglDepthbuffer[nt],A,!1);else{const $=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=v.__webglDepthbuffer[nt];s.bindRenderbuffer(s.RENDERBUFFER,at),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,at)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=s.createRenderbuffer(),gn(v.__webglDepthbuffer,A,!1);else{const $=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=v.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,at),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,at)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function cn(A,v,O){const nt=n.get(A);v!==void 0&&me(nt.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),O!==void 0&&en(A)}function hn(A){const v=A.texture,O=n.get(A),nt=n.get(v);A.addEventListener("dispose",F),C(A);const $=A.textures,at=A.isWebGLCubeRenderTarget===!0,ct=$.length>1;if(ct||(nt.__webglTexture===void 0&&(nt.__webglTexture=s.createTexture()),nt.__version=v.version,a.memory.textures++),at){O.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(v.mipmaps.length>0){O.__webglFramebuffer[Y]=[];for(let K=0;K<v.mipmaps.length;K++)O.__webglFramebuffer[Y][K]=s.createFramebuffer()}else O.__webglFramebuffer[Y]=s.createFramebuffer()}else{if(v.mipmaps.length>0){O.__webglFramebuffer=[];for(let Y=0;Y<v.mipmaps.length;Y++)O.__webglFramebuffer[Y]=s.createFramebuffer()}else O.__webglFramebuffer=s.createFramebuffer();if(ct)for(let Y=0,K=$.length;Y<K;Y++){const ot=n.get($[Y]);ot.__webglTexture===void 0&&(ot.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&lt(A)===!1){O.__webglMultisampledFramebuffer=s.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let Y=0;Y<$.length;Y++){const K=$[Y];O.__webglColorRenderbuffer[Y]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,O.__webglColorRenderbuffer[Y]);const ot=r.convert(K.format,K.colorSpace),bt=r.convert(K.type),P=E(K.internalFormat,ot,bt,K.normalized,K.colorSpace,A.isXRRenderTarget===!0),q=_e(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,q,P,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Y,s.RENDERBUFFER,O.__webglColorRenderbuffer[Y])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=s.createRenderbuffer(),gn(O.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(at){e.bindTexture(s.TEXTURE_CUBE_MAP,nt.__webglTexture),ae(s.TEXTURE_CUBE_MAP,v);for(let Y=0;Y<6;Y++)if(v.mipmaps.length>0)for(let K=0;K<v.mipmaps.length;K++)me(O.__webglFramebuffer[Y][K],A,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,K);else me(O.__webglFramebuffer[Y],A,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);w(v)?b(s.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(ct){for(let Y=0,K=$.length;Y<K;Y++){const ot=$[Y],bt=n.get(ot);let P=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(P=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(P,bt.__webglTexture),ae(P,ot),me(O.__webglFramebuffer,A,ot,s.COLOR_ATTACHMENT0+Y,P,0),w(ot)&&b(P)}e.unbindTexture()}else{let Y=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Y=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Y,nt.__webglTexture),ae(Y,v),v.mipmaps.length>0)for(let K=0;K<v.mipmaps.length;K++)me(O.__webglFramebuffer[K],A,v,s.COLOR_ATTACHMENT0,Y,K);else me(O.__webglFramebuffer,A,v,s.COLOR_ATTACHMENT0,Y,0);w(v)?b(Y):v.mipmaps.length>0&&s.texParameteri(Y,s.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&en(A)}function U(A){const v=A.textures;for(let O=0,nt=v.length;O<nt;O++){const $=v[O];if(w($)&&$.mipmapsAutoUpdate===!0){const at=T(A),ct=n.get($).__webglTexture;e.bindTexture(at,ct),b(at),e.unbindTexture()}}}const dn=[];function ge(A){if(A.samples>0){if(lt(A)===!1){const v=A.textures,O=A.width,nt=A.height;let $=s.COLOR_BUFFER_BIT;const at=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=n.get(A),Y=v.length>1;if(Y)for(let ot=0;ot<v.length;ot++)e.bindFramebuffer(s.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ct.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let ot=0;ot<v.length;ot++){if(A.resolveDepthBuffer&&(A.depthBuffer&&($|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&($|=s.STENCIL_BUFFER_BIT)),Y){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ct.__webglColorRenderbuffer[ot]);const bt=n.get(v[ot]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,bt,0)}s.blitFramebuffer(0,0,O,nt,0,0,O,nt,$,s.NEAREST),l===!0&&(dn.length=0,dn.push(s.COLOR_ATTACHMENT0+ot),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&dn.push(at),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,dn))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Y)for(let ot=0;ot<v.length;ot++){e.bindFramebuffer(s.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,ct.__webglColorRenderbuffer[ot]);const bt=n.get(v[ot]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ct.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,bt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){const v=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[v])}}}function _e(A){return Math.min(i.maxSamples,A.samples)}function lt(A){const v=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Pe(A){const v=a.render.frame;h.get(A)!==v&&(h.set(A,v),A.update())}function Ut(A,v){const O=A.colorSpace,nt=A.format,$=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==Vr&&O!==Nn&&(ne.getTransfer(O)===oe?(nt!==Un||$!==an)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):se("WebGLTextures: Unsupported texture color space:",O)),v}function kt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Qt,this.resetTextureUnits=tt,this.getTextureUnits=Mt,this.setTextureUnits=St,this.setTexture2D=_t,this.setTexture2DArray=Et,this.setTexture3D=It,this.setTextureCube=xt,this.rebindTextures=cn,this.setupRenderTarget=hn,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=en,this.setupFrameBufferTexture=me,this.useMultisampledRTT=lt,this.dispose=V}function g_(s,t){function e(n,i=Nn){let r;const a=ne.getTransfer(i);if(n===an)return s.UNSIGNED_BYTE;if(n===nl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===il)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Eh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===wh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Sh)return s.BYTE;if(n===bh)return s.SHORT;if(n===Fs)return s.UNSIGNED_SHORT;if(n===el)return s.INT;if(n===Bn)return s.UNSIGNED_INT;if(n===wn)return s.FLOAT;if(n===kn)return s.HALF_FLOAT;if(n===Th)return s.ALPHA;if(n===Ah)return s.RGB;if(n===Un)return s.RGBA;if(n===ti)return s.DEPTH_COMPONENT;if(n===Kn)return s.DEPTH_STENCIL;if(n===Rh)return s.RED;if(n===sl)return s.RED_INTEGER;if(n===Ai)return s.RG;if(n===rl)return s.RG_INTEGER;if(n===al)return s.RGBA_INTEGER;if(n===Nr||n===Ur||n===Fr||n===Or)if(a===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Nr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Nr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fo||n===po||n===mo||n===go)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===po)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===mo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===go)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_o||n===xo||n===vo||n===Mo||n===yo||n===Gr||n===So)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_o||n===xo)return a===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Mo)return r.COMPRESSED_R11_EAC;if(n===yo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Gr)return r.COMPRESSED_RG11_EAC;if(n===So)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===bo||n===Eo||n===wo||n===To||n===Ao||n===Ro||n===Co||n===Po||n===Lo||n===Io||n===Do||n===No||n===Uo||n===Fo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===bo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Eo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===To)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ao)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ro)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Co)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Po)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Lo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Io)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Do)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===No)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Uo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Oo||n===Bo||n===ko)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Oo)return a===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ko)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zo||n===Go||n===Hr||n===Ho)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===zo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Go)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Hr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ho)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===es?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const __=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,x_=`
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

}`;class v_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Xh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ri({vertexShader:__,fragmentShader:x_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Be(new is(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class M_ extends Ci{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,_=null;const x=typeof XRWebGLBinding<"u",m=new v_,g={},M=e.getContextAttributes();let w=null,b=null;const T=[],E=[],p=new yt;let S=null,C=null;const R=new En;R.viewport=new Me;const D=new En;D.viewport=new Me;const F=[R,D],N=new Af;let H=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let _t=T[Z];return _t===void 0&&(_t=new Aa,T[Z]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(Z){let _t=T[Z];return _t===void 0&&(_t=new Aa,T[Z]=_t),_t.getGripSpace()},this.getHand=function(Z){let _t=T[Z];return _t===void 0&&(_t=new Aa,T[Z]=_t),_t.getHandSpace()};function J(Z){const _t=E.indexOf(Z.inputSource);if(_t===-1)return;const Et=T[_t];Et!==void 0&&(Et.update(Z.inputSource,Z.frame,c||a),Et.dispatchEvent({type:Z.type,data:Z.inputSource}))}function k(){i.removeEventListener("select",J),i.removeEventListener("selectstart",J),i.removeEventListener("selectend",J),i.removeEventListener("squeeze",J),i.removeEventListener("squeezestart",J),i.removeEventListener("squeezeend",J),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",j);for(let Z=0;Z<T.length;Z++){const _t=E[Z];_t!==null&&(E[Z]=null,T[Z].disconnect(_t))}H=null,V=null,m.reset();for(const Z in g)delete g[Z];if(t.setRenderTarget(w),f=null,u=null,d=null,i=null,b=null,Qt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(p.width,p.height,!1),C!==null){const Z=C.camera;Z.fov=C.fov,Z.zoom=C.zoom,Z.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(w=t.getRenderTarget(),i.addEventListener("select",J),i.addEventListener("selectstart",J),i.addEventListener("selectend",J),i.addEventListener("squeeze",J),i.addEventListener("squeezestart",J),i.addEventListener("squeezeend",J),i.addEventListener("end",k),i.addEventListener("inputsourceschange",j),M.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(p),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,It=null,xt=null;M.depth&&(xt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=M.stencil?Kn:ti,It=M.stencil?es:Bn);const Gt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Gt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new On(u.textureWidth,u.textureHeight,{format:Un,type:an,depthTexture:new ns(u.textureWidth,u.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const Et={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,Et),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new On(f.framebufferWidth,f.framebufferHeight,{format:Un,type:an,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Qt.setContext(i),Qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(Z){for(let _t=0;_t<Z.removed.length;_t++){const Et=Z.removed[_t],It=E.indexOf(Et);It>=0&&(E[It]=null,T[It].disconnect(Et))}for(let _t=0;_t<Z.added.length;_t++){const Et=Z.added[_t];let It=E.indexOf(Et);if(It===-1){for(let Gt=0;Gt<T.length;Gt++)if(Gt>=E.length){E.push(Et),It=Gt;break}else if(E[Gt]===null){E[Gt]=Et,It=Gt;break}if(It===-1)break}const xt=T[It];xt&&xt.connect(Et)}}function X(Z,_t){_t===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(_t.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let _t=Z.near,Et=Z.far;m.texture!==null&&(m.depthNear>0&&(_t=m.depthNear),m.depthFar>0&&(Et=m.depthFar)),N.near=D.near=R.near=_t,N.far=D.far=R.far=Et,(H!==N.near||V!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),H=N.near,V=N.far),N.layers.mask=Z.layers.mask|6,R.layers.mask=N.layers.mask&-5,D.layers.mask=N.layers.mask&-3;const It=Z.parent,xt=N.cameras;X(N,It);for(let Gt=0;Gt<xt.length;Gt++)X(xt[Gt],It);N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&Z.isPerspectiveCamera&&(C={camera:Z,fov:Z.fov,zoom:Z.zoom}),tt(Z,N,It)};function tt(Z,_t,Et){Et===null?Z.matrix.copy(_t.matrixWorld):(Z.matrix.copy(Et.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(_t.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(_t.projectionMatrix),Z.projectionMatrixInverse.copy(_t.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Wo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(Z){return g[Z]};let Mt=null;function St(Z,_t){if(h=_t.getViewerPose(c||a),_=_t,h!==null){const Et=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let It=!1;Et.length!==N.cameras.length&&(N.cameras.length=0,It=!0);for(let Nt=0;Nt<Et.length;Nt++){const ae=Et[Nt];let pe=null;if(f!==null)pe=f.getViewport(ae);else{const ze=d.getViewSubImage(u,ae);pe=ze.viewport,Nt===0&&(t.setRenderTargetTextures(b,ze.colorTexture,ze.depthStencilTexture),t.setRenderTarget(b))}let jt=F[Nt];jt===void 0&&(jt=new En,jt.layers.enable(Nt),jt.viewport=new Me,F[Nt]=jt),jt.matrix.fromArray(ae.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray(ae.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(pe.x,pe.y,pe.width,pe.height),Nt===0&&(N.matrix.copy(jt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),It===!0&&N.cameras.push(jt)}const xt=i.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();const Nt=d.getDepthInformation(Et[0]);Nt&&Nt.isValid&&Nt.texture&&m.init(Nt,i.renderState)}if(xt&&xt.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let Nt=0;Nt<Et.length;Nt++){const ae=Et[Nt].camera;if(ae){let pe=g[ae];pe||(pe=new Xh,g[ae]=pe);const jt=d.getCameraImage(ae);pe.sourceTexture=jt}}}}for(let Et=0;Et<T.length;Et++){const It=E[Et],xt=T[Et];It!==null&&xt!==void 0&&xt.update(It,_t,c||a)}Mt&&Mt(Z,_t),_t.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_t}),_=null}const Qt=new Qh;Qt.setAnimationLoop(St),this.setAnimationLoop=function(Z){Mt=Z},this.dispose=function(){}}}const y_=new ce,cd=new Ht;cd.set(-1,0,0,0,1,0,0,0,1);function S_(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Yh(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,M,w,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),_(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,M,w):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===tn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===tn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const M=t.get(g),w=M.envMap,b=M.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(y_.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(cd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,M,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=w*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,M){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===tn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){const M=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function b_(s,t,e,n){let i={},r={};function a(M,w){const b=w.program;n.uniformBlockBinding(M,b,i[M.id])}function o(M,w){let b=i[M.id];b===void 0&&(_(M),b=l(M),i[M.id]=b,M.addEventListener("dispose",m));const T=w.program;n.updateUBOMapping(M,T);const E=t.render.frame;r[M.id]!==E&&(c(M),r[M.id]=E)}function l(M){const w=s.createBuffer(),b=M.__size,T=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,b,T),s.bindBuffer(s.UNIFORM_BUFFER,null),w}function c(M){const w=i[M.id],b=M.uniforms,T=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let E=0,p=b.length;E<p;E++){const S=b[E];if(Array.isArray(S))for(let C=0,R=S.length;C<R;C++)h(S[C],E,C,T);else h(S,E,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(M,w,b,T){if(u(M,w,b,T)===!0){const E=M.__offset,p=M.value;if(Array.isArray(p)){let S=0;for(let C=0;C<p.length;C++){const R=p[C],D=x(R,!0);d(R,M.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,M.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,E,M.__data)}}function d(M,w,b){typeof M=="number"||typeof M=="boolean"?w[b]=M:M.isMatrix3?(w[b]=M.elements[0],w[b+1]=M.elements[1],w[b+2]=M.elements[2],w[b+3]=0,w[b+4]=M.elements[3],w[b+5]=M.elements[4],w[b+6]=M.elements[5],w[b+7]=0,w[b+8]=M.elements[6],w[b+9]=M.elements[7],w[b+10]=M.elements[8],w[b+11]=0):ArrayBuffer.isView(M)?w.set(M.subarray(0,w.length-b),b):M.toArray(w,b)}function u(M,w,b,T){const E=M.value,p=w+"_"+b;if(Array.isArray(E)){T[p]===void 0&&(T[p]=[]);const S=T[p];let C=!1;for(let R=0;R<E.length;R++)f(E[R],S,R)===!0&&(C=!0);return C}return f(E,T,p)}function f(M,w,b){if(w[b]===void 0)return typeof M=="number"||typeof M=="boolean"?w[b]=M:ArrayBuffer.isView(M)?w[b]=M.slice():w[b]=M.clone(),!0;{const T=w[b];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return w[b]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(T.equals(M)===!1)return T.copy(M),!0}}return!1}function _(M){const w=M.uniforms;let b=0;const T=16;for(let p=0,S=w.length;p<S;p++){const C=Array.isArray(w[p])?w[p]:[w[p]];for(let R=0,D=C.length;R<D;R++){const F=C[R],N=Array.isArray(F.value)?F.value:[F.value],H=Array.isArray(w[p])||Array.isArray(F.value);let V=b;for(let k=0,j=N.length;k<j;k++){const X=N[k],tt=x(X,H),Mt=b%T,St=Mt%tt.boundary,Qt=Mt+St;b+=St,Qt!==0&&T-Qt<tt.storage&&(b+=T-Qt),k===0&&(V=b),b+=tt.storage}const J=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new J((b-V)/Float32Array.BYTES_PER_ELEMENT),F.__offset=V}}const E=b%T;return E>0&&(b+=T-E),M.__size=b,M.__cache={},this}function x(M,w){const b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=16,b.storage=48):M.isMatrix4?(b.boundary=16,b.storage=64):M.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(b.boundary=16,b.storage=M.byteLength):Bt("WebGLRenderer: Unsupported uniform value type.",M),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(M){const w=M.target;w.removeEventListener("dispose",m),s.deleteBuffer(i[w.id]),delete i[w.id],delete r[w.id]}function g(){for(const M in i)s.deleteBuffer(i[M]);i={},r={}}return{bind:a,update:o,dispose:g}}const E_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ln=null;function w_(){return Ln===null&&(Ln=new Qu(E_,16,16,Ai,kn),Ln.name="DFG_LUT",Ln.minFilter=qe,Ln.magFilter=qe,Ln.wrapS=$n,Ln.wrapT=$n,Ln.generateMipmaps=!1,Ln.needsUpdate=!0),Ln}class hd{constructor(t={}){const{canvas:e=Tu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=an}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;const x=f,m=new Set([al,rl,sl]),g=new Set([an,Bn,Fs,es,nl,il]),M=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]};let T=null,E=null;const p=[],S=[];let C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let D=!1,F=null,N=null,H=null,V=null;this._outputColorSpace=ke;let J=0,k=0,j=null,X=-1,tt=null;const Mt=new Me,St=new Me;let Qt=null;const Z=new Xt(0);let _t=0,Et=e.width,It=e.height,xt=1,Gt=null,we=null;const Nt=new Me(0,0,Et,It),ae=new Me(0,0,Et,It);let pe=!1;const jt=new Bs,ze=new dl;let ye=!1,ln=!1;const me=new ce,gn=new L,Ge=new Me,en={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let cn=!1;function hn(){return j===null?xt:1}let U=n;function dn(y,I){return e.getContext(y,I)}let ge,_e,lt,Pe,Ut,kt,A,v,O,nt,$,at,ct,Y,K,ot,bt,P,q,it,rt,ut,ft;try{const y={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${tl}`),e.addEventListener("webglcontextlost",Vt,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),U===null){const I="webgl2";if(U=dn(I,y),U===null)throw dn(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ft()}catch(y){throw e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),se("WebGLRenderer: "+y.message),y}function Ft(){ge=new C0(U),ge.init(),rt=new g_(U,ge),_e=new x0(U,ge,t,rt),lt=new p_(U,ge),_e.reversedDepthBuffer&&u&&lt.buffers.depth.setReversed(!0),N=U.createFramebuffer(),H=U.createFramebuffer(),V=U.createFramebuffer(),Pe=new I0(U),Ut=new t_,kt=new m_(U,ge,lt,Ut,_e,rt,Pe),A=new R0(R),v=new Pf(U),ut=new g0(U,v),O=new P0(U,v,Pe,ut),nt=new N0(U,O,v,ut,Pe),P=new D0(U,_e,kt),K=new v0(Ut),$=new jg(R,A,ge,_e,ut,K),at=new S_(R,Ut),ct=new n_,Y=new l_(ge),bt=new m0(R,A,lt,nt,_,l),ot=new f_(R,nt,_e),ft=new b_(U,Pe,_e,lt),q=new _0(U,ge,Pe),it=new L0(U,ge,Pe),Pe.programs=$.programs,R.capabilities=_e,R.extensions=ge,R.properties=Ut,R.renderLists=ct,R.shadowMap=ot,R.state=lt,R.info=Pe}x!==an&&(C=new F0(x,e.width,e.height,o,i,r));const st=new M_(R,U);this.xr=st,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const y=ge.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=ge.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(y){y===void 0||y===xt||(xt=y,this.setSize(Et,It,!1))},this.getSize=function(y){return y.set(Et,It)},this.setSize=function(y,I,W=!0){if(st.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=y,It=I,e.width=Math.floor(y*xt),e.height=Math.floor(I*xt),W===!0&&(e.style.width=y+"px",e.style.height=I+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,y,I)},this.getDrawingBufferSize=function(y){return y.set(Et*xt,It*xt).floor()},this.setDrawingBufferSize=function(y,I,W){Et=y,It=I,xt=W,e.width=Math.floor(y*W),e.height=Math.floor(I*W),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,y,I)},this.setEffects=function(y){if(x===an){se("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let I=0;I<y.length;I++)if(y[I].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(Mt)},this.getViewport=function(y){return y.copy(Nt)},this.setViewport=function(y,I,W,B){y.isVector4?Nt.set(y.x,y.y,y.z,y.w):Nt.set(y,I,W,B),lt.viewport(Mt.copy(Nt).multiplyScalar(hn()).round())},this.getScissor=function(y){return y.copy(ae)},this.setScissor=function(y,I,W,B){y.isVector4?ae.set(y.x,y.y,y.z,y.w):ae.set(y,I,W,B),lt.scissor(St.copy(ae).multiplyScalar(hn()).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(y){lt.setScissorTest(pe=y)},this.setOpaqueSort=function(y){Gt=y},this.setTransparentSort=function(y){we=y},this.getClearColor=function(y){return y.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(y=!0,I=!0,W=!0){let B=0;if(y){let z=!1;if(j!==null){const ht=j.texture.format;z=m.has(ht)}if(z){const ht=j.texture.type,wt=g.has(ht),dt=bt.getClearColor(),vt=bt.getClearAlpha(),Ct=dt.r,Ot=dt.g,te=dt.b;wt?(M[0]=Ct,M[1]=Ot,M[2]=te,M[3]=vt,U.clearBufferuiv(U.COLOR,0,M)):(w[0]=Ct,w[1]=Ot,w[2]=te,w[3]=vt,U.clearBufferiv(U.COLOR,0,w))}else B|=U.COLOR_BUFFER_BIT}I&&(B|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(B|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&U.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),F=y},this.dispose=function(){e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),C!==null&&C.dispose(),bt.dispose(),ct.dispose(),Y.dispose(),kt.dispose(),Ut.dispose(),A.dispose(),nt.dispose(),O.dispose(),ut.dispose(),ft.dispose(),$.dispose(),st.dispose(),st.removeEventListener("sessionstart",Rl),st.removeEventListener("sessionend",Cl),ui.stop()};function Vt(y){y.preventDefault(),qr("WebGLRenderer: Context Lost."),D=!0}function Rt(){qr("WebGLRenderer: Context Restored."),D=!1;const y=Pe.autoReset,I=ot.enabled,W=ot.autoUpdate,B=ot.needsUpdate,z=ot.type;Ft(),Pe.autoReset=y,ot.enabled=I,ot.autoUpdate=W,ot.needsUpdate=B,ot.type=z}function pt(y){se("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function qt(y){const I=y.target;I.removeEventListener("dispose",qt),Te(I)}function Te(y){_n(y),Ut.remove(y)}function _n(y){const I=Ut.get(y).programs;I!==void 0&&(I.forEach(function(W){$.releaseProgram(W)}),(y.isShaderMaterial||y.isNodeMaterial)&&$.releaseShaderCache(y))}this.renderBufferDirect=function(y,I,W,B,z,ht){I===null&&(I=en);const wt=z.isMesh&&z.matrixWorld.determinantAffine()<0,dt=Td(y,I,W,B,z);lt.setMaterial(B,wt);let vt=W.index,Ct=1;if(B.wireframe===!0){if(vt=O.getWireframeAttribute(W),vt===void 0)return;Ct=2}const Ot=W.drawRange,te=W.attributes.position;let At=Ot.start*Ct,Jt=(Ot.start+Ot.count)*Ct;ht!==null&&(At=Math.max(At,ht.start*Ct),Jt=Math.min(Jt,(ht.start+ht.count)*Ct)),vt!==null?(At=Math.max(At,0),Jt=Math.min(Jt,vt.count)):te!=null&&(At=Math.max(At,0),Jt=Math.min(Jt,te.count));const Se=Jt-At;if(Se<0||Se===1/0)return;ut.setup(z,B,dt,W,vt);let he,le=q;if(vt!==null&&(he=v.get(vt),le=it,le.setIndex(he)),z.isMesh)B.wireframe===!0?(lt.setLineWidth(B.wireframeLinewidth*hn()),le.setMode(U.LINES)):le.setMode(U.TRIANGLES);else if(z.isLine){let He=B.linewidth;He===void 0&&(He=1),lt.setLineWidth(He*hn()),z.isLineSegments?le.setMode(U.LINES):z.isLineLoop?le.setMode(U.LINE_LOOP):le.setMode(U.LINE_STRIP)}else z.isPoints?le.setMode(U.POINTS):z.isSprite&&le.setMode(U.TRIANGLES);if(z.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))le.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const He=z._multiDrawStarts,Tt=z._multiDrawCounts,Ke=z._multiDrawCount,re=vt?v.get(vt).bytesPerElement:1,fi=Ut.get(B).currentProgram.getUniforms();for(let Ve=0;Ve<Ke;Ve++)fi.setValue(U,"_gl_DrawID",Ve),le.render(He[Ve]/re,Tt[Ve])}else if(z.isInstancedMesh)le.renderInstances(At,Se,z.count);else if(W.isInstancedBufferGeometry){const He=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Tt=Math.min(W.instanceCount,He);le.renderInstances(At,Se,Tt)}else le.render(At,Se)};function Al(y,I,W,B){F!==null&&y.isNodeMaterial&&F.setObject(B,y),ye===!0&&K.setState(y,W,!1),y.transparent===!0&&y.side===rn&&y.forceSinglePass===!1?(y.side=tn,y.needsUpdate=!0,ds(y,I,B),y.side=wi,y.needsUpdate=!0,ds(y,I,B),y.side=rn):ds(y,I,B)}this.compile=function(y,I,W=null){W===null&&(W=y),F!==null&&F.renderStart(y,I,W),E=Y.get(W),E.init(I),S.push(E),W.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(E.pushLight(z),z.castShadow&&E.pushShadow(z))}),y!==W&&y.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(E.pushLight(z),z.castShadow&&E.pushShadow(z))}),E.setupLights(),F!==null&&F.updateLights(E.state.lightsArray),ln=this.localClippingEnabled,ye=K.init(this.clippingPlanes,ln),ye===!0&&K.setGlobalState(this.clippingPlanes,I),F!==null&&ot.render(E.state.shadowsArray,W,I);const B=new Set;return y.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const ht=z.material;if(ht)if(Array.isArray(ht))for(let wt=0;wt<ht.length;wt++){const dt=ht[wt];Al(dt,W,I,z),B.add(dt)}else Al(ht,W,I,z),B.add(ht)}),E=S.pop(),F!==null&&F.renderEnd(),B},this.compileAsync=function(y,I,W=null){const B=this.compile(y,I,W);return new Promise(z=>{function ht(){if(B.forEach(function(wt){const vt=Ut.get(wt).currentProgram;(vt===void 0||vt.isReady())&&B.delete(wt)}),B.size===0){z(y);return}setTimeout(ht,10)}ge.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let ua=null;function Ed(y){ua&&ua(y)}function Rl(){ui.stop()}function Cl(){ui.start()}const ui=new Qh;ui.setAnimationLoop(Ed),typeof self<"u"&&ui.setContext(self),this.setAnimationLoop=function(y){ua=y,st.setAnimationLoop(y),y===null?ui.stop():ui.start()},st.addEventListener("sessionstart",Rl),st.addEventListener("sessionend",Cl),this.render=function(y,I){if(I!==void 0&&I.isCamera!==!0){se("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;F!==null&&F.renderStart(y,I);const W=st.enabled===!0&&st.isPresenting===!0,B=C!==null&&(j===null||W)&&C.begin(R,j);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(I),I=st.getCamera()),y.isScene===!0&&y.onBeforeRender(R,y,I,j),E=Y.get(y,S.length),E.init(I),E.state.textureUnits=kt.getTextureUnits(),S.push(E),me.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?ze.setFromArrayCamera(I):jt.setFromProjectionMatrix(me,Tn,I.reversedDepth),ln=this.localClippingEnabled,ye=K.init(this.clippingPlanes,ln),T=ct.get(y,p.length),T.init(),p.push(T),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){const wt=R.xr.getDepthSensingMesh();wt!==null&&fa(wt,I,-1/0,R.sortObjects)}fa(y,I,0,R.sortObjects),T.finish(),F!==null&&F.updateLights(E.state.lightsArray),R.sortObjects===!0&&T.sort(Gt,we),cn=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,cn&&bt.addToRenderList(T,y),this.info.autoReset===!0&&this.info.reset(),ye===!0&&K.beginShadows();const z=E.state.shadowsArray;if(ot.render(z,y,I),ye===!0&&K.endShadows(),(B&&C.hasRenderPass())===!1){const wt=T.opaque,dt=T.transmissive;if(E.setupLights(),I.isArrayCamera){const vt=I.cameras;if(dt.length>0)for(let Ct=0,Ot=vt.length;Ct<Ot;Ct++){const te=vt[Ct];Ll(wt,dt,y,te)}cn&&bt.render(y);for(let Ct=0,Ot=vt.length;Ct<Ot;Ct++){const te=vt[Ct];Pl(T,y,te,te.viewport)}}else dt.length>0&&Ll(wt,dt,y,I),cn&&bt.render(y),Pl(T,y,I)}j!==null&&k===0&&(kt.updateMultisampleRenderTarget(j),kt.updateRenderTargetMipmap(j)),B&&C.end(R),y.isScene===!0&&y.onAfterRender(R,y,I),ut.resetDefaultState(),X=-1,tt=null,S.pop(),S.length>0?(E=S[S.length-1],kt.setTextureUnits(E.state.textureUnits),ye===!0&&K.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,p.pop(),p.length>0?T=p[p.length-1]:T=null,F!==null&&F.renderEnd()};function fa(y,I,W,B){if(y.visible===!1)return;if(y.layers.test(I.layers)){if(y.isGroup)W=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(I);else if(y.isLight)E.pushLight(y),y.castShadow&&E.pushShadow(y);else if(y.isSprite){const wt=I.isArrayCamera?ze:jt;if(!y.frustumCulled||y.intersectsFrustum(wt)){B&&Ge.setFromMatrixPosition(y.matrixWorld).applyMatrix4(me);const dt=nt.update(y),vt=y.material;vt.visible&&T.push(y,dt,vt,W,Ge.z,null,I)}}else if(y.isMesh||y.isLine||y.isPoints){const wt=I.isArrayCamera?ze:jt;if(!y.frustumCulled||y.intersectsFrustum(wt)){const dt=nt.update(y),vt=y.material;if(B&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Ge.copy(y.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Ge.copy(dt.boundingSphere.center)),Ge.applyMatrix4(y.matrixWorld).applyMatrix4(me)),Array.isArray(vt)){const Ct=dt.groups;for(let Ot=0,te=Ct.length;Ot<te;Ot++){const At=Ct[Ot],Jt=vt[At.materialIndex];Jt&&Jt.visible&&T.push(y,dt,Jt,W,Ge.z,At,I)}}else vt.visible&&T.push(y,dt,vt,W,Ge.z,null,I)}}}const ht=y.children;for(let wt=0,dt=ht.length;wt<dt;wt++)fa(ht[wt],I,W,B)}function Pl(y,I,W,B){const{opaque:z,transmissive:ht,transparent:wt}=y;E.setupLightsView(W),ye===!0&&K.setGlobalState(R.clippingPlanes,W),B&&lt.viewport(Mt.copy(B)),z.length>0&&Ks(z,I,W),ht.length>0&&Ks(ht,I,W),wt.length>0&&Ks(wt,I,W),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function Ll(y,I,W,B){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[B.id]===void 0){const At=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[B.id]=new On(1,1,{generateMipmaps:!0,type:At?kn:an,minFilter:ts,samples:Math.max(4,_e.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ne.workingColorSpace})}const ht=E.state.transmissionRenderTarget[B.id],wt=B.viewport||Mt;ht.setSize(wt.z*R.transmissionResolutionScale,wt.w*R.transmissionResolutionScale);const dt=R.getRenderTarget(),vt=R.getActiveCubeFace(),Ct=R.getActiveMipmapLevel();R.setRenderTarget(ht),R.getClearColor(Z),_t=R.getClearAlpha(),_t<1&&R.setClearColor(16777215,.5),R.clear(),cn&&bt.render(W);const Ot=R.toneMapping;R.toneMapping=Jn;const te=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),E.setupLightsView(B),ye===!0&&K.setGlobalState(R.clippingPlanes,B),Ks(y,W,B),kt.updateMultisampleRenderTarget(ht),kt.updateRenderTargetMipmap(ht),ge.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let Jt=0,Se=I.length;Jt<Se;Jt++){const he=I[Jt],{object:le,geometry:He,material:Tt,group:Ke}=he;if(Tt.side===rn&&le.layers.test(B.layers)){const re=Tt.side;Tt.side=tn,Tt.needsUpdate=!0,Il(le,W,B,He,Tt,Ke),Tt.side=re,Tt.needsUpdate=!0,At=!0}}At===!0&&(kt.updateMultisampleRenderTarget(ht),kt.updateRenderTargetMipmap(ht))}R.setRenderTarget(dt,vt,Ct),R.setClearColor(Z,_t),te!==void 0&&(B.viewport=te),R.toneMapping=Ot}function Ks(y,I,W){const B=I.isScene===!0?I.overrideMaterial:null;for(let z=0,ht=y.length;z<ht;z++){const wt=y[z],{object:dt,geometry:vt,group:Ct}=wt;let Ot=wt.material;Ot.allowOverride===!0&&B!==null&&(Ot=B),dt.layers.test(W.layers)&&Il(dt,I,W,vt,Ot,Ct)}}function Il(y,I,W,B,z,ht){F!==null&&z.isNodeMaterial&&F.setObject(y,z),y.onBeforeRender(R,I,W,B,z,ht),y.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),z.onBeforeRender(R,I,W,B,y,ht),z.transparent===!0&&z.side===rn&&z.forceSinglePass===!1?(z.side=tn,z.needsUpdate=!0,R.renderBufferDirect(W,I,B,z,y,ht),z.side=wi,z.needsUpdate=!0,R.renderBufferDirect(W,I,B,z,y,ht),z.side=rn):R.renderBufferDirect(W,I,B,z,y,ht),y.onAfterRender(R,I,W,B,z,ht)}function Dl(y){let I=0;for(const W of y)W.texture!==null&&I++;return I}function ds(y,I,W){I.isScene!==!0&&(I=en);const B=Ut.get(y),z=E.state.lights,ht=E.state.shadowsArray,wt=z.state.version,dt=$.getParameters(y,z.state,ht,I,W,E.state.lightProbeGridArray),vt=$.getProgramCacheKey(dt);let Ct=B.programs;B.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?I.environment:null,B.fog=I.fog;const Ot=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;B.envMap=A.get(y.envMap||B.environment,Ot),B.envMapRotation=B.environment!==null&&y.envMap===null?I.environmentRotation:y.envMapRotation,Ct===void 0&&(y.addEventListener("dispose",qt),Ct=new Map,B.programs=Ct,B.programVariants=new Map);let te=Ct.get(vt);if(te!==void 0){if(B.currentProgram===te&&B.lightsStateVersion===wt)return Ul(y,dt),te}else dt.uniforms=$.getUniforms(y),F!==null&&y.isNodeMaterial&&F.build(y,W,dt),y.onBeforeCompile(dt,R),te=$.acquireProgram(dt,vt),Ct.set(vt,te),B.uniforms=dt.uniforms;const At=B.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(At.clippingPlanes=K.uniform),Ul(y,dt),B.needsLights=Rd(y),B.lightsStateVersion=wt,B.needsLights&&(At.ambientLightColor.value=z.state.ambient,At.sunLights.value=z.state.sun,At.sunLightShadows.value=z.state.sunShadow,At.directionalLights.value=z.state.directional,At.directionalLightShadows.value=z.state.directionalShadow,At.spotLights.value=z.state.spot,At.spotLightShadows.value=z.state.spotShadow,At.rectAreaLights.value=z.state.rectArea,At.ltc_1.value=z.state.rectAreaLTC1,At.ltc_2.value=z.state.rectAreaLTC2,At.pointLights.value=z.state.point,At.pointLightShadows.value=z.state.pointShadow,At.hemisphereLights.value=z.state.hemi,At.sunShadowMatrix.value=z.state.sunShadowMatrix,At.sunShadowCascade.value=z.state.sunShadowCascade,At.directionalShadowMatrix.value=z.state.directionalShadowMatrix,At.spotLightMatrix.value=z.state.spotLightMatrix,At.spotLightMap.value=z.state.spotLightMap,At.pointShadowMatrix.value=z.state.pointShadowMatrix),B.numLightProbeGrids=Dl(E.state.lightProbeGridArray),B.currentProgram=te,B.uniformsList=null,te}function wd(y,I,W,B,z){const ht=Ut.get(y),wt=ht.currentProgram.id+","+B+","+z;let dt=ht.programVariants.get(wt);return dt===void 0?(dt=ds(y,I,W),ht.programVariants.set(wt,dt)):(ht.currentProgram=dt,ht.uniformsList=null,ht.outputColorSpace=B,ht.toneMapping=z),dt}function Nl(y){if(y.uniformsList===null){const I=y.currentProgram.getUniforms();y.uniformsList=Br.seqWithValue(I.seq,y.uniforms)}return y.uniformsList}function Ul(y,I){const W=Ut.get(y);W.outputColorSpace=I.outputColorSpace,W.batching=I.batching,W.batchingColor=I.batchingColor,W.instancing=I.instancing,W.instancingColor=I.instancingColor,W.instancingMorph=I.instancingMorph,W.skinning=I.skinning,W.morphTargets=I.morphTargets,W.morphNormals=I.morphNormals,W.morphColors=I.morphColors,W.morphTargetsCount=I.morphTargetsCount,W.numClippingPlanes=I.numClippingPlanes,W.numIntersection=I.numClipIntersection,W.vertexAlphas=I.vertexAlphas,W.vertexTangents=I.vertexTangents,W.toneMapping=I.toneMapping}function Td(y,I,W,B,z){I.isScene!==!0&&(I=en),kt.resetTextureUnits();const ht=I.fog,wt=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?I.environment:null,dt=j===null?R.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ne.workingColorSpace,vt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Ct=A.get(B.envMap||wt,vt),Ot=B.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,te=!!W.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),At=!!W.morphAttributes.position,Jt=!!W.morphAttributes.normal,Se=!!W.morphAttributes.color;let he=Jn;B.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(he=R.toneMapping);const le=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,He=le!==void 0?le.length:0,Tt=Ut.get(B),Ke=E.state.lights;if(ye===!0&&(ln===!0||y!==tt)){const ue=y===tt&&B.id===X;K.setState(B,y,ue)}let re=!1,fi=!1;B.version===Tt.__version?Tt.needsLights&&Tt.lightsStateVersion!==Ke.state.version||z.isBatchedMesh&&Tt.batching===!1||!z.isBatchedMesh&&Tt.batching===!0||z.isBatchedMesh&&Tt.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Tt.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Tt.instancing===!1||!z.isInstancedMesh&&Tt.instancing===!0||z.isSkinnedMesh&&Tt.skinning===!1||!z.isSkinnedMesh&&Tt.skinning===!0||z.isInstancedMesh&&Tt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Tt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Tt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Tt.instancingMorph===!1&&z.morphTexture!==null||Tt.envMap!==Ct||B.fog===!0&&Tt.fog!==ht||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==K.numPlanes||Tt.numIntersection!==K.numIntersection)||Tt.vertexAlphas!==Ot||Tt.vertexTangents!==te||Tt.morphTargets!==At||Tt.morphNormals!==Jt||Tt.morphColors!==Se||Tt.morphTargetsCount!==He||Tt.numLightProbeGrids!==Dl(E.state.lightProbeGridArray)?re=!0:(Tt.outputColorSpace!==dt||Tt.toneMapping!==he)&&(fi=!0):(re=!0,Tt.__version=B.version);let Ve=Tt.currentProgram;(re===!0||fi===!0)&&(Ve=fi===!0?wd(B,I,z,dt,he):ds(B,I,z),F&&B.isNodeMaterial&&F.onUpdateProgram(B,Ve,Tt));let Zs=!1,ni=!1,pi=!1;const ie=Ve.getUniforms(),Oe=Tt.uniforms;if(lt.useProgram(Ve.program)&&(Zs=!0,ni=!0,pi=!0),B.id!==X&&(X=B.id,ni=!0),Zs||tt!==y){lt.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),ie.setValue(U,"projectionMatrix",y.projectionMatrix),ie.setValue(U,"viewMatrix",y.matrixWorldInverse);const Le=ie.map.cameraPosition;Le!==void 0&&Le.setValue(U,gn.setFromMatrixPosition(y.matrixWorld)),_e.logarithmicDepthBuffer&&ie.setValue(U,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ie.setValue(U,"isOrthographic",y.isOrthographicCamera===!0),tt!==y&&(tt=y,ni=!0,pi=!0)}if(Tt.needsLights&&(Ke.state.sunShadowMap.length>0&&ie.setValue(U,"sunShadowMap",Ke.state.sunShadowMap,kt),Ke.state.directionalShadowMap.length>0&&ie.setValue(U,"directionalShadowMap",Ke.state.directionalShadowMap,kt),Ke.state.spotShadowMap.length>0&&ie.setValue(U,"spotShadowMap",Ke.state.spotShadowMap,kt),Ke.state.pointShadowMap.length>0&&ie.setValue(U,"pointShadowMap",Ke.state.pointShadowMap,kt)),z.isSkinnedMesh){ie.setOptional(U,z,"bindMatrix"),ie.setOptional(U,z,"bindMatrixInverse");const ue=z.skeleton;ue&&(ue.boneTexture===null&&ue.computeBoneTexture(),ie.setValue(U,"boneTexture",ue.boneTexture,kt))}z.isBatchedMesh&&(ie.setOptional(U,z,"batchingTexture"),ie.setValue(U,"batchingTexture",z._matricesTexture,kt),ie.setOptional(U,z,"batchingIdTexture"),ie.setValue(U,"batchingIdTexture",z._indirectTexture,kt),ie.setOptional(U,z,"batchingColorTexture"),z._colorsTexture!==null&&ie.setValue(U,"batchingColorTexture",z._colorsTexture,kt));const xn=W.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&P.update(z,W,Ve),(ni||Tt.receiveShadow!==z.receiveShadow)&&(Tt.receiveShadow=z.receiveShadow,ie.setValue(U,"receiveShadow",z.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&I.environment!==null&&(Oe.envMapIntensity.value=I.environmentIntensity),Oe.dfgLUT!==void 0&&(Oe.dfgLUT.value=w_()),ni){if(ie.setValue(U,"toneMappingExposure",R.toneMappingExposure),Tt.needsLights&&Ad(Oe,pi),ht&&B.fog===!0&&at.refreshFogUniforms(Oe,ht),at.refreshMaterialUniforms(Oe,B,xt,It,E.state.transmissionRenderTarget[y.id]),Tt.needsLights&&Tt.numLightProbeGrids>0){const ue=b;let Le=0;for(const Rn of E.state.lightProbeGridArray)Rn.texture!==null&&(ue.textures[Le]=Rn.texture,ue.min[Le]=Rn.boundingBox.min,ue.max[Le]=Rn.boundingBox.max,ue.resolution[Le]=Rn.resolution,ue.intensity[Le]=Rn.intensity,Le++);for(const Rn in ue)ue[Rn].length=Le;Oe.probesSH.value=ue.textures,Oe.probesMin.value=ue.min,Oe.probesMax.value=ue.max,Oe.probesResolution.value=ue.resolution,Oe.probesIntensity.value=ue.intensity}Br.upload(U,Nl(Tt),Oe,kt)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Br.upload(U,Nl(Tt),Oe,kt),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ie.setValue(U,"center",z.center),ie.setValue(U,"modelViewMatrix",z.modelViewMatrix),ie.setValue(U,"normalMatrix",z.normalMatrix),ie.setValue(U,"modelMatrix",z.matrixWorld),B.uniformsGroups!==void 0){const ue=B.uniformsGroups;for(let Le=0,Rn=ue.length;Le<Rn;Le++){const Ol=ue[Le];ft.update(Ol,Ve),ft.bind(Ol,Ve)}}return Ve}function Ad(y,I){y.ambientLightColor.needsUpdate=I,y.sunLights.needsUpdate=I,y.sunLightShadows.needsUpdate=I,y.directionalLights.needsUpdate=I,y.directionalLightShadows.needsUpdate=I,y.pointLights.needsUpdate=I,y.pointLightShadows.needsUpdate=I,y.spotLights.needsUpdate=I,y.spotLightShadows.needsUpdate=I,y.rectAreaLights.needsUpdate=I,y.hemisphereLights.needsUpdate=I}function Rd(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(y,I,W){const B=Ut.get(y);B.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Ut.get(y.texture).__webglTexture=I,Ut.get(y.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:W,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,I){const W=Ut.get(y);W.__webglFramebuffer=I,W.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(y,I=0,W=0){j=y,J=I,k=W;let B=null,z=!1,ht=!1;if(y){const dt=Ut.get(y);if(dt.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(U.FRAMEBUFFER,dt.__webglFramebuffer),Mt.copy(y.viewport),St.copy(y.scissor),Qt=y.scissorTest,lt.viewport(Mt),lt.scissor(St),lt.setScissorTest(Qt),X=-1;return}else if(dt.__webglFramebuffer===void 0)kt.setupRenderTarget(y);else if(dt.__hasExternalTextures)kt.rebindTextures(y,Ut.get(y.texture).__webglTexture,Ut.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const Ot=y.depthTexture;if(dt.__boundDepthTexture!==Ot){if(Ot!==null&&Ut.has(Ot)&&(y.width!==Ot.image.width||y.height!==Ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(y)}}const vt=y.texture;(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)&&(ht=!0);const Ct=Ut.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ct[I])?B=Ct[I][W]:B=Ct[I],z=!0):y.samples>0&&kt.useMultisampledRTT(y)===!1?B=Ut.get(y).__webglMultisampledFramebuffer:Array.isArray(Ct)?B=Ct[W]:B=Ct,Mt.copy(y.viewport),St.copy(y.scissor),Qt=y.scissorTest}else Mt.copy(Nt).multiplyScalar(xt).round(),St.copy(ae).multiplyScalar(xt).round(),Qt=pe;if(W!==0&&(B=N),lt.bindFramebuffer(U.FRAMEBUFFER,B)&&lt.drawBuffers(y,B),lt.viewport(Mt),lt.scissor(St),lt.setScissorTest(Qt),z){const dt=Ut.get(y.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+I,dt.__webglTexture,W)}else if(ht){const dt=I;for(let vt=0;vt<y.textures.length;vt++){const Ct=Ut.get(y.textures[vt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+vt,Ct.__webglTexture,W,dt)}}else if(y!==null&&W!==0){const dt=Ut.get(y.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,dt.__webglTexture,W)}X=-1};function Fl(y){const I=Ut.get(y);return(I.__readFormat!==y.format||I.__readType!==y.type)&&(I.__readFormat=y.format,I.__readType=y.type,I.__formatReadable=_e.textureFormatReadable(y.format),I.__typeReadable=_e.textureTypeReadable(y.type)),I}this.readRenderTargetPixels=function(y,I,W,B,z,ht,wt,dt=0){if(!(y&&y.isWebGLRenderTarget)){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=Ut.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&wt!==void 0&&(vt=vt[wt]),Array.isArray(vt)&&(vt=vt[0]),vt){const Ct=lt.getBoundFramebuffer(U.READ_FRAMEBUFFER);lt.bindFramebuffer(U.READ_FRAMEBUFFER,vt);try{const Ot=y.textures[dt],te=Ot.format,At=Ot.type;y.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+dt);const Jt=Fl(Ot);if(Jt.__formatReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Jt.__typeReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=y.width-B&&W>=0&&W<=y.height-z&&U.readPixels(I,W,B,z,rt.convert(te),rt.convert(At),ht)}finally{lt.bindFramebuffer(U.READ_FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(y,I,W,B,z,ht,wt,dt=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=Ut.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&wt!==void 0&&(vt=vt[wt]),Array.isArray(vt)&&(vt=vt[0]),vt)if(I>=0&&I<=y.width-B&&W>=0&&W<=y.height-z){const Ct=lt.getBoundFramebuffer(U.READ_FRAMEBUFFER);lt.bindFramebuffer(U.READ_FRAMEBUFFER,vt);const Ot=y.textures[dt],te=Ot.format,At=Ot.type;y.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+dt);const Jt=Fl(Ot);if(Jt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Jt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Se=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Se),U.bufferData(U.PIXEL_PACK_BUFFER,ht.byteLength,U.STREAM_READ),U.readPixels(I,W,B,z,rt.convert(te),rt.convert(At),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),lt.bindFramebuffer(U.READ_FRAMEBUFFER,Ct);const he=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Au(U,he,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Se),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ht),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Se),U.deleteSync(he),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,I=null,W=0){const B=Math.pow(2,-W),z=Math.floor(y.image.width*B),ht=Math.floor(y.image.height*B),wt=I!==null?I.x:0,dt=I!==null?I.y:0;kt.setTexture2D(y,0),lt.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,wt,dt,z,ht),lt.unbindTexture()},this.copyTextureToTexture=function(y,I,W=null,B=null,z=0,ht=0){let wt,dt,vt,Ct,Ot,te,At,Jt,Se;const he=y.isCompressedTexture?y.mipmaps[ht]:y.image;if(W!==null)wt=W.max.x-W.min.x,dt=W.max.y-W.min.y,vt=W.isBox3?W.max.z-W.min.z:1,Ct=W.min.x,Ot=W.min.y,te=W.isBox3?W.min.z:0;else{const ie=Math.pow(2,-z);wt=Math.floor(y.width*ie),dt=Math.floor(y.height*ie),y.isDataArrayTexture?vt=he.depth:y.isData3DTexture?vt=Math.floor(he.depth*ie):vt=1,Ct=0,Ot=0,te=0}B!==null?(At=B.x,Jt=B.y,Se=B.z):(At=0,Jt=0,Se=0);const le=rt.convert(I.format),He=rt.convert(I.type);let Tt;I.isData3DTexture?(kt.setTexture3D(I,0),Tt=U.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(kt.setTexture2DArray(I,0),Tt=U.TEXTURE_2D_ARRAY):(kt.setTexture2D(I,0),Tt=U.TEXTURE_2D),lt.activeTexture(U.TEXTURE0),lt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,I.flipY),lt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),lt.pixelStorei(U.UNPACK_ALIGNMENT,I.unpackAlignment);const Ke=lt.getParameter(U.UNPACK_ROW_LENGTH),re=lt.getParameter(U.UNPACK_IMAGE_HEIGHT),fi=lt.getParameter(U.UNPACK_SKIP_PIXELS),Ve=lt.getParameter(U.UNPACK_SKIP_ROWS),Zs=lt.getParameter(U.UNPACK_SKIP_IMAGES);lt.pixelStorei(U.UNPACK_ROW_LENGTH,he.width),lt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,he.height),lt.pixelStorei(U.UNPACK_SKIP_PIXELS,Ct),lt.pixelStorei(U.UNPACK_SKIP_ROWS,Ot),lt.pixelStorei(U.UNPACK_SKIP_IMAGES,te);const ni=y.isDataArrayTexture||y.isData3DTexture,pi=I.isDataArrayTexture||I.isData3DTexture;if(y.isDepthTexture){const ie=Ut.get(y),Oe=Ut.get(I),xn=Ut.get(ie.__renderTarget),ue=Ut.get(Oe.__renderTarget);lt.bindFramebuffer(U.READ_FRAMEBUFFER,xn.__webglFramebuffer),lt.bindFramebuffer(U.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let Le=0;Le<vt;Le++)ni&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ut.get(y).__webglTexture,z,te+Le),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ut.get(I).__webglTexture,ht,Se+Le)),U.blitFramebuffer(Ct,Ot,Ct+wt,Ot+dt,At,Jt,At+wt,Jt+dt,U.DEPTH_BUFFER_BIT,U.NEAREST);lt.bindFramebuffer(U.READ_FRAMEBUFFER,null),lt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(z!==0||y.isRenderTargetTexture||Ut.has(y)){const ie=Ut.get(y),Oe=Ut.get(I);lt.bindFramebuffer(U.READ_FRAMEBUFFER,H),lt.bindFramebuffer(U.DRAW_FRAMEBUFFER,V);for(let xn=0;xn<vt;xn++)ni?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ie.__webglTexture,z,te+xn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ie.__webglTexture,z),pi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Oe.__webglTexture,ht,Se+xn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Oe.__webglTexture,ht),z!==0?U.blitFramebuffer(Ct,Ot,Ct+wt,Ot+dt,At,Jt,At+wt,Jt+dt,U.COLOR_BUFFER_BIT,U.NEAREST):pi?U.copyTexSubImage3D(Tt,ht,At,Jt,Se+xn,Ct,Ot,wt,dt):U.copyTexSubImage2D(Tt,ht,At,Jt,Ct,Ot,wt,dt);lt.bindFramebuffer(U.READ_FRAMEBUFFER,null),lt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else pi?y.isDataTexture||y.isData3DTexture?U.texSubImage3D(Tt,ht,At,Jt,Se,wt,dt,vt,le,He,he.data):I.isCompressedArrayTexture?U.compressedTexSubImage3D(Tt,ht,At,Jt,Se,he.width,he.height,vt,le,he.data):U.texSubImage3D(Tt,ht,At,Jt,Se,wt,dt,vt,le,He,he):y.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ht,At,Jt,wt,dt,le,He,he.data):y.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ht,At,Jt,he.width,he.height,le,he.data):U.texSubImage2D(U.TEXTURE_2D,ht,At,Jt,wt,dt,le,He,he);lt.pixelStorei(U.UNPACK_ROW_LENGTH,Ke),lt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,re),lt.pixelStorei(U.UNPACK_SKIP_PIXELS,fi),lt.pixelStorei(U.UNPACK_SKIP_ROWS,Ve),lt.pixelStorei(U.UNPACK_SKIP_IMAGES,Zs),ht===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&U.generateMipmap(Tt),lt.unbindTexture()},this.initRenderTarget=function(y){Ut.get(y).__webglFramebuffer===void 0&&kt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?kt.setTextureCube(y,0):y.isData3DTexture?kt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?kt.setTexture2DArray(y,0):kt.setTexture2D(y,0),lt.unbindTexture()},this.resetState=function(){J=0,k=0,j=null,lt.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}}function Ws(s,t){const e=document.createElement("canvas");e.width=s,e.height=t;const n=e.getContext("2d",{willReadFrequently:!0});return[e,n]}function $a(s,t,e=1){const n=new bi(s);return n.wrapS=Us,n.wrapT=Us,n.repeat.set(e,e),n.anisotropy=8,n.colorSpace=t?ke:Nn,n.needsUpdate=!0,n}function T_(s,t){const e=new Float32Array(s*s);for(let n=0;n<s;n++)for(let i=0;i<s;i++)e[n*s+i]=t(i/s,n/s);return e}function A_(s,t,e){const[n,i]=Ws(t,t),r=i.createImageData(t,t),a=(o,l)=>s[(l+t)%t*t+(o+t)%t];for(let o=0;o<t;o++)for(let l=0;l<t;l++){const c=(a(l+1,o)-a(l-1,o))*e,h=(a(l,o+1)-a(l,o-1))*e,d=-c,u=-h,f=1,_=Math.hypot(d,u,f)||1,x=(o*t+l)*4;r.data[x]=(d/_*.5+.5)*255,r.data[x+1]=(u/_*.5+.5)*255,r.data[x+2]=(f/_*.5+.5)*255,r.data[x+3]=255}return i.putImageData(r,0,0),n}function R_(s,t,e,n){const[i,r]=Ws(t,t),a=r.createImageData(t,t);for(let o=0;o<s.length;o++){const l=Math.max(0,Math.min(255,e+s[o]*(n-e)));a.data[o*4]=l,a.data[o*4+1]=l,a.data[o*4+2]=l,a.data[o*4+3]=255}return r.putImageData(a,0,0),i}function Xs(s,t,e,n,i,r,a){const[o,l]=Ws(s,s);t(l,s);const c=T_(s,e);return{map:$a(o,!0,a),normalMap:$a(A_(c,s,n),!1,a),roughnessMap:$a(R_(c,s,i,r),!1,a)}}function C_(){return Xs(512,(s,t)=>{const e=s.createImageData(t,t);for(let n=0;n<t;n++)for(let i=0;i<t;i++){const r=fe(i*.035,n*.035),a=fe(i*.11+8,n*.11),o=Math.abs(fe(i*.08,n*.08)-.5);let l=148+r*52,c=78+r*28,h=38+r*16;a>.62&&(l+=18,c+=8),o<.035&&(l*=.55,c*=.5,h*=.45);const d=mn(i,n)*18,u=(n*t+i)*4;e.data[u]=l+d,e.data[u+1]=c+d*.6,e.data[u+2]=h+d*.3,e.data[u+3]=255}s.putImageData(e,0,0)},(s,t)=>fe(s*18,t*18)*.7+fe(s*46,t*46)*.3,3.2,170,235,18)}function Mi(s,t){return Xs(256,(e,n)=>{const i=e.createImageData(n,n);for(let r=0;r<n;r++)for(let a=0;a<n;a++){const o=fe(a*.07,r*.07),l=Math.max(0,fe(a*.05+3,r*.05)-(1-t)),c=mn(a*.3,r)>.985?30:0,h=(r*n+a)*4;i.data[h]=s[0]*(.75+o*.35)+l*90+c,i.data[h+1]=s[1]*(.75+o*.3)+l*40+c*.5,i.data[h+2]=s[2]*(.75+o*.25)+l*12,i.data[h+3]=255}e.putImageData(i,0,0),e.strokeStyle="rgba(20,16,12,0.25)";for(let r=0;r<18;r++)e.beginPath(),e.moveTo(mn(r,2)*n,mn(r,5)*n),e.lineTo(mn(r,7)*n,mn(r,9)*n),e.stroke()},(e,n)=>fe(e*16,n*16)*.6+(mn(e*40,n*40)>.97?1:0),2.8,70,180,2)}function Zc(){return Xs(256,(s,t)=>{const e=s.createImageData(t,t);for(let n=0;n<t;n++)for(let i=0;i<t;i++){const r=fe(i*.09,n*.09),a=(n*t+i)*4;e.data[a]=92+r*50,e.data[a+1]=48+r*22,e.data[a+2]=32+r*14,e.data[a+3]=255}s.putImageData(e,0,0)},(s,t)=>fe(s*20,t*20),3.5,160,220,2)}function P_(){return Xs(128,(s,t)=>{s.fillStyle="#d8ccb0",s.fillRect(0,0,t,t);const e=s.getImageData(0,0,t,t);for(let n=0;n<e.data.length;n+=4){const i=mn(n,n*.1)*24;e.data[n]=210+i,e.data[n+1]=196+i*.8,e.data[n+2]=164+i*.5}s.putImageData(e,0,0)},(s,t)=>fe(s*14,t*14),1.8,120,180,1)}function L_(){return Xs(256,(s,t)=>{const e=s.createImageData(t,t);for(let n=0;n<t;n++)for(let i=0;i<t;i++){const r=fe(i*.06,n*.06),a=Math.sin(n*.18+r*4)*.5+.5,o=(n*t+i)*4;e.data[o]=110+r*40+a*28,e.data[o+1]=62+r*22+a*12,e.data[o+2]=40+r*12,e.data[o+3]=255}s.putImageData(e,0,0)},(s,t)=>fe(s*12,t*12)*.5+Math.sin(t*28)*.15,4.2,150,220,3)}function I_(s,t,e){return t<0||e<0||t>=s.cols||e>=s.rows?3:s.tiles[e*s.cols+t]??0}function yi(s,t,e){const n=t/s.tile-.5,i=e/s.tile-.5,r=Math.floor(n),a=Math.floor(i),o=n-r,l=i-a,c=(_,x)=>I_(s,_,x)===1?1:0,h=c(r,a),d=c(r+1,a),u=c(r,a+1),f=c(r+1,a+1);return h*(1-o)*(1-l)+d*o*(1-l)+u*(1-o)*l+f*o*l}function D_(s){const e=Math.floor(s.w*1),n=Math.floor(s.h*1),[i,r]=Ws(e,n),a=r.createImageData(e,n);for(let l=0;l<n;l++)for(let c=0;c<e;c++){const h=c/1,d=l/1,u=Math.min(s.cols-1,Math.floor(h/s.tile)),f=Math.min(s.rows-1,Math.floor(d/s.tile)),_=s.tiles[f*s.cols+u]??0,x=fe(h*.02,d*.02),m=fe(h*.07+4,d*.07),g=fe(h*.18,d*.18);let M=198+x*28+g*8,w=142+x*20+g*5,b=68+x*12;const T=yi(s,h,d);if(T>.04){const p=Math.abs(fe(h*.11,d*.11)-.5);let S=52+m*18,C=48+m*14,R=42+m*12;if(p<.04&&(S*=.55,C*=.55,R*=.55),T>.9){const F=yi(s,h+8,d)-yi(s,h-8,d),N=yi(s,h,d+8)-yi(s,h,d-8),H=Math.hypot(F,N)||1,V=-N/H,J=F/H,k=Math.min(yi(s,h+V*10,d+J*10),yi(s,h-V*10,d-J*10)),j=Math.abs(F)>Math.abs(N)?d:h;k<.86&&Math.abs(j%46)<18&&m>.18&&(S=198,C=194,R=180)}const D=Math.min(1,T*1.15);M=M*(1-D)+S*D,w=w*(1-D)+C*D,b=b*(1-D)+R*D}else if(_===2){const p=Math.abs(fe(h*.21,d*.21)-.5);M=176+x*18-p*22,w=128+x*12-p*14,b=64+x*8-p*8}else if(_===3){const p=Math.sin(d*.11+x*5)*.5+.5;M=186+x*22+p*18,w=136+x*14+p*10,b=72+x*8+p*6}else _===4&&(M=28+x*10,w=18+x*6,b=12);m>.78&&_===0&&T<.04&&(M-=18,w-=12,b-=6),_===0&&T<.04&&g>.7&&m<.38&&(M-=6,w+=4,b-=2);const E=(l*e+c)*4;a.data[E]=M,a.data[E+1]=w,a.data[E+2]=b,a.data[E+3]=255}r.putImageData(a,0,0);for(const l of s.decor){const c=l.x*1,h=l.y*1;r.save(),r.translate(c,h),r.rotate(l.rot),l.kind==="crack"&&(r.strokeStyle="rgba(50,28,14,0.45)",r.beginPath(),r.moveTo(-8,0),r.lineTo(8,2),r.stroke()),r.restore()}const o=new bi(i);return o.colorSpace=ke,o.anisotropy=8,o.needsUpdate=!0,o}function N_(){const[s,t]=Ws(256,256),e=t.createImageData(256,256);for(let i=0;i<256;i++)for(let r=0;r<256;r++){const a=r-128,o=i-128,l=Math.hypot(a,o)/128,c=fe(r*.05,i*.05),h=(i*256+r)*4,d=Math.max(0,1-l)*(40+c*50);e.data[h]=12+d*.4,e.data[h+1]=10+d*.25,e.data[h+2]=8+d*.7,e.data[h+3]=l<.98?255:0}t.putImageData(e,0,0);const n=new bi(s);return n.colorSpace=ke,n.needsUpdate=!0,n}function bn(s,t,e,n=16777215){return new be({map:s.map,normalMap:s.normalMap,roughnessMap:s.roughnessMap,metalness:t,roughness:e,color:n})}function dd(){return{olive:bn(Mi([70,92,48],.28),.5,.5),cobalt:bn(Mi([42,92,168],.18),.55,.38),steel:bn(Mi([168,172,176],.16),.62,.36),rust:bn(Mi([122,62,36],.72),.48,.62),crimson:bn(Mi([176,36,32],.22),.42,.4),canvas:new be({color:11806760,roughness:.82,metalness:.04}),dark:bn(Mi([42,40,38],.4),.6,.5),concrete:bn(Mi([128,118,102],.15),.08,.86),hide:bn(Zc(),.04,.82),elephant:bn(Zc(),.03,.78,11578018),bone:bn(P_(),.05,.62),rock:bn(L_(),.04,.9),rubber:new be({color:1710102,roughness:.92,metalness:.05}),glass:new be({color:6981784,roughness:.15,metalness:.4,transparent:!0,opacity:.7}),khaki:new be({color:12889720,roughness:.74,metalness:.04}),flesh:new be({color:11889224,roughness:.68,metalness:.02}),chitin:new be({color:12857384,roughness:.38,metalness:.18}),oil:new Kh({color:789e3,roughness:.12,metalness:.35,clearcoat:.8,clearcoatRoughness:.18}),sandbag:new be({color:10126424,roughness:.9,metalness:.02}),lamp:new be({color:16764006,emissive:16755251,emissiveIntensity:.8,roughness:.3}),dome:new be({color:2777800,roughness:.32,metalness:.45}),flagBlue:new be({color:2776248,roughness:.7,metalness:.05,side:rn}),flagWhite:new be({color:15921386,roughness:.7,metalness:.04,side:rn}),fire:new be({color:16756800,emissive:16738840,emissiveIntensity:1.4,roughness:.4}),foliage:new be({color:9075256,roughness:.88,metalness:.02}),trunk:new be({color:5913122,roughness:.92,metalness:.02}),stripe:new be({color:12857384,roughness:.55,metalness:.2})}}function Re(s,t,e=0,n=0,i=0,r=0,a=0,o=0){const l=new Be(s,t);return l.position.set(e,n,i),l.rotation.set(r,a,o),l.castShadow=!0,l.receiveShadow=!0,l}function Q(s,t,e,n,i=0,r=0,a=0){return Re(new Ii(s,t,e),n,i,r,a)}function et(s,t,e,n,i=0,r=0,a=0,o=0,l=0,c=14){return Re(new Vs(s,t,e,c),n,i,r,a,o,0,l)}function Kt(s,t,e=0,n=0,i=0,r=1,a=1,o=1){const l=Re(new Si(s,14,12),t,e,n,i);return l.scale.set(r,a,o),l}function De(s,t,e,n=0,i=0,r=0,a=0,o=0){return Re(new ul(s,t,5,10),e,n,i,r,a,0,o)}function fn(s,t,e,n,i=3.2){const r=new Wt;return r.add(et(i,i,2.2,t,0,0,0,0,Math.PI/2,14)),r.add(et(i*.45,i*.45,2.4,s,0,0,0,0,Math.PI/2,10)),r.position.set(e,i,n),r.userData.wheel=!0,r}function Tr(s,t,e,n,i,r,a){const o=new gl(new L(0,0,0),new L(i*a*.28,r*.2,a*.48),new L(i*a*.62,r,a*.92));return Re(new _l(o,12,.72,7,!1),s,t,e,n)}function In(s,t,e){const n=new Wt;return n.add(et(1.6,2.1,2.4,s.dark,0,1.2,0,0,0,8)),n.add(Kt(1.5,s.fire,0,3.1,0,.8,1.3,.8)),n.position.set(t,0,e),n.name="brazier",n}function U_(s,t,e,n){s.add(Q(2.6,3.2,n,t.dark,-e/2-.4,2.4,0)),s.add(Q(2.6,3.2,n,t.dark,e/2+.4,2.4,0));const i=Math.max(4,Math.floor(n/3.2));for(let r=0;r<i;r++){const a=-n/2+1.6+r*((n-3.2)/Math.max(1,i-1));s.add(et(1.5,1.5,2.6,t.rubber,-e/2-.4,2,a,0,Math.PI/2,10)),s.add(et(1.5,1.5,2.6,t.rubber,e/2+.4,2,a,0,Math.PI/2,10))}}function Zi(s){const t=s.clone(!0);return t.traverse(e=>{const n=e;n.isMesh&&(Array.isArray(n.material)?n.material=n.material.map(i=>i.clone()):n.material=n.material.clone())}),t}function $c(s,t,e,n,i){const r=new Wt;r.name=s<0?"legL":"legR",r.position.set(s*(i?.92:.78),7.18,.04);const a=i?.46:.38;r.add(De(a,2.15,t,0,-1.55,.02)),r.add(Kt(a*.92,t,0,-2.95,.04,1,.72,1)),n&&r.add(Q(.78,.42,.28,n,0,-2.92,.42)),i&&r.add(Q(.7,.55,.22,t,s*.12,-1.2,.38));const o=new Wt;o.name=s<0?"shinL":"shinR",o.position.set(0,-3.12,.02);const l=i?.38:.32;return o.add(De(l,1.85,t,0,-1.28,.02)),o.add(Q(i?.92:.78,.62,1.42,e,0,-2.72,.28)),o.add(Q(i?.98:.84,.16,1.52,e,0,-3.08,.32)),o.add(Q(.7,.28,.42,e,0,-2.48,.92)),r.add(o),r}function Jc(s,t,e,n,i){const r=new Wt;r.name=s<0?"armL":"armR",r.position.set(s*(i?2.55:2.12),i?10.95:11.42,i?.18:.16),r.rotation.z=s*(i?.18:.06),r.rotation.x=i?-.35:-.55,r.rotation.y=s*(i?-.12:-.28),r.userData.restX=r.rotation.x;const a=i?.5:.36;r.add(Q(i?1.45:1.18,i?.68:.5,i?1.5:1.22,n,s*.2,.14,.04)),r.add(De(a,1.45,t,0,-1.05,.1));const o=new Wt;o.name=s<0?"foreL":"foreR",o.position.set(0,-2.05,.08),o.rotation.x=i?-.85:-.72,o.rotation.y=s*(i?-.35:-.55),o.rotation.z=s*.12,o.userData.restX=o.rotation.x;const l=i?.4:.3;return o.add(Kt(l*1.05,t,0,0,0,1,.8,1)),o.add(De(l,1.35,t,0,-.95,.08)),o.add(Q(i?.62:.5,.42,.7,e,0,-1.82,.16)),r.add(o),r}function Qc(s,t,e){const n=e?8.8:6.6;s.add(Q(.42,.5,1.65,t.dark,0,.02,-1.4)),s.add(Q(.34,.78,.48,t.dark,0,-.3,-1.95)),s.add(Q(.62,.7,2.25,t.steel,0,.06,.22)),s.add(Q(.36,1.05,.48,t.dark,0,-.52,-.05)),s.add(Q(.28,.78,.62,t.dark,0,-.46,.58)),s.add(et(.16,.18,n,t.dark,0,.16,1.4+n*.42,Math.PI/2,0,8)),s.add(Q(.2,.26,.6,t.steel,0,.42,.95)),s.add(Q(.24,.2,1.45,t.dark,0,-.08,1.6)),e?(s.add(et(.2,.2,1.35,t.steel,0,.48,.15,Math.PI/2,0,8)),s.add(Q(.12,.12,.45,t.dark,0,.48,.9)),s.add(et(.08,.08,.7,t.steel,0,.14,1.35+n*.42+n*.48,Math.PI/2,0,6))):s.add(Q(.2,.18,.85,t.steel,0,.32,2.4))}function F_(s,t){s.add(Q(.5,.58,1.8,t.rust,0,.02,-1.25)),s.add(Q(.62,.68,1.65,t.dark,0,.06,.18)),s.add(et(.2,.22,5.4,t.steel,0,.16,2.4,Math.PI/2,0,8)),s.add(et(.15,.15,4.3,t.dark,0,-.12,2.1,Math.PI/2,0,8)),s.add(Q(.68,.38,1.2,t.rust,0,-.08,1.1)),s.add(Q(.32,.78,.42,t.rust,0,-.34,-.15))}function O_(s,t){s.add(Q(.7,.68,2.05,t.dark,0,0,-.25)),s.add(et(.26,.3,4.4,t.steel,0,.1,2.05,Math.PI/2,0,8)),s.add(et(.4,.26,.7,t.rust,0,.1,4.35,Math.PI/2,0,8)),s.add(Q(.28,.7,.4,t.dark,0,-.4,-.1)),s.add(et(.08,.08,2.2,t.rubber,.32,-.28,-.7,.7,0,6))}function jc(s,t,e){const n=new Wt;n.name=e<0?"clubL":"clubR",n.position.set(e*1.05,.15,.55),n.rotation.x=-1.25,n.rotation.z=e*.42,n.rotation.y=e*.18,n.add(et(.2,.3,4.6,t.rust,0,1.7,0,0,0,7)),n.add(Q(.95,.75,.95,t.bone,0,3.85,0)),n.add(et(.1,.02,1.15,t.bone,.52,3.9,.05,0,.45,5)),n.add(et(.1,.02,1.05,t.bone,-.46,4.05,.12,0,-.4,5)),n.add(et(.08,.02,.9,t.bone,.05,4.2,.4,.55,0,5)),s.add(n)}function B_(s,t,e){const n=new Wt;n.userData.infantry=!0;const i=t==="evolved",r=i?e.flesh:e.khaki,a=i?e.hide:e.cobalt,o=i?e.crimson:e.dark,l=i?e.bone:e.steel,c=i?e.rust:e.dark,h=i?e.canvas:e.cobalt;n.add($c(-1,h,c,i?null:e.steel,i)),n.add($c(1,h,c,i?null:e.steel,i));const d=new Wt;d.name="torso",d.position.set(0,0,0),d.userData.restX=i?.26:.04,d.rotation.x=i?.26:.04,d.add(Q(i?2.7:2.28,1.05,1.48,a,0,7.28,.02)),d.add(Q(i?2.85:2.42,.28,1.6,e.dark,0,7.78,.04)),d.add(Q(.42,.38,.28,i?e.bone:e.steel,-.85,7.72,.78)),d.add(Q(.42,.38,.28,i?e.bone:e.steel,.85,7.72,.78)),d.add(Q(i?2.45:2.05,1.15,1.32,a,0,8.48,.04)),d.add(Q(i?3.55:2.95,2.35,i?1.95:1.62,o,0,10.15,.08)),d.add(Q(i?3.9:3.2,.62,i?2.1:1.72,a,0,11.28,.04)),d.add(Q(.95,1.45,.22,i?e.bone:e.steel,-.95,10.25,.95)),d.add(Q(.95,1.45,.22,i?e.bone:e.steel,.95,10.25,.95)),i?(d.add(Q(.22,2.15,.18,e.rust,-1.35,10.15,.92)),d.add(Q(.22,2.35,.18,e.rust,1.22,10.05,.92)),d.add(Q(1.7,.22,.18,e.bone,.15,11.05,1.02)),d.add(Q(.55,.7,.28,e.bone,-1.55,11.15,.15)),d.add(De(.42,.7,r,-1.85,10.55,.2,0,.4))):(d.add(Q(2.15,.16,.14,e.steel,0,11.05,.95)),d.add(Q(.55,.7,.22,e.dark,-1.15,9.55,.95)),d.add(Q(.55,.7,.22,e.dark,1.15,9.55,.95))),d.add(Jc(-1,i?r:a,r,l,i)),d.add(Jc(1,i?r:a,r,l,i));const u=new Wt;u.name="head",u.position.set(0,i?11.85:12.18,i?.28:.06),u.add(et(.24,.3,.5,r,0,-.16,0,0,0,8)),u.add(Q(i?.92:1.02,i?1.05:1.18,i?.9:.98,r,0,.58,.04)),u.add(Q(.22,.18,.28,r,0,.48,.58)),u.add(Q(.78,.16,.12,e.dark,0,.78,.52)),i?s==="berserker"?(u.add(Q(.14,1.05,.22,e.crimson,0,1.52,-.18)),u.add(Q(.12,.85,.18,e.crimson,.02,1.62,.12)),u.add(Q(.1,.7,.16,e.crimson,-.02,1.55,.38)),u.add(Q(.95,.32,.16,e.bone,0,.32,.55)),u.add(Q(.32,.12,.1,e.dark,-.22,.78,.54)),u.add(Q(.32,.12,.1,e.dark,.22,.78,.54)),u.add(Q(.18,.55,.7,e.flesh,.52,.55,-.05))):s==="shotgunner"?(u.add(Q(1.22,.55,1.15,e.hide,0,1.12,-.04)),u.add(Q(1.28,.7,.42,e.hide,0,.68,.32)),u.add(Q(.9,.18,.1,e.dark,0,.72,.58)),u.add(Q(.32,.7,.55,e.crimson,.62,.58,-.12)),u.add(Q(.7,.22,.9,e.hide,-.15,1.28,-.35))):(u.add(Q(1.12,.85,1.02,e.dark,0,.7,.08)),u.add(et(.18,.18,.16,e.glass,-.24,.82,.58,Math.PI/2,0,8)),u.add(et(.18,.18,.16,e.glass,.24,.82,.58,Math.PI/2,0,8)),u.add(et(.16,.2,.48,e.steel,0,.32,.62,Math.PI/2,0,8)),u.add(Q(.95,.22,.72,e.rust,0,1.22,-.02)),u.add(Q(.7,.55,.18,e.rust,.15,.95,-.48))):(u.add(Q(1.38,.58,1.32,e.steel,0,1.14,-.02)),u.add(Q(1.62,.14,1.55,e.steel,0,.86,.08)),u.add(Q(1.22,.26,.14,e.dark,0,.68,.58)),u.add(Q(1.02,.14,.1,e.glass,0,.7,.68)),u.add(Q(.12,.55,.12,e.dark,-.62,.62,.04)),u.add(Q(.12,.55,.12,e.dark,.62,.62,.04)),u.add(Q(.18,.28,.7,e.steel,0,1.28,-.35)),s==="sniper"&&(u.add(Q(1.15,.18,.42,e.dark,0,.92,.48)),u.add(et(.11,.11,.5,e.steel,.32,.98,.78,Math.PI/2,0,8))),s==="flamer"&&(u.add(Q(1.15,.48,.22,e.dark,0,.52,.62)),u.add(et(.16,.16,.24,e.steel,-.26,.54,.78,Math.PI/2,0,8)),u.add(et(.16,.16,.24,e.steel,.26,.54,.78,Math.PI/2,0,8)))),d.add(u),s==="flamer"||s==="rioter"?(d.add(et(.48,.48,2.55,e.rust,-.62,10.15,-1.22,0,0,10)),d.add(et(.48,.48,2.55,e.rust,.62,10.15,-1.22,0,0,10)),d.add(Q(1.7,.28,.55,e.dark,0,11.35,-1.22)),d.add(et(.08,.08,2.15,e.rubber,.85,9.15,-.55,.85,0,6))):i?(d.add(Q(1.7,1.65,.7,e.hide,.12,10.15,-1.15)),d.add(Q(.55,1.05,.28,e.bone,-1.05,10.85,-1.05)),d.add(Q(.7,.22,1.15,e.rust,.2,11.05,-1.15))):(d.add(Q(1.85,2.05,.85,e.dark,0,10.15,-1.15)),d.add(Q(1.35,.28,.55,e.steel,0,11.05,-1.15)),d.add(Q(.7,.55,.35,e.dark,0,9.35,-1.45)));const f=new Wt;return f.name="weapon",f.userData.restZ=i?2.55:2.25,f.userData.restX=i?.08:-.04,f.userData.restY=s==="berserker"?0:-.18,f.position.set(s==="berserker"?0:.05,i?9.55:9.62,f.userData.restZ),f.rotation.x=-.04,f.rotation.y=f.userData.restY,s==="berserker"?(jc(f,e,-1),jc(f,e,1),n.userData.muzzle=new L(1.35,8.6,2.8)):s==="shotgunner"?(F_(f,e),n.userData.muzzle=new L(.22,9.85,5.6)):s==="flamer"||s==="rioter"?(O_(f,e),n.userData.muzzle=new L(.22,9.85,5.8)):s==="sniper"?(Qc(f,e,!0),n.userData.muzzle=new L(.22,9.9,7.4)):(Qc(f,e,!1),n.userData.muzzle=new L(.22,9.85,6.2)),d.add(f),n.add(d),n}function ud(s,t,e){if(s==="rifleman"||s==="flamer"||s==="sniper"||s==="berserker"||s==="shotgunner"||s==="rioter")return B_(s,t,e);const n=new Wt;if(s==="tanker"||s==="mutant_tanker"){const i=s==="tanker"?e.cobalt:e.crimson;n.add(Q(10.4,1.4,21,e.dark,0,2.2,0)),n.add(Kt(4.6,i,0,5.6,8,1.15,.85,1.05)),n.add(Q(7.6,2.6,2.4,e.glass,0,7.2,10.6));const r=et(5.1,5.1,15.6,s==="tanker"?e.steel:e.hide,0,7.2,-3,Math.PI/2,0,16);return n.add(r),n.add(et(5.35,5.35,1,i,0,7.2,4.2,Math.PI/2,0,16)),n.add(et(5.35,5.35,1,i,0,7.2,-10.2,Math.PI/2,0,16)),n.add(fn(e.steel,e.rubber,-5.4,8,3.05)),n.add(fn(e.steel,e.rubber,5.4,8,3.05)),n.add(fn(e.steel,e.rubber,-5.4,-2,3.05)),n.add(fn(e.steel,e.rubber,5.4,-2,3.05)),n.add(fn(e.steel,e.rubber,-5.4,-7.2,3.05)),n.add(fn(e.steel,e.rubber,5.4,-7.2,3.05)),n.userData.tankFill=r,n}if(s==="dirtbike")return n.add(De(1.05,5.2,e.cobalt,0,4.4,0,Math.PI/2)),n.add(Q(1.7,1.1,2.4,e.steel,0,5.35,-.15)),n.add(Q(1.55,1.7,1.15,e.cobalt,0,6.55,-.55)),n.add(Q(1.85,.42,1.25,e.dark,0,7.35,-.45)),n.add(Q(.95,1.05,.9,e.khaki,0,8.15,-.35)),n.add(Q(1.15,.42,1.1,e.steel,0,8.72,-.38)),n.add(Q(1.22,.1,1.18,e.steel,0,8.52,-.28)),n.add(Q(.85,.16,.1,e.dark,0,8.22,.12)),n.add(De(.28,1.15,e.cobalt,-.85,6.85,.15,.7,.35)),n.add(De(.28,1.15,e.cobalt,.85,6.85,.15,.7,-.35)),n.add(De(.26,1.35,e.cobalt,-.55,5.15,-.15,.9,.15)),n.add(De(.26,1.35,e.cobalt,.55,5.15,-.15,.9,-.15)),n.add(Q(.55,.35,.95,e.dark,-.55,4.35,.35)),n.add(Q(.55,.35,.95,e.dark,.55,4.35,.35)),n.add(fn(e.steel,e.rubber,0,4.6,2.6)),n.add(fn(e.steel,e.rubber,0,-4.2,2.6)),n.add(et(.22,.22,3.6,e.dark,1.1,5.6,2,Math.PI/2)),n;if(s==="atv"){n.add(Kt(5.2,e.cobalt,0,4.6,0,1.05,.62,1.35)),n.add(Kt(3.4,e.steel,0,6.6,-.8,1.15,.7,1.05)),n.add(Q(5.8,1.4,2,e.glass,0,7.2,2));const i=new Wt;return i.add(et(2.1,2.3,1.5,e.steel,0,0,0,0,0,12)),i.add(et(.28,.28,6.2,e.dark,-.8,.3,3.4,Math.PI/2)),i.add(et(.28,.28,6.2,e.dark,.8,.3,3.4,Math.PI/2)),i.position.set(0,8,0),i.name="turret",n.add(i),n.add(fn(e.steel,e.rubber,-4.6,4.2,2.75)),n.add(fn(e.steel,e.rubber,4.6,4.2,2.75)),n.add(fn(e.steel,e.rubber,-4.6,-4.2,2.75)),n.add(fn(e.steel,e.rubber,4.6,-4.2,2.75)),n}if(s==="anaconda"||s==="juggernaut"){const i=s==="juggernaut",r=i?22:18,a=i?13:11;n.add(Kt(a*.48,e.cobalt,0,4.6,0,1.05,.55,r/a)),n.add(Q(a-2.2,1.5,r-4.2,e.steel,0,6.5,-.3));const o=Re(new Vs(a*.28,a*.42,4.4,4),e.cobalt,0,5.2,r/2-2.2,Math.PI/2);o.rotation.z=Math.PI/4,n.add(o),U_(n,e,a,r);const l=new Wt;l.add(et(i?4.1:3.4,i?4.5:3.8,2.2,e.steel,0,0,0,0,0,14)),l.add(Kt(i?3.6:2.9,e.cobalt,0,.6,0,1.15,.7,1.2));const c=et(i?.7:.55,i?.7:.55,i?14.2:12,e.dark,i?-1.3:0,.5,i?8:7,Math.PI/2);if(c.name="barrel",l.add(c),i){const h=et(.55,.55,12.2,e.dark,1.5,.5,7,Math.PI/2);h.name="barrel2",l.add(h)}return l.position.set(0,8.2,-.4),l.name="turret",n.add(l),n}if(s==="scorpion"){n.add(Kt(6.2,e.chitin,0,4.4,-.4,1.2,.7,1.15)),n.add(Kt(3.6,e.chitin,0,4.1,5.4,1.1,.75,1.05)),n.add(Kt(2.4,e.crimson,0,5.8,-.2,1.3,.45,1.1));for(let r=0;r<4;r++){const a=-3.8+r*2.4;n.add(De(.38,5.4,e.chitin,-6.4,3.2,a,0,1.15)),n.add(De(.38,5.4,e.chitin,6.4,3.2,a,0,-1.15))}n.add(Kt(2.2,e.chitin,-5.4,4.2,8.2,1.3,.7,1.1)),n.add(Kt(2.2,e.chitin,5.4,4.2,8.2,1.3,.7,1.1)),n.add(Re(new oi(.9,3.6,8),e.bone,-6.6,4.2,11.2,Math.PI/2.1,.4)),n.add(Re(new oi(.9,3.6,8),e.bone,6.6,4.2,11.2,Math.PI/2.1,-.4));const i=new Wt;i.name="tail";for(let r=0;r<6;r++)i.add(Kt(1.55-r*.14,e.chitin,0,r*1.7,-r*.85));return i.add(Re(new oi(1.05,3.6,8),e.bone,0,11.4,-5.2,.9)),i.position.set(0,5.8,-5),n.add(i),n}if(s==="beetle"){n.add(Kt(7.2,e.hide,0,4.8,0,1.15,.62,1.35)),n.add(Kt(5.4,e.crimson,0,6.2,-.6,1.05,.42,1.2)),n.add(Kt(3,e.hide,0,4.2,7));const i=new Wt;i.name="turret",i.add(et(1.6,1.8,1.8,e.crimson,0,0,0,0,0,10)),i.add(et(.7,.9,7.2,e.dark,0,.3,4,Math.PI/2)),i.position.set(0,8,.6),n.add(i);for(const r of[-1,1])n.add(De(.4,4.4,e.hide,r*6.4,2.5,3,0,r*1.1)),n.add(De(.4,4.4,e.hide,r*6.4,2.5,-3,0,r*1.1));return n}if(s==="mastodon"){n.add(Kt(10.4,e.elephant,0,10.4,-.6,1.15,.88,1.42)),n.add(Kt(5.6,e.elephant,0,11,11.4,1.05,.95,1.1)),n.add(De(1.3,6.5,e.elephant,0,7.4,15.6,1.15)),n.add(De(2.3,6.4,e.elephant,-5,4.4,5.6)),n.add(De(2.3,6.4,e.elephant,5,4.4,5.6)),n.add(De(2.3,6.4,e.elephant,-5,4.4,-6.8)),n.add(De(2.3,6.4,e.elephant,5,4.4,-6.8)),n.add(Tr(e.bone,-2.6,8.6,15.2,-1,3.4,11)),n.add(Tr(e.bone,2.6,8.6,15.2,1,3.4,11)),n.add(Tr(e.bone,-3.4,7.2,14.4,-1,1.2,8.5)),n.add(Tr(e.bone,3.4,7.2,14.4,1,1.2,8.5)),n.add(Kt(6.4,e.dark,0,16,-1.2,1.15,.28,1.05)),n.add(Q(11.5,1.3,7.4,e.crimson,0,16.6,-1.2)),n.add(Q(8.4,1.1,2.2,e.crimson,0,17.2,2.4));const i=new Wt;return i.name="turret",i.add(Q(7.6,2,5.4,e.dark,0,0,0)),i.add(et(.55,.55,12,e.steel,-2.2,.4,7,Math.PI/2)),i.add(et(.55,.55,12,e.steel,2.2,.4,7,Math.PI/2)),i.position.set(0,18.2,-.4),n.add(i),n}return n.add(Kt(4,e.steel,0,4,0)),n}function th(s,t,e,n,i,r=0,a=0){for(let o=0;o<i;o++){const l=o/i*Math.PI*2;s.add(Q(3.2,3.4,3.2,t,r+Math.cos(l)*e,n,a+Math.sin(l)*e))}}function fd(s,t){const e=new Wt;if(s==="outpost"){e.add(et(40,42,5,t.concrete,0,2.5,0,0,0,8)),e.add(et(34,36,16,t.steel,0,12,0,0,0,8)),e.add(et(28,30,18,t.steel,0,28,0,0,0,8)),th(e,t.steel,30,39,10);for(const[a,o]of[[-24,-24],[24,-24],[-24,24],[24,24]])e.add(et(7.2,8,22,t.steel,a,16,o,0,0,10)),e.add(et(7.6,7.6,2.2,t.dark,a,28,o,0,0,10)),th(e,t.steel,6.2,31,6,a,o);e.add(et(9,10,28,t.steel,0,48,0,0,0,12)),e.add(Re(new Si(10.5,16,12,0,Math.PI*2,0,Math.PI/2),t.dome,0,62,0)),e.add(et(.55,.55,22,t.steel,0,78,0));const n=new Wt;n.name="flag",n.add(Q(12,7.2,.22,t.flagWhite,6.2,0,0)),n.add(Q(5.6,7.2,.26,t.flagBlue,3,0,.02)),n.position.set(.4,86,0),e.add(n);const i=Q(16,1.4,22,t.steel,0,4.2,40);i.rotation.x=-.38,e.add(i),e.add(Q(3.2,.3,20,t.stripe,-4.2,5.2,40)),e.add(Q(3.2,.3,20,t.stripe,4.2,5.2,40));const r=new Wt;return r.name="spinner",r.add(et(1.1,1.1,10,t.steel,0,5,0)),r.add(Re(new Si(7.4,14,10,0,Math.PI*2,0,Math.PI/2),t.steel,0,11,0,Math.PI)),r.position.set(16,36,-14),e.add(r),e}if(s==="clanhall"){e.add(et(38,40,3,t.rock,0,1.5,0,0,0,16));const n=Re(new oi(34,22,10),t.canvas,0,14,0);e.add(n);for(let i=0;i<8;i++){const r=i/8*Math.PI*2;e.add(et(.7,.9,24,t.bone,Math.cos(r)*16,12,Math.sin(r)*16,.55,0,7))}return e.add(Kt(17,t.bone,0,31,-1,1.2,.9,1.15)),e.add(Kt(8,t.bone,0,24,12,1.15,.7,.9)),e.add(Q(16,3.5,5,t.bone,0,22,16)),e.add(Kt(4.6,t.dark,-6.4,32,13.2,1.05,1.2,.55)),e.add(Kt(4.6,t.dark,6.4,32,13.2,1.05,1.2,.55)),e.add(Kt(2.6,t.dark,-2.2,26.5,17.2,.7,.8,.6)),e.add(Kt(2.6,t.dark,2.2,26.5,17.2,.7,.8,.6)),e.add(Q(10,2.2,3.2,t.dark,0,23.2,17.4)),e.add(In(t,-22,18)),e.add(In(t,22,18)),e.add(In(t,-18,-20)),e.add(In(t,18,-20)),e}if(s==="power")return e.add(Q(84,6,54,t.concrete,0,3,0)),e.add(et(18,20,22,t.steel,-18,16,0,0,0,12)),e.add(et(9.5,9.5,22,t.cobalt,16,16,-10,0,0,14)),e.add(et(9.5,9.5,22,t.cobalt,16,16,12,0,0,14)),e.add(et(2,2,28,t.steel,0,14,2,0,Math.PI/2)),e.add(Q(14,6,10,t.dark,-18,30,0)),e;if(s==="windpower"){e.add(et(36,38,4,t.rock,0,2,0,0,0,14)),e.add(et(14,16,16,t.crimson,-12,12,0,0,0,10)),e.add(Kt(10,t.canvas,-12,22,0,1.1,.6,1.1));const n=new Wt;n.name="spinner",n.add(et(1.3,1.3,28,t.bone,0,14,0));for(let i=0;i<3;i++){const r=Q(2.2,20,.5,t.bone,0,28,0);r.rotation.z=i*Math.PI*2/3,r.position.x=Math.sin(i*Math.PI*2/3)*9,r.position.y=28+Math.cos(i*Math.PI*2/3)*9,n.add(r)}return n.position.set(18,10,0),e.add(n),e.add(In(t,16,16)),e}if(s==="barracks"){e.add(Q(56,4,56,t.concrete,0,2,0)),e.add(et(24,26,14,t.steel,0,11,0,0,0,8)),e.add(et(22,22,2.4,t.cobalt,0,19,0,0,0,8));for(let n=-2;n<=2;n++)e.add(Kt(3.4,t.sandbag,n*8.4,4.2,28,1.2,.7,.8));return e.add(Q(12,8,2.4,t.dark,0,8,26)),e}if(s==="mutantpit")return e.add(et(26,28,3,t.rock,0,1.5,0,0,0,14)),e.add(Re(new Ds(20,3.4,8,20,Math.PI),t.bone,0,2,10)),e.add(Re(new Ds(16,2.6,8,18,Math.PI),t.bone,0,2,2)),e.add(Kt(18,t.canvas,0,8,-6,1.15,.55,1.05)),e.add(et(8,10,6,t.dark,0,4,10,0,0,12)),e.add(In(t,-16,14)),e.add(In(t,16,14)),e;if(s==="machineshop")return e.add(Q(84,5,84,t.concrete,0,2.5,0)),e.add(et(28,30,20,t.steel,0,16,-6,0,0,8)),e.add(Q(36,12,3,t.dark,0,12,28)),e.add(et(2.2,2.2,26,t.steel,28,22,18)),e.add(Q(20,2.6,2.6,t.cobalt,18,34,18)),e;if(s==="beast"){e.add(et(40,42,3,t.rock,0,1.5,0,0,0,16)),e.add(et(12,13,28,t.sandbag,0,16,-4,0,0,14)),e.add(et(12.4,12.4,2,t.rust,0,30,-4,0,0,14));for(let n=0;n<6;n++){const i=-18+n*7.2,r=Re(new Ds(24,2.4,8,18,Math.PI),t.bone,0,1.2,i);r.scale.set(1,1.15,1),e.add(r)}return e.add(Q(28,2,28,t.crimson,0,2.2,18)),e.add(In(t,-20,22)),e.add(In(t,20,22)),e}if(s==="lab"){e.add(et(26,28,4,t.concrete,0,2,0,0,0,12)),e.add(et(18,20,14,t.steel,0,12,0,0,0,12)),e.add(Re(new Si(14,16,12,0,Math.PI*2,0,Math.PI/2),t.dome,0,19,0));const n=new Wt;return n.name="spinner",n.add(Re(new Si(6.2,12,8,0,Math.PI*2,0,Math.PI/2),t.steel,0,0,0,Math.PI)),n.position.set(14,24,10),e.add(n),e}if(s==="alchemy")return e.add(et(26,28,3,t.rock,0,1.5,0,0,0,12)),e.add(Re(new oi(22,16,8),t.canvas,0,12,0)),e.add(Kt(10,t.bone,0,22,0,1.1,.7,1.1)),e.add(Kt(3.4,t.oil,10,16,10)),e.add(In(t,-14,12)),e;if(s==="derrick"){e.add(et(18,20,5,t.steel,0,2.5,0,0,0,16)),e.add(et(16,16,1.2,t.dark,0,5.4,0,0,0,16)),e.add(et(1.3,3.4,42,t.steel,0,26,0,0,0,8)),e.add(et(.7,.7,40,t.rust,-6,24,-6,.18,.18,6)),e.add(et(.7,.7,40,t.rust,6,24,-6,.18,-.18,6)),e.add(et(.7,.7,40,t.rust,-6,24,6,-.18,.18,6)),e.add(et(.7,.7,40,t.rust,6,24,6,-.18,-.18,6));const n=new Wt;return n.name="pump",n.add(Q(2.6,2.2,26,t.rust,0,0,0)),n.add(et(1,1,14,t.steel,0,-7,11)),n.position.set(0,46,0),e.add(n),e}if(s==="mgtower"){e.add(et(10,12,5,t.concrete,0,2.5,0,0,0,12)),e.add(et(6.4,7.4,16,t.steel,0,13,0,0,0,10));const n=new Wt;return n.name="turret",n.add(et(4.6,5,3.6,t.cobalt,0,0,0,0,0,12)),n.add(et(.4,.4,12,t.dark,0,.4,7,Math.PI/2)),n.position.set(0,23,0),e.add(n),e}if(s==="spiketurret"||s==="acidmortar"){e.add(et(3.2,4.2,10,t.crimson,-8,5,6,.5,.4,8)),e.add(et(3.2,4.2,10,t.crimson,8,5,6,.5,-.4,8)),e.add(et(3.2,4.2,10,t.crimson,0,5,-9,-.55,0,8)),e.add(et(7,8,4,t.crimson,0,10,0,0,0,10));const n=new Wt;return n.name="turret",s==="spiketurret"?(n.add(et(1.3,1.6,12,t.bone,-2.2,1.2,5,.9,0,8)),n.add(et(1.3,1.6,12,t.bone,2.2,1.2,5,.9,0,8))):(n.add(et(2.4,3.2,12,t.crimson,-2.4,3.2,2,.7,0,10)),n.add(et(2.4,3.2,12,t.crimson,2.4,3.2,2,.7,0,10)),n.add(Kt(2,t.oil,0,8,6))),n.position.set(0,14,0),e.add(n),e}if(s==="cannontower"){e.add(et(16,18,6,t.concrete,0,3,0,0,0,12)),e.add(et(11,12.5,14,t.steel,0,13,0,0,0,12));const n=new Wt;return n.name="turret",n.add(et(7.2,8,5.4,t.cobalt,0,0,0,0,0,12)),n.add(et(1.1,1.1,22,t.dark,0,1,12,Math.PI/2)),n.position.set(0,23,0),e.add(n),e}return e.add(et(18,20,16,t.steel,0,8,0)),e}function k_(s){const t=new Wt;return t.add(Kt(8,s.rust,0,3.2,0,1.1,.45,1.6)),t.add(Kt(4.2,s.dark,0,5.4,4,1.1,.7,1)),t.add(et(2.8,2.8,2,s.rubber,-7,2.2,7,0,Math.PI/2)),t}function pd(s,t){const e=Re(new pl(6*t,1),s.rock);return e.scale.set(1.25,.72+t*.22,1.05),e}function z_(s,t){const e=new Wt;return e.add(et(.7*t,1.1*t,10*t,s.trunk,0,5*t,0,0,0,7)),e.add(Kt(5.4*t,s.foliage,.4*t,12*t,0,1.25,.75,1.15)),e.add(Kt(3.8*t,s.foliage,-2.6*t,10.2*t,1.2*t,1,.7,1)),e.add(et(.35*t,.2*t,5*t,s.trunk,2.2*t,8*t,0,0,.8,6)),e}function G_(s,t){const e=new Wt;for(let n=0;n<5;n++){const i=Re(new oi(.35*t,3.4*t,4),s.foliage,(n-2)*.7*t,1.6*t,(n%2-.5)*.8*t);i.rotation.z=(n-2)*.12,e.add(i)}return e}function H_(s){const t=new Wt;return t.add(et(14,15,2.4,s.concrete,0,1.2,0,0,0,8)),t.add(Kt(4,s.rust,-5,3.4,3,1.2,.7,1)),t.add(pd(s,.7)),t}function V_(s){const t=new Wt;return t.add(et(3.1,3.1,8.4,s.rust,0,4.2,0,0,0,12)),t.add(et(3.25,3.25,.6,s.steel,0,6.4,0,0,0,12)),t}function W_(s){const t=new Wt;return t.add(et(.7,.9,12,s.bone,0,1.2,0,0,Math.PI/2,8)),t.add(Kt(1.3,s.bone,-6.2,1.2,0)),t.add(Kt(1.3,s.bone,6.2,1.2,0)),t}function X_(s){const t=new Wt;return t.add(et(.45,.55,14,s.rust,0,7,0,0,0,8)),t.add(Q(10,5,.5,s.steel,0,13,0)),t}function eh(s){const t=new Wt;return t.add(Q(16,26,16,s.concrete,-40,13,0)),t.add(Q(16,20,16,s.concrete,40,10,8)),t.add(Q(110,5,26,s.concrete,0,28,0)),t}const Ja=52*Math.PI/180,nh=42*Math.PI/180,Qa=980,q_=198,Y_=.55,K_=2.2;function Ar(s){return Math.PI/2-s}function jr(s,t,e){const n=Math.floor(t/mt),i=Math.floor(e/mt);return n<0||i<0||n>=s.map.cols||i>=s.map.rows?3:s.map.tiles[i*s.map.cols+n]??0}function xe(s,t,e){const n=jr(s,t,e),i=fe(t*.012,e*.012),r=fe(t*.04+9,e*.04);let a=i*3.4+r*1.4;if(n===1&&(a-=.55),n===2&&(a+=.8),n===4&&(a-=2.6),n===3){let o=0;for(let l=-1;l<=1;l++)for(let c=-1;c<=1;c++)jr(s,t+c*mt,e+l*mt)===3&&o++;a+=16+o*2.4+i*8}return a}function Z_(s,t=64){const e=document.createElement("canvas");e.width=t,e.height=t;const n=e.getContext("2d");s(n,t);const i=new bi(e);return i.colorSpace=ke,i.needsUpdate=!0,i}function Rr(s,t,e){return Z_((n,i)=>{const r=n.createRadialGradient(i/2,i/2,2,i/2,i/2,i/2);r.addColorStop(0,s),r.addColorStop(.45,t),r.addColorStop(1,e),n.fillStyle=r,n.fillRect(0,0,i,i)})}class $_{canvas;overlay;renderer;scene=new Bh;camera;sun;mats;game=null;terrain=null;fogMesh=null;fogTex=null;fogCanvas=null;fogSmall=null;props=new Wt;entities=new Wt;fx=new Wt;unitNodes=new Map;bldNodes=new Map;wreckNodes=new Map;rubbleNodes=new Map;craterNodes=[];oilNodes=[];sprites=[];spriteI=0;fireTex;smokeTex;sparkTex;dustTex;ghost=null;ghostKind=null;raycaster=new Rf;groundPlane=new qn(new L(0,1,0),0);ndc=new yt;hit=new L;viewW=800;viewH=600;zoom=1;targetZoom=1;time=0;fogTick=0;lastCraterN=0;shockwaves=[];unitProto=new Map;bldProto=new Map;wreckProto;rubbleProto;ready=!1;constructor(t,e){this.canvas=t,this.overlay=e,this.renderer=new hd({canvas:t,antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(1),this.renderer.outputColorSpace=ke,this.renderer.toneMapping=sa,this.renderer.toneMappingExposure=1.28,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Rs,this.renderer.setClearColor(9067058,1),this.camera=new xl(-1,1,1,-1,4,4200),this.scene.background=new Xt(12093528),this.scene.fog=new cl(12884584,28e-5);const n=new $h(16769712,9067056,1.15);this.scene.add(n),this.sun=new Yo(16770748,2.7),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(1024,1024),this.sun.shadow.camera.near=40,this.sun.shadow.camera.far=1800,this.sun.shadow.camera.left=-520,this.sun.shadow.camera.right=520,this.sun.shadow.camera.top=520,this.sun.shadow.camera.bottom=-520,this.sun.shadow.bias=-8e-4,this.sun.shadow.normalBias=.04,this.sun.shadow.intensity=.55,this.scene.add(this.sun),this.scene.add(this.sun.target);const i=new Yo(8954040,.28);i.position.set(-400,280,-200),this.scene.add(i),this.mats=dd(),this.wreckProto=k_(this.mats),this.rubbleProto=H_(this.mats),this.scene.add(this.props,this.entities,this.fx),this.fireTex=Rr("rgba(255,240,180,1)","rgba(255,120,30,0.85)","rgba(80,20,0,0)"),this.smokeTex=Rr("rgba(40,36,32,0.8)","rgba(22,18,16,0.45)","rgba(10,8,6,0)"),this.sparkTex=Rr("rgba(255,230,160,1)","rgba(255,160,40,0.7)","rgba(255,80,0,0)"),this.dustTex=Rr("rgba(168,120,70,0.55)","rgba(120,80,42,0.28)","rgba(80,50,24,0)");for(let r=0;r<720;r++){const a=new oc(new qo({map:this.fireTex,transparent:!0,depthWrite:!1}));a.visible=!1,this.sprites.push(a),this.fx.add(a)}this.ready=!0}resize(t,e){this.viewW=t,this.viewH=e,this.renderer.setSize(t,e,!1),this.canvas.style.width=`${t}px`,this.canvas.style.height=`${e}px`,this.overlay.width=t,this.overlay.height=e,this.overlay.style.width=`${t}px`,this.overlay.style.height=`${e}px`,this.applyCameraFrustum()}setZoom(t){this.targetZoom=Math.max(Y_,Math.min(K_,t))}nudgeZoom(t){this.setZoom(this.targetZoom*(t>0?1/1.12:1.12))}resetZoom(){this.targetZoom=1}snapZoom(){this.zoom=1,this.targetZoom=1,this.applyCameraFrustum()}getZoom(){return this.zoom}zoomSettled(){return Math.abs(this.targetZoom-this.zoom)<.001}applyCameraFrustum(){const t=this.viewW/Math.max(1,this.viewH),e=q_*this.zoom;this.camera.left=-e*t,this.camera.right=e*t,this.camera.top=e,this.camera.bottom=-e,this.camera.updateProjectionMatrix();const n=520*Math.max(1,this.zoom);this.sun.shadow.camera.left=-n,this.sun.shadow.camera.right=n,this.sun.shadow.camera.top=n,this.sun.shadow.camera.bottom=-n,this.sun.shadow.camera.updateProjectionMatrix()}stepZoom(t){if(this.zoomSettled())return;const e=1-Math.exp(-t*12);this.zoom+=(this.targetZoom-this.zoom)*e,this.zoomSettled()&&(this.zoom=this.targetZoom),this.applyCameraFrustum()}loadMatch(t){this.unload(),this.game=t,this.buildTerrain(t),this.buildCliffWalls(t),this.buildProps(t),this.buildOil(t),this.lastCraterN=0}unload(){this.game=null,this.clearGroup(this.props),this.clearGroup(this.entities),this.terrain&&(this.scene.remove(this.terrain),this.terrain.geometry.dispose(),this.terrain=null),this.fogMesh&&(this.scene.remove(this.fogMesh),this.fogMesh.geometry.dispose(),this.fogMesh=null),this.fogTex=null,this.fogSmall=null,this.unitNodes.clear(),this.bldNodes.clear(),this.wreckNodes.clear(),this.rubbleNodes.clear(),this.craterNodes=[],this.oilNodes=[],this.shockwaves=[],this.ghost=null,this.ghostKind=null}clearGroup(t){for(;t.children.length;)t.remove(t.children[0])}protoUnit(t,e){const n=`${e}:${t}`;let i=this.unitProto.get(n);return i||(i=ud(t,e,this.mats),this.unitProto.set(n,i)),i}protoBld(t){let e=this.bldProto.get(t);return e||(e=fd(t,this.mats),this.bldProto.set(t,e)),e}buildTerrain(t){const i=new is(t.map.w,t.map.h,160,120);i.rotateX(-Math.PI/2);const r=i.attributes.position,a=new Float32Array(r.count*3),o=document.createElement("canvas");o.width=256,o.height=192;const l=o.getContext("2d"),c=l.createImageData(256,192);for(let w=0;w<r.count;w++){const b=r.getX(w)+t.map.w/2,T=r.getZ(w)+t.map.h/2,E=xe(t,b,T);r.setY(w,E);const p=jr(t,b,T);let S=.86,C=.66,R=.34;p===1?(S=.28,C=.26,R=.24):p===3?(S=.7,C=.52,R=.3):p===4&&(S=.16,C=.1,R=.07),a[w*3]=S,a[w*3+1]=C,a[w*3+2]=R}i.setAttribute("color",new jn(a,3)),i.computeVertexNormals(),i.translate(t.map.w/2,0,t.map.h/2),i.computeBoundingBox(),i.computeBoundingSphere();for(let w=0;w<192;w++)for(let b=0;b<256;b++){const T=b/255*t.map.w,E=w/191*t.map.h,p=jr(t,T,E),S=p===4?28:p===1?90:p===3?170:210,C=(w*256+b)*4;c.data[C]=S,c.data[C+1]=S,c.data[C+2]=S,c.data[C+3]=255}l.putImageData(c,0,0);const h=new bi(o);h.colorSpace=Nn,h.needsUpdate=!0,this.fogCanvas=document.createElement("canvas"),this.fogCanvas.width=t.map.cols*6,this.fogCanvas.height=t.map.rows*6,this.fogTex=new bi(this.fogCanvas),this.fogTex.magFilter=qe,this.fogTex.minFilter=qe,this.updateFog(t);const d=C_(),u=D_(t.map),f=new be({map:u,normalMap:d.normalMap,roughnessMap:h,metalness:.06,roughness:.92,vertexColors:!1});d.normalMap.repeat.set(36,27),f.normalScale=new yt(1.15,1.15),f.customProgramCacheKey=()=>"terrain-fog",f.onBeforeCompile=w=>{w.uniforms.fogMap={value:this.fogTex},w.fragmentShader=w.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
          {
            vec4 fogS = texture2D(fogMap, vMapUv);
            diffuseColor.rgb *= mix(vec3(0.07, 0.05, 0.04), vec3(1.0), 1.0 - fogS.a);
          }`),w.fragmentShader=`uniform sampler2D fogMap;
${w.fragmentShader}`};const _=new Be(i,f);_.receiveShadow=!0,_.castShadow=!1,_.name="terrain",this.terrain=_,this.scene.add(_);const x=new Be(new is(t.map.w*2.4,t.map.h*2.4),new be({color:12093512,roughness:1,metalness:0}));x.rotation.x=-Math.PI/2,x.position.set(t.map.w/2,-2.4,t.map.h/2),x.receiveShadow=!0,this.props.add(x);const m=i.clone(),g=m.attributes.position;for(let w=0;w<g.count;w++)g.setY(w,g.getY(w)+2.4);m.computeVertexNormals();const M=new bs({map:this.fogTex,transparent:!0,depthWrite:!1,opacity:.92});this.fogMesh=new Be(m,M),this.fogMesh.renderOrder=8,this.fogMesh.visible=!1,this.scene.add(this.fogMesh)}buildCliffWalls(t){const e=[],n=[],i=(o,l,c,h,d,u,f,_,x,m,g,M,w,b)=>{e.push(o,l,c,h,d,u,f,_,x,o,l,c,f,_,x,m,g,M);for(let T=0;T<6;T++)n.push(w,0,b)};for(let o=0;o<t.map.rows;o++)for(let l=0;l<t.map.cols;l++){if(t.map.tiles[o*t.map.cols+l]!==3)continue;const c=l*mt,h=o*mt,d=c+mt,u=h+mt,f=xe(t,c+1,h+1),_=[[c,h,d,h,0,-1],[d,h,d,u,1,0],[d,u,c,u,0,1],[c,u,c,h,-1,0]];for(const[x,m,g,M,w,b]of _){const T=l+w,E=o+b;if(T>=0&&E>=0&&T<t.map.cols&&E<t.map.rows?t.map.tiles[E*t.map.cols+T]===3:!1)continue;const S=Math.min(xe(t,x+w*4,m+b*4),f-8);i(x,S,m,g,S,M,g,f,M,x,f,m,w,b)}}if(!e.length)return;const r=new Ne;r.setAttribute("position",new ee(e,3)),r.setAttribute("normal",new ee(n,3));const a=new Be(r,new be({color:12886118,roughness:.92,metalness:.02}));a.castShadow=!0,a.receiveShadow=!0,this.props.add(a)}buildProps(t){for(const e of t.map.decor){const n=xe(t,e.x,e.y);let i=null;e.kind==="wreck"?i=Zi(this.wreckProto):e.kind==="rock"?i=pd(this.mats,e.scale):e.kind==="barrel"?i=V_(this.mats):e.kind==="bone"?i=W_(this.mats):e.kind==="sign"?i=X_(this.mats):e.kind==="tree"?i=z_(this.mats,e.scale):e.kind==="grass"&&(i=G_(this.mats,e.scale)),i&&(i.position.set(e.x,n,e.y),i.rotation.y=e.rot,i.scale.multiplyScalar(e.kind==="rock"?1:.85+e.scale*.2),this.props.add(i))}if(t.map.id==="highway"){const e=eh(this.mats);e.position.set(1480,xe(t,1480,1180)+.2,1180),e.rotation.y=.7,this.props.add(e)}if(t.map.id==="canyon"){const e=eh(this.mats);e.position.set(1600,xe(t,1600,1220)+.2,1220),e.rotation.y=1.2,this.props.add(e)}}buildOil(t){const e=N_();for(const n of t.map.oil){const i=new $r(n.r*.92,28);i.rotateX(-Math.PI/2);const r=new Kh({map:e,color:1183242,roughness:.08,metalness:.42,clearcoat:1,clearcoatRoughness:.12,iridescence:.85,iridescenceIOR:1.35,transparent:!0,opacity:.94}),a=new Be(i,r),o=xe(t,n.x,n.y)+.35;a.position.set(n.x,o,n.y),a.receiveShadow=!0,a.userData.oilR=n.r,this.oilNodes.push(a),this.props.add(a);const l=new Be(new Is(n.r*.88,n.r*1.08,28),new be({color:3810324,roughness:.95,metalness:.04}));l.rotation.x=-Math.PI/2,l.position.set(n.x,o-.15,n.y),l.receiveShadow=!0,this.props.add(l)}}updateCamera(t){const e=this.game?xe(this.game,t.x,t.y):0,n=t.x+Math.sin(nh)*Math.cos(Ja)*Qa,i=e+Math.sin(Ja)*Qa,r=t.y+Math.cos(nh)*Math.cos(Ja)*Qa;this.camera.position.set(n,i,r),this.camera.lookAt(t.x,e,t.y),this.camera.updateMatrixWorld(),this.sun.position.set(t.x+280,520,t.y+160),this.sun.target.position.set(t.x,e,t.y),this.sun.target.updateMatrixWorld()}panAxes(){const t=new L;this.camera.getWorldDirection(t),t.y=0,t.lengthSq()<1e-6&&t.set(0,0,-1),t.normalize();const e=new L().crossVectors(t,new L(0,1,0)).normalize();return{fx:t.x,fy:t.z,rx:e.x,ry:e.z}}screenToWorld(t,e){if(this.ndc.set(t/this.viewW*2-1,-(e/this.viewH)*2+1),this.raycaster.setFromCamera(this.ndc,this.camera),this.terrain){const i=this.raycaster.intersectObject(this.terrain,!1);if(i[0])return{x:i[0].point.x,y:i[0].point.z}}return this.raycaster.ray.intersectPlane(this.groundPlane,this.hit)?{x:this.hit.x,y:this.hit.z}:null}worldToScreen(t,e,n=0){const i=new L(t,n,e).project(this.camera);return{x:(i.x*.5+.5)*this.viewW,y:(-i.y*.5+.5)*this.viewH}}groundCorners(){return[this.screenToWorld(0,0),this.screenToWorld(this.viewW,0),this.screenToWorld(this.viewW,this.viewH),this.screenToWorld(0,this.viewH)].map(e=>e??{x:0,y:0})}onScreen(t,e,n=0){const i=this.worldToScreen(t,e,n);return i.x>=0&&i.y>=0&&i.x<=this.viewW&&i.y<=this.viewH}drawOverlay(t){const e=this.overlay.getContext("2d");if(e.clearRect(0,0,this.overlay.width,this.overlay.height),!t)return;const n=Math.min(t.x0,t.x1),i=Math.min(t.y0,t.y1),r=Math.abs(t.x1-t.x0),a=Math.abs(t.y1-t.y0);e.strokeStyle="#9be07a",e.fillStyle="rgba(120, 190, 80, 0.12)",e.lineWidth=1.5,e.fillRect(n,i,r,a),e.strokeRect(n+.5,i+.5,r,a)}render(t,e,n,i){this.ready&&(this.time+=i,this.spriteI=0,this.updateCamera(e),this.syncEntities(t,i),this.syncFx(t,i),this.fogTick++,this.fogTick%4===1&&this.updateFog(t),this.updateGhost(t,n),this.updateOil(t),this.renderer.render(this.scene,this.camera))}renderIdle(){this.renderer.setClearColor(1182728,1),this.renderer.clear(),this.renderer.setClearColor(9067058,1)}updateFog(t){if(!this.fogCanvas||!this.fogTex)return;const e=this.fogCanvas.getContext("2d");this.fogSmall||(this.fogSmall=document.createElement("canvas"),this.fogSmall.width=t.map.cols,this.fogSmall.height=t.map.rows);const n=this.fogSmall.getContext("2d"),i=n.createImageData(t.map.cols,t.map.rows);for(let r=0;r<t.fogVis.length;r++){const a=r*4;i.data[a]=10,i.data[a+1]=6,i.data[a+2]=4,t.fogVis[r]?i.data[a+3]=0:t.fogExp[r]?i.data[a+3]=120:i.data[a+3]=228}n.putImageData(i,0,0),e.clearRect(0,0,this.fogCanvas.width,this.fogCanvas.height),e.imageSmoothingEnabled=!0,e.filter="blur(7px)",e.drawImage(this.fogSmall,0,0,this.fogCanvas.width,this.fogCanvas.height),e.filter="none",this.fogTex.needsUpdate=!0}updateOil(t){for(let e=0;e<this.oilNodes.length;e++){const n=this.oilNodes[e],i=t.map.oil[e];if(!i)continue;const r=i.oil/Math.max(1,i.maxOil);n.scale.setScalar(.55+r*.45),n.position.y=xe(t,i.x,i.y)+.28+Math.sin(this.time*2.2+e)*.12,n.visible=i.oil>0&&t.exploredAt(i.x,i.y)}}updateGhost(t,e){if(!e){this.ghost&&(this.ghost.visible=!1);return}(!this.ghost||this.ghostKind!==e.kind)&&(this.ghost&&this.entities.remove(this.ghost),this.ghost=Zi(this.protoBld(e.kind)),this.ghost.traverse(a=>{const o=a;if(!o.isMesh)return;const l=o.material.clone();l.transparent=!0,l.opacity=.55,l.depthWrite=!1,o.material=l,o.castShadow=!1}),this.entities.add(this.ghost),this.ghostKind=e.kind);const n=Pt[e.kind],i=(e.tx+n.tw/2)*mt,r=(e.ty+n.th/2)*mt;this.ghost.visible=!0,this.ghost.position.set(i,xe(t,i,r),r),this.ghost.traverse(a=>{const o=a;if(!o.isMesh)return;o.material.color.set(e.ok?8965222:13391155)})}syncEntities(t,e){const n=new Set;for(const a of t.units){if(a.dead||a.team===1&&!t.visibleAt(a.x,a.y))continue;n.add(a.id);let o=this.unitNodes.get(a.id);o||(o=Zi(this.protoUnit(a.kind,t.side(a.team).faction)),o.userData.kind=a.kind,this.unitNodes.set(a.id,o),this.entities.add(o)),this.placeUnit(t,o,a,e)}for(const[a,o]of this.unitNodes)n.has(a)||(this.entities.remove(o),this.unitNodes.delete(a));const i=new Set;for(const a of t.buildings){if(a.dead){if(t.exploredAt(a.x,a.y)&&!this.rubbleNodes.has(a.id)){const c=Zi(this.rubbleProto);c.position.set(a.x,xe(t,a.x,a.y),a.y),this.rubbleNodes.set(a.id,c),this.entities.add(c)}const l=this.bldNodes.get(a.id);l&&(this.entities.remove(l),this.bldNodes.delete(a.id));continue}if(a.team===1&&!t.exploredAt(a.x,a.y))continue;i.add(a.id);let o=this.bldNodes.get(a.id);o||(o=Zi(this.protoBld(a.kind)),this.bldNodes.set(a.id,o),this.entities.add(o)),this.placeBuilding(t,o,a,e)}for(const[a,o]of this.bldNodes)i.has(a)||(this.entities.remove(o),this.bldNodes.delete(a));const r=new Set;for(const a of t.wrecks){if(!t.exploredAt(a.x,a.y))continue;const o=`${a.x.toFixed(1)}:${a.y.toFixed(1)}:${a.kind}`;if(r.add(o),!this.wreckNodes.has(o)){const l=Zi(this.wreckProto);l.position.set(a.x,xe(t,a.x,a.y),a.y),l.rotation.y=Ar(a.rot),this.wreckNodes.set(o,l),this.entities.add(l)}}for(const[a,o]of this.wreckNodes)r.has(a)||(this.entities.remove(o),this.wreckNodes.delete(a))}placeUnit(t,e,n,i){const r=xe(t,n.x,n.y);e.position.set(n.x,r,n.y),e.rotation.y=Ar(n.facing),e.scale.setScalar(zt[n.kind].armor==="infantry"?3.85:3.15);const a=e.getObjectByName("turret");a&&(a.rotation.y=Ar(n.turret)-e.rotation.y);const o=e.getObjectByName("tail");o&&(o.rotation.x=Math.sin(this.time*3+n.id)*.12);const l=Math.hypot(n.vx,n.vy);e.traverse(h=>{h.userData.wheel&&(h.rotation.x+=l*i*.18)}),e.userData.infantry&&this.animateInfantry(e,n,l),this.tintDamage(e,n.hp/n.maxHp,n.flash),this.syncMarkers(e,n.selected,n.hp,n.maxHp,zt[n.kind].radius+4,n.team===0),l>18&&zt[n.kind].armor!=="infantry"&&Math.random()<i*10&&this.spawnLocalDust(n.x,r+1.5,n.y);const c=e.getObjectByName("barrel");if(c){const h=n.cooldown>zt[n.kind].cooldown*.82?1.6:0;c.position.z=(n.kind==="juggernaut"?8.2:7.2)-h}n.cooldown>zt[n.kind].cooldown*.9&&zt[n.kind].weapon!=="none"&&zt[n.kind].weapon!=="melee"&&this.muzzleFlash(e,r)}animateInfantry(t,e,n){const i=n>10,r=!i&&(e.order==="attack"||e.order==="attackmove"||e.cooldown>zt[e.kind].cooldown*.2),a=this.time*(i?9.5:1.4)+e.id*.73,o=i?Math.sin(a):0,l=t.getObjectByName("legL"),c=t.getObjectByName("legR"),h=t.getObjectByName("shinL"),d=t.getObjectByName("shinR"),u=t.getObjectByName("armL"),f=t.getObjectByName("armR"),_=t.getObjectByName("torso"),x=t.getObjectByName("weapon");l&&(l.rotation.x=o*.7,l.rotation.z=r?.28:.05),c&&(c.rotation.x=-o*.7,c.rotation.z=r?-.28:-.05),h&&(h.rotation.x=i?Math.max(.08,-o)*.95:r?.22:.06),d&&(d.rotation.x=i?Math.max(.08,o)*.95:r?.22:.06);const m=typeof u?.userData.restX=="number"?u.userData.restX:-.18,g=typeof f?.userData.restX=="number"?f.userData.restX:-.18;if(u&&(u.rotation.x=m+(i?-o*.16:r?-.1:0)),f&&(f.rotation.x=g+(i?o*.16:r?-.1:0)),_){const M=typeof _.userData.restX=="number"?_.userData.restX:0;_.rotation.x=M,_.position.y=i?Math.abs(Math.sin(a))*.1:0}if(x){const M=typeof x.userData.restZ=="number"?x.userData.restZ:x.position.z,w=typeof x.userData.restX=="number"?x.userData.restX:0,b=typeof x.userData.restY=="number"?x.userData.restY:0,T=e.cooldown>zt[e.kind].cooldown*.78?.55:0;x.position.z=M-T,x.rotation.x=w+T*.22,x.rotation.y=b}}placeBuilding(t,e,n,i){const r=xe(t,n.x,n.y);e.position.set(n.x,r,n.y);const a=.25+n.construct*.75;e.scale.set(1.08,a*1.12,1.08);const o=e.getObjectByName("turret");o&&(o.rotation.y=Ar(n.turret));const l=e.getObjectByName("spinner");l&&(l.rotation.y+=i*(n.kind==="windpower"?2.4:.8));const c=e.getObjectByName("pump");c&&(c.rotation.z=Math.sin(this.time*2.1)*.38);const h=e.getObjectByName("flag");h&&(h.rotation.y=Math.sin(this.time*3.4)*.28),e.traverse(u=>{if(u.name!=="brazier")return;const f=u.children[1];f&&(f.scale.y=1.15+Math.sin(this.time*9+u.position.x)*.18)}),this.tintDamage(e,n.hp/n.maxHp,n.flash);const d=Pt[n.kind];this.syncMarkers(e,n.selected,n.hp,n.maxHp,Math.max(d.tw,d.th)*mt*.42,n.team===0),n.selected&&d.produces.length&&this.drawRally(n)}tintDamage(t,e,n){t.traverse(i=>{const r=i;if(!r.isMesh)return;const a=r.material;!a||!a.emissive||(n>0?(a.emissive.setRGB(.55,.38,.16),a.emissiveIntensity=.7):e<.5?(a.emissive.setRGB(.18,.05,.01),a.emissiveIntensity=.4):(a.emissive.setRGB(0,0,0),a.emissiveIntensity=0))})}syncMarkers(t,e,n,i,r,a){let o=t.getObjectByName("selring");if(!o){const u=new Is(r,r+2.4,24);u.rotateX(-Math.PI/2),o=new Be(u,new bs({color:8244834,transparent:!0,opacity:.92,side:rn,depthWrite:!1})),o.name="selring",o.position.y=.45,t.add(o);for(let f=0;f<4;f++){const _=new Be(new Ii(r*.55,.4,1.1),new bs({color:11989130})),x=f*Math.PI/2+Math.PI/4;_.position.set(Math.cos(x)*(r+1),.6,Math.sin(x)*(r+1)),_.rotation.y=-x,_.name="bracket",t.add(_)}}o.visible=e,t.traverse(u=>{u.name==="bracket"&&(u.visible=e)});let l=t.getObjectByName("hpbar");const c=e||n<i;if(!l){const u=document.createElement("canvas");u.width=64,u.height=10;const f=new bi(u);l=new oc(new qo({map:f,transparent:!0,depthWrite:!1})),l.name="hpbar",l.scale.set(22,3.4,1),l.position.y=r+16,t.add(l)}l.visible=c;const h=Math.max(.001,t.scale.x),d=Math.max(.001,t.scale.y);if(l.scale.set(22/h,3.4/d,1),l.position.y=(r+16)/d,c){const u=l.material.map,_=u.image.getContext("2d");_.clearRect(0,0,64,10),_.fillStyle="#111",_.fillRect(0,0,64,10);const x=Math.max(0,n/i);_.fillStyle=a?x>.45?"#7dba62":"#d0a040":"#e07050",_.fillRect(1,1,62*x,8),_.strokeStyle="#d8d0b0",_.strokeRect(.5,.5,63,9),u.needsUpdate=!0}}rallyLine=null;drawRally(t){if(!this.game)return;const e=[new L(t.x,xe(this.game,t.x,t.y)+8,t.y),new L(t.rallyX,xe(this.game,t.rallyX,t.rallyY)+4,t.rallyY)];this.rallyLine||(this.rallyLine=new tf(new Ne().setFromPoints(e),new Hh({color:14205040,transparent:!0,opacity:.75})),this.fx.add(this.rallyLine)),this.rallyLine.geometry.setFromPoints(e),this.rallyLine.visible=!0}syncFx(t,e){this.rallyLine&&(this.rallyLine.visible=t.buildings.some(n=>n.selected&&Pt[n.kind].produces.length));for(const n of t.projectiles){const i=xe(t,n.x,n.y)+8;this.pushSprite(n.x,i,n.y,n.kind==="acid"?7:5,this.sparkTex,1)}for(const n of t.particles)this.drawParticle(t,n);if(t.craters.length>this.lastCraterN)for(let n=this.lastCraterN;n<t.craters.length;n++){const i=t.craters[n];this.addShockwave(t,i.x,i.y,i.r)}if(this.lastCraterN=t.craters.length,this.craterNodes.length!==t.craters.length){for(const n of this.craterNodes)this.fx.remove(n);this.craterNodes=[];for(const n of t.craters)this.addCrater(t,n.x,n.y,n.r)}for(let n=this.shockwaves.length-1;n>=0;n--){const i=this.shockwaves[n];i.life-=e;const r=1-Math.max(0,i.life)/.45;i.mesh.scale.setScalar(1+r*3.2),i.mesh.material.opacity=Math.max(0,i.life/.45)*.55,i.life<=0&&(this.fx.remove(i.mesh),this.shockwaves.splice(n,1))}for(let n=this.spriteI;n<this.sprites.length;n++)this.sprites[n].visible=!1}drawParticle(t,e){const n=Math.max(0,e.life/e.max),i=xe(t,e.x,e.y)+(e.kind==="smoke"?10+(1-n)*18:6);let r=this.sparkTex,a=e.size*1.6;e.kind==="smoke"?(r=this.smokeTex,a=e.size*3.2):e.kind==="fire"||e.kind==="flame"?(r=this.fireTex,a=e.size*2.6):e.kind==="oil"&&(r=this.smokeTex,a=e.size*1.8),this.pushSprite(e.x,i,e.y,a,r,n)}pushSprite(t,e,n,i,r,a){if(this.spriteI>=this.sprites.length)return;const o=this.sprites[this.spriteI++];o.visible=!0,o.position.set(t,e,n),o.scale.set(i,i,1);const l=o.material;l.map=r,l.opacity=a,l.needsUpdate=!0}spawnLocalDust(t,e,n){this.pushSprite(t+(Math.random()-.5)*6,e,n+(Math.random()-.5)*6,8+Math.random()*6,this.dustTex,.45)}muzzleFlash(t,e){const n=t.userData.muzzle,i=new L;n?(i.copy(n),t.localToWorld(i)):(t.getWorldPosition(i),i.y=e+8),this.pushSprite(i.x,i.y,i.z,10,this.fireTex,.9)}addCrater(t,e,n,i){const r=new Be(new $r(i,18),new be({color:1708042,roughness:1,metalness:0,transparent:!0,opacity:.72}));r.rotation.x=-Math.PI/2,r.position.set(e,xe(t,e,n)+.2,n),r.receiveShadow=!0,this.craterNodes.push(r),this.fx.add(r)}addShockwave(t,e,n,i){const r=new Be(new Is(i*.4,i*.55,24),new bs({color:16760944,transparent:!0,opacity:.55,side:rn,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.set(e,xe(t,e,n)+1.2,n),this.fx.add(r),this.shockwaves.push({mesh:r,life:.45})}}function J_(s){const t=document.createElement("canvas");t.width=128,t.height=96;const e=new hd({canvas:t,antialias:!0,alpha:!0});e.setSize(128,96,!1),e.outputColorSpace=ke,e.toneMapping=sa,e.setClearColor(0,0);const n=new Bh;n.add(new $h(16770752,4860436,1.15));const i=new Yo(16769456,2.4);i.position.set(40,70,30),n.add(i);const r=new En(32,128/96,.5,400),a=dd(),o={},l=(d,u)=>{const f=new os().setFromObject(u),_=f.getSize(new L),x=f.getCenter(new L);u.position.sub(x);const m=Math.max(_.x,_.y,_.z,8);n.add(u),r.position.set(m*1.15,m*.95,m*1.25),r.lookAt(0,0,0),e.render(n,r),o[d]=t.toDataURL("image/png"),n.remove(u)},c=s==="survivors"?["tanker","rifleman","flamer","sniper","dirtbike","atv","anaconda","juggernaut"]:["mutant_tanker","berserker","shotgunner","rioter","scorpion","beetle","mastodon"];for(const d of c)l(d,ud(d,s,a));const h=s==="survivors"?["outpost","power","barracks","machineshop","lab","derrick","mgtower","cannontower"]:["clanhall","windpower","mutantpit","beast","alchemy","derrick","spiketurret","acidmortar"];for(const d of h)l(d,fd(d,a));return e.dispose(),o}function Q_(){const s=document.createElement("canvas");s.width=256,s.height=256;const t=s.getContext("2d"),e=t.createImageData(256,256);for(let n=0;n<256;n++)for(let i=0;i<256;i++){const r=fe(i*.08,n*.08),a=Math.abs(Math.sin(i*.4+r*6))*10,o=58+r*28+a,l=(n*256+i)*4;e.data[l]=o+6,e.data[l+1]=o+4,e.data[l+2]=o,e.data[l+3]=255}t.putImageData(e,0,0),t.fillStyle="rgba(20,16,12,0.35)";for(let n=10;n<256;n+=28)for(let i=10;i<256;i+=28)t.beginPath(),t.arc(i,n,3.2,0,Math.PI*2),t.fill(),t.fillStyle="rgba(180,170,150,0.28)",t.beginPath(),t.arc(i-.8,n-.8,1.3,0,Math.PI*2),t.fill(),t.fillStyle="rgba(20,16,12,0.35)";return s.toDataURL("image/png")}function je(s,t,e){return e*s+t}function ca(s,t,e,n){return e>=0&&n>=0&&e<s&&n<t}function $i(s,t,e,n,i,r){for(let a=i-r;a<=i+r;a++)for(let o=n-r;o<=n+r;o++){if(!ca(t,e,o,a))continue;const l=o-n,c=a-i;l*l+c*c<=r*r+.4&&(s[je(t,o,a)]=3)}}function ys(s,t,e,n,i,r,a,o){const l=Math.ceil(Math.hypot(r-n,a-i)*2);for(let c=0;c<=l;c++){const h=c/l,d=n+(r-n)*h,u=i+(a-i)*h;for(let f=-o;f<=o;f++)for(let _=-o;_<=o;_++){const x=Math.round(d+_),m=Math.round(u+f);ca(t,e,x,m)&&s[je(t,x,m)]!==3&&_*_+f*f<=o*o&&(s[je(t,x,m)]=1)}}}function ja(s,t,e,n,i,r){const a=Math.floor(n/mt),o=Math.floor(i/mt),l=Math.ceil(r/mt);for(let c=o-l;c<=o+l;c++)for(let h=a-l;h<=a+l;h++){if(!ca(t,e,h,c))continue;const d=h*mt+mt/2,u=c*mt+mt/2;if(Math.hypot(d-n,u-i)<=r){const f=s[je(t,h,c)];(f===3||f===1||f===2)&&(s[je(t,h,c)]=0)}}}function ve(s,t,e,n){s.push({id:s.length,x:t,y:e,r:n?46:36,oil:n?9e3:6200,maxOil:n?9e3:6200,rich:n})}function j_(s,t,e,n,i){const r=[],a=t==="canyon"?90:120;for(let o=0;o<a;o++){const l=s.range(40,Ts-40),c=s.range(40,As-40),h=Math.floor(l/mt),d=Math.floor(c/mt),u=e[je(n,h,d)];if(u===3){r.push({kind:"rock",x:l,y:c,rot:s.range(0,Math.PI*2),scale:s.range(.7,1.4)});continue}const f=s.next();let _="crack";f>.82?_="wreck":f>.7?_="barrel":f>.6?_="bone":f>.54?_="sign":u===1&&f>.4&&(_="wreck"),r.push({kind:_,x:l,y:c,rot:s.range(0,Math.PI*2),scale:s.range(.6,1.5)})}for(let o=0;o<i;o++)for(let l=0;l<n;l++)e[je(n,l,o)]===0&&(s.next()>.035||fe(l*.18,o*.18)<.55||(e[je(n,l,o)]=2));for(let o=0;o<70;o++){const l=s.range(50,Ts-50),c=s.range(50,As-50),h=Math.floor(l/mt),d=Math.floor(c/mt);e[je(n,h,d)]===0&&r.push({kind:"tree",x:l,y:c,rot:s.range(0,Math.PI*2),scale:s.range(.75,1.35)})}for(let o=0;o<160;o++){const l=s.range(40,Ts-40),c=s.range(40,As-40),h=Math.floor(l/mt),d=Math.floor(c/mt);e[je(n,h,d)]===0&&r.push({kind:"grass",x:l,y:c,rot:s.range(0,Math.PI*2),scale:s.range(.7,1.4)})}return r}function tx(s,t,e,n){for(const i of n){const r=Math.floor(i.x/mt),a=Math.floor(i.y/mt),o=Math.ceil(i.r/mt)+1;for(let l=a-o;l<=a+o;l++)for(let c=r-o;c<=r+o;c++){if(!ca(t,e,c,l))continue;const h=c*mt+mt/2,d=l*mt+mt/2;Math.hypot(h-i.x,d-i.y)<=i.r&&s[je(t,c,l)]!==3&&(s[je(t,c,l)]=4)}}}function ex(s){const t=Ts/mt,e=As/mt,n=new Uint8Array(t*e),i=new zd(s==="highway"?1103:s==="basin"?2207:3301),r=[];let a,o;if(s==="highway"){o="Scorched Highway",a=[{x:420,y:1880},{x:2760,y:500}],ys(n,t,e,4,62,96,12,3),ys(n,t,e,18,70,80,8,2);for(let c=0;c<18;c++)$i(n,t,e,i.int(8,90),i.int(6,68),i.int(1,3));$i(n,t,e,48,36,4),$i(n,t,e,55,40,3),ve(r,620,1680,!1),ve(r,860,1980,!1),ve(r,2520,700,!1),ve(r,2360,380,!1),ve(r,1500,1180,!0),ve(r,1760,980,!0),ve(r,1280,1420,!0)}else if(s==="basin"){o="Oil Basin",a=[{x:480,y:1200},{x:2720,y:1200}];for(let c=0;c<e;c++)for(let h=0;h<t;h++){const d=h/t,u=c/e;Math.min(d,1-d,u,1-u)<.06+fe(h*.08,c*.08)*.04&&(n[je(t,h,c)]=3)}$i(n,t,e,40,28,3),$i(n,t,e,62,48,3),$i(n,t,e,50,38,2),ys(n,t,e,10,38,90,38,2),ve(r,700,980,!1),ve(r,720,1420,!1),ve(r,2480,980,!1),ve(r,2460,1420,!1),ve(r,1400,1100,!0),ve(r,1680,1280,!0),ve(r,1560,900,!0),ve(r,1800,1500,!0),ve(r,1200,1500,!0)}else{o="Canyon Chokepoint",a=[{x:460,y:520},{x:2740,y:1880}];for(let c=0;c<e;c++){const h=50+Math.sin(c*.12)*4;for(let d=0;d<t;d++)!(c>32&&c<44)&&Math.abs(d-h)<7+fe(d*.1,c*.1)*3&&(n[je(t,d,c)]=3)}ys(n,t,e,8,16,48,38,2),ys(n,t,e,52,38,92,60,2),ve(r,700,780,!1),ve(r,380,900,!1),ve(r,2500,1660,!1),ve(r,2780,1540,!1),ve(r,1580,1180,!0),ve(r,1620,1320,!0),ve(r,1480,1240,!0)}ja(n,t,e,a[0].x,a[0].y,220),ja(n,t,e,a[1].x,a[1].y,220);for(const c of r)ja(n,t,e,c.x,c.y,c.r+20);tx(n,t,e,r);const l=j_(i,s,n,t,e);return{id:s,name:o,w:Ts,h:As,tile:mt,cols:t,rows:e,tiles:n,oil:r,decor:l,starts:a}}class nx{blocked;cols;rows;tile;constructor(t){this.cols=t.cols,this.rows=t.rows,this.tile=t.tile,this.blocked=new Uint8Array(this.cols*this.rows);for(let e=0;e<t.tiles.length;e++)this.blocked[e]=t.tiles[e]===3?1:0}setRect(t,e,n,i,r){for(let a=e;a<e+i;a++)for(let o=t;o<t+n;o++)o<0||a<0||o>=this.cols||a>=this.rows||(this.blocked[a*this.cols+o]=r?1:0)}walkable(t,e){return t<0||e<0||t>=this.cols||e>=this.rows?!1:this.blocked[e*this.cols+t]===0}worldToTile(t,e){return{x:Math.max(0,Math.min(this.cols-1,Math.floor(t/this.tile))),y:Math.max(0,Math.min(this.rows-1,Math.floor(e/this.tile)))}}tileCenter(t,e){return{x:t*this.tile+this.tile/2,y:e*this.tile+this.tile/2}}nearestWalkable(t,e){if(this.walkable(t,e))return{x:t,y:e};for(let n=1;n<18;n++)for(let i=e-n;i<=e+n;i++)for(let r=t-n;r<=t+n;r++)if(this.walkable(r,i))return{x:r,y:i};return{x:t,y:e}}findPath(t,e,n,i){const r=this.worldToTile(t,e),a=this.worldToTile(n,i),o=this.nearestWalkable(r.x,r.y),l=this.nearestWalkable(a.x,a.y),c=(g,M)=>M*this.cols+g,h=[c(o.x,o.y)],d=new Int32Array(this.cols*this.rows).fill(-1),u=new Float32Array(this.cols*this.rows).fill(1e9),f=new Float32Array(this.cols*this.rows).fill(1e9),_=new Uint8Array(this.cols*this.rows);u[c(o.x,o.y)]=0,f[c(o.x,o.y)]=ih(o.x,o.y,l.x,l.y);const x=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.41],[1,-1,1.41],[-1,1,1.41],[-1,-1,1.41]];let m=0;for(;h.length&&m++<6e3;){let g=0,M=f[h[0]];for(let E=1;E<h.length;E++){const p=f[h[E]];p<M&&(M=p,g=E)}const w=h[g];if(h[g]=h[h.length-1],h.pop(),_[w])continue;_[w]=1;const b=w%this.cols,T=Math.floor(w/this.cols);if(b===l.x&&T===l.y)return this.reconstruct(d,w,n,i);for(const[E,p,S]of x){const C=b+E,R=T+p;if(!this.walkable(C,R)||E!==0&&p!==0&&(!this.walkable(b+E,T)||!this.walkable(b,T+p)))continue;const D=c(C,R);if(_[D])continue;const F=u[w]+S;F<u[D]&&(d[D]=w,u[D]=F,f[D]=F+ih(C,R,l.x,l.y),h.push(D))}}return[{x:n,y:i}]}reconstruct(t,e,n,i){const r=[];let a=e;for(;a>=0;)r.push({x:a%this.cols,y:Math.floor(a/this.cols)}),a=t[a];r.reverse();const o=[];for(let l=1;l<r.length;l++){const c=r[l];o.push(this.tileCenter(c.x,c.y))}return(o.length===0||Math.hypot(o[o.length-1].x-n,o[o.length-1].y-i)>8)&&o.push({x:n,y:i}),ix(o)}}function ih(s,t,e,n){const i=Math.abs(s-e),r=Math.abs(t-n);return Math.max(i,r)+.41*Math.min(i,r)}function ix(s){if(s.length<=2)return s;const t=[s[0]];for(let e=1;e<s.length-1;e++){const n=t[t.length-1],i=s[e],r=s[e+1],a=i.x-n.x,o=i.y-n.y,l=r.x-i.x,c=r.y-i.y;Math.abs(a*c-o*l)>8&&t.push(i)}return t.push(s[s.length-1]),t}class sx{map;grid;units=[];buildings=[];projectiles=[];particles=[];craters=[];wrecks=[];nextId=1;time=0;player;enemy;fogVis;fogExp;winner=null;paused=!1;config;alertT=0;lastSfx=0;sounds=[];constructor(t){this.config=t,this.map=ex(t.mapId),this.grid=new nx(this.map),this.fogVis=new Uint8Array(this.map.cols*this.map.rows),this.fogExp=new Uint8Array(this.map.cols*this.map.rows);const e=t.faction==="survivors"?"evolved":"survivors";this.player=sh(0,t.faction,!1,t.difficulty),this.enemy=sh(1,e,!0,t.difficulty),this.spawnBase(this.player,this.map.starts[0]),this.spawnBase(this.enemy,this.map.starts[1]),this.updateFog()}side(t){return t===0?this.player:this.enemy}spawnBase(t,e){const n=Dd(t.faction),i=Pr(t.faction),r=ch(t.faction);this.forcePlace(t.team,n,e.x-20,e.y-10),this.forcePlace(t.team,i,e.x+110,e.y+20),this.forcePlace(t.team,r,e.x-30,e.y+110),this.forcePlace(t.team,hh(t.faction),e.x+90,e.y-80);const a=this.map.oil.slice().sort((l,c)=>Ie(l.x,l.y,e.x,e.y)-Ie(c.x,c.y,e.x,e.y))[0];a&&this.forcePlace(t.team,"derrick",a.x,a.y);const o=Lr(t.faction);this.spawnUnit(t.team,o,e.x+40,e.y+70);for(let l=0;l<5;l++)this.spawnUnit(t.team,Od(t.faction),e.x-70+l*18,e.y+40);this.spawnUnit(t.team,Bd(t.faction),e.x+70,e.y-20),t.faction==="evolved"?this.spawnUnit(t.team,"shotgunner",e.x-50,e.y+10):this.spawnUnit(t.team,"rifleman",e.x-50,e.y+10)}forcePlace(t,e,n,i){const r=Pt[e],a=Qe(Math.floor(n/mt)-Math.floor(r.tw/2),1,this.map.cols-r.tw-1),o=Qe(Math.floor(i/mt)-Math.floor(r.th/2),1,this.map.rows-r.th-1),l=this.addBuilding(t,e,a,o,!0);if(l)return l;for(let c=1;c<10;c++)for(let h=o-c;h<=o+c;h++)for(let d=a-c;d<=a+c;d++){const u=this.addBuilding(t,e,d,h,!0);if(u)return u}return null}addBuilding(t,e,n,i,r){const a=Pt[e];if(!this.canPlace(t,e,n,i,r))return null;const o={id:this.nextId++,team:t,kind:e,tx:n,ty:i,x:n*mt+a.tw*mt/2,y:i*mt+a.th*mt/2,hp:r?a.hp:Math.max(20,a.hp*.15),maxHp:a.hp,construct:r?1:0,queue:[],prod:0,rallyX:n*mt+a.tw*mt/2+50,rallyY:i*mt+a.th*mt+30,cooldown:0,turret:0,oil:0,selected:!1,repair:!1,dead:!1,flash:0,patchId:-1};if(e==="derrick"){const l=this.map.oil.find(c=>Ie(c.x,c.y,o.x,o.y)<c.r+18);l&&(o.patchId=l.id)}return this.buildings.push(o),this.grid.setRect(n,i,a.tw,a.th,!0),o}spawnUnit(t,e,n,i){const r=zt[e],a={id:this.nextId++,team:t,kind:e,x:n,y:i,hp:r.hp,maxHp:r.hp,facing:t===0?-.6:2.4,turret:t===0?-.6:2.4,order:"idle",tx:n,ty:i,targetId:0,path:[],pathI:0,cooldown:0,selected:!1,harvestState:r.harvest?"toDerrick":"none",cargo:0,derrickId:0,loadT:0,vx:0,vy:0,dead:!1,flash:0};return this.units.push(a),this.side(t).unitsBuilt++,a}canPlace(t,e,n,i,r=!1){const a=Pt[e];if(n<1||i<1||n+a.tw>=this.map.cols-1||i+a.th>=this.map.rows-1)return!1;for(let c=i;c<i+a.th;c++)for(let h=n;h<n+a.tw;h++)if(!this.grid.walkable(h,c)&&this.map.tiles[c*this.map.cols+h]!==4||this.map.tiles[c*this.map.cols+h]===3||this.buildingAtTile(h,c))return!1;const o=n*mt+a.tw*mt/2,l=i*mt+a.th*mt/2;if(e==="derrick"){const c=this.map.oil.find(h=>Ie(h.x,h.y,o,l)<h.r+10&&h.oil>0);if(!c||this.buildings.some(h=>!h.dead&&h.kind==="derrick"&&h.patchId===c.id))return!1}else if(this.map.tiles[i*this.map.cols+n]===4)return!1;return!(!r&&e!=="derrick"&&!this.buildings.some(h=>!h.dead&&h.team===t&&h.construct>=1&&Ie(h.x,h.y,o,l)<360))}buildingAtTile(t,e){return this.buildings.find(n=>{if(n.dead)return!1;const i=Pt[n.kind];return t>=n.tx&&e>=n.ty&&t<n.tx+i.tw&&e<n.ty+i.th})}buildingAt(t,e){return this.buildings.find(n=>{if(n.dead)return!1;const i=Pt[n.kind];return Math.abs(t-n.x)<=i.tw*mt/2&&Math.abs(e-n.y)<=i.th*mt/2})}unitAt(t,e,n){let i,r=22;for(const a of this.units){if(a.dead||n!==void 0&&a.team!==n)continue;const o=Ie(a.x,a.y,t,e),l=zt[a.kind].radius+6;o<l&&o<r&&(i=a,r=o)}return i}entityById(t){return this.units.find(e=>e.id===t&&!e.dead)??this.buildings.find(e=>e.id===t&&!e.dead)}startBuilding(t,e){const n=this.side(t),i=Pt[e];return i.faction!==n.faction&&e!=="derrick"||n.tech<i.tech||n.credits<i.cost?!1:n.buildKind||n.readyBuilding?n.buildQueue.length<4?(n.credits-=i.cost,n.buildQueue.push(e),!0):!1:(n.credits-=i.cost,n.buildKind=e,n.buildProgress=0,!0)}tryPlaceReady(t,e,n){const i=this.side(t);return!i.readyBuilding||!this.addBuilding(t,i.readyBuilding,e,n,!1)?!1:(i.readyBuilding=null,i.placing=null,this.advanceBuildQueue(i),!0)}advanceBuildQueue(t){if(t.buildKind||t.readyBuilding)return;const e=t.buildQueue.shift();e&&(t.buildKind=e,t.buildProgress=0)}cancelBuild(t){const e=this.side(t);e.readyBuilding?(e.credits+=Pt[e.readyBuilding].cost,e.readyBuilding=null,e.placing=null):e.buildKind&&(e.credits+=Pt[e.buildKind].cost,e.buildKind=null,e.buildProgress=0),this.advanceBuildQueue(e)}train(t,e){const n=this.buildings.find(o=>o.id===t&&!o.dead);if(!n||n.construct<1)return!1;const i=Pt[n.kind],r=zt[e],a=this.side(n.team);return!i.produces.includes(e)||a.tech<r.tech||a.credits<r.cost||n.queue.length>=5?!1:(a.credits-=r.cost,n.queue.push(e),!0)}upgradeTech(t){const e=this.side(t),n=this.buildings.some(r=>!r.dead&&r.team===t&&Pt[r.kind].lab&&r.construct>=1);return this.buildings.some(r=>!r.dead&&r.team===t&&Pt[r.kind].hq&&r.construct>=1)?e.tech===1?!n||e.credits<700?!1:(e.credits-=700,e.tech=2,!0):e.tech===2?!n||e.credits<1200?!1:(e.credits-=1200,e.tech=3,!0):!1:!1}issueMove(t,e,n,i){const r=t.map(o=>this.units.find(l=>l.id===o&&!l.dead)).filter(o=>!!o),a=r.length;r.forEach((o,l)=>{const c=a>1?(l%4-1.5)*18:0,h=a>1?(Math.floor(l/4)-1)*18:0;o.order=i?"attackmove":"move",o.tx=e+c,o.ty=n+h,o.targetId=0,o.path=this.grid.findPath(o.x,o.y,o.tx,o.ty),o.pathI=0,zt[o.kind].harvest&&(o.harvestState="none")})}issueAttack(t,e){for(const n of t){const i=this.units.find(a=>a.id===n&&!a.dead);if(!i||zt[i.kind].weapon==="none")continue;i.order="attack",i.targetId=e;const r=this.entityById(e);r&&(i.tx=r.x,i.ty=r.y,i.path=this.grid.findPath(i.x,i.y,r.x,r.y),i.pathI=0),zt[i.kind].harvest&&(i.harvestState="none")}}issueStop(t){for(const e of t){const n=this.units.find(i=>i.id===e&&!i.dead);n&&(n.order="stop",n.path=[],n.targetId=0,zt[n.kind].harvest&&(n.harvestState="toDerrick"))}}setRally(t,e,n){const i=this.buildings.find(r=>r.id===t&&!r.dead);i&&(i.rallyX=e,i.rallyY=n)}sellBuilding(t){const e=this.buildings.find(i=>i.id===t&&!i.dead);if(!e||e.team!==0)return;const n=Math.floor(Pt[e.kind].cost*.5*(e.hp/e.maxHp));this.player.credits+=n,this.killBuilding(e,!1)}update(t){if(this.paused||this.winner!==null){this.updateParticles(t);return}this.time+=t,this.updateConstruction(t),this.updateProduction(t),this.updateHarvest(t),this.updateUnits(t),this.updateBuildingsCombat(t),this.updateProjectiles(t),this.updateParticles(t),this.separateUnits(),this.updateFog(),this.checkVictory(),this.alertT>0&&(this.alertT-=t)}updateConstruction(t){for(const e of[this.player,this.enemy])if(e.buildKind){const n=Pt[e.buildKind];e.buildProgress+=t/n.buildTime,e.buildProgress>=1&&(e.readyBuilding=e.buildKind,e.buildKind=null,e.buildProgress=1,e.team===0&&this.hear("ready"),e.isAI&&this.aiPlaceReady(e))}for(const e of this.buildings){if(e.dead||e.construct>=1)continue;const n=e.construct;e.construct=Math.min(1,e.construct+t/Pt[e.kind].buildTime),e.hp=Math.min(e.maxHp,e.hp+e.maxHp*t/Pt[e.kind].buildTime),n<1&&e.construct>=1&&e.team===0&&this.hear("ready")}for(const e of this.buildings){if(e.dead||!e.repair||e.hp>=e.maxHp)continue;const n=this.side(e.team),i=8*t;n.credits<i||(n.credits-=i,e.hp=Math.min(e.maxHp,e.hp+28*t))}for(const e of this.buildings){if(e.dead||e.kind!=="derrick"||e.construct<1||e.patchId<0)continue;const n=this.map.oil[e.patchId];if(!n||n.oil<=0)continue;const i=n.rich?28:20,r=Math.min(n.oil,i*t,80-e.oil);r>0&&(n.oil-=r,e.oil+=r)}}updateProduction(t){for(const e of this.buildings){if(e.dead||e.construct<1||e.queue.length===0)continue;const n=e.queue[0];if(e.prod+=t/zt[n].buildTime,e.prod>=1){e.prod=0,e.queue.shift();const i=this.findSpawn(e),r=this.spawnUnit(e.team,n,i.x,i.y);zt[n].harvest?(r.order="idle",r.harvestState="toDerrick"):(r.order="move",r.tx=e.rallyX,r.ty=e.rallyY,r.path=this.grid.findPath(r.x,r.y,r.tx,r.ty))}}}findSpawn(t){const e=Pt[t.kind],n=[{x:t.x,y:t.y+e.th*mt/2+18},{x:t.x+e.tw*mt/2+18,y:t.y},{x:t.x-e.tw*mt/2-18,y:t.y},{x:t.x,y:t.y-e.th*mt/2-18}];for(const i of n){const r=this.grid.worldToTile(i.x,i.y);if(this.grid.walkable(r.x,r.y))return i}return{x:t.rallyX,y:t.rallyY}}updateHarvest(t){for(const e of this.units){if(e.dead||!zt[e.kind].harvest||e.order==="move"||e.order==="attack"||e.order==="attackmove")continue;const n=this.buildings.filter(r=>!r.dead&&r.team===e.team&&r.kind==="derrick"&&r.construct>=1),i=this.buildings.filter(r=>!r.dead&&r.team===e.team&&Pt[r.kind].dropoff&&r.construct>=1);if(!(n.length===0||i.length===0)){if(e.harvestState==="none"||e.harvestState==="toDerrick"){let a=n.find(o=>o.id===e.derrickId);if(a||(a=n.slice().sort((o,l)=>{const c=this.units.filter(d=>!d.dead&&d.derrickId===o.id&&zt[d.kind].harvest).length,h=this.units.filter(d=>!d.dead&&d.derrickId===l.id&&zt[d.kind].harvest).length;return c!==h?c-h:Xn(e.x,e.y,o.x,o.y)-Xn(e.x,e.y,l.x,l.y)})[0]),!a)continue;e.derrickId=a.id,e.harvestState="toDerrick",Ie(e.x,e.y,a.x,a.y)<54?(e.harvestState="loading",e.loadT=0,e.path=[]):(e.path.length===0||e.pathI>=e.path.length)&&(e.path=this.grid.findPath(e.x,e.y,a.x,a.y+28),e.pathI=0,e.tx=a.x,e.ty=a.y)}else if(e.harvestState==="loading"){const r=this.buildings.find(c=>c.id===e.derrickId&&!c.dead);if(!r){e.harvestState="toDerrick",e.derrickId=0;continue}e.loadT+=t;const a=Math.min(r.oil,55*t,100-e.cargo);r.oil-=a,e.cargo+=a;const o=r.patchId>=0?this.map.oil[r.patchId]:void 0,l=!!o&&o.oil>0&&e.loadT<6;(e.cargo>=99||!l&&e.cargo>8||e.loadT>6)&&(e.harvestState=e.cargo>8?"toDrop":"toDerrick",e.path=[])}else if(e.harvestState==="toDrop"){const r=i.slice().sort((a,o)=>Xn(e.x,e.y,a.x,a.y)-Xn(e.x,e.y,o.x,o.y))[0];Ie(e.x,e.y,r.x,r.y)<78?(e.harvestState="unloading",e.loadT=0,e.path=[]):(e.path.length===0||e.pathI>=e.path.length)&&(e.path=this.grid.findPath(e.x,e.y,r.x,r.y+30),e.pathI=0)}else if(e.harvestState==="unloading"&&(e.loadT+=t,e.loadT>.7)){const r=Math.floor(e.cargo*1.15);this.side(e.team).credits+=r,this.side(e.team).oilDelivered+=r,e.team===0&&this.hear("cash"),e.cargo=0,e.harvestState="toDerrick",e.path=[]}}}}updateUnits(t){for(const e of this.units){if(e.dead)continue;const n=zt[e.kind];e.cooldown=Math.max(0,e.cooldown-t),e.flash=Math.max(0,e.flash-t),(e.order==="attack"||e.order==="attackmove"||e.order==="idle"&&n.weapon!=="none")&&this.unitCombat(e,t);const i=n.harvest&&(e.harvestState==="toDerrick"||e.harvestState==="toDrop")&&e.order!=="move";if((e.order==="move"||e.order==="attackmove"||e.order==="attack"||i)&&this.followPath(e,t),e.order==="attack"&&e.targetId){const r=this.entityById(e.targetId);r?Ie(e.x,e.y,r.x,r.y)>n.range*.85?e.pathI>=e.path.length&&(e.path=this.grid.findPath(e.x,e.y,r.x,r.y),e.pathI=0):e.path=[]:(e.order="idle",e.targetId=0)}}}followPath(t,e){if(t.path.length===0||t.pathI>=t.path.length){(t.order==="move"||t.order==="attackmove")&&(t.order="idle");return}const n=t.path[t.pathI],i=Ie(t.x,t.y,n.x,n.y);if(i<18){t.pathI++;return}const r=zt[t.kind],a=(n.x-t.x)/i,o=(n.y-t.y)/i,l=r.speed*(this.map.tiles[this.tileIndex(t.x,t.y)]===1?1.12:1);t.x+=a*l*e,t.y+=o*l*e,t.facing=ma(t.facing,Math.atan2(o,a),6*e),r.turret||(t.turret=t.facing),t.x=Qe(t.x,12,this.map.w-12),t.y=Qe(t.y,12,this.map.h-12)}tileIndex(t,e){const n=Qe(Math.floor(t/mt),0,this.map.cols-1);return Qe(Math.floor(e/mt),0,this.map.rows-1)*this.map.cols+n}unitCombat(t,e){const n=zt[t.kind];if(n.weapon==="none")return;let i=t.targetId?this.entityById(t.targetId):void 0;if(i&&"team"in i&&i.team===t.team&&(i=void 0),(!i||Ie(t.x,t.y,i.x,i.y)>n.sight)&&(t.order==="attack"&&i||(i=this.acquire(t.team,t.x,t.y,t.order==="attackmove"||t.order==="idle"?n.sight:n.range+20),i&&t.order==="idle"&&(t.targetId=i.id))),!i)return;const r=Ie(t.x,t.y,i.x,i.y);t.turret=ma(t.turret,Bl(t.x,t.y,i.x,i.y),5),r<=n.range+rx(i)?(t.order==="attackmove"&&(t.path=[]),t.cooldown<=0&&(this.fire(t.team,n.weapon,t.x,t.y,i,n.damage,n.splash,n.vsInf,n.vsArmor,t.kind),t.cooldown=n.cooldown,n.weapon==="flame"&&this.flameBurst(t.x,t.y,t.turret))):t.order==="attackmove"&&(t.path.length===0||t.pathI>=t.path.length)&&(t.path=this.grid.findPath(t.x,t.y,i.x,i.y),t.pathI=0)}acquire(t,e,n,i){let r,a=i;for(const o of this.units){if(o.dead||o.team===t)continue;const l=Ie(e,n,o.x,o.y);l<a&&(r=o,a=l)}for(const o of this.buildings){if(o.dead||o.team===t)continue;const l=Ie(e,n,o.x,o.y);l<a&&(r=o,a=l)}return r}updateBuildingsCombat(t){for(const e of this.buildings){if(e.dead||e.construct<1)continue;const n=Pt[e.kind];if(e.flash=Math.max(0,e.flash-t),n.weapon==="none")continue;e.cooldown=Math.max(0,e.cooldown-t);const i=this.acquire(e.team,e.x,e.y,n.range);i&&(e.turret=ma(e.turret,Bl(e.x,e.y,i.x,i.y),4*t),Ie(e.x,e.y,i.x,i.y)<=n.range&&e.cooldown<=0&&(this.fire(e.team,n.weapon,e.x,e.y,i,n.damage,n.splash,1.2,1,e.kind),e.cooldown=n.cooldown))}}fire(t,e,n,i,r,a,o,l,c,h){if((t===0||r.team===0||this.visibleAt(n,i))&&this.hear(this.weaponSfx(e,h)),e==="melee"||e==="flame"){this.applyDamage(r,a,l,c,t),o>0&&this.splashAt(r.x,r.y,o,a*.45,l,c,t,r.id),this.burst(r.x,r.y,e==="flame"?"fire":"spark",6);return}const d=e==="shell"||e==="acid"?280:e==="sniper"?620:480;this.projectiles.push({id:this.nextId++,team:t,kind:e,x:n,y:i,tx:r.x,ty:r.y,speed:d,damage:a,splash:o,targetId:r.id,life:2.2,vsInf:l,vsArmor:c}),this.particles.push({x:n,y:i,vx:0,vy:0,life:.08,max:.08,size:5,color:"#ffe6a0",kind:"spark"})}updateProjectiles(t){for(const e of this.projectiles){e.life-=t;const n=this.entityById(e.targetId);n&&(e.tx=n.x,e.ty=n.y);const i=Ie(e.x,e.y,e.tx,e.ty);if(i<10||e.life<=0){const a=n??this.unitAt(e.tx,e.ty)??this.buildingAt(e.tx,e.ty);a&&a.team!==e.team&&this.applyDamage(a,e.damage,e.vsInf,e.vsArmor,e.team),e.splash>0&&this.splashAt(e.tx,e.ty,e.splash,e.damage*.5,e.vsInf,e.vsArmor,e.team,a?.id??0),e.kind==="shell"||e.kind==="acid"?this.explode(e.tx,e.ty,e.kind==="acid"?"#88c040":"#ffb050"):this.burst(e.tx,e.ty,"spark",4),e.life=0;continue}const r=Math.min(i,e.speed*t);e.x+=(e.tx-e.x)/i*r,e.y+=(e.ty-e.y)/i*r,(e.kind==="bullet"||e.kind==="mg"||e.kind==="sniper")&&this.particles.push({x:e.x,y:e.y,vx:0,vy:0,life:.06,max:.06,size:2,color:"#ffe08a",kind:"tracer"})}this.projectiles=this.projectiles.filter(e=>e.life>0)}splashAt(t,e,n,i,r,a,o,l){for(const c of this.units)c.dead||c.team===o||c.id===l||Ie(t,e,c.x,c.y)<=n+zt[c.kind].radius&&this.applyDamage(c,i,r,a,o);for(const c of this.buildings)c.dead||c.team===o||c.id===l||Ie(t,e,c.x,c.y)<=n+20&&this.applyDamage(c,i,r,a,o)}applyDamage(t,e,n,i,r){const a="kind"in t&&"harvestState"in t?zt[t.kind].armor:"building";let o=1;a==="infantry"?o=n:a==="light"||a==="heavy"?o=i*(a==="heavy"?.85:1):o=.9,t.hp-=e*o,t.flash=.12,t.team===0&&this.alertT<=0&&(this.alertT=2.5,this.hear("alert")),t.hp<=0&&("harvestState"in t?this.killUnit(t):this.killBuilding(t,!0))}killUnit(t){if(t.dead)return;t.dead=!0,t.selected=!1,this.side(t.team).unitsLost++;const e=zt[t.kind];e.armor!=="infantry"?(this.explode(t.x,t.y,"#ff9040"),this.wrecks.push({x:t.x,y:t.y,rot:t.facing,kind:t.kind,life:40}),this.craters.push({x:t.x,y:t.y,r:16+e.radius,life:80})):this.burst(t.x,t.y,"debris",8)}killBuilding(t,e){if(t.dead)return;t.dead=!0,t.selected=!1,this.side(t.team).buildingsLost++;const n=Pt[t.kind];this.grid.setRect(t.tx,t.ty,n.tw,n.th,!1),this.map.tiles[t.ty*this.map.cols+t.tx]===3&&this.grid.setRect(t.tx,t.ty,n.tw,n.th,!0),e&&(this.explode(t.x,t.y,"#ff7030"),this.craters.push({x:t.x,y:t.y,r:28,life:90}))}explode(t,e,n){this.visibleAt(t,e)&&this.hear("boom");for(let i=0;i<18;i++){const r=Math.random()*Math.PI*2,a=30+Math.random()*90;this.particles.push({x:t,y:e,vx:Math.cos(r)*a,vy:Math.sin(r)*a,life:.4+Math.random()*.4,max:.8,size:3+Math.random()*5,color:n,kind:i%3===0?"smoke":"fire"})}this.burst(t,e,"debris",10)}burst(t,e,n,i){for(let r=0;r<i;r++){const a=Math.random()*Math.PI*2,o=20+Math.random()*50;this.particles.push({x:t,y:e,vx:Math.cos(a)*o,vy:Math.sin(a)*o,life:.25+Math.random()*.3,max:.5,size:2+Math.random()*3,color:n==="fire"?"#ff8030":"#d8c090",kind:n})}}flameBurst(t,e,n){for(let i=0;i<5;i++){const r=n+(Math.random()-.5)*.5;this.particles.push({x:t,y:e,vx:Math.cos(r)*(80+Math.random()*60),vy:Math.sin(r)*(80+Math.random()*60),life:.22,max:.22,size:6,color:"#ff7020",kind:"flame"})}}updateParticles(t){for(const e of this.particles)e.life-=t,e.x+=e.vx*t,e.y+=e.vy*t,e.vx*=.96,e.vy*=.96,e.kind==="smoke"&&(e.vy-=12*t);this.particles=this.particles.filter(e=>e.life>0).slice(-700);for(const e of this.craters)e.life-=t;this.craters=this.craters.filter(e=>e.life>0);for(const e of this.wrecks)e.life-=t;this.wrecks=this.wrecks.filter(e=>e.life>0);for(const e of this.buildings)e.dead||e.hp>e.maxHp*.45||Math.random()<t*6&&this.particles.push({x:e.x+(Math.random()-.5)*16,y:e.y,vx:(Math.random()-.5)*10,vy:-20-Math.random()*20,life:.8,max:.8,size:6,color:"#555",kind:"smoke"});for(const e of this.map.oil)e.oil<=0||Math.random()<t*3&&this.particles.push({x:e.x+(Math.random()-.5)*e.r,y:e.y+(Math.random()-.5)*e.r*.6,vx:0,vy:-8,life:.6,max:.6,size:3,color:"#1a120c",kind:"oil"})}separateUnits(){for(let t=0;t<this.units.length;t++){const e=this.units[t];if(!e.dead)for(let n=t+1;n<this.units.length;n++){const i=this.units[n];if(i.dead)continue;const r=zt[e.kind].radius,a=zt[i.kind].radius,o=Ie(e.x,e.y,i.x,i.y),l=r+a;if(o>0&&o<l){const c=(l-o)*.35,h=(e.x-i.x)/o,d=(e.y-i.y)/o;e.x+=h*c,e.y+=d*c,i.x-=h*c,i.y-=d*c}}}}updateFog(){this.fogVis.fill(0);const t=(e,n,i)=>{const r=Math.ceil(i/mt),a=Math.floor(e/mt),o=Math.floor(n/mt);for(let l=o-r;l<=o+r;l++)for(let c=a-r;c<=a+r;c++){if(c<0||l<0||c>=this.map.cols||l>=this.map.rows)continue;const h=c*mt+mt/2,d=l*mt+mt/2;if(Xn(e,n,h,d)<=i*i){const u=l*this.map.cols+c;this.fogVis[u]=1,this.fogExp[u]=1}}};for(const e of this.units)!e.dead&&e.team===0&&t(e.x,e.y,zt[e.kind].sight+30);for(const e of this.buildings)!e.dead&&e.team===0&&t(e.x,e.y,Pt[e.kind].sight+40)}hear(t){this.sounds.length<28&&this.sounds.push(t)}drainSounds(){const t=this.sounds;return this.sounds=[],t}weaponSfx(t,e){return e==="mastodon"?"mastodon":e==="scorpion"?"claw":t==="mg"?"mg":t==="sniper"?"sniper":t==="shell"?"shell":t==="flame"?"flame":t==="acid"?"acid":t==="melee"?"melee":"shot"}visibleAt(t,e){const n=Qe(Math.floor(t/mt),0,this.map.cols-1),i=Qe(Math.floor(e/mt),0,this.map.rows-1);return this.fogVis[i*this.map.cols+n]===1}exploredAt(t,e){const n=Qe(Math.floor(t/mt),0,this.map.cols-1),i=Qe(Math.floor(e/mt),0,this.map.rows-1);return this.fogExp[i*this.map.cols+n]===1}checkVictory(){const t=this.buildings.some(n=>!n.dead&&n.team===0);this.buildings.some(n=>!n.dead&&n.team===1)?t||(this.winner=1):this.winner=0}stats(){return{time:this.time,playerCredits:Math.floor(this.player.credits),enemyCredits:Math.floor(this.enemy.credits),playerBuilt:this.player.unitsBuilt,enemyBuilt:this.enemy.unitsBuilt,playerLost:this.player.unitsLost,enemyLost:this.enemy.unitsLost,oil:this.player.oilDelivered,winner:this.winner??0}}aiPlaceReady(t){if(!t.readyBuilding)return;const e=t.readyBuilding,n=this.findAiSpot(t.team,e);n&&this.tryPlaceReady(t.team,n.x,n.y)||(t.credits+=Pt[e].cost,t.readyBuilding=null,this.advanceBuildQueue(t))}findAiSpot(t,e){if(e==="derrick"){const i=new Set(this.buildings.filter(o=>!o.dead&&o.kind==="derrick").map(o=>o.patchId)),r=this.buildings.find(o=>!o.dead&&o.team===t&&Pt[o.kind].hq),a=this.map.oil.filter(o=>o.oil>0&&!i.has(o.id)).sort((o,l)=>{const c=r?Xn(o.x,o.y,r.x,r.y):0,h=r?Xn(l.x,l.y,r.x,r.y):0;return c-h});for(const o of a){const l=Math.floor(o.x/mt)-1,c=Math.floor(o.y/mt)-1;for(let h=0;h<4;h++)for(let d=c-h;d<=c+h;d++)for(let u=l-h;u<=l+h;u++)if(this.canPlace(t,e,u,d))return{x:u,y:d}}return null}const n=this.buildings.find(i=>!i.dead&&i.team===t&&Pt[i.kind].hq)??this.buildings.find(i=>!i.dead&&i.team===t);if(!n)return null;for(let i=3;i<16;i++)for(let r=0;r<20;r++){const a=r/20*Math.PI*2+this.time,o=n.tx+Math.round(Math.cos(a)*i),l=n.ty+Math.round(Math.sin(a)*i);if(this.canPlace(t,e,o,l))return{x:o,y:l}}return null}}function sh(s,t,e,n){return{team:s,faction:t,credits:Pd,tech:1,isAI:e,difficulty:n,placing:null,readyBuilding:null,buildKind:null,buildProgress:0,buildQueue:[],repairMode:!1,sellMode:!1,oilDelivered:0,unitsBuilt:0,unitsLost:0,buildingsLost:0}}function rx(s){return"harvestState"in s?zt[s.kind].radius:Pt[s.kind].tw*mt/2}function ks(s){return s.units.filter(t=>t.selected&&!t.dead&&t.team===0)}function yl(s){return s.buildings.filter(t=>t.selected&&!t.dead&&t.team===0)}function ha(s){for(const t of s.units)t.selected=!1;for(const t of s.buildings)t.selected=!1}const Ce=document.getElementById("game"),ax=document.getElementById("overlay"),zs=document.getElementById("minimap"),ox=zs.getContext("2d"),Dt=new Xd,Zt=new $_(Ce,ax),md=document.getElementById("title"),hs=document.getElementById("pause"),di=document.getElementById("help"),qs=document.getElementById("end"),gd=document.getElementById("sidebar"),to=document.getElementById("build-grid"),lx=document.getElementById("credits"),cx=document.getElementById("tech"),hx=document.getElementById("oilflow"),Cr=document.getElementById("sel-info");let $o="survivors",_d="normal",xd="highway",G=null,Sl=null,de={x:0,y:0},Fn="buildings",pn=new Set,Lt={x:0,y:0,down:!1,sx:0,sy:0,dragging:!1,mini:!1},li=!1,Jo=new Map,rh=0,on=!1,Qo=0,eo=0,jo=!1,ta=!1,vd={},kr=localStorage.getItem("kknd-edge-scroll")==="1",Ei=!1,Gs=!1,ws={x:0,y:0},Yn=null;function dx(){const s=on?Cd:0;return{w:Math.max(320,window.innerWidth-s),h:window.innerHeight}}function da(){const s=dx();Zt.resize(s.w,s.h)}function bl(s,t){return Zt.screenToWorld(s,t)??{x:de.x,y:de.y}}function El(s){return G?xe(G,s.x,s.y)+(zt[s.kind].armor==="infantry"?14:10):8}function ux(s){return G?xe(G,s.x,s.y)+16:12}function fx(s,t,e,n){const i=Zt.worldToScreen(s,t,e),r=Zt.worldToScreen(s+n,t,e);return Math.max(11,Math.hypot(r.x-i.x,r.y-i.y))}function no(s,t,e){let n=!1;for(let i=0,r=e.length-1;i<e.length;r=i++){const a=e[i],o=e[r];a.y>t!=o.y>t&&s<(o.x-a.x)*(t-a.y)/(o.y-a.y||1e-6)+a.x&&(n=!n)}return n}function wl(s,t,e){if(!G)return;let n,i=1/0;for(const r of G.units){if(r.dead||e!==void 0&&r.team!==e||r.team===1&&!G.visibleAt(r.x,r.y))continue;const a=El(r),o=Zt.worldToScreen(r.x,r.y,a),l=fx(r.x,r.y,a,zt[r.kind].radius+8),c=Math.hypot(o.x-s,o.y-t);c<=l&&c<i&&(n=r,i=c)}return n}function ea(s,t){if(!G)return;let e,n=1/0;for(const i of G.buildings){if(i.dead||i.team===1&&!G.exploredAt(i.x,i.y))continue;const r=Pt[i.kind],a=r.tw*mt/2,o=r.th*mt/2,l=xe(G,i.x,i.y),c=l+28,h=[Zt.worldToScreen(i.x-a,i.y-o,l),Zt.worldToScreen(i.x+a,i.y-o,l),Zt.worldToScreen(i.x+a,i.y+o,l),Zt.worldToScreen(i.x-a,i.y+o,l)],d=[Zt.worldToScreen(i.x-a,i.y-o,c),Zt.worldToScreen(i.x+a,i.y-o,c),Zt.worldToScreen(i.x+a,i.y+o,c),Zt.worldToScreen(i.x-a,i.y+o,c)],u=Zt.worldToScreen(i.x,i.y,ux(i)),f=Math.hypot(u.x-s,u.y-t);let _=no(s,t,h)||no(s,t,d);for(let x=0;x<4&&!_;x++){const m=(x+1)%4;_=no(s,t,[h[x],h[m],d[m],d[x]])}_&&f<n&&(e=i,n=f)}return e}function px(){const s=Q_();document.documentElement.style.setProperty("--steel-tex",`url(${s})`)}function ah(){Dt.ensure(),Dt.faction=$o,Dt.startMusic(),Dt.sfx("build"),Hs(!1),G=new sx({faction:$o,difficulty:_d,mapId:xd}),Sl=new Hd(G),Zt.loadMatch(G),vd=J_(G.player.faction);const s=G.map.starts[0];de.x=s.x,de.y=s.y,md.classList.add("hidden"),qs.classList.add("hidden"),hs.classList.add("hidden"),gd.classList.remove("hidden"),on=!0,jo=!1,Zt.snapZoom(),Yn=null,li=!1,Jo.clear(),Fn="buildings",G.player.placing=null,da(),Ys(),rs(),ia(),Qo=performance.now()}function oh(){on=!1,G=null,Sl=null,ta=!1,Dt.stopMusic(),Zt.unload(),gd.classList.add("hidden"),hs.classList.add("hidden"),di.classList.add("hidden"),qs.classList.add("hidden"),md.classList.remove("hidden"),da()}function io(){const s=document.getElementById("vol-music"),t=document.getElementById("vol-sfx"),e=document.getElementById("chk-mute"),n=document.getElementById("btn-mute");s.value=String(Math.round(Dt.musicVol*100)),t.value=String(Math.round(Dt.sfxVol*100)),e.checked=Dt.muted,n.textContent=Dt.muted?"UNMUTE":"MUTE",n.classList.toggle("muted",Dt.muted)}function mx(s){for(const t of document.querySelectorAll("#help-tabs button"))t.classList.toggle("active",t.dataset.help===s);for(const t of["basics","controls","factions"])document.getElementById(`help-${t}`).classList.toggle("hidden",t!==s)}function zr(){Dt.ensure(),Dt.sfx("click"),di.classList.remove("hidden"),on&&G&&!G.paused&&(G.paused=!0,ta=!0)}function Hs(s){di.classList.add("hidden"),s&&ta&&G&&hs.classList.contains("hidden")&&qs.classList.contains("hidden")&&(G.paused=!1),ta=!1}function gx(){di.classList.contains("hidden")?zr():Hs(!0)}function Ys(){if(!G)return;const s=10;for(let t=0;t<2;t++){Zt.updateCamera(de);const e=Zt.groundCorners();let n=1/0,i=-1/0,r=1/0,a=-1/0;for(const o of e)!Number.isFinite(o.x)||!Number.isFinite(o.y)||(n=Math.min(n,o.x),i=Math.max(i,o.x),r=Math.min(r,o.y),a=Math.max(a,o.y));if(!Number.isFinite(n)||!Number.isFinite(r))break;i-n>=G.map.w-s*2?de.x=G.map.w*.5:(n<s&&(de.x+=s-n),i>G.map.w-s&&(de.x-=i-(G.map.w-s))),a-r>=G.map.h-s*2?de.y=G.map.h*.5:(r<s&&(de.y+=s-r),a>G.map.h-s&&(de.y-=a-(G.map.h-s))),de.x=Qe(de.x,s,G.map.w-s),de.y=Qe(de.y,s,G.map.h-s)}}function Tl(){return!di.classList.contains("hidden")||!hs.classList.contains("hidden")||!qs.classList.contains("hidden")}function Md(s,t){const e=Ce.getBoundingClientRect();return s>=e.left&&s<e.right&&t>=e.top&&t<e.bottom}function na(s,t,e){if(!on||!G)return;const n=t??Ce.width*.5,i=e??Ce.height*.5,r=Zt.screenToWorld(n,i);Zt.nudgeZoom(s),r&&(Yn={sx:n,sy:i,wx:r.x,wy:r.y})}function _x(s,t){const e=Ce.getBoundingClientRect();return{x:(s-e.left)/Math.max(1,e.width)*Ce.width,y:(t-e.top)/Math.max(1,e.height)*Ce.height}}function xx(){if(Yn){for(let s=0;s<4;s++){Zt.updateCamera(de);const t=Zt.screenToWorld(Yn.sx,Yn.sy);if(!t)break;const e=Yn.wx-t.x,n=Yn.wy-t.y;if(de.x+=e,de.y+=n,Ys(),Math.hypot(e,n)<.35)break}Zt.zoomSettled()&&(Yn=null)}}function vx(s,t){const e=Zt.panAxes(),n=1.15*Zt.getZoom();de.x-=(e.rx*s+e.fx*t)*n,de.y-=(e.ry*s+e.fy*t)*n,Ys()}function lh(s){const t=vd[s];return t?`<img class="ico" alt="" src="${t}" />`:""}function rs(){if(!G)return;to.innerHTML="";const s=G.player.faction;if(Fn==="infantry"||Fn==="vehicles"){const n=yl(G).find(r=>Pt[r.kind].produces.length),i=Ld(s).filter(r=>r.tab===Fn);for(const r of i){const a=document.createElement("button");a.className="build-btn",a.innerHTML=`${lh(r.kind)}<span class="bn">${r.name}</span><span class="bc">${r.cost} cr</span><span class="bt">T${r.tech} · ${n?Pt[n.kind].name:"select producer"}</span><span class="prog"><i></i></span><span class="badge hidden">0</span>`;const o=G.player.tech<r.tech||G.player.credits<r.cost,l=n&&Pt[n.kind].produces.includes(r.kind)&&!o;a.disabled=!l,a.onclick=()=>{!G||!n||G.train(n.id,r.kind)&&(Dt.sfx("click"),rs())},to.appendChild(a)}return}const t=Id(s).filter(e=>Fn==="defenses"?e.tab==="defenses":e.tab==="buildings");for(const e of t){const n=document.createElement("button");n.className="build-btn";const i=G.player.buildQueue.filter(l=>l===e.kind).length+(G.player.buildKind===e.kind?1:0),r=G.player.readyBuilding===e.kind;n.innerHTML=`${lh(e.kind)}<span class="bn">${e.name}</span><span class="bc">${e.cost} cr</span><span class="bt">T${e.tech}${r?" · READY":""}</span><span class="prog"><i></i></span>${i?`<span class="badge">${i}</span>`:""}`,r&&n.classList.add("ready");const a=G.player.tech<e.tech;n.disabled=a||!r&&G.player.credits<e.cost&&G.player.buildKind!==e.kind,n.onclick=()=>{if(G){if(G.player.readyBuilding===e.kind){G.player.placing=e.kind,Dt.sfx("click");return}G.startBuilding(0,e.kind)&&(Dt.sfx("click"),rs())}};const o=n.querySelector(".prog > i");G.player.buildKind===e.kind&&(o.style.width=`${Math.floor(G.player.buildProgress*100)}%`),r&&(o.style.width="100%"),to.appendChild(n)}}function ia(){if(!G)return;lx.textContent=String(Math.floor(G.player.credits)),cx.textContent=`T${G.player.tech}`,hx.textContent=String(G.player.oilDelivered);const s=ks(G),t=yl(G);if(s.length===1){const e=s[0],n=zt[e.kind];Cr.textContent=`${n.name}  HP ${Math.ceil(e.hp)}/${e.maxHp}${n.harvest?`  OIL ${Math.floor(e.cargo)}`:""}`}else if(s.length>1)Cr.textContent=`${s.length} units selected`;else if(t.length===1){const e=t[0],n=Pt[e.kind],i=e.queue.length?`  Queue ${e.queue.map(r=>zt[r].name).join(", ")}`:"";Cr.textContent=`${n.name}  HP ${Math.ceil(e.hp)}/${e.maxHp}${e.kind==="derrick"?`  OIL ${Math.floor(e.oil)}`:""}${i}`}else Cr.textContent=G.player.placing?`Place ${Pt[G.player.placing].name}`:G.alertT>0?"BASE UNDER ATTACK":"No selection";document.getElementById("btn-repair").classList.toggle("active",G.player.repairMode),document.getElementById("btn-sell").classList.toggle("active",G.player.sellMode)}function Mx(s){if(!G||G.paused)return;const t=620;let e=0,n=0;const i=pn.has("shift");(pn.has("w")||pn.has("arrowup"))&&(n-=1),(pn.has("arrowdown")||i&&pn.has("s"))&&(n+=1),(pn.has("arrowleft")||i&&pn.has("a"))&&(e-=1),(pn.has("d")||pn.has("arrowright"))&&(e+=1);const r=14;if(kr&&Ei&&!Tl()&&!Gs&&(Lt.x<=r&&(e-=1),Lt.y<=r&&(n-=1),Lt.y>=Ce.height-r&&(n+=1)),e||n){const a=Math.hypot(e,n)||1,o=Zt.panAxes(),l=Zt.getZoom();de.x+=(o.rx*e/a+o.fx*-n/a)*t*l*s,de.y+=(o.ry*e/a+o.fy*-n/a)*t*l*s,Ys()}}function yx(s,t,e,n,i){if(!G)return;const r=wl(e,n,0)??G.unitAt(s,t,0),a=ea(e,n)??G.buildingAt(s,t);i||ha(G),r?(r.selected=!0,Dt.sfx("ack")):a&&a.team===0&&(a.selected=!0,Dt.sfx("click"),Pt[a.kind].produces.length&&(Fn=Pt[a.kind].produces.some(o=>zt[o].tab==="vehicles")?"vehicles":"infantry",(a.kind==="power"||a.kind==="windpower")&&(Fn="vehicles"),Sd(Fn)))}function Sx(s,t,e,n,i){if(!G)return;const r=Math.min(s,e),a=Math.max(s,e),o=Math.min(t,n),l=Math.max(t,n);i||ha(G);let c=0;for(const h of G.units){if(h.dead||h.team!==0)continue;const d=El(h),u=Zt.worldToScreen(h.x,h.y,d),f=Zt.worldToScreen(h.x,h.y,G?xe(G,h.x,h.y):0),_=x=>x.x>=r&&x.x<=a&&x.y>=o&&x.y<=l;(_(u)||_(f))&&(h.selected=!0,c++)}c&&Dt.sfx("ack")}function bx(s,t,e,n){if(!G)return;const i=wl(e,n,0)??G.unitAt(s,t,0);if(i){ha(G);for(const r of G.units)r.dead||r.team!==0||r.kind!==i.kind||Zt.onScreen(r.x,r.y,El(r))&&(r.selected=!0);Dt.sfx("ack")}}function Ex(s,t,e,n){if(!G)return;if(G.player.placing){G.player.placing=null;return}const i=ks(G),r=yl(G);if(r.length&&!i.length){for(const l of r)G.setRally(l.id,s,t);Dt.sfx("click");return}if(!i.length)return;const a=wl(e,n,1)??G.unitAt(s,t,1),o=ea(e,n)??G.buildingAt(s,t);a&&G.visibleAt(a.x,a.y)?G.issueAttack(i.map(l=>l.id),a.id):o&&o.team===1&&G.exploredAt(o.x,o.y)?G.issueAttack(i.map(l=>l.id),o.id):G.issueMove(i.map(l=>l.id),s,t,li),li=!1,Dt.sfx("order")}function wx(s,t){if(!G||!G.player.placing)return;const e=Pt[G.player.placing],n=Math.floor(s/32)-Math.floor(e.tw/2),i=Math.floor(t/32)-Math.floor(e.th/2);G.tryPlaceReady(0,n,i)&&(Dt.sfx("place"),rs())}function Tx(s){if(Ei=Md(s.clientX,s.clientY),!!di.classList.contains("hidden")&&!(!on||!G)&&!(s.target!==Ce&&s.target!==zs)){if(Dt.ensure(),Lt.x=s.offsetX,Lt.y=s.offsetY,s.target===zs){Lt.mini=!0,yd(s.clientX,s.clientY);return}if(s.button===1||s.button===0&&s.shiftKey&&s.altKey){s.preventDefault(),Gs=!0,ws={x:s.clientX,y:s.clientY};return}if(s.button===2){s.preventDefault();const t=bl(s.offsetX,s.offsetY);Ex(t.x,t.y,s.offsetX,s.offsetY);return}s.button===0&&(Lt.down=!0,Lt.sx=s.offsetX,Lt.sy=s.offsetY,Lt.dragging=!1)}}function Ax(s){if(Ei=Md(s.clientX,s.clientY),Gs){vx(s.clientX-ws.x,s.clientY-ws.y),ws={x:s.clientX,y:s.clientY};return}if(s.target===Ce)Lt.x=s.offsetX,Lt.y=s.offsetY;else if(s.target===zs&&Lt.mini)yd(s.clientX,s.clientY);else if(Ei){const t=Ce.getBoundingClientRect();Lt.x=s.clientX-t.left,Lt.y=s.clientY-t.top}Lt.down&&Math.hypot(Lt.x-Lt.sx,Lt.y-Lt.sy)>5&&(Lt.dragging=!0,pn.has("shift")&&Ei&&(Gs=!0,ws={x:s.clientX,y:s.clientY},Lt.down=!1,Lt.dragging=!1))}function Rx(s){if(Lt.mini=!1,Gs=!1,s.target===Ce&&(Lt.x=s.offsetX,Lt.y=s.offsetY),!on||!G||!Lt.down){Lt.down=!1;return}Lt.down=!1;const t=bl(Lt.x,Lt.y);if(G.player.repairMode){const n=ea(Lt.x,Lt.y)??G.buildingAt(t.x,t.y);n&&n.team===0&&(n.repair=!n.repair);return}if(G.player.sellMode){const n=ea(Lt.x,Lt.y)??G.buildingAt(t.x,t.y);n&&n.team===0&&(G.sellBuilding(n.id),Dt.sfx("cash"));return}if(G.player.placing){wx(t.x,t.y);return}if(li){const n=ks(G);n.length&&(G.issueMove(n.map(i=>i.id),t.x,t.y,!0),Dt.sfx("order")),li=!1;return}if(Lt.dragging){Sx(Lt.sx,Lt.sy,Lt.x,Lt.y,s.shiftKey),ia();return}const e=performance.now();e-rh<280?bx(t.x,t.y,Lt.x,Lt.y):yx(t.x,t.y,Lt.x,Lt.y,s.shiftKey),rh=e,ia()}function yd(s,t){if(!G)return;const e=zs.getBoundingClientRect(),n=Qe((s-e.left)/Math.max(1,e.width),0,1),i=Qe((t-e.top)/Math.max(1,e.height),0,1);de.x=n*G.map.w,de.y=i*G.map.h,Ys()}function Sd(s){Fn=s;for(const t of document.querySelectorAll("#tabs button"))t.classList.toggle("active",t.dataset.tab===Fn);rs()}function Cx(){if(!G||jo)return;jo=!0;const s=G.stats(),t=s.winner===0,e=document.getElementById("end-title");e.textContent=t?"VICTORY":"DEFEAT",e.className=t?"win":"lose";const n=Math.floor(s.time/60),i=Math.floor(s.time%60).toString().padStart(2,"0");document.getElementById("end-stats").innerHTML=`
    Time ${n}:${i}<br/>
    Oil credits delivered: ${s.oil}<br/>
    Units fielded: ${s.playerBuilt} &nbsp; Lost: ${s.playerLost}<br/>
    Enemy units fielded: ${s.enemyBuilt} &nbsp; Lost: ${s.enemyLost}<br/>
    Credits remaining: ${s.playerCredits}
  `,qs.classList.remove("hidden"),Dt.sfx(t?"win":"lose")}function bd(s){const t=(s-Qo)/1e3,e=Math.min(.05,Math.max(.001,Number.isFinite(t)&&t>0?t:.016)),n=Math.min(.25,Math.max(.001,Number.isFinite(t)&&t>0?t:.016));if(Qo=s,on&&G){Zt.stepZoom(n),Zt.updateCamera(de),xx(),Mx(e),G.paused?G.updateParticles(e):(G.update(e),Sl?.update(e));for(const a of G.drainSounds())Dt.sfx(a,G.player.faction);let i=null;if(G.player.placing){const a=bl(Lt.x,Lt.y),o=Pt[G.player.placing],l=Math.floor(a.x/32)-Math.floor(o.tw/2),c=Math.floor(a.y/32)-Math.floor(o.th/2);i={kind:G.player.placing,tx:l,ty:c,ok:G.canPlace(0,G.player.placing,l,c)}}const r=Lt.down&&Lt.dragging?{x0:Lt.sx,y0:Lt.sy,x1:Lt.x,y1:Lt.y}:null;Zt.render(G,de,i,e),Zt.drawOverlay(r),qd(ox,G,Zt.groundCorners()),eo+=e,eo>.15&&(eo=0,ia(),rs()),G.winner!==null&&Cx()}else Zt.renderIdle(),Zt.drawOverlay(null);requestAnimationFrame(bd)}function Px(){document.querySelectorAll(".faction-card").forEach(i=>{i.addEventListener("click",()=>{$o=i.dataset.faction,document.querySelectorAll(".faction-card").forEach(r=>r.classList.remove("selected")),i.classList.add("selected"),Dt.sfx("click")})}),document.querySelectorAll("#diff-seg button").forEach(i=>{i.addEventListener("click",()=>{_d=i.dataset.diff,document.querySelectorAll("#diff-seg button").forEach(r=>r.classList.remove("active")),i.classList.add("active")})}),document.querySelectorAll("#map-seg button").forEach(i=>{i.addEventListener("click",()=>{xd=i.dataset.map,document.querySelectorAll("#map-seg button").forEach(r=>r.classList.remove("active")),i.classList.add("active")})}),document.getElementById("btn-start").onclick=()=>ah(),document.getElementById("btn-title-help").onclick=()=>zr(),document.getElementById("btn-help").onclick=()=>zr(),document.getElementById("btn-pause-help").onclick=()=>zr(),document.getElementById("btn-help-close").onclick=()=>Hs(!0),document.querySelectorAll("#help-tabs button").forEach(i=>{i.addEventListener("click",()=>{mx(i.dataset.help??"basics"),Dt.sfx("click")})}),document.getElementById("btn-resume").onclick=()=>{G&&(G.paused=!1),hs.classList.add("hidden"),Hs(!1)},document.getElementById("btn-quit").onclick=()=>oh(),document.getElementById("btn-rematch").onclick=()=>ah(),document.getElementById("btn-title").onclick=()=>oh(),document.querySelectorAll("#tabs button").forEach(i=>{i.addEventListener("click",()=>{Sd(i.dataset.tab),Dt.sfx("click")})}),document.getElementById("btn-repair").onclick=()=>{G&&(G.player.repairMode=!G.player.repairMode,G.player.sellMode=!1,G.player.placing=null,Dt.sfx("click"))},document.getElementById("btn-sell").onclick=()=>{G&&(G.player.sellMode=!G.player.sellMode,G.player.repairMode=!1,G.player.placing=null,Dt.sfx("click"))},document.getElementById("btn-upgrade").onclick=()=>{G&&(G.upgradeTech(0)?Dt.sfx("build"):Dt.sfx("alert"))};const s=document.getElementById("vol-music"),t=document.getElementById("vol-sfx"),e=document.getElementById("chk-mute");s.oninput=()=>{Dt.musicVol=Number(s.value)/100,Dt.apply(),Dt.save()},t.oninput=()=>{Dt.sfxVol=Number(t.value)/100,Dt.apply(),Dt.save()},e.onchange=()=>{Dt.muted=e.checked,Dt.apply(),Dt.save(),io()},document.getElementById("btn-zoom-in").onclick=()=>na(1),document.getElementById("btn-zoom-out").onclick=()=>na(-1);const n=document.getElementById("chk-edge");n.checked=kr,n.onchange=()=>{kr=n.checked,localStorage.setItem("kknd-edge-scroll",kr?"1":"0")},document.getElementById("btn-mute").onclick=()=>{Dt.muted=!Dt.muted,Dt.apply(),Dt.save(),Dt.sfx("click"),io()},io()}window.addEventListener("resize",da);window.addEventListener("contextmenu",s=>s.preventDefault());window.addEventListener("pointerdown",()=>Dt.ensure());window.addEventListener("pointerdown",Tx);window.addEventListener("pointermove",Ax);window.addEventListener("pointerup",Rx);window.addEventListener("pointerleave",()=>{Ei=!1});Ce.addEventListener("pointerleave",()=>{Ei=!1});Ce.addEventListener("wheel",s=>{if(!on||!G||(s.preventDefault(),Tl()))return;const t=_x(s.clientX,s.clientY);na(s.deltaY>0?-1:1,t.x,t.y)},{passive:!1});window.addEventListener("wheel",s=>{if(!on||!G)return;const t=s.target;(t===Ce||t instanceof Node&&Ce.contains(t))&&s.preventDefault()},{passive:!1});window.addEventListener("keydown",s=>{const t=s.key.toLowerCase();pn.add(t);const e=s.key==="+"||s.key==="="||s.code==="NumpadAdd",n=s.key==="-"||s.key==="_"||s.code==="NumpadSubtract",i=s.key==="0"||s.code==="Numpad0";if(on&&G&&!Tl()&&(e||n||i)){if(s.preventDefault(),i){const r=Zt.screenToWorld(Ce.width*.5,Ce.height*.5);Zt.resetZoom(),r&&(Yn={sx:Ce.width*.5,sy:Ce.height*.5,wx:r.x,wy:r.y})}else na(n?-1:1);return}if(t==="h"){s.preventDefault(),s.repeat||gx();return}if(t==="escape"){if(!di.classList.contains("hidden")){Hs(!0);return}if(!on||!G)return;if(G.player.placing||li){G.player.placing=null,li=!1;return}G.paused=!G.paused,hs.classList.toggle("hidden",!G.paused);return}if(di.classList.contains("hidden")&&!(!on||!G||G.paused)&&(t==="a"&&(li=!0),t==="s"&&(G.issueStop(ks(G).map(r=>r.id)),Dt.sfx("click")),t>="1"&&t<="5")){const r=Number(t);if(s.ctrlKey)Jo.set(r,ks(G).map(a=>a.id));else{const a=Jo.get(r)??[];ha(G);for(const o of a){const l=G.units.find(c=>c.id===o&&!c.dead);l&&(l.selected=!0)}}}});window.addEventListener("keyup",s=>pn.delete(s.key.toLowerCase()));px();Px();da();requestAnimationFrame(bd);
