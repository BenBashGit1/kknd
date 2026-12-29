(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const Ns=3200,Us=2400,at=32,ql=220,Oh=2800,ts=640,Lt={tanker:{kind:"tanker",faction:"survivors",name:"Fuel Hauler",tab:"vehicles",cost:420,hp:200,speed:74,damage:0,range:0,cooldown:1,sight:140,radius:14,buildTime:8,tech:1,armor:"light",weapon:"none",producer:"power",splash:0,vsInf:1,vsArmor:1,harvest:!0,turret:!1},rifleman:{kind:"rifleman",faction:"survivors",name:"Line Trooper",tab:"infantry",cost:80,hp:52,speed:58,damage:8,range:118,cooldown:.55,sight:170,radius:8,buildTime:3.2,tech:1,armor:"infantry",weapon:"bullet",producer:"barracks",splash:0,vsInf:1.15,vsArmor:.45,harvest:!1,turret:!1},flamer:{kind:"flamer",faction:"survivors",name:"Torchbearer",tab:"infantry",cost:150,hp:74,speed:52,damage:16,range:62,cooldown:.28,sight:150,radius:8,buildTime:4.5,tech:2,armor:"infantry",weapon:"flame",producer:"barracks",splash:18,vsInf:1.4,vsArmor:.7,harvest:!1,turret:!1},sniper:{kind:"sniper",faction:"survivors",name:"Longshot",tab:"infantry",cost:170,hp:40,speed:50,damage:30,range:210,cooldown:1.35,sight:230,radius:8,buildTime:5,tech:2,armor:"infantry",weapon:"sniper",producer:"barracks",splash:0,vsInf:1.8,vsArmor:.35,harvest:!1,turret:!1},dirtbike:{kind:"dirtbike",faction:"survivors",name:"Sand Bike",tab:"vehicles",cost:130,hp:64,speed:148,damage:7,range:96,cooldown:.4,sight:210,radius:10,buildTime:4,tech:1,armor:"light",weapon:"mg",producer:"machineshop",splash:0,vsInf:1.2,vsArmor:.4,harvest:!1,turret:!1},atv:{kind:"atv",faction:"survivors",name:"Ridge Runner",tab:"vehicles",cost:240,hp:130,speed:102,damage:11,range:124,cooldown:.32,sight:180,radius:12,buildTime:6,tech:2,armor:"light",weapon:"mg",producer:"machineshop",splash:0,vsInf:1.25,vsArmor:.55,harvest:!1,turret:!0},anaconda:{kind:"anaconda",faction:"survivors",name:"Ironback Tank",tab:"vehicles",cost:480,hp:300,speed:64,damage:34,range:156,cooldown:1.15,sight:190,radius:16,buildTime:9,tech:2,armor:"heavy",weapon:"shell",producer:"machineshop",splash:22,vsInf:.85,vsArmor:1.25,harvest:!1,turret:!0},juggernaut:{kind:"juggernaut",faction:"survivors",name:"Siege Crawler",tab:"vehicles",cost:980,hp:580,speed:42,damage:52,range:178,cooldown:1.45,sight:200,radius:20,buildTime:14,tech:3,armor:"heavy",weapon:"shell",producer:"machineshop",splash:36,vsInf:1,vsArmor:1.35,harvest:!1,turret:!0},mutant_tanker:{kind:"mutant_tanker",faction:"evolved",name:"Sap Hauler",tab:"vehicles",cost:420,hp:210,speed:72,damage:0,range:0,cooldown:1,sight:140,radius:14,buildTime:8,tech:1,armor:"light",weapon:"none",producer:"windpower",splash:0,vsInf:1,vsArmor:1,harvest:!0,turret:!1},berserker:{kind:"berserker",faction:"evolved",name:"Ash Raider",tab:"infantry",cost:75,hp:58,speed:74,damage:11,range:42,cooldown:.42,sight:160,radius:8,buildTime:3,tech:1,armor:"infantry",weapon:"melee",producer:"mutantpit",splash:0,vsInf:1.3,vsArmor:.55,harvest:!1,turret:!1},shotgunner:{kind:"shotgunner",faction:"evolved",name:"Scatterbrute",tab:"infantry",cost:115,hp:68,speed:54,damage:18,range:78,cooldown:.85,sight:160,radius:8,buildTime:4,tech:1,armor:"infantry",weapon:"bullet",producer:"mutantpit",splash:10,vsInf:1.45,vsArmor:.4,harvest:!1,turret:!1},rioter:{kind:"rioter",faction:"evolved",name:"Cinderbrute",tab:"infantry",cost:155,hp:78,speed:50,damage:15,range:64,cooldown:.3,sight:150,radius:8,buildTime:4.6,tech:2,armor:"infantry",weapon:"flame",producer:"mutantpit",splash:16,vsInf:1.35,vsArmor:.75,harvest:!1,turret:!1},scorpion:{kind:"scorpion",faction:"evolved",name:"Rust Stalker",tab:"vehicles",cost:300,hp:220,speed:98,damage:22,range:36,cooldown:.7,sight:180,radius:15,buildTime:7,tech:1,armor:"heavy",weapon:"melee",producer:"beast",splash:0,vsInf:1.2,vsArmor:1.05,harvest:!1,turret:!1},beetle:{kind:"beetle",faction:"evolved",name:"Thornback",tab:"vehicles",cost:430,hp:250,speed:56,damage:28,range:168,cooldown:1.25,sight:190,radius:16,buildTime:9,tech:2,armor:"heavy",weapon:"acid",producer:"beast",splash:26,vsInf:1.1,vsArmor:1.1,harvest:!1,turret:!0},mastodon:{kind:"mastodon",faction:"evolved",name:"Dust Behemoth",tab:"vehicles",cost:1020,hp:640,speed:40,damage:46,range:170,cooldown:1.2,sight:200,radius:22,buildTime:15,tech:3,armor:"heavy",weapon:"shell",producer:"beast",splash:30,vsInf:1.05,vsArmor:1.3,harvest:!1,turret:!0}},Tt={outpost:{kind:"outpost",faction:"survivors",name:"Command Bunker",tab:"buildings",cost:1500,hp:1400,sight:240,tw:3,th:3,buildTime:16,tech:1,weapon:"none",damage:0,range:0,cooldown:1,splash:0,produces:[],dropoff:!0,hq:!0,lab:!1},power:{kind:"power",faction:"survivors",name:"Generator Yard",tab:"buildings",cost:700,hp:700,sight:180,tw:3,th:2,buildTime:10,tech:1,weapon:"none",damage:0,range:0,cooldown:1,splash:0,produces:["tanker"],dropoff:!0,hq:!1,lab:!1},barracks:{kind:"barracks",faction:"survivors",name:"Muster Hall",tab:"buildings",cost:400,hp:620,sight:170,tw:2,th:2,buildTime:8,tech:1,weapon:"none",damage:0,range:0,cooldown:1,splash:0,produces:["rifleman","flamer","sniper"],dropoff:!1,hq:!1,lab:!1},machineshop:{kind:"machineshop",faction:"survivors",name:"Motor Pool",tab:"buildings",cost:800,hp:820,sight:170,tw:3,th:3,buildTime:12,tech:1,weapon:"none",damage:0,range:0,cooldown:1,splash:0,produces:["dirtbike","atv","anaconda","juggernaut"],dropoff:!1,hq:!1,lab:!1},lab:{kind:"lab",faction:"survivors",name:"Signal Lab",tab:"buildings",cost:900,hp:560,sight:170,tw:2,th:2,buildTime:12,tech:1,weapon:"none",damage:0,range:0,cooldown:1,splash:0,produces:[],dropoff:!1,hq:!1,lab:!0},derrick:{kind:"derrick",faction:"survivors",name:"Pump Rig",tab:"buildings",cost:500,hp:480,sight:150,tw:2,th:2,buildTime:7,tech:1,weapon:"none",damage:0,range:0,cooldown:1,splash:0,produces:[],dropoff:!1,hq:!1,lab:!1},mgtower:{kind:"mgtower",faction:"survivors",name:"Gun Nest",tab:"defenses",cost:350,hp:420,sight:200,tw:1,th:1,buildTime:6,tech:1,weapon:"mg",damage:9,range:150,cooldown:.28,splash:0,produces:[],dropoff:!1,hq:!1,lab:!1},cannontower:{kind:"cannontower",faction:"survivors",name:"Howitzer Nest",tab:"defenses",cost:650,hp:560,sight:210,tw:2,th:2,buildTime:9,tech:2,weapon:"shell",damage:36,range:190,cooldown:1.3,splash:24,produces:[],dropoff:!1,hq:!1,lab:!1},clanhall:{kind:"clanhall",faction:"evolved",name:"War Lodge",tab:"buildings",cost:1500,hp:1450,sight:240,tw:3,th:3,buildTime:16,tech:1,weapon:"none",damage:0,range:0,cooldown:1,splash:0,produces:[],dropoff:!0,hq:!0,lab:!1},windpower:{kind:"windpower",faction:"evolved",name:"Gale Totem",tab:"buildings",cost:700,hp:680,sight:180,tw:3,th:2,buildTime:10,tech:1,weapon:"none",damage:0,range:0,cooldown:1,splash:0,produces:["mutant_tanker"],dropoff:!0,hq:!1,lab:!1},mutantpit:{kind:"mutantpit",faction:"evolved",name:"Brood Pit",tab:"buildings",cost:400,hp:640,sight:170,tw:2,th:2,buildTime:8,tech:1,weapon:"none",damage:0,range:0,cooldown:1,splash:0,produces:["berserker","shotgunner","rioter"],dropoff:!1,hq:!1,lab:!1},beast:{kind:"beast",faction:"evolved",name:"Beast Pens",tab:"buildings",cost:800,hp:840,sight:170,tw:3,th:3,buildTime:12,tech:1,weapon:"none",damage:0,range:0,cooldown:1,splash:0,produces:["scorpion","beetle","mastodon"],dropoff:!1,hq:!1,lab:!1},alchemy:{kind:"alchemy",faction:"evolved",name:"Ash Still",tab:"buildings",cost:900,hp:540,sight:170,tw:2,th:2,buildTime:12,tech:1,weapon:"none",damage:0,range:0,cooldown:1,splash:0,produces:[],dropoff:!1,hq:!1,lab:!0},spiketurret:{kind:"spiketurret",faction:"evolved",name:"Bone Spire",tab:"defenses",cost:350,hp:440,sight:200,tw:1,th:1,buildTime:6,tech:1,weapon:"mg",damage:10,range:145,cooldown:.3,splash:0,produces:[],dropoff:!1,hq:!1,lab:!1},acidmortar:{kind:"acidmortar",faction:"evolved",name:"Bile Mortar",tab:"defenses",cost:650,hp:540,sight:210,tw:2,th:2,buildTime:9,tech:2,weapon:"acid",damage:32,range:200,cooldown:1.4,splash:28,produces:[],dropoff:!1,hq:!1,lab:!1}};function Bh(s){return Object.values(Lt).filter(t=>t.faction===s)}function kh(s){return Object.values(Tt).filter(t=>t.faction===s||t.kind==="derrick")}function zh(s){return s==="survivors"?"outpost":"clanhall"}function Nr(s){return s==="survivors"?"power":"windpower"}function Ur(s){return s==="survivors"?"tanker":"mutant_tanker"}function pd(s){return s==="survivors"?"barracks":"mutantpit"}function Gh(s){return s==="survivors"?"machineshop":"beast"}function Hh(s){return s==="survivors"?"lab":"alchemy"}function md(s){return s==="survivors"?"mgtower":"spiketurret"}function Vh(s){return s==="survivors"?"cannontower":"acidmortar"}function Wh(s){return s==="survivors"?"rifleman":"berserker"}function Xh(s){return s==="survivors"?"dirtbike":"berserker"}function Ae(s,t,e){return Math.max(t,Math.min(e,s))}function wa(s,t,e){return s+(t-s)*e}function Ee(s,t,e,n){const i=s-e,r=t-n;return Math.hypot(i,r)}function $n(s,t,e,n){const i=s-e,r=t-n;return i*i+r*r}function Yl(s,t,e,n){return Math.atan2(n-t,e-s)}function qh(s,t){let e=t-s;for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;return e}function Ta(s,t,e){const n=qh(s,t);return Math.abs(n)<=e?t:s+Math.sign(n)*e}class Yh{s;constructor(t){this.s=t>>>0||1}next(){return this.s=Math.imul(this.s,1664525)+1013904223>>>0,this.s/4294967296}range(t,e){return t+(e-t)*this.next()}int(t,e){return Math.floor(this.range(t,e+1))}pick(t){return t[Math.floor(this.next()*t.length)]}}function gn(s,t){const e=Math.sin(s*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function $h(s,t){const e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n,a=i*i*(3-2*i),o=r*r*(3-2*r),l=gn(e,n),c=gn(e+1,n),h=gn(e,n+1),d=gn(e+1,n+1);return wa(wa(l,c,a),wa(h,d,a),o)}function pe(s,t){let e=0,n=.5,i=1;for(let r=0;r<5;r++)e+=$h(s*i,t*i)*n,n*=.5,i*=2;return e}class Kh{thinkT=0;waveT=18;expandT=4;game;constructor(t){this.game=t}update(t){const e=this.game;if(e.paused||e.winner!==null||(this.thinkT-=t,this.waveT-=t,this.expandT-=t,this.thinkT>0))return;const n=e.enemy.difficulty;this.thinkT=n==="brutal"?.45:n==="normal"?.7:1.05,this.economy(),this.tech(),this.army(),this.defend(),this.waveT<=0&&this.attackWave()}pace(t){return t==="easy"?{tankerCap:2,armyCap:10,wave:8}:t==="brutal"?{tankerCap:4,armyCap:28,wave:16}:{tankerCap:3,armyCap:18,wave:12}}economy(){const t=this.game,e=t.enemy,n=t.buildings.filter(f=>!f.dead&&f.team===1&&f.kind==="derrick"),i=t.units.filter(f=>!f.dead&&f.team===1&&Lt[f.kind].harvest),r=t.buildings.filter(f=>!f.dead&&f.team===1&&Tt[f.kind].produces.includes(Ur(e.faction))),a=this.pace(e.difficulty).tankerCap,o=this.techReserve();this.expandT<=0&&n.length<(e.difficulty==="easy"?2:4)&&(!e.buildKind&&!e.readyBuilding&&e.credits>=Tt.derrick.cost+Math.min(o,200)&&t.startBuilding(1,"derrick"),this.expandT=e.difficulty==="brutal"?10:14);const l=Math.min(a,Math.max(1,n.length+(n.length>0?1:0)));i.length<l&&r[0]&&r[0].queue.length<2&&e.credits>=Lt[Ur(e.faction)].cost+(i.length===0?0:Math.min(o,250))&&t.train(r[0].id,Ur(e.faction)),!t.buildings.some(f=>!f.dead&&f.team===1&&f.kind===Nr(e.faction))&&!e.buildKind&&!e.readyBuilding&&e.credits>=Tt[Nr(e.faction)].cost&&t.startBuilding(1,Nr(e.faction));const h=pd(e.faction),d=Gh(e.faction),u=Hh(e.faction);!t.buildings.some(f=>!f.dead&&f.team===1&&f.kind===h)&&e.credits>=Tt[h].cost&&!e.buildKind&&!e.readyBuilding&&t.startBuilding(1,h),t.time>18&&!t.buildings.some(f=>!f.dead&&f.team===1&&f.kind===d)&&e.credits>=Tt[d].cost&&!e.buildKind&&!e.readyBuilding&&t.startBuilding(1,d),t.time>28&&!t.buildings.some(f=>!f.dead&&f.team===1&&Tt[f.kind].lab)&&e.credits>=Tt[u].cost&&!e.buildKind&&!e.readyBuilding&&t.startBuilding(1,u)}tech(){const t=this.game;t.enemy.tech<3&&t.upgradeTech(1)}techReserve(){const t=this.game;return t.buildings.some(n=>!n.dead&&n.team===1&&Tt[n.kind].lab&&n.construct>=1)?t.enemy.tech===1?700:t.enemy.tech===2?1200:200:t.time>20?900:200}army(){const t=this.game,e=t.enemy,n=this.pace(e.difficulty).armyCap;if(t.units.filter(o=>!o.dead&&o.team===1&&!Lt[o.kind].harvest).length>=n)return;const r=this.techReserve(),a=t.buildings.filter(o=>!o.dead&&o.team===1&&o.construct>=1&&Tt[o.kind].produces.length);for(const o of a){if(o.queue.length>=3)continue;const l=Tt[o.kind].produces.filter(h=>{const d=Lt[h];return!d.harvest&&d.tech<=e.tech&&e.credits>=d.cost+r});if(!l.length)continue;const c=Zh(l,e.tech,t.time,e.difficulty);t.train(o.id,c)}}defend(){const t=this.game,e=t.enemy,n=t.buildings.filter(l=>!l.dead&&l.team===1&&Tt[l.kind].weapon!=="none"),i=t.buildings.some(l=>!l.dead&&l.team===1&&Tt[l.kind].lab),r=i?e.difficulty==="brutal"?5:e.difficulty==="normal"?3:2:2;if(n.length>=r||e.buildKind||e.readyBuilding)return;const a=e.tech>=2&&n.length>=2?Vh(e.faction):md(e.faction),o=i&&e.tech<3?this.techReserve():i?250:1e3;e.credits>=Tt[a].cost+o&&t.startBuilding(1,a)}attackWave(){const t=this.game,e=t.enemy,n=this.pace(e.difficulty),i=t.units.filter(l=>!l.dead&&l.team===1&&!Lt[l.kind].harvest&&Lt[l.kind].weapon!=="none");if(this.waveT=e.difficulty==="brutal"?22:e.difficulty==="easy"?38:28,i.length<n.wave)return;const a=t.buildings.find(l=>!l.dead&&l.team===0&&l.kind==="derrick")??t.buildings.find(l=>!l.dead&&l.team===0&&Tt[l.kind].hq)??t.buildings.find(l=>!l.dead&&l.team===0)??t.units.find(l=>!l.dead&&l.team===0);if(!a)return;const o=i.slice().sort((l,c)=>$n(l.x,l.y,a.x,a.y)-$n(c.x,c.y,a.x,a.y)).map(l=>l.id);t.issueMove(o,a.x,a.y,!0)}}function Zh(s,t,e,n){const i=s.filter(r=>Lt[r].armor==="heavy");return t>=3&&i.length&&(n==="brutal"||e>180)&&Math.random()<.35||t>=2&&i.length&&Math.random()<.4?i[Math.floor(Math.random()*i.length)]:s[Math.floor(Math.random()*s.length)]}const gd="kknd-audio-settings";function Jh(){try{const s=localStorage.getItem(gd);if(!s)return{musicVol:.55,sfxVol:.8,muted:!1};const t=JSON.parse(s);return{musicVol:$l(t.musicVol??.55),sfxVol:$l(t.sfxVol??.8),muted:!!t.muted}}catch{return{musicVol:.55,sfxVol:.8,muted:!1}}}function $l(s){return Math.max(0,Math.min(1,s))}class Qh{ctx=null;master=null;musicGain=null;sfxGain=null;muted=!1;musicVol=.55;sfxVol=.8;faction="survivors";musicTimer=null;step=0;started=!1;usingMp3=!1;mp3Source=null;voices=0;lastPlay=new Map;lastAlert=0;constructor(){const t=Jh();this.musicVol=t.musicVol,this.sfxVol=t.sfxVol,this.muted=t.muted}save(){const t={musicVol:this.musicVol,sfxVol:this.sfxVol,muted:this.muted};localStorage.setItem(gd,JSON.stringify(t))}ensure(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const t=new AudioContext;this.ctx=t,this.master=t.createGain(),this.sfxGain=t.createGain(),this.musicGain=t.createGain();const e=t.createDynamicsCompressor();e.threshold.value=-14,e.knee.value=16,e.ratio.value=5,e.attack.value=.004,e.release.value=.14,this.sfxGain.connect(e),e.connect(this.master),this.musicGain.connect(this.master),this.master.connect(t.destination),this.apply()}apply(){!this.master||!this.musicGain||!this.sfxGain||(this.master.gain.value=this.muted?0:1,this.musicGain.gain.value=this.musicVol,this.sfxGain.gain.value=this.sfxVol)}startMusic(){this.ensure(),!this.started&&(this.started=!0,this.beginMusic())}stopMusic(){if(this.musicTimer!==null&&(window.clearTimeout(this.musicTimer),this.musicTimer=null),this.mp3Source){try{this.mp3Source.stop()}catch{}this.mp3Source.disconnect(),this.mp3Source=null}this.started=!1,this.usingMp3=!1,this.step=0}async beginMusic(){if(!(!this.ctx||!this.musicGain)){try{const t=await fetch("./audio/kknd_theme.mp3");if(t.ok){const e=await t.arrayBuffer(),n=await this.ctx.decodeAudioData(e.slice(0));if(!this.started||!this.ctx||!this.musicGain)return;const i=this.ctx.createBufferSource();i.buffer=n,i.loop=!0,n.duration>2&&(i.loopStart=.02,i.loopEnd=Math.max(1,n.duration-.02)),i.connect(this.musicGain),i.start(),this.mp3Source=i,this.usingMp3=!0;return}}catch{}this.started&&!this.usingMp3&&this.tickMusic()}}tickMusic(){if(!this.ctx||!this.musicGain||!this.started||this.usingMp3)return;const t=this.ctx.currentTime,e=.24,n=this.step%16;this.drone(t,49,.5,.08),this.drone(t,73.4,.5,.04),this.drone(t+.02,98,.22,.025),n%4===0&&this.kick(t),n%2===1&&this.hat(t,.045),(n===4||n===12)&&this.snare(t),(n===2||n===6||n===10||n===14)&&this.metal(t,140+n*19%110),n===0&&this.bass(t,41.2),n===3&&this.bass(t,46.2),n===8&&this.bass(t,36.7),n===11&&this.bass(t,41.2),(n===7||n===15)&&this.stab(t,n===7?110:98),this.step++,this.musicTimer=window.setTimeout(()=>this.tickMusic(),e*1e3)}envGain(t,e,n){const i=this.ctx.createGain(),r=this.ctx.currentTime;return i.gain.setValueAtTime(1e-4,r),i.gain.exponentialRampToValueAtTime(t,r+.01),i.gain.exponentialRampToValueAtTime(1e-4,r+e),i.connect(n),i}drone(t,e,n,i){const r=this.ctx.createOscillator();r.type="sawtooth",r.frequency.setValueAtTime(e,t);const a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.value=240;const o=this.envGain(i,n,this.musicGain);r.connect(a),a.connect(o),r.start(t),r.stop(t+n)}kick(t){const e=this.ctx.createOscillator();e.type="sine",e.frequency.setValueAtTime(150,t),e.frequency.exponentialRampToValueAtTime(38,t+.2);const n=this.envGain(.28,.22,this.musicGain);e.connect(n),e.start(t),e.stop(t+.24)}snare(t){this.noiseBurst(t,.13,.14,1600,this.musicGain)}hat(t,e){this.noiseBurst(t,.035,e,7e3,this.musicGain)}metal(t,e){const n=this.ctx.createOscillator();n.type="square",n.frequency.setValueAtTime(e,t);const i=this.envGain(.035,.1,this.musicGain);n.connect(i),n.start(t),n.stop(t+.12)}bass(t,e){const n=this.ctx.createOscillator();n.type="sawtooth",n.frequency.setValueAtTime(e,t);const i=this.ctx.createBiquadFilter();i.type="lowpass",i.frequency.setValueAtTime(420,t),i.frequency.exponentialRampToValueAtTime(90,t+.22);const r=this.envGain(.16,.24,this.musicGain);n.connect(i),i.connect(r),n.start(t),n.stop(t+.26)}stab(t,e){const n=this.ctx.createOscillator();n.type="square",n.frequency.setValueAtTime(e,t),n.frequency.exponentialRampToValueAtTime(e*.7,t+.18);const i=this.envGain(.05,.18,this.musicGain);n.connect(i),n.start(t),n.stop(t+.2)}noiseBurst(t,e,n,i,r){const a=this.ctx.createBuffer(1,Math.floor(this.ctx.sampleRate*e),this.ctx.sampleRate),o=a.getChannelData(0);for(let d=0;d<o.length;d++)o[d]=Math.random()*2-1;const l=this.ctx.createBufferSource();l.buffer=a;const c=this.ctx.createBiquadFilter();c.type="bandpass",c.frequency.value=i;const h=this.ctx.createGain();h.gain.setValueAtTime(n,t),h.gain.exponentialRampToValueAtTime(1e-4,t+e),l.connect(c),c.connect(h),h.connect(r),l.start(t),l.stop(t+e)}sfx(t,e=this.faction){if(this.ensure(),!this.ctx||!this.sfxGain||this.muted)return;const n=performance.now(),i=this.throttleMs(t),r=this.lastPlay.get(t)??0;if(n-r<i)return;if(t==="alert"){if(n-this.lastAlert<8e3)return;this.lastAlert=n}if(this.voices>10&&t!=="boom"&&t!=="alert"&&t!=="win"&&t!=="lose")return;this.lastPlay.set(t,n),this.voices++,window.setTimeout(()=>{this.voices=Math.max(0,this.voices-1)},280);const a=this.ctx.currentTime,o=this.sfxGain;t==="shot"?(this.noiseBurst(a,.05,.22,2800,o),this.tone(a,320,.05,.1,"square",o)):t==="mg"?(this.noiseBurst(a,.035,.16,3200,o),this.tone(a,480,.03,.07,"square",o)):t==="sniper"?(this.noiseBurst(a,.08,.28,4200,o),this.tone(a,180,.12,.12,"sawtooth",o),this.tone(a+.02,90,.16,.1,"sine",o)):t==="shell"?(this.tone(a,70,.22,.28,"sawtooth",o),this.tone(a,42,.28,.22,"sine",o),this.noiseBurst(a,.16,.22,700,o)):t==="mastodon"?(this.tone(a,58,.26,.3,"sawtooth",o),this.tone(a+.05,52,.24,.24,"square",o),this.noiseBurst(a,.18,.2,500,o)):t==="boom"?(this.tone(a,48,.42,.38,"sine",o),this.tone(a,72,.28,.18,"sawtooth",o),this.noiseBurst(a,.4,.32,380,o),this.noiseBurst(a+.04,.22,.16,1400,o)):t==="flame"?(this.noiseBurst(a,.16,.18,800,o),this.noiseBurst(a,.12,.1,1600,o)):t==="acid"?(this.noiseBurst(a,.18,.2,1100,o),this.tone(a,220,.14,.08,"triangle",o),this.tone(a+.06,140,.16,.07,"sine",o)):t==="claw"?(this.noiseBurst(a,.06,.2,1800,o),this.tone(a,160,.07,.12,"square",o),this.tone(a+.04,90,.08,.1,"sawtooth",o)):t==="melee"?(this.noiseBurst(a,.05,.14,1200,o),this.tone(a,140,.06,.08,"triangle",o)):t==="click"?(this.tone(a,740,.035,.08,"square",o),this.noiseBurst(a,.03,.08,2400,o)):t==="ack"||t==="order"?e==="evolved"?(this.tone(a,110,.1,.12,"sawtooth",o),this.tone(a+.08,82,.12,.1,"square",o),this.noiseBurst(a,.08,.08,600,o)):(this.noiseBurst(a,.04,.1,1800,o),this.tone(a+.03,t==="order"?520:380,.06,.09,"triangle",o),this.tone(a+.09,t==="order"?680:510,.07,.08,"triangle",o)):t==="build"?(this.tone(a,180,.08,.1,"square",o),this.tone(a+.07,260,.1,.09,"square",o)):t==="ready"?(this.tone(a,440,.08,.1,"triangle",o),this.tone(a+.09,660,.1,.1,"triangle",o),this.tone(a+.18,880,.12,.08,"sine",o)):t==="place"?(this.tone(a,90,.14,.18,"sine",o),this.noiseBurst(a,.1,.14,500,o),this.tone(a+.06,140,.1,.1,"square",o)):t==="cash"?(this.tone(a,880,.05,.08,"triangle",o),this.tone(a+.05,1174,.07,.07,"triangle",o)):t==="alert"?(this.tone(a,620,.14,.14,"square",o),this.tone(a+.16,420,.18,.14,"square",o),this.tone(a+.34,620,.14,.12,"square",o)):t==="win"?(this.tone(a,330,.16,.12,"triangle",o),this.tone(a+.14,440,.16,.12,"triangle",o),this.tone(a+.28,660,.28,.14,"triangle",o)):t==="lose"&&(this.tone(a,220,.2,.12,"sawtooth",o),this.tone(a+.18,165,.28,.12,"sawtooth",o),this.tone(a+.4,110,.36,.1,"sine",o))}throttleMs(t){return t==="mg"?45:t==="shot"||t==="flame"?55:t==="boom"?70:t==="cash"?180:t==="click"?30:40}tone(t,e,n,i,r,a){const o=this.ctx.createOscillator();o.type=r,o.frequency.setValueAtTime(e,t);const l=this.ctx.createGain();l.gain.setValueAtTime(i,t),l.gain.exponentialRampToValueAtTime(1e-4,t+n),o.connect(l),l.connect(a),o.start(t),o.stop(t+n+.02)}}function jh(s,t,e){const n=s.canvas.width,i=s.canvas.height;s.fillStyle="#070605",s.fillRect(0,0,n,i);const r=n/t.map.w,a=i/t.map.h;for(let o=0;o<t.map.rows;o++)for(let l=0;l<t.map.cols;l++){const c=o*t.map.cols+l;if(!t.fogExp[c])s.fillStyle="#000";else{const h=t.map.tiles[c];s.fillStyle=h===3?"#b08a52":h===1?"#4a463e":h===2?"#a78448":h===4?"#1a1008":"#c49a52",t.fogVis[c]||(s.fillStyle=h===3?"#4a3a24":"#4a3820")}s.fillRect(l*at*r,o*at*a,at*r+.5,at*a+.5)}for(const o of t.map.oil)t.exploredAt(o.x,o.y)&&(s.fillStyle=o.rich?"#c4a040":"#6a5020",s.beginPath(),s.arc(o.x*r,o.y*a,3,0,Math.PI*2),s.fill());for(const o of t.buildings)o.dead||o.team===1&&!t.exploredAt(o.x,o.y)||(s.fillStyle=o.team===0?"#8aa090":"#c48452",s.fillRect(o.x*r-2,o.y*a-2,4,4));for(const o of t.units)o.dead||o.team===1&&!t.visibleAt(o.x,o.y)||(s.fillStyle=o.team===0?"#d5ddd4":"#f0e2c8",s.fillRect(o.x*r-1,o.y*a-1,2,2));if(e&&e.length===4){s.strokeStyle="#e8d8a0",s.lineWidth=1.4,s.beginPath(),s.moveTo(e[0].x*r,e[0].y*a);for(let o=1;o<4;o++)s.lineTo(e[o].x*r,e[o].y*a);s.closePath(),s.stroke()}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ul="188",tu=0,Kl=1,eu=2,Fs=1,nu=2,Ls=3,wi=0,en=1,Ne=2,is=0,Os=1,Zl=2,Jl=3,Ql=4,iu=5,es=100,su=101,ru=102,au=103,ou=104,lu=200,cu=201,du=202,hu=203,_d=204,xd=205,uu=206,fu=207,pu=208,mu=209,gu=210,_u=211,xu=212,vu=213,Mu=214,uo=0,fo=1,po=2,ks=3,mo=4,go=5,_o=6,xo=7,vd=0,yu=1,Su=2,jn=0,Md=1,yd=2,Sd=3,fa=4,bd=5,Ed=6,wd=7,Td=300,ui=301,Ti=302,Fr=303,Or=304,zs=1e3,Qn=1001,vo=1002,Te=1003,Aa=1004,jl=1005,$e=1006,bu=1007,as=1008,an=1009,Ad=1010,Rd=1011,Gs=1012,fl=1013,Gn=1014,An=1015,Hn=1016,pl=1017,ml=1018,os=1020,Cd=35902,Pd=35899,Ld=1021,Id=1022,kn=1023,ii=1026,Jn=1027,Dd=1028,gl=1029,Ai=1030,_l=1031,xl=1033,Br=33776,kr=33777,zr=33778,Gr=33779,Mo=35840,yo=35841,So=35842,bo=35843,Eo=36196,wo=37492,To=37496,Ao=37488,Ro=37489,Kr=37490,Co=37491,Po=37808,Lo=37809,Io=37810,Do=37811,No=37812,Uo=37813,Fo=37814,Oo=37815,Bo=37816,ko=37817,zo=37818,Go=37819,Ho=37820,Vo=37821,Wo=36492,Xo=36494,qo=36495,Yo=36283,$o=36284,Zr=36285,Ko=36286,Eu=3200,Zo=0,wu=1,On="",ze="srgb",Jr="srgb-linear",Qr="linear",le="srgb",Ra=7680,Tu=519,Au=512,Ru=513,Cu=514,Nd=515,Pu=516,Lu=517,Ud=518,Fd=519,Od=35044,tc="300 es",Rn=2e3,Hs=2001;function Iu(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function jr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Du(){const s=jr("canvas");return s.style.display="block",s}const ec={};function ta(...s){const t="THREE."+s.shift();console.log(t,...s)}function Bd(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function zt(...s){s=Bd(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function ie(...s){s=Bd(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Cn(...s){const t=s.join(" ");t in ec||(ec[t]=!0,zt(...s))}function Nu(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Uu={[uo]:uo,[po]:_o,[mo]:mo,[ks]:go,[fo]:fo,[_o]:po,[xo]:xo,[go]:ks};class Ii{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hr=Math.PI/180,Jo=180/Math.PI;function Di(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xe[s&255]+Xe[s>>8&255]+Xe[s>>16&255]+Xe[s>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[n&255]+Xe[n>>8&255]+Xe[n>>16&255]+Xe[n>>24&255]).toLowerCase()}function Jt(s,t,e){return Math.max(t,Math.min(e,s))}function Fu(s,t){return(s%t+t)%t}function Ca(s,t,e){return(1-e)*s+e*t}function Qo(s){return Math.pow(2,Math.floor(Math.log2(s)))}function pa(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kd(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;const e=pa(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function zd(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;const e=pa(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}class Ut{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ps{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=r[a+0],f=r[a+1],_=r[a+2],x=r[a+3];if(d!==x||l!==u||c!==f||h!==_){let p=l*u+c*f+h*_+d*x;p<0&&(u=-u,f=-f,_=-_,x=-x,p=-p);let g=1-o;if(p<.9995){const v=Math.acos(p),w=Math.sin(v);g=Math.sin(g*v)/w,o=Math.sin(o*v)/w,l=l*g+u*o,c=c*g+f*o,h=h*g+_*o,d=d*g+x*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+_*o,d=d*g+x*o;const v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[a],u=r[a+1],f=r[a+2],_=r[a+3];return t[e]=o*_+h*d+l*f-c*u,t[e+1]=l*_+h*u+c*d-o*f,t[e+2]=c*_+h*f+o*u-l*d,t[e+3]=h*_-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(r/2),u=l(n/2),f=l(i/2),_=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*_,this._y=c*f*d-u*h*_,this._z=c*h*_+u*f*d,this._w=c*h*d-u*f*_;break;case"YXZ":this._x=u*h*d+c*f*_,this._y=c*f*d-u*h*_,this._z=c*h*_-u*f*d,this._w=c*h*d+u*f*_;break;case"ZXY":this._x=u*h*d-c*f*_,this._y=c*f*d+u*h*_,this._z=c*h*_+u*f*d,this._w=c*h*d-u*f*_;break;case"ZYX":this._x=u*h*d-c*f*_,this._y=c*f*d+u*h*_,this._z=c*h*_-u*f*d,this._w=c*h*d+u*f*_;break;case"YZX":this._x=u*h*d+c*f*_,this._y=c*f*d+u*h*_,this._z=c*h*_-u*f*d,this._w=c*h*d-u*f*_;break;case"XZY":this._x=u*h*d-c*f*_,this._y=c*f*d-u*h*_,this._z=c*h*_+u*f*d,this._w=c*h*d+u*f*_;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=i+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Pa.copy(this).projectOnVector(t),this.sub(Pa)}reflect(t){return this.sub(Pa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Pa=new N,nc=new ps;class Vt{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],_=n[8],x=i[0],p=i[3],g=i[6],v=i[1],w=i[4],E=i[7],A=i[2],b=i[5],m=i[8];return r[0]=a*x+o*v+l*A,r[3]=a*p+o*w+l*b,r[6]=a*g+o*E+l*m,r[1]=c*x+h*v+d*A,r[4]=c*p+h*w+d*b,r[7]=c*g+h*E+d*m,r[2]=u*x+f*v+_*A,r[5]=u*p+f*w+_*b,r[8]=u*g+f*E+_*m,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,_=e*d+n*u+i*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/_;return t[0]=d*x,t[1]=(i*c-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=u*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Cn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(La.makeScale(t,e)),this}rotate(t){return Cn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(La.makeRotation(-t)),this}translate(t,e){return Cn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(La.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const La=new Vt,ic=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sc=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ou(){const s={enabled:!0,workingColorSpace:Jr,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===le&&(i.r=ti(i.r),i.g=ti(i.g),i.b=ti(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===le&&(i.r=ss(i.r),i.g=ss(i.g),i.b=ss(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===On?Qr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Jr]:{primaries:t,whitePoint:n,transfer:Qr,toXYZ:ic,fromXYZ:sc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:n,transfer:le,toXYZ:ic,fromXYZ:sc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),s}const te=Ou();function ti(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ss(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ui;class Bu{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ui===void 0&&(Ui=jr("canvas")),Ui.width=t.width,Ui.height=t.height;const i=Ui.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ui}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=jr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ti(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ti(e[n]/255)*255):e[n]=ti(e[n]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ku=0;class vl{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=Di(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Ia(i[a].image)):r.push(Ia(i[a]))}else r=Ia(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ia(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Bu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}let zu=0;const Da=new N;class Ke extends Ii{constructor(t=Ke.DEFAULT_IMAGE,e=Ke.DEFAULT_MAPPING,n=Qn,i=Qn,r=$e,a=as,o=kn,l=an,c=Ke.DEFAULT_ANISOTROPY,h=On){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=Di(),this.name="",this.source=new vl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Da).x}get height(){return this.source.getSize(Da).y}get depth(){return this.source.getSize(Da).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Td)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zs:t.x=t.x-Math.floor(t.x);break;case Qn:t.x=t.x<0?0:1;break;case vo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zs:t.y=t.y-Math.floor(t.y);break;case Qn:t.y=t.y<0?0:1;break;case vo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=Td;Ke.DEFAULT_ANISOTROPY=1;class ye{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=Jt(t.w,-1,1);this.w=2*Math.acos(e);const n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],_=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(_-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(_+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(c+1)/2,E=(f+1)/2,A=(g+1)/2,b=(h+u)/4,m=(d+x)/4,S=(_+p)/4;return w>E&&w>A?w<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(w),i=b/n,r=m/n):E>A?E<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(E),n=b/i,r=S/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=m/r,i=S/r),this.set(n,i,r,e),this}let v=Math.sqrt((p-_)*(p-_)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(p-_)/v,this.y=(d-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Gu extends Ii{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$e,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e),this.textures=[];const i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Ke({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:$e,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new vl(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zn extends Gu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Gd extends Ke{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Te,this.minFilter=Te,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Hu extends Ke{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Te,this.minFilter=Te,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class ue{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,r,a,o,l,c,h,d,u,f,_,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,d,u,f,_,x,p)}set(t,e,n,i,r,a,o,l,c,h,d,u,f,_,x,p){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=_,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ue().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,i=1/Fi.setFromMatrixColumn(t,0).length(),r=1/Fi.setFromMatrixColumn(t,1).length(),a=1/Fi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=a*h,f=a*d,_=o*h,x=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+_*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=_+f*c,e[10]=a*l}else if(t.order==="YXZ"){const u=l*h,f=l*d,_=c*h,x=c*d;e[0]=u+x*o,e[4]=_*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-_,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*h,f=l*d,_=c*h,x=c*d;e[0]=u-x*o,e[4]=-a*d,e[8]=_+f*o,e[1]=f+_*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*h,f=a*d,_=o*h,x=o*d;e[0]=l*h,e[4]=_*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,f=a*c,_=o*l,x=o*c;e[0]=l*h,e[4]=x-u*d,e[8]=_*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+_,e[10]=u-x*d}else if(t.order==="XZY"){const u=a*l,f=a*c,_=o*l,x=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=a*h,e[9]=f*d-_,e[2]=_*d-f,e[6]=o*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vu,t,Wu)}lookAt(t,e,n){const i=this.elements;return sn.subVectors(t,e),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),ri.crossVectors(n,sn),ri.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),ri.crossVectors(n,sn)),ri.normalize(),js.crossVectors(sn,ri),i[0]=ri.x,i[4]=js.x,i[8]=sn.x,i[1]=ri.y,i[5]=js.y,i[9]=sn.y,i[2]=ri.z,i[6]=js.z,i[10]=sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],_=n[2],x=n[6],p=n[10],g=n[14],v=n[3],w=n[7],E=n[11],A=n[15],b=i[0],m=i[4],S=i[8],C=i[12],R=i[1],I=i[5],O=i[9],D=i[13],H=i[2],V=i[6],Q=i[10],z=i[14],j=i[3],q=i[7],tt=i[11],Mt=i[15];return r[0]=a*b+o*R+l*H+c*j,r[4]=a*m+o*I+l*V+c*q,r[8]=a*S+o*O+l*Q+c*tt,r[12]=a*C+o*D+l*z+c*Mt,r[1]=h*b+d*R+u*H+f*j,r[5]=h*m+d*I+u*V+f*q,r[9]=h*S+d*O+u*Q+f*tt,r[13]=h*C+d*D+u*z+f*Mt,r[2]=_*b+x*R+p*H+g*j,r[6]=_*m+x*I+p*V+g*q,r[10]=_*S+x*O+p*Q+g*tt,r[14]=_*C+x*D+p*z+g*Mt,r[3]=v*b+w*R+E*H+A*j,r[7]=v*m+w*I+E*V+A*q,r[11]=v*S+w*O+E*Q+A*tt,r[15]=v*C+w*D+E*z+A*Mt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],_=t[3],x=t[7],p=t[11],g=t[15],v=l*f-c*u,w=o*f-c*d,E=o*u-l*d,A=a*f-c*h,b=a*u-l*h,m=a*d-o*h;return e*(x*v-p*w+g*E)-n*(_*v-p*A+g*b)+i*(_*w-x*A+g*m)-r*(_*E-x*b+p*m)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],_=t[12],x=t[13],p=t[14],g=t[15],v=e*o-n*a,w=e*l-i*a,E=e*c-r*a,A=n*l-i*o,b=n*c-r*o,m=i*c-r*l,S=h*x-d*_,C=h*p-u*_,R=h*g-f*_,I=d*p-u*x,O=d*g-f*x,D=u*g-f*p,H=v*D-w*O+E*I+A*R-b*C+m*S;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/H;return t[0]=(o*D-l*O+c*I)*V,t[1]=(i*O-n*D-r*I)*V,t[2]=(x*m-p*b+g*A)*V,t[3]=(u*b-d*m-f*A)*V,t[4]=(l*R-a*D-c*C)*V,t[5]=(e*D-i*R+r*C)*V,t[6]=(p*E-_*m-g*w)*V,t[7]=(h*m-u*E+f*w)*V,t[8]=(a*O-o*R+c*S)*V,t[9]=(n*R-e*O-r*S)*V,t[10]=(_*b-x*E+g*v)*V,t[11]=(d*E-h*b-f*v)*V,t[12]=(o*C-a*I-l*S)*V,t[13]=(e*I-n*C+i*S)*V,t[14]=(x*w-_*A-p*v)*V,t[15]=(h*A-d*w+u*v)*V,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,_=r*d,x=a*h,p=a*d,g=o*d,v=l*c,w=l*h,E=l*d,A=n.x,b=n.y,m=n.z;return i[0]=(1-(x+g))*A,i[1]=(f+E)*A,i[2]=(_-w)*A,i[3]=0,i[4]=(f-E)*b,i[5]=(1-(u+g))*b,i[6]=(p+v)*b,i[7]=0,i[8]=(_+w)*m,i[9]=(p-v)*m,i[10]=(1-(u+x))*m,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Fi.set(i[0],i[1],i[2]).length();const o=Fi.set(i[4],i[5],i[6]).length(),l=Fi.set(i[8],i[9],i[10]).length();r<0&&(a=-a),yn.copy(this);const c=1/a,h=1/o,d=1/l;return yn.elements[0]*=c,yn.elements[1]*=c,yn.elements[2]*=c,yn.elements[4]*=h,yn.elements[5]*=h,yn.elements[6]*=h,yn.elements[8]*=d,yn.elements[9]*=d,yn.elements[10]*=d,e.setFromRotationMatrix(yn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=Rn,l=!1){const c=this.elements,h=2*r/(e-t),d=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i);let _,x;if(l)_=r/(a-r),x=a*r/(a-r);else if(o===Rn)_=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Hs)_=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Rn,l=!1){const c=this.elements,h=2/(e-t),d=2/(n-i),u=-(e+t)/(e-t),f=-(n+i)/(n-i);let _,x;if(l)_=1/(a-r),x=a/(a-r);else if(o===Rn)_=-2/(a-r),x=-(a+r)/(a-r);else if(o===Hs)_=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Fi=new N,yn=new ue,Vu=new N(0,0,0),Wu=new N(1,1,1),ri=new N,js=new N,sn=new N,rc=new ue,ac=new ps;class fi{constructor(t=0,e=0,n=0,i=fi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return rc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ac.setFromEuler(this),this.setFromQuaternion(ac,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}fi.DEFAULT_ORDER="XYZ";class Ml{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Xu=0;const oc=new N,Oi=new ps,Vn=new ue,tr=new N,ys=new N,qu=new N,Yu=new ps,lc=new N(1,0,0),cc=new N(0,1,0),dc=new N(0,0,1),hc={type:"added"},$u={type:"removed"},Bi={type:"childadded",child:null},Na={type:"childremoved",child:null};let Ua=!0,Fa=!0;class je extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xu++}),this.uuid=Di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=je.DEFAULT_UP.clone();const t=new N,e=new fi,n=new ps,i=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ue},normalMatrix:{value:new Vt}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=Ua,this.matrixWorldAutoUpdate=Fa,this.matrixWorldNeedsUpdate=!1,this.layers=new Ml,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Oi.setFromAxisAngle(t,e),this.quaternion.multiply(Oi),this}rotateOnWorldAxis(t,e){return Oi.setFromAxisAngle(t,e),this.quaternion.premultiply(Oi),this}rotateX(t){return this.rotateOnAxis(lc,t)}rotateY(t){return this.rotateOnAxis(cc,t)}rotateZ(t){return this.rotateOnAxis(dc,t)}translateOnAxis(t,e){return oc.copy(t).applyQuaternion(this.quaternion),this.position.add(oc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lc,t)}translateY(t){return this.translateOnAxis(cc,t)}translateZ(t){return this.translateOnAxis(dc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?tr.copy(t):tr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(ys,tr,this.up):Vn.lookAt(tr,ys,this.up),this.quaternion.setFromRotationMatrix(Vn),i&&(Vn.extractRotation(i.matrixWorld),Oi.setFromRotationMatrix(Vn),this.quaternion.premultiply(Oi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ie("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hc),Bi.child=t,this.dispatchEvent(Bi),Bi.child=null):ie("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($u),Na.child=t,this.dispatchEvent(Na),Na.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hc),Bi.child=t,this.dispatchEvent(Bi),Bi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,t,qu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,Yu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Cn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ua}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Cn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ua=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Cn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fa}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Cn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fa=t}}je.DEFAULT_UP=new N(0,1,0);class Wt extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ku={type:"move"};class Oa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const x of t.hand.values()){const p=e.getJointPose(x,n),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,_=.005;c.inputState.pinching&&u>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ku)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Wt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Hd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sn={h:0,s:0,l:0},_i={h:0,s:0,l:0};function Ba(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class qt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=te.workingColorSpace){if(t=Fu(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ba(a,r,t+1/3),this.g=Ba(a,r,t),this.b=Ba(a,r,t-1/3)}return te.colorSpaceToWorking(this,i),this}setStyle(t,e=ze){function n(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){const n=Hd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ti(t.r),this.g=ti(t.g),this.b=ti(t.b),this}copyLinearToSRGB(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return te.workingToColorSpace(qe.copy(this),t),Math.round(Jt(qe.r*255,0,255))*65536+Math.round(Jt(qe.g*255,0,255))*256+Math.round(Jt(qe.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(qe.copy(this),e);const n=qe.r,i=qe.g,r=qe.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=ze){te.workingToColorSpace(qe.copy(this),t);const e=qe.r,n=qe.g,i=qe.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Sn),this.setHSL(Sn.h+t,Sn.s+e,Sn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Sn),t.getHSL(_i),Sn.s===0&&(Sn.h=_i.h),_i.s===0&&(_i.h=Sn.h);const n=Ca(Sn.h,_i.h,e),i=Ca(Sn.s,_i.s,e),r=Ca(Sn.l,_i.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const qe=new qt;qt.NAMES=Hd;class yl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new qt(t),this.density=e}clone(){return new yl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Vd extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const bn=new N,Wn=new N,ka=new N,Xn=new N,ki=new N,zi=new N,uc=new N,za=new N,Ga=new N,Ha=new N,Va=new ye,Wa=new ye,Xa=new ye;class Bn{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),bn.subVectors(t,e),i.cross(bn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){bn.subVectors(i,e),Wn.subVectors(n,e),ka.subVectors(t,e);const a=bn.dot(bn),o=bn.dot(Wn),l=bn.dot(ka),c=Wn.dot(Wn),h=Wn.dot(ka),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(c*l-o*h)*u,_=(a*h-o*l)*u;return r.set(1-f-_,_,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Xn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xn.x),l.addScaledVector(a,Xn.y),l.addScaledVector(o,Xn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Va.setScalar(0),Wa.setScalar(0),Xa.setScalar(0),Va.fromBufferAttribute(t,e),Wa.fromBufferAttribute(t,n),Xa.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Va,r.x),a.addScaledVector(Wa,r.y),a.addScaledVector(Xa,r.z),a}static isFrontFacing(t,e,n,i){return bn.subVectors(n,e),Wn.subVectors(t,e),bn.cross(Wn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),bn.cross(Wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Bn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Bn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return Bn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return Bn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Bn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;ki.subVectors(i,n),zi.subVectors(r,n),za.subVectors(t,n);const l=ki.dot(za),c=zi.dot(za);if(l<=0&&c<=0)return e.copy(n);Ga.subVectors(t,i);const h=ki.dot(Ga),d=zi.dot(Ga);if(h>=0&&d<=h)return e.copy(i);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(ki,a);Ha.subVectors(t,r);const f=ki.dot(Ha),_=zi.dot(Ha);if(_>=0&&f<=_)return e.copy(r);const x=f*c-l*_;if(x<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(zi,o);const p=h*_-f*d;if(p<=0&&d-h>=0&&f-_>=0)return uc.subVectors(r,i),o=(d-h)/(d-h+(f-_)),e.copy(i).addScaledVector(uc,o);const g=1/(p+x+u);return a=x*g,o=u*g,e.copy(n).addScaledVector(ki,a).addScaledVector(zi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class ms{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(En.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(En.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=En.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,En):En.fromBufferAttribute(r,a),En.applyMatrix4(t.matrixWorld),this.expandByPoint(En);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),er.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),er.copy(n.boundingBox)),er.applyMatrix4(t.matrixWorld),this.union(er)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,En),En.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ss),nr.subVectors(this.max,Ss),Gi.subVectors(t.a,Ss),Hi.subVectors(t.b,Ss),Vi.subVectors(t.c,Ss),!qa(Zu,Gi,Hi,Vi,nr)))return!1;ai.subVectors(Hi,Gi),oi.subVectors(Vi,Hi),xi.subVectors(Gi,Vi);let e=[0,-ai.z,ai.y,0,-oi.z,oi.y,0,-xi.z,xi.y,ai.z,0,-ai.x,oi.z,0,-oi.x,xi.z,0,-xi.x,-ai.y,ai.x,0,-oi.y,oi.x,0,-xi.y,xi.x,0];return qa(e,Gi,Hi,Vi,nr)?(ir.crossVectors(ai,oi),e=[ir.x,ir.y,ir.z],qa(e,Gi,Hi,Vi,nr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,En).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(En).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const qn=[new N,new N,new N,new N,new N,new N,new N,new N],En=new N,er=new ms,Gi=new N,Hi=new N,Vi=new N,ai=new N,oi=new N,xi=new N,Ss=new N,nr=new N,ir=new N,vi=new N,Zu=[1,0,0,0,1,0,0,0,1];function qa(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){vi.fromArray(s,r);const o=i.x*Math.abs(vi.x)+i.y*Math.abs(vi.y)+i.z*Math.abs(vi.z),l=t.dot(vi),c=e.dot(vi),h=n.dot(vi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Pe=new N,sr=new Ut;let Ju=0;class ei extends Ii{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ju++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Od,this.updateRanges=[],this.gpuType=An,this.version=0,this._normalizationScale=t!==void 0?pa(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)sr.fromBufferAttribute(this,e),sr.applyMatrix3(t),this.setXY(e,sr.x,sr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):kd(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):zd(t,this.array)}}class Wd extends ei{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Xd extends ei{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ee extends ei{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Qu=new ms,bs=new N,Ya=new N;class ma{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Qu.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;bs.subVectors(t,this.center);const e=bs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(bs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ya.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(bs.copy(t.center).add(Ya)),this.expandByPoint(bs.copy(t.center).sub(Ya))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let ju=0;const un=new ue,$a=new je,Wi=new N,rn=new ms,Es=new ms,Ln=new N,rr=new N,ar=new N;class Fe extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=Di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Iu(t)?Xd:Wd)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return un.makeRotationFromQuaternion(t),this.applyMatrix4(un),this}rotateX(t){return un.makeRotationX(t),this.applyMatrix4(un),this}rotateY(t){return un.makeRotationY(t),this.applyMatrix4(un),this}rotateZ(t){return un.makeRotationZ(t),this.applyMatrix4(un),this}translate(t,e,n){return un.makeTranslation(t,e,n),this.applyMatrix4(un),this}scale(t,e,n){return un.makeScale(t,e,n),this.applyMatrix4(un),this}lookAt(t){return $a.lookAt(t),$a.updateMatrix(),this.applyMatrix4($a.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wi).negate(),this.translate(Wi.x,Wi.y,Wi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ee(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ms);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(rr.addVectors(this.boundingBox.min,rn.min),ar.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(rr),this.boundingBox.expandByPoint(ar)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ma);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const n=this.boundingSphere.center;if(rn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Es.setFromBufferAttribute(o),this.morphTargetsRelative?(rr.addVectors(rn.min,Es.min),ar.addVectors(rn.max,Es.max),rn.expandByPoint(rr),rn.expandByPoint(ar)):(rn.expandByPoint(Es.min),rn.expandByPoint(Es.max))}rn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Ln.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ln));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ln.fromBufferAttribute(o,c),l&&(Wi.fromBufferAttribute(t,c),Ln.add(Wi)),i=Math.max(i,n.distanceToSquared(Ln))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ei(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new N,l[C]=new N;const h=new N,d=new N,u=new N,f=new Ut,_=new Ut,x=new Ut,p=new N,g=new N;function v(C,R,I){c[C]=c[R]=c[I]=1,h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,I),f.fromBufferAttribute(r,C),_.fromBufferAttribute(r,R),x.fromBufferAttribute(r,I),d.sub(h),u.sub(h),_.sub(f),x.sub(f);const O=1/(_.x*x.y-x.x*_.y);isFinite(O)&&(p.copy(d).multiplyScalar(x.y).addScaledVector(u,-_.y).multiplyScalar(O),g.copy(u).multiplyScalar(_.x).addScaledVector(d,-x.x).multiplyScalar(O),o[C].add(p),o[R].add(p),o[I].add(p),l[C].add(g),l[R].add(g),l[I].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let C=0,R=w.length;C<R;++C){const I=w[C],O=I.start,D=I.count;for(let H=O,V=Math.min(t.count,O+D);H<V;H+=3)v(t.getX(H+0),t.getX(H+1),t.getX(H+2))}const E=new N,A=new N,b=new N,m=new N;function S(C){b.fromBufferAttribute(i,C),m.copy(b);const R=o[C];E.copy(R),E.sub(b.multiplyScalar(b.dot(R))).normalize(),E.lengthSq()===0&&(Math.abs(m.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(m,E).normalize()),A.crossVectors(m,R);const O=A.dot(l[C])<0?-1:1;a.setXYZW(C,E.x,E.y,E.z,O)}for(let C=0,R=n.count;C<R;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ei(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,d=new N;if(t)for(let u=0,f=t.count;u<f;u+=3){const _=t.getX(u+0),x=t.getX(u+1),p=t.getX(u+2);i.fromBufferAttribute(e,_),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ln.fromBufferAttribute(t,e),Ln.normalize(),t.setXYZ(e,Ln.x,Ln.y,Ln.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let f=0,_=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let g=0;g<h;g++)u[_++]=c[f++]}return new ei(u,h,d)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Fe,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class tf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Od,this.updateRanges=[],this.version=0,this.uuid=Di()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=fc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=fc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function fc(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Di()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const Je=new N;class ea{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?pa(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ta("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new ei(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ea(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ta("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):kd(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):zd(t,this.data.array)}}const Ka=new N,ef=new N,nf=new Vt;class Kn{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Ka.subVectors(n,e).cross(ef.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const i=t.delta(Ka),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||nf.getNormalMatrix(t),i=this.coplanarPoint(Ka).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let sf=0;class Ni extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=Di(),this.name="",this.type="Material",this.blending=Os,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_d,this.blendDst=xd,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ra,this.stencilZFail=Ra,this.stencilZPass=Ra,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Kn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ut().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class jo extends Ni{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Xi;const ws=new N,qi=new N,Yi=new N,$i=new Ut,Ts=new Ut,qd=new ue,or=new N,As=new N,lr=new N,pc=new Ut,Za=new Ut,mc=new Ut;class gc extends je{constructor(t=new jo){if(super(),this.isSprite=!0,this.type="Sprite",Xi===void 0){Xi=new Fe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new tf(e,5);Xi.setIndex([0,1,2,0,2,3]),Xi.setAttribute("position",new ea(n,3,0,!1)),Xi.setAttribute("uv",new ea(n,2,3,!1))}this.geometry=Xi,this.material=t,this.center=new Ut(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ie('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qi.setFromMatrixScale(this.matrixWorld),qd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Yi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qi.multiplyScalar(-Yi.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const a=this.center;cr(or.set(-.5,-.5,0),Yi,a,qi,i,r),cr(As.set(.5,-.5,0),Yi,a,qi,i,r),cr(lr.set(.5,.5,0),Yi,a,qi,i,r),pc.set(0,0),Za.set(1,0),mc.set(1,1);let o=t.ray.intersectTriangle(or,As,lr,!1,ws);if(o===null&&(cr(As.set(-.5,.5,0),Yi,a,qi,i,r),Za.set(0,1),o=t.ray.intersectTriangle(or,lr,As,!1,ws),o===null))return;const l=t.ray.origin.distanceTo(ws);l<t.near||l>t.far||e.push({distance:l,point:ws.clone(),uv:Bn.getInterpolation(ws,or,As,lr,pc,Za,mc,new Ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}}function cr(s,t,e,n,i,r){$i.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Ts.x=r*$i.x-i*$i.y,Ts.y=i*$i.x+r*$i.y):Ts.copy($i),s.copy(t),s.x+=Ts.x,s.y+=Ts.y,s.applyMatrix4(qd)}const Yn=new N,Ja=new N,dr=new N,hr=new N;class Sl{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yn.copy(this.origin).addScaledVector(this.direction,e),Yn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ja.copy(t).add(e).multiplyScalar(.5),dr.copy(e).sub(t).normalize(),hr.copy(this.origin).sub(Ja);const r=t.distanceTo(e)*.5,a=-this.direction.dot(dr),o=hr.dot(this.direction),l=-hr.dot(dr),c=hr.lengthSq(),h=Math.abs(1-a*a);let d,u,f,_;if(h>0)if(d=a*l-o,u=a*o-l,_=r*h,d>=0)if(u>=-_)if(u<=_){const x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-_?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=_?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Ja).addScaledVector(dr,u),f}intersectSphere(t,e){if(t.radius<0)return null;Yn.subVectors(t.center,this.origin);const n=Yn.dot(this.direction),i=Yn.dot(Yn)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Yn)!==null}intersectTriangle(t,e,n,i,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,_=e.x-a.x,x=e.y-a.y,p=e.z-a.z,g=n.x-a.x,v=n.y-a.y,w=n.z-a.z,E=Math.abs(l),A=Math.abs(c),b=Math.abs(h);let m,S,C,R,I,O,D,H,V,Q,z,j;if(E>=A&&E>=b?(C=l,O=d,V=_,j=g,l>=0?(m=c,S=h,R=u,I=f,D=x,H=p,Q=v,z=w):(m=h,S=c,R=f,I=u,D=p,H=x,Q=w,z=v)):A>=b?(C=c,O=u,V=x,j=v,c>=0?(m=h,S=l,R=f,I=d,D=p,H=_,Q=w,z=g):(m=l,S=h,R=d,I=f,D=_,H=p,Q=g,z=w)):(C=h,O=f,V=p,j=w,h>=0?(m=l,S=c,R=d,I=u,D=_,H=x,Q=g,z=v):(m=c,S=l,R=u,I=d,D=x,H=_,Q=v,z=g)),C===0)return null;const q=m/C,tt=S/C,Mt=1/C,yt=R-q*O,Zt=I-tt*O,Z=D-q*V,_t=H-tt*V,bt=Q-q*j,Nt=z-tt*j,xt=bt*_t-Nt*Z,Ht=yt*Nt-Zt*bt,Re=Z*Zt-_t*yt;if(i){if(xt<0||Ht<0||Re<0)return null}else if((xt<0||Ht<0||Re<0)&&(xt>0||Ht>0||Re>0))return null;const Ft=xt+Ht+Re;if(Ft===0)return null;const oe=Mt*(xt*O+Ht*V+Re*j);return(Ft>0?oe<0:oe>0)?null:this.at(oe/Ft,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ye extends Ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=vd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const _c=new ue,Mi=new Sl,ur=new ma,xc=new N,fr=new N,pr=new N,mr=new N,vc=new N,Mc=new N,yc=new N,gr=new Ut,_r=new Ut,xr=new Ut,Qa=new ye,vr=new ye,Sc=new N,Mr=new N;class ce extends je{constructor(t=new Fe,e=new Ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){const i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const l=this.morphTargetInfluences;if(a&&l){vr.setScalar(0);for(let c=0,h=a.length;c<h;c++){const d=l[c];d!==0&&(Qa.fromBufferAttribute(a[c],e),o?vr.addScaledVector(Qa,d):vr.addScaledVector(Qa.sub(n),d))}n.add(vr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ur.copy(n.boundingSphere),ur.applyMatrix4(r),Mi.copy(t.ray).recast(t.near),!(ur.containsPoint(Mi.origin)===!1&&(Mi.intersectSphere(ur,xc)===null||Mi.origin.distanceToSquared(xc)>(t.far-t.near)**2))&&(_c.copy(r).invert(),Mi.copy(t.ray).applyMatrix4(_c),!(n.boundingBox!==null&&Mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Mi)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,x=u.length;_<x;_++){const p=u[_],g=a[p.materialIndex],v=Math.max(p.start,f.start),w=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let E=v,A=w;E<A;E+=3){const b=o.getX(E),m=o.getX(E+1),S=o.getX(E+2);i=yr(this,g,t,n,c,h,d,b,m,S),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const _=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let p=_,g=x;p<g;p+=3){const v=o.getX(p),w=o.getX(p+1),E=o.getX(p+2);i=yr(this,a,t,n,c,h,d,v,w,E),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,x=u.length;_<x;_++){const p=u[_],g=a[p.materialIndex],v=Math.max(p.start,f.start),w=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let E=v,A=w;E<A;E+=3){const b=E,m=E+1,S=E+2;i=yr(this,g,t,n,c,h,d,b,m,S),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const _=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=_,g=x;p<g;p+=3){const v=p,w=p+1,E=p+2;i=yr(this,a,t,n,c,h,d,v,w,E),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}}function rf(s,t,e,n,i,r,a,o){let l;if(t.side===en?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===wi,o),l===null)return null;Mr.copy(o),Mr.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Mr);return c<e.near||c>e.far?null:{distance:c,point:Mr.clone(),object:s}}function yr(s,t,e,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,fr),s.getVertexAttribute("position",l,pr),s.getVertexAttribute("position",c,mr);const h=rf(s,t,e,n,fr,pr,mr,Sc);if(h){const d=new N;Bn.getBarycoord(Sc,fr,pr,mr,d),i&&(s.getVertexAttribute("uv",o,gr),s.getVertexAttribute("uv",l,_r),s.getVertexAttribute("uv",c,xr),h.uv=new Ut().addScaledVector(gr,d.x).addScaledVector(_r,d.y).addScaledVector(xr,d.z)),r&&(s.getVertexAttribute("uv1",o,gr),s.getVertexAttribute("uv1",l,_r),s.getVertexAttribute("uv1",c,xr),h.uv1=new Ut().addScaledVector(gr,d.x).addScaledVector(_r,d.y).addScaledVector(xr,d.z)),a&&(s.getVertexAttribute("normal",o,vc),s.getVertexAttribute("normal",l,Mc),s.getVertexAttribute("normal",c,yc),h.normal=new N().addScaledVector(vc,d.x).addScaledVector(Mc,d.y).addScaledVector(yc,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new N,materialIndex:0};Bn.getNormal(fr,pr,mr,u.normal),h.face=u,h.barycoord=d}return h}class af extends Ke{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Te,h=Te,d,u){super(null,a,o,l,c,h,i,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const yi=new ma,of=new Ut(.5,.5),Sr=new N;class Vs{constructor(t=new Kn,e=new Kn,n=new Kn,i=new Kn,r=new Kn,a=new Kn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Rn,n=!1){const i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],_=r[8],x=r[9],p=r[10],g=r[11],v=r[12],w=r[13],E=r[14],A=r[15];if(i[0].setComponents(c-a,f-h,g-_,A-v).normalize(),i[1].setComponents(c+a,f+h,g+_,A+v).normalize(),i[2].setComponents(c+o,f+d,g+x,A+w).normalize(),i[3].setComponents(c-o,f-d,g-x,A-w).normalize(),n)i[4].setComponents(l,u,p,E).normalize(),i[5].setComponents(c-l,f-u,g-p,A-E).normalize();else if(i[4].setComponents(c-l,f-u,g-p,A-E).normalize(),e===Rn)i[5].setComponents(c+l,f+u,g+p,A+E).normalize();else if(e===Hs)i[5].setComponents(l,u,p,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(t){yi.center.set(0,0,0);const e=of.distanceTo(t.center);return yi.radius=.7071067811865476+e,yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Sr.x=i.normal.x>0?t.max.x:t.min.x,Sr.y=i.normal.y>0?t.max.y:t.min.y,Sr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Sr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const bc=new ue;class bl{constructor(){this.coordinateSystem=Rn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){const r=e[i];bc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Vs),n[i].setFromProjectionMatrix(bc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Vs),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new bl().copy(this)}}class tl extends Ni{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const na=new N,ia=new N,Ec=new ue,Rs=new Sl,br=new ma,ja=new N,wc=new N;class Yd extends je{constructor(t=new Fe,e=new tl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)na.fromBufferAttribute(e,i-1),ia.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=na.distanceTo(ia);t.setAttribute("lineDistance",new ee(n,1))}else zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),br.copy(n.boundingSphere),br.applyMatrix4(i),br.radius+=r,t.ray.intersectsSphere(br)===!1)return;Ec.copy(i).invert(),Rs.copy(t.ray).applyMatrix4(Ec);const o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let x=f,p=_-1;x<p;x+=c){const g=h.getX(x),v=h.getX(x+1),w=Er(this,t,Rs,l,g,v,x);w&&e.push(w)}if(this.isLineLoop){const x=h.getX(_-1),p=h.getX(f),g=Er(this,t,Rs,l,x,p,_-1);g&&e.push(g)}}else{const f=Math.max(0,a.start),_=Math.min(u.count,a.start+a.count);for(let x=f,p=_-1;x<p;x+=c){const g=Er(this,t,Rs,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){const x=Er(this,t,Rs,l,_-1,f,_-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Er(s,t,e,n,i,r,a){const o=s.geometry.attributes.position;if(na.fromBufferAttribute(o,i),ia.fromBufferAttribute(o,r),e.distanceSqToSegment(na,ia,ja,wc)>n)return;ja.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(ja);if(!(c<t.near||c>t.far))return{distance:c,point:wc.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const Tc=new N,Ac=new N;class lf extends Yd{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Tc.fromBufferAttribute(e,i),Ac.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Tc.distanceTo(Ac);t.setAttribute("lineDistance",new ee(n,1))}else zt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class $d extends Ke{constructor(t=[],e=ui,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ei extends Ke{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ls extends Ke{constructor(t,e,n=Gn,i,r,a,o=Te,l=Te,c,h=ii,d=1){if(h!==ii&&h!==Jn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:d};super(u,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new vl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Kd extends ls{constructor(t,e=Gn,n=ui,i,r,a=Te,o=Te,l,c=ii){const h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Zd extends Ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ni extends Fe{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,f=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,i,a,2),_("x","z","y",1,-1,t,n,-e,i,a,3),_("x","y","z",1,-1,t,e,n,i,r,4),_("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(d,2));function _(x,p,g,v,w,E,A,b,m,S,C){const R=E/m,I=A/S,O=E/2,D=A/2,H=b/2,V=m+1,Q=S+1;let z=0,j=0;const q=new N;for(let tt=0;tt<Q;tt++){const Mt=tt*I-D;for(let yt=0;yt<V;yt++){const Zt=yt*R-O;q[x]=Zt*v,q[p]=Mt*w,q[g]=H,c.push(q.x,q.y,q.z),q[x]=0,q[p]=0,q[g]=b>0?1:-1,h.push(q.x,q.y,q.z),d.push(yt/m),d.push(1-tt/S),z+=1}}for(let tt=0;tt<S;tt++)for(let Mt=0;Mt<m;Mt++){const yt=u+Mt+V*tt,Zt=u+Mt+V*(tt+1),Z=u+(Mt+1)+V*(tt+1),_t=u+(Mt+1)+V*tt;l.push(yt,Zt,_t),l.push(Zt,Z,_t),j+=6}o.addGroup(f,j,C),f+=j,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ni(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class El extends Fe{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,_=n*2+r,x=i+1,p=new N,g=new N;for(let v=0;v<=_;v++){let w=0,E=0,A=0,b=0;if(v<=n){const C=v/n,R=C*Math.PI/2;E=-h-t*Math.cos(R),A=t*Math.sin(R),b=-t*Math.cos(R),w=C*d}else if(v<=n+r){const C=(v-n)/r;E=-h+C*e,A=t,b=0,w=d+C*u}else{const C=(v-n-r)/n,R=C*Math.PI/2;E=h+t*Math.sin(R),A=t*Math.cos(R),b=t*Math.sin(R),w=d+u+C*d}const m=Math.max(0,Math.min(1,w/f));let S=0;v===0?S=-.5/i:v===_&&(S=.5/i);for(let C=0;C<=i;C++){const R=C/i,I=R*Math.PI*2,O=Math.sin(I),D=Math.cos(I);g.x=-A*D,g.y=E,g.z=A*O,o.push(g.x,g.y,g.z),p.set(-A*D,b,A*O),p.normalize(),l.push(p.x,p.y,p.z),c.push(R+S,m)}if(v>0){const C=(v-1)*x;for(let R=0;R<i;R++){const I=C+R,O=C+R+1,D=v*x+R,H=v*x+R+1;a.push(I,O,D),a.push(O,H,D)}}}this.setIndex(a),this.setAttribute("position",new ee(o,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new El(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class ns extends Fe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new N,h=new Ut;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=n+d/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(o,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ns(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ri extends Fe{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],d=[],u=[],f=[];let _=0;const x=[],p=n/2;let g=0;v(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new ee(d,3)),this.setAttribute("normal",new ee(u,3)),this.setAttribute("uv",new ee(f,2));function v(){const E=new N,A=new N;let b=0;const m=(e-t)/n;for(let S=0;S<=r;S++){const C=[],R=S/r,I=R*(e-t)+t;for(let O=0;O<=i;O++){const D=O/i,H=D*l+o,V=Math.sin(H),Q=Math.cos(H);A.x=I*V,A.y=-R*n+p,A.z=I*Q,d.push(A.x,A.y,A.z),E.set(V,m,Q).normalize(),u.push(E.x,E.y,E.z),f.push(D,1-R),C.push(_++)}x.push(C)}for(let S=0;S<i;S++)for(let C=0;C<r;C++){const R=x[C][S],I=x[C+1][S],O=x[C+1][S+1],D=x[C][S+1];(t>0||C!==0)&&(h.push(R,I,D),b+=3),(e>0||C!==r-1)&&(h.push(I,O,D),b+=3)}c.addGroup(g,b,0),g+=b}function w(E){const A=_,b=new Ut,m=new N;let S=0;const C=E===!0?t:e,R=E===!0?1:-1;for(let O=1;O<=i;O++)d.push(0,p*R,0),u.push(0,R,0),f.push(.5,.5),_++;const I=_;for(let O=0;O<=i;O++){const H=O/i*l+o,V=Math.cos(H),Q=Math.sin(H);m.x=C*Q,m.y=p*R,m.z=C*V,d.push(m.x,m.y,m.z),u.push(0,R,0),b.x=V*.5+.5,b.y=Q*.5*R+.5,f.push(b.x,b.y),_++}for(let O=0;O<i;O++){const D=A+O,H=I+O;E===!0?h.push(H,H+1,D):h.push(H+1,H,D),S+=3}c.addGroup(g,S,E===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ri(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class wn extends Ri{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new wn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class wl extends Fe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const w=new N,E=new N,A=new N;for(let b=0;b<e.length;b+=3)f(e[b+0],w),f(e[b+1],E),f(e[b+2],A),l(w,E,A,v)}function l(v,w,E,A){const b=A+1,m=[];for(let S=0;S<=b;S++){m[S]=[];const C=v.clone().lerp(E,S/b),R=w.clone().lerp(E,S/b),I=b-S;for(let O=0;O<=I;O++)O===0&&S===b?m[S][O]=C:m[S][O]=C.clone().lerp(R,O/I)}for(let S=0;S<b;S++)for(let C=0;C<2*(b-S)-1;C++){const R=Math.floor(C/2);C%2===0?(u(m[S][R+1]),u(m[S+1][R]),u(m[S][R])):(u(m[S][R+1]),u(m[S+1][R+1]),u(m[S+1][R]))}}function c(v){const w=new N;for(let E=0;E<r.length;E+=3)w.x=r[E+0],w.y=r[E+1],w.z=r[E+2],w.normalize().multiplyScalar(v),r[E+0]=w.x,r[E+1]=w.y,r[E+2]=w.z}function h(){const v=new N;for(let w=0;w<r.length;w+=3){v.x=r[w+0],v.y=r[w+1],v.z=r[w+2];const E=p(v)/2/Math.PI+.5,A=g(v)/Math.PI+.5;a.push(E,1-A)}_(),d()}function d(){for(let v=0;v<a.length;v+=6){const w=a[v+0],E=a[v+2],A=a[v+4],b=Math.max(w,E,A),m=Math.min(w,E,A);b>.9&&m<.1&&(w<.2&&(a[v+0]+=1),E<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function f(v,w){const E=v*3;w.x=t[E+0],w.y=t[E+1],w.z=t[E+2]}function _(){const v=new N,w=new N,E=new N,A=new N,b=new Ut,m=new Ut,S=new Ut;for(let C=0,R=0;C<r.length;C+=9,R+=6){v.set(r[C+0],r[C+1],r[C+2]),w.set(r[C+3],r[C+4],r[C+5]),E.set(r[C+6],r[C+7],r[C+8]),b.set(a[R+0],a[R+1]),m.set(a[R+2],a[R+3]),S.set(a[R+4],a[R+5]),A.copy(v).add(w).add(E).divideScalar(3);const I=p(A);x(b,R+0,v,I),x(m,R+2,w,I),x(S,R+4,E,I)}}function x(v,w,E,A){A<0&&v.x===1&&(a[w]=v.x-1),E.x===0&&E.z===0&&(a[w]=A/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wl(t.vertices,t.indices,t.radius,t.detail)}}class Tl extends wl{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Tl(t.radius,t.detail)}}const wr=new N,Tr=new N,to=new N,Ar=new Bn;class cf extends Fe{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const i=Math.pow(10,4),r=Math.cos(Hr*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u=new Map,f=[];for(let _=0;_<l;_+=3){a?(c[0]=a.getX(_),c[1]=a.getX(_+1),c[2]=a.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);const{a:x,b:p,c:g}=Ar;if(x.fromBufferAttribute(o,c[0]),p.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),Ar.getNormal(to),d[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,d[1]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,d[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let v=0;v<3;v++){const w=(v+1)%3,E=d[v],A=d[w],b=Ar[h[v]],m=Ar[h[w]],S=`${E}_${A}`,C=`${A}_${E}`,R=u.get(C);R?(to.dot(R.normal)<=r&&(f.push(b.x,b.y,b.z),f.push(m.x,m.y,m.z)),u.set(C,null)):u.has(S)||u.set(S,{index0:c[v],index1:c[w],normal:to.clone()})}}for(const _ of u.values())if(_){const{index0:x,index1:p}=_;wr.fromBufferAttribute(o,x),Tr.fromBufferAttribute(o,p),f.push(wr.x,wr.y,wr.z),f.push(Tr.x,Tr.y,Tr.z)}this.setAttribute("position",new ee(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class cs extends Fe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=t/o,u=e/l,f=[],_=[],x=[],p=[];for(let g=0;g<h;g++){const v=g*u-a;for(let w=0;w<c;w++){const E=w*d-r;_.push(E,-v,0),x.push(0,0,1),p.push(w/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){const w=v+c*g,E=v+c*(g+1),A=v+1+c*(g+1),b=v+1+c*g;f.push(w,E,b),f.push(E,A,b)}this.setIndex(f),this.setAttribute("position",new ee(_,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cs(t.width,t.height,t.widthSegments,t.heightSegments)}}class ci extends Fe{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let d=t;const u=(e-t)/i,f=new N,_=new Ut;for(let x=0;x<=i;x++){for(let p=0;p<=n;p++){const g=r+p/n*a;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),_.x=(f.x/e+1)/2,_.y=(f.y/e+1)/2,h.push(_.x,_.y)}d+=u}for(let x=0;x<i;x++){const p=x*(n+1);for(let g=0;g<n;g++){const v=g+p,w=v,E=v+n+1,A=v+n+2,b=v+1;o.push(w,E,b),o.push(E,A,b)}}this.setIndex(o),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ci(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class rs extends Fe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new N,u=new N,f=[],_=[],x=[],p=[];for(let g=0;g<=n;g++){const v=[],w=g/n,E=a+w*o,A=t*Math.cos(E),b=Math.sqrt(t*t-A*A);let m=0;g===0&&a===0?m=.5/e:g===n&&l===Math.PI&&(m=-.5/e);for(let S=0;S<=e;S++){const C=S/e,R=i+C*r;d.x=-b*Math.cos(R),d.y=A,d.z=b*Math.sin(R),_.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),p.push(C+m,1-w),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){const w=h[g][v+1],E=h[g][v],A=h[g+1][v],b=h[g+1][v+1];(g!==0||a>0)&&f.push(w,E,b),(g!==n-1||l<Math.PI)&&f.push(E,A,b)}this.setIndex(f),this.setAttribute("position",new ee(_,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Bs extends Fe{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);const l=[],c=[],h=[],d=[],u=new N,f=new N,_=new N;for(let x=0;x<=n;x++){const p=a+x/n*o;for(let g=0;g<=i;g++){const v=g/i*r;f.x=(t+e*Math.cos(p))*Math.cos(v),f.y=(t+e*Math.cos(p))*Math.sin(v),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),_.subVectors(f,u).normalize(),h.push(_.x,_.y,_.z),d.push(g/i),d.push(x/n)}}for(let x=1;x<=n;x++)for(let p=1;p<=i;p++){const g=(i+1)*x+p-1,v=(i+1)*(x-1)+p-1,w=(i+1)*(x-1)+p,E=(i+1)*x+p;l.push(g,v,E),l.push(v,w,E)}this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bs(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function ds(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];if(Rc(i))i.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Rc(i[0])){const r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Qe(s){const t={};for(let e=0;e<s.length;e++){const n=ds(s[e]);for(const i in n)t[i]=n[i]}return t}function Rc(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function df(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Jd(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}const hf={clone:ds,merge:Qe};var uf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ff=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ci extends Ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=uf,this.fragmentShader=ff,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ds(t.uniforms),this.uniformsGroups=df(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new qt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ut().fromArray(i.value);break;case"v3":this.uniforms[n].value=new N().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ye().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Vt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ue().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class pf extends Ci{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class we extends Ni{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zo,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Qd extends we{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ut(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new qt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Jt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Cn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Cn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class mf extends Ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Eu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class gf extends Ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class jd extends je{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class th extends jd{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const eo=new ue,Cc=new N,Pc=new N;class _f{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.mapType=an,this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vs,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Cc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cc),Pc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Pc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){eo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(eo,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===Hs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(eo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Rr=new N,Cr=new ps,In=new N;class eh extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Rr,Cr,In),In.x===1&&In.y===1&&In.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rr,Cr,In.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){const i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Rr,Cr,In),In.x===1&&In.y===1&&In.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rr,Cr,In.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}}const li=new N,Lc=new Ut,Ic=new Ut;class Tn extends eh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Jo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Hr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Jo*2*Math.atan(Math.tan(Hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(li.x,li.y).multiplyScalar(-t/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(li.x,li.y).multiplyScalar(-t/li.z)}getViewSize(t,e){return this.getViewBounds(t,Lc,Ic),e.subVectors(Ic,Lc)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Hr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Al extends eh{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class xf extends _f{constructor(){super(new Al(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class el extends jd{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new xf}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const Ki=-90,Zi=1;class Rl extends je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Tn(Ki,Zi,t,e);i.layers=this.layers,this.add(i);const r=new Tn(Ki,Zi,t,e);r.layers=this.layers,this.add(r);const a=new Tn(Ki,Zi,t,e);a.layers=this.layers,this.add(a);const o=new Tn(Ki,Zi,t,e);o.layers=this.layers,this.add(o);const l=new Tn(Ki,Zi,t,e);l.layers=this.layers,this.add(l);const c=new Tn(Ki,Zi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Rn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Hs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class vf extends Tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const Dc=new ue;class Mf{constructor(t,e,n=0,i=1/0){this.ray=new Sl(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Ml,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ie("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Dc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Dc),this}intersectObject(t,e=!0,n=[]){return nl(t,this,n,e),n.sort(Nc),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)nl(t[i],this,n,e);return n.sort(Nc),n}}function Nc(s,t){return s.distance-t.distance}function nl(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)nl(r[a],t,e,!0)}}function Uc(s,t,e,n){const i=yf(n);switch(e){case Ld:return s*t;case Dd:return s*t/i.components*i.byteLength;case gl:return s*t/i.components*i.byteLength;case Ai:return s*t*2/i.components*i.byteLength;case _l:return s*t*2/i.components*i.byteLength;case Id:return s*t*3/i.components*i.byteLength;case kn:return s*t*4/i.components*i.byteLength;case xl:return s*t*4/i.components*i.byteLength;case Br:case kr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case zr:case Gr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case yo:case bo:return Math.max(s,16)*Math.max(t,8)/4;case Mo:case So:return Math.max(s,8)*Math.max(t,8)/2;case Eo:case wo:case Ao:case Ro:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case To:case Kr:case Co:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Po:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Lo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Io:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Do:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case No:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Uo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Oo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Bo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ko:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case zo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Go:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ho:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Vo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Wo:case Xo:case qo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Yo:case $o:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Zr:case Ko:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yf(s){switch(s){case an:case Ad:return{byteLength:1,components:1};case Gs:case Rd:case Hn:return{byteLength:2,components:1};case pl:case ml:return{byteLength:2,components:4};case Gn:case fl:case An:return{byteLength:4,components:1};case Cd:case Pd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ul}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ul);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function nh(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Sf(s){const t=new WeakMap;function e(l,c){const h=l.array,d=l.usage,u=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,d),l.onUploadCallback();let _;if(h instanceof Float32Array)_=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=s.HALF_FLOAT;else if(h instanceof Uint16Array)_=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=s.SHORT;else if(h instanceof Uint32Array)_=s.UNSIGNED_INT;else if(h instanceof Int32Array)_=s.INT;else if(h instanceof Int8Array)_=s.BYTE;else if(h instanceof Uint8Array)_=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){const d=c.array,u=c.updateRanges;if(s.bindBuffer(h,l),u.length===0)s.bufferSubData(h,0,d);else{u.sort(i);let f=0;for(let _=1;_<u.length;_++){const x=u[f],p=u[_];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++f,u[f]=p)}u.length=f+1;for(let _=0,x=u.length;_<x;_++){const p=u[_];s.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var bf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ef=`#ifdef USE_ALPHAHASH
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
#endif`,wf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Af=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cf=`#ifdef USE_AOMAP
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
#endif`,Pf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lf=`#ifdef USE_BATCHING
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
#endif`,If=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Df=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Uf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ff=`#ifdef USE_IRIDESCENCE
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
#endif`,Of=`#ifdef USE_BUMPMAP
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
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Vf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qf=`#define PI 3.141592653589793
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
} // validated`,Yf=`vec3 transformedNormal = objectNormal;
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
#endif`,$f=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qf="gl_FragColor = linearToOutputTexel( gl_FragColor );",jf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tp=`#ifdef USE_ENVMAP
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
#endif`,ep=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,np=`#ifdef USE_ENVMAP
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
#endif`,ip=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sp=`#ifdef USE_ENVMAP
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
#endif`,rp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ap=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,op=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cp=`#ifdef USE_GRADIENTMAP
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
}`,dp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,pp=`#ifdef USE_ANISOTROPY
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
#endif`,mp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_p=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vp=`PhysicalMaterial material;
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
#endif`,Mp=`uniform sampler2D dfgLUT;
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
}`,yp=`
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
#endif`,Sp=`#if defined( RE_IndirectDiffuse )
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
#endif`,bp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ep=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,wp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ap=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ip=`#if defined( USE_POINTS_UV )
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
#endif`,Dp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Np=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Up=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Op=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bp=`#ifdef USE_MORPHTARGETS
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
#endif`,kp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xp=`#ifdef USE_NORMALMAP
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
#endif`,qp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$p=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,em=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,im=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,am=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,om=`float getShadowMask() {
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
}`,lm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cm=`#ifdef USE_SKINNING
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
#endif`,dm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hm=`#ifdef USE_SKINNING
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
#endif`,um=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gm=`#ifdef USE_TRANSMISSION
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
#endif`,_m=`#ifdef USE_TRANSMISSION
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
#endif`,xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ym=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Sm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bm=`uniform sampler2D t2D;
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
}`,Em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wm=`uniform float backgroundBlurriness;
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
}`,Tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Am=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rm=`#include <common>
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
}`,Cm=`#if DEPTH_PACKING == 3200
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
}`,Pm=`#define DISTANCE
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
}`,Lm=`#define DISTANCE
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
}`,Im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nm=`uniform float scale;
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
}`,Um=`uniform vec3 diffuse;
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
}`,Fm=`#include <common>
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
}`,Om=`uniform vec3 diffuse;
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
}`,Bm=`#define LAMBERT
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
}`,km=`#define LAMBERT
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
}`,zm=`#define MATCAP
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
}`,Gm=`#define MATCAP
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
}`,Hm=`#define NORMAL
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
}`,Vm=`#define NORMAL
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
}`,Wm=`#define PHONG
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
}`,Xm=`#define PHONG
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
}`,qm=`#define STANDARD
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
}`,Ym=`#define STANDARD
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
}`,$m=`#define TOON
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
}`,Km=`#define TOON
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
}`,Zm=`uniform float size;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,Qm=`#include <common>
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
}`,jm=`uniform vec3 color;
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
}`,t0=`uniform float rotation;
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
}`,e0=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:bf,alphahash_pars_fragment:Ef,alphamap_fragment:wf,alphamap_pars_fragment:Tf,alphatest_fragment:Af,alphatest_pars_fragment:Rf,aomap_fragment:Cf,aomap_pars_fragment:Pf,batching_pars_vertex:Lf,batching_vertex:If,begin_vertex:Df,beginnormal_vertex:Nf,bsdfs:Uf,iridescence_fragment:Ff,bumpmap_pars_fragment:Of,clipping_planes_fragment:Bf,clipping_planes_pars_fragment:kf,clipping_planes_pars_vertex:zf,clipping_planes_vertex:Gf,color_fragment:Hf,color_pars_fragment:Vf,color_pars_vertex:Wf,color_vertex:Xf,common:qf,defaultnormal_vertex:Yf,displacementmap_pars_vertex:$f,displacementmap_vertex:Kf,emissivemap_fragment:Zf,emissivemap_pars_fragment:Jf,colorspace_fragment:Qf,colorspace_pars_fragment:jf,envmap_fragment:tp,envmap_common_pars_fragment:ep,envmap_pars_fragment:np,envmap_pars_vertex:ip,envmap_physical_pars_fragment:pp,envmap_vertex:sp,fog_vertex:rp,fog_pars_vertex:ap,fog_fragment:op,fog_pars_fragment:lp,gradientmap_pars_fragment:cp,lightmap_pars_fragment:dp,lights_lambert_fragment:hp,lights_lambert_pars_fragment:up,lights_pars_begin:fp,lights_toon_fragment:mp,lights_toon_pars_fragment:gp,lights_phong_fragment:_p,lights_phong_pars_fragment:xp,lights_physical_fragment:vp,lights_physical_pars_fragment:Mp,lights_fragment_begin:yp,lights_fragment_maps:Sp,lights_fragment_end:bp,lightprobes_pars_fragment:Ep,logdepthbuf_fragment:wp,logdepthbuf_pars_fragment:Tp,logdepthbuf_pars_vertex:Ap,logdepthbuf_vertex:Rp,map_fragment:Cp,map_pars_fragment:Pp,map_particle_fragment:Lp,map_particle_pars_fragment:Ip,metalnessmap_fragment:Dp,metalnessmap_pars_fragment:Np,morphinstance_vertex:Up,morphcolor_vertex:Fp,morphnormal_vertex:Op,morphtarget_pars_vertex:Bp,morphtarget_vertex:kp,normal_fragment_begin:zp,normal_fragment_maps:Gp,normal_pars_fragment:Hp,normal_pars_vertex:Vp,normal_vertex:Wp,normalmap_pars_fragment:Xp,clearcoat_normal_fragment_begin:qp,clearcoat_normal_fragment_maps:Yp,clearcoat_pars_fragment:$p,iridescence_pars_fragment:Kp,opaque_fragment:Zp,packing:Jp,premultiplied_alpha_fragment:Qp,project_vertex:jp,dithering_fragment:tm,dithering_pars_fragment:em,roughnessmap_fragment:nm,roughnessmap_pars_fragment:im,shadowmap_pars_fragment:sm,shadowmap_pars_vertex:rm,shadowmap_vertex:am,shadowmask_pars_fragment:om,skinbase_vertex:lm,skinning_pars_vertex:cm,skinning_vertex:dm,skinnormal_vertex:hm,specularmap_fragment:um,specularmap_pars_fragment:fm,tonemapping_fragment:pm,tonemapping_pars_fragment:mm,transmission_fragment:gm,transmission_pars_fragment:_m,uv_pars_fragment:xm,uv_pars_vertex:vm,uv_vertex:Mm,worldpos_vertex:ym,background_vert:Sm,background_frag:bm,backgroundCube_vert:Em,backgroundCube_frag:wm,cube_vert:Tm,cube_frag:Am,depth_vert:Rm,depth_frag:Cm,distance_vert:Pm,distance_frag:Lm,equirect_vert:Im,equirect_frag:Dm,linedashed_vert:Nm,linedashed_frag:Um,meshbasic_vert:Fm,meshbasic_frag:Om,meshlambert_vert:Bm,meshlambert_frag:km,meshmatcap_vert:zm,meshmatcap_frag:Gm,meshnormal_vert:Hm,meshnormal_frag:Vm,meshphong_vert:Wm,meshphong_frag:Xm,meshphysical_vert:qm,meshphysical_frag:Ym,meshtoon_vert:$m,meshtoon_frag:Km,points_vert:Zm,points_frag:Jm,shadow_vert:Qm,shadow_frag:jm,sprite_vert:t0,sprite_frag:e0};class Cl extends zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new $d(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ni(5,5,5),r=new Ci({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:is});r.uniforms.tEquirect.value=e;const a=new ce(i,r),o=e.minFilter;return e.minFilter===as&&(e.minFilter=$e),new Rl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}class ih{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Rl(1,10,null),this._boxMesh=new ce(new ni(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ui||t.mapping===Ti?(this._cubemapMaterial===null&&(this._cubemapMaterial=Oc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){const i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Oc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function sa(s,t,e){return new Cl(s,{minFilter:as,generateMipmaps:t,type:Hn,colorSpace:Jr,depthBuffer:e})}function gs(s,t,e){return new Ci({name:s,uniforms:t,vertexShader:$t.cube_vert,fragmentShader:e,side:en,blending:is,depthTest:!1,depthWrite:!1})}function Fc(s){return gs(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Oc(s){return gs(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const n0=256,Bc=256,i0=512;class s0{constructor(t){this._cubeMapGenerator=new ih(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){const i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Qo(6/r),16),n0),o=Math.min(2*a,Bc),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=sa(a,!1,!1),n.texture.minFilter=$e);const d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=r0());const u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,i=t.mapping===ui||t.mapping===Ti?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Qo(i),Bc),i0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=sa(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function r0(){return gs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const gt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},Fn={basic:{uniforms:Qe([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Qe([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Qe([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Qe([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Qe([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new qt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Qe([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Qe([gt.points,gt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Qe([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Qe([gt.common,gt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Qe([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Qe([gt.sprite,gt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distance:{uniforms:Qe([gt.common,gt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distance_vert,fragmentShader:$t.distance_frag},shadow:{uniforms:Qe([gt.lights,gt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Fn.physical={uniforms:Qe([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};const Pr={r:0,b:0,g:0},a0=new ue,sh=new Vt;sh.set(-1,0,0,0,1,0,0,0,1);function o0(s,t,e,n,i,r){const a=new qt(0);let o=i===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,_=null;function x(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){const m=b.mapping;(m===ui||m===Ti||m===Fr||m===Or)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(A):b=t.get(b)}return b}function p(A){const b=A.background;let m=f.get(A);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(A,m));const S=A.backgroundBlurriness;if(m.texture!==b||m.version!==b.pmremVersion||m.blurriness!==S){const C=b.image;if(!(C&&(b.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;_===null&&(_=new s0(s)),m.renderTarget=_.fromTexture(b,S,m.renderTarget),m.texture!==b&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),b.addEventListener("dispose",m.onTextureDispose),m.texture=b),m.version=b.pmremVersion,m.blurriness=S}return m.renderTarget.texture}function g(A){let b=!1;const m=x(A);m===null?w(a,o):m&&m.isColor&&(w(m,1),b=!0);const S=s.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(A,b){const m=x(b);m&&m.isCubeTexture?(c===void 0&&(c=new ce(new ni(1,1,1),new Ci({name:"BackgroundCubeMaterial",uniforms:ds(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(a0.makeRotationFromEuler(b.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(sh),c.material.toneMapped=te.getTransfer(m.colorSpace)!==le,(h!==m||d!==m.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=m,d=m.version,u=s.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new ce(new cs(2,2),new Ci({name:"BackgroundMaterial",uniforms:ds(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=te.getTransfer(m.colorSpace)!==le,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||d!==m.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=m,d=m.version,u=s.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function w(A,b){A.getRGB(Pr,Jd(s)),e.buffers.color.setClear(Pr.r,Pr.g,Pr.b,b,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(A,b=1){a.set(A),o=b,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,w(a,o)},render:g,addToRenderList:v,dispose:E}}function l0(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let r=i,a=!1;function o(I,O,D,H,V){let Q=!1;const z=d(I,H,D,O);r!==z&&(r=z,c(r.object)),Q=f(I,H,D,V),Q&&_(I,H,D,V),V!==null&&t.update(V,s.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,E(I,O,D,H),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return s.createVertexArray()}function c(I){return s.bindVertexArray(I)}function h(I){return s.deleteVertexArray(I)}function d(I,O,D,H){const V=H.wireframe===!0;let Q=n[O.id];Q===void 0&&(Q={},n[O.id]=Q);const z=I.isInstancedMesh===!0?I.id:0;let j=Q[z];j===void 0&&(j={},Q[z]=j);let q=j[D.id];q===void 0&&(q={},j[D.id]=q);let tt=q[V];return tt===void 0&&(tt=u(l()),q[V]=tt),tt}function u(I){const O=[],D=[],H=[];for(let V=0;V<e;V++)O[V]=0,D[V]=0,H[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:D,attributeDivisors:H,object:I,attributes:{},index:null}}function f(I,O,D,H){const V=r.attributes,Q=O.attributes;let z=0;const j=D.getAttributes();for(const q in j)if(j[q].location>=0){const Mt=V[q];let yt=Q[q];if(yt===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(yt=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(yt=I.instanceColor)),Mt===void 0||Mt.attribute!==yt||yt&&Mt.data!==yt.data)return!0;z++}return r.attributesNum!==z||r.index!==H}function _(I,O,D,H){const V={},Q=O.attributes;let z=0;const j=D.getAttributes();for(const q in j)if(j[q].location>=0){let Mt=Q[q];Mt===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(Mt=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(Mt=I.instanceColor));const yt={};yt.attribute=Mt,Mt&&Mt.data&&(yt.data=Mt.data),V[q]=yt,z++}r.attributes=V,r.attributesNum=z,r.index=H}function x(){const I=r.newAttributes;for(let O=0,D=I.length;O<D;O++)I[O]=0}function p(I){g(I,0)}function g(I,O){const D=r.newAttributes,H=r.enabledAttributes,V=r.attributeDivisors;D[I]=1,H[I]===0&&(s.enableVertexAttribArray(I),H[I]=1),V[I]!==O&&(s.vertexAttribDivisor(I,O),V[I]=O)}function v(){const I=r.newAttributes,O=r.enabledAttributes;for(let D=0,H=O.length;D<H;D++)O[D]!==I[D]&&(s.disableVertexAttribArray(D),O[D]=0)}function w(I,O,D,H,V,Q,z){z===!0?s.vertexAttribIPointer(I,O,D,V,Q):s.vertexAttribPointer(I,O,D,H,V,Q)}function E(I,O,D,H){x();const V=H.attributes,Q=D.getAttributes(),z=O.defaultAttributeValues;for(const j in Q){const q=Q[j];if(q.location>=0){let tt=V[j];if(tt===void 0&&(j==="instanceMatrix"&&I.instanceMatrix&&(tt=I.instanceMatrix),j==="instanceColor"&&I.instanceColor&&(tt=I.instanceColor)),tt!==void 0){const Mt=tt.normalized,yt=tt.itemSize,Zt=t.get(tt);if(Zt===void 0)continue;const Z=Zt.buffer,_t=Zt.type,bt=Zt.bytesPerElement,Nt=_t===s.INT||_t===s.UNSIGNED_INT||tt.gpuType===fl;if(tt.isInterleavedBufferAttribute){const xt=tt.data,Ht=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,Re=tt.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Ft=0;Ft<q.locationSize;Ft++)g(q.location+Ft,xt.meshPerAttribute);I.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Ft=0;Ft<q.locationSize;Ft++)p(q.location+Ft);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let Ft=0;Ft<q.locationSize;Ft++)w(q.location+Ft,yt/q.locationSize,_t,Mt,Ht*bt,(Re+yt/q.locationSize*Ft)*bt,Nt)}else{if(tt.isInstancedBufferAttribute){for(let xt=0;xt<q.locationSize;xt++)g(q.location+xt,tt.meshPerAttribute);I.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let xt=0;xt<q.locationSize;xt++)p(q.location+xt);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let xt=0;xt<q.locationSize;xt++)w(q.location+xt,yt/q.locationSize,_t,Mt,yt*bt,yt/q.locationSize*xt*bt,Nt)}}else if(z!==void 0){const Mt=z[j];if(Mt!==void 0)switch(Mt.length){case 2:s.vertexAttrib2fv(q.location,Mt);break;case 3:s.vertexAttrib3fv(q.location,Mt);break;case 4:s.vertexAttrib4fv(q.location,Mt);break;default:s.vertexAttrib1fv(q.location,Mt)}}}}v()}function A(){C();for(const I in n){const O=n[I];for(const D in O){const H=O[D];for(const V in H){const Q=H[V];for(const z in Q)h(Q[z].object),delete Q[z];delete H[V]}}delete n[I]}}function b(I){if(n[I.id]===void 0)return;const O=n[I.id];for(const D in O){const H=O[D];for(const V in H){const Q=H[V];for(const z in Q)h(Q[z].object),delete Q[z];delete H[V]}}delete n[I.id]}function m(I){for(const O in n){const D=n[O];for(const H in D){const V=D[H];if(V[I.id]===void 0)continue;const Q=V[I.id];for(const z in Q)h(Q[z].object),delete Q[z];delete V[I.id]}}}function S(I){for(const O in n){const D=n[O],H=I.isInstancedMesh===!0?I.id:0,V=D[H];if(V!==void 0){for(const Q in V){const z=V[Q];for(const j in z)h(z[j].object),delete z[j];delete V[Q]}delete D[H],Object.keys(D).length===0&&delete n[O]}}}function C(){R(),a=!0,r!==i&&(r=i,c(r.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:m,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function c0(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function d0(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const m=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(m){return!(m!==kn&&n.convert(m)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){const S=m===Hn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==an&&m!==An&&!S&&n.convert(m)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),E=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:E,maxSamples:A,samples:b}}function h0(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new Kn,o=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const _=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,g=s.get(d);if(!i||_===null||_.length===0||r&&!p)r?h(null):c();else{const v=r?0:n,w=v*4;let E=g.clippingState||null;l.value=E,E=h(_,u,w,f);for(let A=0;A!==w;++A)E[A]=e[A];g.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,_){const x=d!==null?d.length:0;let p=null;if(x!==0){if(p=l.value,_!==!0||p===null){const g=f+x*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let w=0,E=f;w!==x;++w,E+=4)a.copy(d[w]).applyMatrix4(v,o),a.normal.toArray(p,E),p[E+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}const kc=256,u0=3,f0=20,rh=256,ah=16,p0=3,m0=new N,g0=new qt;class ra{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ih(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){const{size:a=256,position:o=m0}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,_=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(g0));const p=new Rl(n,i,h);return p.position.copy(o),p.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=_,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(kc,Qo(t))}_fromTexture(t,e){t.mapping===ui||t.mapping===Ti?this._setSize(t.image.length===0?kc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=sa(t,!1,!1),n=Math.log2(t)-u0;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=sa(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_0(),this._integrationMaterial=x0());const e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ah);for(let a=0;a<=n;a++){const o=ra.lodToRoughness(a,n);if(a>n-p0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(rh*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=v0());const n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}}function _0(){return gs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rh}u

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
	`)}function x0(){return gs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ah}},`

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
	`)}function v0(){return gs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${f0}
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
	`)}function M0(s){let t=new WeakMap,e=new WeakMap,n=null;function i(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){const f=u.mapping;if(f===Fr||f===Or)if(t.has(u)){const _=t.get(u).texture;return o(_,u.mapping)}else{const _=u.image;if(_&&_.height>0){const x=new Cl(_.height);return x.fromEquirectangularTexture(s,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const f=u.mapping,_=f===Fr||f===Or,x=f===ui||f===Ti;if(_||x){let p=e.get(u);const g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new ra(s)),p=_?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{const v=u.image;return _&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new ra(s)),p=_?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===Fr?u.mapping=ui:f===Or&&(u.mapping=Ti),u}function l(u){let f=0;const _=6;for(let x=0;x<_;x++)u[x]!==void 0&&f++;return f===_}function c(u){const f=u.target;f.removeEventListener("dispose",c);const _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function h(u){const f=u.target;f.removeEventListener("dispose",h);const _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function y0(s){const t={};function e(n){if(t[n]!==void 0)return t[n];const i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Cn("WebGLRenderer: "+n+" extension not supported."),i}}}function S0(s,t,e,n){const i={},r=new WeakMap,a=new FinalizationRegistry(_=>delete i[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(const p in _.attributes)t.remove(_.attributes[p]);_.removeEventListener("dispose",o),delete i[_.id],a.unregister(_);const x=r.get(_);x&&(t.remove(x),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(_){const x=_.attributes;for(const p in x)t.update(x[p],s.ARRAY_BUFFER)}function d(_){const x=_.index,p=_.attributes.position;let g=0;if(p===void 0)return;const v=x!==null?x.count:p.count-1,w=p.count>=65535?Xd:Wd,E=new w(Math.ceil(v/3)*6,1),A=E.array;if(x!==null){const m=x.array;g=x.version;for(let S=0,C=0;S<v;S+=3){const R=m[S+0],I=m[S+1],O=m[S+2];A[C++]=R,A[C++]=I,A[C++]=I,A[C++]=O,A[C++]=O,A[C++]=R}}else{g=p.version;for(let m=0,S=0;m<v;m+=3){const C=m+0,R=m+1,I=m+2;A[S++]=C,A[S++]=R,A[S++]=R,A[S++]=I,A[S++]=I,A[S++]=C}}E.version=g;const b=r.get(_);b&&t.remove(b),r.set(_,E)}function u(_){const x=r.get(_);if(x){const p=_.index;p!==null&&x.version<p.version&&d(_)}else d(_);return r.get(_)}function f(){for(const _ in i){const x=i[_].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function b0(s,t,e){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){s.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(s.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let x=0;for(let p=0;p<f;p++)x+=u[p];e.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function E0(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:ie("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function w0(s,t,e){const n=new WeakMap,i=new ye;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let R=function(){S.dispose(),n.delete(o),o.removeEventListener("dispose",R)};var f=R;u!==void 0&&u.texture.dispose();const _=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let E=0;_===!0&&(E=1),x===!0&&(E=2),p===!0&&(E=3);let A=o.attributes.position.count*E,b=1;A>t.maxTextureSize&&(b=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const m=new Float32Array(A*b*4*d),S=new Gd(m,A,b,d);S.type=An,S.needsUpdate=!0;const C=E*4;for(let I=0;I<d;I++){const O=g[I],D=v[I],H=w[I],V=A*b*4*I;for(let Q=0;Q<O.count;Q++){const z=Q*C;_===!0&&(i.fromBufferAttribute(O,Q),m[V+z+0]=i.x,m[V+z+1]=i.y,m[V+z+2]=i.z,m[V+z+3]=0),x===!0&&(i.fromBufferAttribute(D,Q),m[V+z+4]=i.x,m[V+z+5]=i.y,m[V+z+6]=i.z,m[V+z+7]=0),p===!0&&(i.fromBufferAttribute(H,Q),m[V+z+8]=i.x,m[V+z+9]=i.y,m[V+z+10]=i.z,m[V+z+11]=H.itemSize===4?i.w:1)}}u={count:d,texture:S,size:new Ut(A,b)},n.set(o,u),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let _=0;for(let p=0;p<c.length;p++)_+=c[p];const x=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(s,"morphTargetBaseInfluence",x),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function T0(s,t,e,n,i){let r=new WeakMap;function a(c){const h=i.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}const A0={[Md]:"LINEAR_TONE_MAPPING",[yd]:"REINHARD_TONE_MAPPING",[Sd]:"CINEON_TONE_MAPPING",[fa]:"ACES_FILMIC_TONE_MAPPING",[Ed]:"AGX_TONE_MAPPING",[wd]:"NEUTRAL_TONE_MAPPING",[bd]:"CUSTOM_TONE_MAPPING"};function R0(s,t,e,n,i,r){const a=new zn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Fe;h.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ee([0,2,0,0,2,0],2));const d=new pf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ce(h,d),f=new Al(-1,1,1,-1,0,1);let _=null,x=null,p=!1,g,v=null,w=[],E=!1,A=performance.now();this.setSize=function(b,m){a.setSize(b,m),o!==null&&o.setSize(b,m),l!==null&&l.setSize(b,m);for(let S=0;S<w.length;S++){const C=w[S];C.setSize&&C.setSize(b,m)}},this.setEffects=function(b){w=b,E=w.length>0&&w[0].isRenderPass===!0;const m=a.width,S=a.height;w.length>0&&o===null&&(o=new zn(m,S,{type:Hn,depthBuffer:!1,stencilBuffer:!1}),l=new zn(m,S,{type:Hn,depthBuffer:!1,stencilBuffer:!1}));const C=i===!0&&w.some(R=>R.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new ls(m,S),r===!0&&(c.format=Jn,c.type=os)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let R=0;R<w.length;R++){const I=w[R];I.setSize&&I.setSize(m,S),C&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(b,m){if(p||b.toneMapping===jn&&w.length===0)return!1;if(v=m,m!==null){const S=m.width,C=m.height;(a.width!==S||a.height!==C)&&this.setSize(S,C)}return E===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=jn,!0},this.hasRenderPass=function(){return E},this.end=function(b){b.toneMapping=g,p=!0;const m=performance.now(),S=(m-A)/1e3;A=m;let C=a,R=o;for(let I=0;I<w.length;I++){const O=w[I];O.enabled!==!1&&(O.render(b,R,C,S),O.needsSwap!==!1&&(C=R,R=R===o?l:o))}if(_!==b.outputColorSpace||x!==b.toneMapping){_=b.outputColorSpace,x=b.toneMapping,d.defines={},te.getTransfer(_)===le&&(d.defines.SRGB_TRANSFER="");const I=A0[x];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,b.setRenderTarget(v),b.render(u,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}const oh=new Ke,lh=new ls(1,1),ch=new Kd(1),dh=new Gd,hh=new Hu,uh=new $d,zc=[],Gc=[],Hc=new Float32Array(16),Vc=new Float32Array(9),Wc=new Float32Array(4);function _s(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=zc[i];if(r===void 0&&(r=new Float32Array(i),zc[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Oe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Be(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function ga(s,t){let e=Gc[t];e===void 0&&(e=new Int32Array(t),Gc[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function C0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function P0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;s.uniform2fv(this.addr,t),Be(e,t)}}function L0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;s.uniform3fv(this.addr,t),Be(e,t)}}function I0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;s.uniform4fv(this.addr,t),Be(e,t)}}function D0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;Wc.set(n),s.uniformMatrix2fv(this.addr,!1,Wc),Be(e,n)}}function N0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;Vc.set(n),s.uniformMatrix3fv(this.addr,!1,Vc),Be(e,n)}}function U0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;Hc.set(n),s.uniformMatrix4fv(this.addr,!1,Hc),Be(e,n)}}function F0(s,t){const e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function O0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;s.uniform2iv(this.addr,t),Be(e,t)}}function B0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;s.uniform3iv(this.addr,t),Be(e,t)}}function k0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;s.uniform4iv(this.addr,t),Be(e,t)}}function z0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function G0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;s.uniform2uiv(this.addr,t),Be(e,t)}}function H0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;s.uniform3uiv(this.addr,t),Be(e,t)}}function V0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;s.uniform4uiv(this.addr,t),Be(e,t)}}function _a(s){return s.version===0&&(s.compareFunction=Fd,s.needsUpdate=!0),s}function W0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=_a(lh):r=oh,e.setTexture2D(t||r,i)}function X0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||hh,i)}function q0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=_a(ch):r=uh,e.setTextureCube(t||r,i)}function Y0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||dh,i)}function $0(s){switch(s){case 5126:return C0;case 35664:return P0;case 35665:return L0;case 35666:return I0;case 35674:return D0;case 35675:return N0;case 35676:return U0;case 5124:case 35670:return F0;case 35667:case 35671:return O0;case 35668:case 35672:return B0;case 35669:case 35673:return k0;case 5125:return z0;case 36294:return G0;case 36295:return H0;case 36296:return V0;case 35678:case 36198:case 36298:case 36306:case 35682:return W0;case 35679:case 36299:case 36307:return X0;case 35680:case 36300:case 36308:case 36293:return q0;case 36289:case 36303:case 36311:case 36292:return Y0}}function K0(s,t){s.uniform1fv(this.addr,t)}function Z0(s,t){const e=_s(t,this.size,2);s.uniform2fv(this.addr,e)}function J0(s,t){const e=_s(t,this.size,3);s.uniform3fv(this.addr,e)}function Q0(s,t){const e=_s(t,this.size,4);s.uniform4fv(this.addr,e)}function j0(s,t){const e=_s(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function tg(s,t){const e=_s(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function eg(s,t){const e=_s(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function ng(s,t){s.uniform1iv(this.addr,t)}function ig(s,t){s.uniform2iv(this.addr,t)}function sg(s,t){s.uniform3iv(this.addr,t)}function rg(s,t){s.uniform4iv(this.addr,t)}function ag(s,t){s.uniform1uiv(this.addr,t)}function og(s,t){s.uniform2uiv(this.addr,t)}function lg(s,t){s.uniform3uiv(this.addr,t)}function cg(s,t){s.uniform4uiv(this.addr,t)}function dg(s,t,e){const n=this.cache,i=t.length,r=ga(e,i);Oe(n,r)||(s.uniform1iv(this.addr,r),Be(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=_a(lh):a=oh;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function hg(s,t,e){const n=this.cache,i=t.length,r=ga(e,i);Oe(n,r)||(s.uniform1iv(this.addr,r),Be(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||hh,r[a])}function ug(s,t,e){const n=this.cache,i=t.length,r=ga(e,i);Oe(n,r)||(s.uniform1iv(this.addr,r),Be(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=_a(ch):a=uh;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function fg(s,t,e){const n=this.cache,i=t.length,r=ga(e,i);Oe(n,r)||(s.uniform1iv(this.addr,r),Be(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||dh,r[a])}function pg(s){switch(s){case 5126:return K0;case 35664:return Z0;case 35665:return J0;case 35666:return Q0;case 35674:return j0;case 35675:return tg;case 35676:return eg;case 5124:case 35670:return ng;case 35667:case 35671:return ig;case 35668:case 35672:return sg;case 35669:case 35673:return rg;case 5125:return ag;case 36294:return og;case 36295:return lg;case 36296:return cg;case 35678:case 36198:case 36298:case 36306:case 35682:return dg;case 35679:case 36299:case 36307:return hg;case 35680:case 36300:case 36308:case 36293:return ug;case 36289:case 36303:case 36311:case 36292:return fg}}class mg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$0(e.type)}}class gg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=pg(e.type)}}class _g{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const no=/(\w+)(\])?(\[|\.)?/g;function Xc(s,t){s.seq.push(t),s.map[t.id]=t}function xg(s,t,e){const n=s.name,i=n.length;for(no.lastIndex=0;;){const r=no.exec(n),a=no.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Xc(e,c===void 0?new mg(o,s,t):new gg(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new _g(o),Xc(e,d)),e=d}}}class Vr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);xg(o,l,this)}const i=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function qc(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const vg=37297;let Mg=0;function yg(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Yc=new Vt;function Sg(s){te._getMatrix(Yc,te.workingColorSpace,s);const t=`mat3( ${Yc.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(s)){case Qr:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function $c(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+yg(s.getShaderSource(t),o)}else return r}function bg(s,t){const e=Sg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Eg={[Md]:"Linear",[yd]:"Reinhard",[Sd]:"Cineon",[fa]:"ACESFilmic",[Ed]:"AgX",[wd]:"Neutral",[bd]:"Custom"};function wg(s,t){const e=Eg[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Lr=new N;function Tg(){te.getLuminanceCoefficients(Lr);const s=Lr.x.toFixed(4),t=Lr.y.toFixed(4),e=Lr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ag(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Is).join(`
`)}function Rg(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Cg(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Is(s){return s!==""}function Kc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Zc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Pg=/^[ \t]*#include +<([\w\d./]+)>/gm;function il(s){return s.replace(Pg,Lg)}function Lg(s,t){const e=$t[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return il(e)}const Ig=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jc(s){return s.replace(Ig,Dg)}function Dg(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Qc(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}const Ng={[Fs]:"SHADOWMAP_TYPE_PCF",[Ls]:"SHADOWMAP_TYPE_VSM"};function Ug(s){return Ng[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Fg={[Ti]:"ENVMAP_MODE_REFRACTION"};function Og(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Fg[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Bg={[vd]:"ENVMAP_BLENDING_MULTIPLY",[yu]:"ENVMAP_BLENDING_MIX",[Su]:"ENVMAP_BLENDING_ADD"};function kg(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Bg[s.combine]||"ENVMAP_BLENDING_NONE"}function zg(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Ug(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Og(e),d=kg(e),u=Ag(e),f=Rg(r),_=i.createProgram();let x,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Is).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Is).join(`
`),p.length>0&&(p+=`
`)):(x=[Qc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Is).join(`
`),p=[Qc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==jn?"#define TONE_MAPPING":"",e.toneMapping!==jn?$t.tonemapping_pars_fragment:"",e.toneMapping!==jn?wg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,bg("linearToOutputTexel",e.outputColorSpace),Tg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Is).join(`
`)),a=il(a),a=Kc(a,e),a=Zc(a,e),o=il(o),o=Kc(o,e),o=Zc(o,e),a=Jc(a),o=Jc(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===tc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===tc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=g+x+a,w=g+p+o,E=qc(i,i.VERTEX_SHADER,v),A=qc(i,i.FRAGMENT_SHADER,w);i.attachShader(_,E),i.attachShader(_,A),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function b(R){if(s.debug.checkShaderErrors){const I=i.getProgramInfoLog(_)||"",O=i.getShaderInfoLog(E)||"",D=i.getShaderInfoLog(A)||"",H=I.trim(),V=O.trim(),Q=D.trim();let z=!0,j=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,E,A);else{const q=$c(i,E,"vertex"),tt=$c(i,A,"fragment");ie("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+H+`
`+q+`
`+tt)}else H!==""?zt("WebGLProgram: Program Info Log:",H):(V===""||Q==="")&&(j=!1);j&&(R.diagnostics={runnable:z,programLog:H,vertexShader:{log:V,prefix:x},fragmentShader:{log:Q,prefix:p}})}i.deleteShader(E),i.deleteShader(A),m=new Vr(i,_),S=Cg(i,_)}let m;this.getUniforms=function(){return m===void 0&&b(this),m};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(_,vg)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Mg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=A,this}let Gg=0;class Hg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Vg(t),e.set(t,n)),n}}class Vg{constructor(t){this.id=Gg++,this.code=t,this.usedTimes=0}}function Wg(s){return s===Ai||s===Kr||s===Zr}function Xg(s,t,e,n,i,r){const a=new Ml,o=new Hg,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return l.add(m),m===0?"uv":`uv${m}`}function _(m,S,C,R,I,O){const D=R.fog,H=I.geometry,V=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?R.environment:null,Q=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,z=t.get(m.envMap||V,Q),j=u[m.type];let q=n.precision;m.precision!==null&&(q=n.getMaxPrecision(m.precision),q!==m.precision&&zt("WebGLProgram.getParameters:",m.precision,"not supported, using",q,"instead."));const tt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Mt=tt!==void 0?tt.length:0;let yt=0;H.morphAttributes.position!==void 0&&(yt=1),H.morphAttributes.normal!==void 0&&(yt=2),H.morphAttributes.color!==void 0&&(yt=3);let Zt,Z,_t,bt;if(j){const mt=Fn[j];Zt=mt.vertexShader,Z=mt.fragmentShader}else{Zt=m.vertexShader,Z=m.fragmentShader;const mt=o.getVertexShaderStage(m),Yt=o.getFragmentShaderStage(m);o.update(m,mt,Yt),_t=mt.id,bt=Yt.id}const Nt=s.getRenderTarget(),xt=s.state.buffers.depth.getReversed(),Ht=I.isInstancedMesh===!0,Re=I.isBatchedMesh===!0,Ft=!!m.map,oe=!!m.matcap,me=!!z,Qt=me&&z.isPMREMTexture===!0,Ge=!!m.aoMap,Se=!!m.lightMap,ln=!!m.bumpMap&&m.wireframe===!1,ge=!!m.normalMap,xn=!!m.displacementMap,He=!!m.emissiveMap,nn=!!m.metalnessMap,cn=!!m.roughnessMap,dn=m.anisotropy>0,U=m.clearcoat>0,hn=m.diffuseRoughness>0,_e=m.dispersion>0,xe=m.retroreflectivity>0,ct=m.iridescence>0,Ie=m.sheen>0,Ot=m.transmission>0,Gt=dn&&!!m.anisotropyMap,T=U&&!!m.clearcoatMap,M=U&&!!m.clearcoatNormalMap,B=U&&!!m.clearcoatRoughnessMap,et=hn&&!!m.diffuseRoughnessMap,J=ct&&!!m.iridescenceMap,ot=ct&&!!m.iridescenceThicknessMap,dt=Ie&&!!m.sheenColorMap,$=Ie&&!!m.sheenRoughnessMap,K=!!m.specularMap,lt=!!m.specularColorMap,St=!!m.specularIntensityMap,P=Ot&&!!m.transmissionMap,Y=Ot&&!!m.thicknessMap,nt=!!m.gradientMap,rt=!!m.alphaMap,ft=m.alphaTest>0,pt=!!m.alphaHash,Bt=!!m.extensions;let it=jn;m.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(it=s.toneMapping);const Xt=Qt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Rt={shaderID:j,shaderType:m.type,shaderName:m.name,vertexShader:Zt,fragmentShader:Z,defines:m.defines,customVertexShaderID:_t,customFragmentShaderID:bt,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:q,batching:Re,batchingColor:Re&&I._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&I.instanceColor!==null,instancingMorph:Ht&&I.morphTexture!==null,outputColorSpace:Nt===null?s.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:te.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Ft,matcap:oe,envMap:me,envMapMode:me&&z.mapping,envMapPMREM:Qt,envMapMaxLod:Qt?Xt.length-1:null,envMapSize:Qt?Xt[0].width:null,aoMap:Ge,lightMap:Se,bumpMap:ln,normalMap:ge,displacementMap:xn,emissiveMap:He,normalMapObjectSpace:ge&&m.normalMapType===wu,normalMapTangentSpace:ge&&m.normalMapType===Zo,packedNormalMap:ge&&m.normalMapType===Zo&&Wg(m.normalMap.format),metalnessMap:nn,roughnessMap:cn,anisotropy:dn,anisotropyMap:Gt,clearcoat:U,clearcoatMap:T,clearcoatNormalMap:M,clearcoatRoughnessMap:B,diffuseRoughness:hn,diffuseRoughnessMap:et,dispersion:_e,retroreflection:xe,iridescence:ct,iridescenceMap:J,iridescenceThicknessMap:ot,sheen:Ie,sheenColorMap:dt,sheenRoughnessMap:$,specularMap:K,specularColorMap:lt,specularIntensityMap:St,transmission:Ot,transmissionMap:P,thicknessMap:Y,gradientMap:nt,opaque:m.transparent===!1&&m.blending===Os&&m.alphaToCoverage===!1,alphaMap:rt,alphaTest:ft,alphaHash:pt,combine:m.combine,mapUv:Ft&&f(m.map.channel),aoMapUv:Ge&&f(m.aoMap.channel),lightMapUv:Se&&f(m.lightMap.channel),bumpMapUv:ln&&f(m.bumpMap.channel),normalMapUv:ge&&f(m.normalMap.channel),displacementMapUv:xn&&f(m.displacementMap.channel),emissiveMapUv:He&&f(m.emissiveMap.channel),metalnessMapUv:nn&&f(m.metalnessMap.channel),roughnessMapUv:cn&&f(m.roughnessMap.channel),anisotropyMapUv:Gt&&f(m.anisotropyMap.channel),clearcoatMapUv:T&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:J&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(m.sheenRoughnessMap.channel),specularMapUv:K&&f(m.specularMap.channel),specularColorMapUv:lt&&f(m.specularColorMap.channel),specularIntensityMapUv:St&&f(m.specularIntensityMap.channel),transmissionMapUv:P&&f(m.transmissionMap.channel),thicknessMapUv:Y&&f(m.thicknessMap.channel),alphaMapUv:rt&&f(m.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(ge||dn),vertexNormals:!!H.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!H.attributes.uv&&(Ft||rt),fog:!!D,useFog:m.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||H.attributes.normal===void 0&&ge===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:xt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:yt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(mt=>mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:it,decodeVideoTexture:Ft&&m.map.isVideoTexture===!0&&te.getTransfer(m.map.colorSpace)===le,decodeVideoTextureEmissive:He&&m.emissiveMap.isVideoTexture===!0&&te.getTransfer(m.emissiveMap.colorSpace)===le,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Ne,flipSided:m.side===en,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Bt&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&m.extensions.multiDraw===!0||Re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Rt.vertexUv1s=l.has(1),Rt.vertexUv2s=l.has(2),Rt.vertexUv3s=l.has(3),l.clear(),Rt}function x(m){const S=[];if(m.shaderID?S.push(m.shaderID):(S.push(m.customVertexShaderID),S.push(m.customFragmentShaderID)),m.defines!==void 0)for(const C in m.defines)S.push(C),S.push(m.defines[C]);return m.isRawShaderMaterial===!1&&(p(S,m),g(S,m)),S.push(m.customProgramCacheKey),S.join()}function p(m,S){m.push(S.precision),m.push(S.outputColorSpace),m.push(S.envMapMode),m.push(S.envMapPMREM),m.push(S.envMapMaxLod),m.push(S.envMapSize),m.push(S.mapUv),m.push(S.alphaMapUv),m.push(S.lightMapUv),m.push(S.aoMapUv),m.push(S.bumpMapUv),m.push(S.normalMapUv),m.push(S.displacementMapUv),m.push(S.emissiveMapUv),m.push(S.metalnessMapUv),m.push(S.roughnessMapUv),m.push(S.anisotropyMapUv),m.push(S.clearcoatMapUv),m.push(S.clearcoatNormalMapUv),m.push(S.clearcoatRoughnessMapUv),m.push(S.diffuseRoughnessMapUv),m.push(S.iridescenceMapUv),m.push(S.iridescenceThicknessMapUv),m.push(S.sheenColorMapUv),m.push(S.sheenRoughnessMapUv),m.push(S.specularMapUv),m.push(S.specularColorMapUv),m.push(S.specularIntensityMapUv),m.push(S.transmissionMapUv),m.push(S.thicknessMapUv),m.push(S.combine),m.push(S.fogExp2),m.push(S.sizeAttenuation),m.push(S.morphTargetsCount),m.push(S.numSunLights),m.push(S.numDirLights),m.push(S.numPointLights),m.push(S.numSpotLights),m.push(S.numSpotLightMaps),m.push(S.numHemiLights),m.push(S.numRectAreaLights),m.push(S.numSunLightShadows),m.push(S.numDirLightShadows),m.push(S.numPointLightShadows),m.push(S.numSpotLightShadows),m.push(S.numSpotLightShadowsWithMaps),m.push(S.numLightProbeGrids),m.push(S.shadowMapType),m.push(S.toneMapping),m.push(S.numClippingPlanes),m.push(S.numClipIntersection),m.push(S.depthPacking)}function g(m,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function v(m){const S=u[m.type];let C;if(S){const R=Fn[S];C=hf.clone(R.uniforms)}else C=m.uniforms;return C}function w(m,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new zg(s,S,m,i),c.push(C),h.set(S,C)),C}function E(m){if(--m.usedTimes===0){const S=c.indexOf(m);c[S]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function A(m){o.remove(m)}function b(){o.dispose()}return{getParameters:_,getProgramCacheKey:x,getUniforms:v,acquireProgram:w,releaseProgram:E,releaseShaderCache:A,programs:c,dispose:b}}function qg(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Yg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function jc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function td(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,_,x,p,g){let v=s[t];return v===void 0?(v={id:u.id,object:u,geometry:f,material:_,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:p,group:g},s[t]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=_,v.materialVariant=a(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=p,v.group=g),t++,v}function l(u,f,_,x,p,g,v){v.reversedDepth===!0&&(p=-p);const w=o(u,f,_,x,p,g);_.transmission>0?n.push(w):_.transparent===!0?i.push(w):e.push(w)}function c(u,f,_,x,p,g){const v=o(u,f,_,x,p,g);_.transmission>0?n.unshift(v):_.transparent===!0?i.unshift(v):e.unshift(v)}function h(u,f){e.length>1&&e.sort(u||Yg),n.length>1&&n.sort(f||jc),i.length>1&&i.sort(f||jc)}function d(){for(let u=t,f=s.length;u<f;u++){const _=s[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:h}}function $g(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new td,s.set(n,[a])):i>=r.length?(a=new td,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Kg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new qt};break;case"SpotLight":e={position:new N,direction:new N,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new N,halfWidth:new N,halfHeight:new N};break}return s[t.id]=e,e}}}function Zg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Jg=0;function Qg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function jg(s){const t=new Kg,e=Zg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new N,r=new ue,a=new ue;function o(c){let h=0,d=0,u=0,f=0,_=0,x=0,p=0,g=0,v=0,w=0,E=0,A=0,b=0,m=0,S=0,C=0;c.sort(Qg);for(let I=0,O=c.length;I<O;I++){const D=c[I],H=D.color,V=D.intensity,Q=D.distance;let z=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ai?z=D.shadow.map.texture:z=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=H.r*V,d+=H.g*V,u+=H.b*V;else if(D.isSunLight){const j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const q=D.shadow,tt=e.get(D);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[_]=tt,n.sunShadowMap[_]=z;const Mt=q.getViewportCount();for(let yt=0;yt<Mt;yt++)n.sunShadowMatrix[x+yt]=q.getMatrix(yt),n.sunShadowCascade[x+yt]=q._cascadeData[yt];x+=Mt,_++}n.sun[f]=j,f++}else if(D.isDirectionalLight){const j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const q=D.shadow,tt=e.get(D);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize=q.mapSize,n.directionalShadow[p]=tt,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=D.shadow.matrix,A++}n.directional[p]=j,p++}else if(D.isSpotLight){const j=t.get(D);j.position.setFromMatrixPosition(D.matrixWorld),j.color.copy(H).multiplyScalar(V),j.distance=Q,j.coneCos=Math.cos(D.angle),j.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),j.decay=D.decay,n.spot[v]=j;const q=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,q.updateMatrices(D),D.castShadow&&C++),n.spotLightMatrix[v]=q.matrix,D.castShadow){const tt=e.get(D);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize=q.mapSize,n.spotShadow[v]=tt,n.spotShadowMap[v]=z,m++}v++}else if(D.isRectAreaLight){const j=t.get(D);j.color.copy(H).multiplyScalar(V),j.halfWidth.set(D.width*.5,0,0),j.halfHeight.set(0,D.height*.5,0),n.rectArea[w]=j,w++}else if(D.isPointLight){const j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),j.distance=D.distance,j.decay=D.decay,D.castShadow){const q=D.shadow,tt=e.get(D);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize=q.mapSize,tt.shadowCameraNear=q.camera.near,tt.shadowCameraFar=q.camera.far,n.pointShadow[g]=tt,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=D.shadow.matrix,b++}n.point[g]=j,g++}else if(D.isHemisphereLight){const j=t.get(D);j.skyColor.copy(D.color).multiplyScalar(V),j.groundColor.copy(D.groundColor).multiplyScalar(V),n.hemi[E]=j,E++}}w>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const R=n.hash;(R.sunLength!==f||R.directionalLength!==p||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==w||R.hemiLength!==E||R.numSunShadows!==_||R.numDirectionalShadows!==A||R.numPointShadows!==b||R.numSpotShadows!==m||R.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=p,n.spot.length=v,n.rectArea.length=w,n.point.length=g,n.hemi.length=E,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,R.sunLength=f,R.directionalLength=p,R.pointLength=g,R.spotLength=v,R.rectAreaLength=w,R.hemiLength=E,R.numSunShadows=_,R.numDirectionalShadows=A,R.numPointShadows=b,R.numSpotShadows=m,R.numSpotMaps=S,n.version=Jg++)}function l(c,h){let d=0,u=0,f=0,_=0,x=0,p=0;const g=h.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){const E=c[v];if(E.isSunLight){const A=n.sun[d];A.direction.setFromMatrixPosition(E.matrixWorld),A.direction.transformDirection(g),d++}else if(E.isDirectionalLight){const A=n.directional[u];A.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(g),u++}else if(E.isSpotLight){const A=n.spot[_];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(g),_++}else if(E.isRectAreaLight){const A=n.rectArea[x];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(E.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(E.width*.5,0,0),A.halfHeight.set(0,E.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(E.isPointLight){const A=n.point[f];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(g),f++}else if(E.isHemisphereLight){const A=n.hemi[p];A.direction.setFromMatrixPosition(E.matrixWorld),A.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function ed(s){const t=new jg(s),e=[],n=[],i=[];function r(d){h.camera=d,e.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),i.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function t_(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new ed(s),t.set(i,[o])):r>=a.length?(o=new ed(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const e_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n_=`uniform sampler2D shadow_pass;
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
}`,i_=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],s_=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],nd=new ue,Cs=new N,io=new N;function r_(s,t,e){let n=new Vs;const i=new Ut,r=new Ut,a=new ye,o=new mf,l=new gf,c={},h=e.maxTextureSize,d={[wi]:en,[en]:wi,[Ne]:Ne},u=new Ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:e_,fragmentShader:n_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const _=new Fe;_.setAttribute("position",new ei(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ce(_,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fs;let g=this.type;this.render=function(b,m,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===nu&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fs);const C=s.getRenderTarget(),R=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),O=s.state;O.setBlending(is),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const D=g!==this.type;D&&m.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(V=>V.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,V=b.length;H<V;H++){const Q=b[H],z=Q.shadow;if(z===void 0){zt("WebGLShadowMap:",Q,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);const j=z.getFrameExtents();i.multiply(j),r.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/j.x),i.x=r.x*j.x,z.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/j.y),i.y=r.y*j.y,z.mapSize.y=r.y));const q=s.state.buffers.depth.getReversed();if(z.camera._reversedDepth=q,z.map===null||D===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Ls){if(Q.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new zn(i.x,i.y,{format:Ai,type:Hn,minFilter:$e,magFilter:$e,generateMipmaps:!1}),z.map.texture.name=Q.name+".shadowMap",z.map.depthTexture=new ls(i.x,i.y,An),z.map.depthTexture.name=Q.name+".shadowMapDepth",z.map.depthTexture.format=ii,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Te,z.map.depthTexture.magFilter=Te}else Q.isPointLight?(z.map=new Cl(i.x),z.map.depthTexture=new Kd(i.x,Gn)):(z.map=new zn(i.x,i.y),z.map.depthTexture=new ls(i.x,i.y,Gn)),z.map.depthTexture.name=Q.name+".shadowMap",z.map.depthTexture.format=ii,this.type===Fs?(z.map.depthTexture.compareFunction=q?Ud:Nd,z.map.depthTexture.minFilter=$e,z.map.depthTexture.magFilter=$e):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Te,z.map.depthTexture.magFilter=Te);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==i.x||z.map.height!==i.y)&&z.map.setSize(i.x,i.y);const tt=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();Q.isPointLight!==!0&&z.updateMatrices(Q,S);const Mt=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:S.layers;for(let yt=0;yt<tt;yt++){const Zt=z.getCamera(yt);if(Q.isPointLight){const Z=z.camera,_t=z.matrix,bt=Q.distance||Z.far;bt!==Z.far&&(Z.far=bt,Z.updateProjectionMatrix()),Cs.setFromMatrixPosition(Q.matrixWorld),Z.position.copy(Cs),io.copy(Z.position),io.add(i_[yt]),Z.up.copy(s_[yt]),Z.lookAt(io),Z.updateMatrixWorld(),_t.makeTranslation(-Cs.x,-Cs.y,-Cs.z),nd.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),z._frustum.setFromProjectionMatrix(nd,Z.coordinateSystem,Z.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)s.setRenderTarget(z.map,yt),s.clear();else{yt===0&&(s.setRenderTarget(z.map),s.clear());const Z=z.getViewport(yt);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),O.viewport(a)}n=z.getFrustum(yt),E(m,S,Zt,Q,Mt,this.type)}z.isPointLightShadow!==!0&&this.type===Ls&&v(z,S),z.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(C,R,I)};function v(b,m){const S=t.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new zn(i.x,i.y,{format:Ai,type:Hn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(m,null,S,u,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(m,null,S,f,x,null)}function w(b,m,S,C){let R=null;const I=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)R=I;else if(R=S.isPointLight===!0?l:o,s.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){const O=R.uuid,D=m.uuid;let H=c[O];H===void 0&&(H={},c[O]=H);let V=H[D];V===void 0&&(V=R.clone(),H[D]=V,m.addEventListener("dispose",A)),R=V}if(R.visible=m.visible,R.wireframe=m.wireframe,C===Ls?R.side=m.shadowSide!==null?m.shadowSide:m.side:R.side=m.shadowSide!==null?m.shadowSide:d[m.side],R.alphaMap=m.alphaMap,R.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,R.map=m.map,R.clipShadows=m.clipShadows,R.clippingPlanes=m.clippingPlanes,R.clipIntersection=m.clipIntersection,R.displacementMap=m.displacementMap,R.displacementScale=m.displacementScale,R.displacementBias=m.displacementBias,R.wireframeLinewidth=m.wireframeLinewidth,R.linewidth=m.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const O=s.properties.get(R);O.light=S}return R}function E(b,m,S,C,R,I){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===Ls)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);const H=t.update(b),V=b.material;if(Array.isArray(V)){const Q=H.groups;for(let z=0,j=Q.length;z<j;z++){const q=Q[z],tt=V[q.materialIndex];if(tt&&tt.visible){const Mt=w(b,tt,C,I);b.onBeforeShadow(s,b,m,S,H,Mt,q),s.renderBufferDirect(S,null,H,Mt,b,q),b.onAfterShadow(s,b,m,S,H,Mt,q)}}}else if(V.visible){const Q=w(b,V,C,I);b.onBeforeShadow(s,b,m,S,H,Q,null),s.renderBufferDirect(S,null,H,Q,b,null),b.onAfterShadow(s,b,m,S,H,Q,null)}}const D=b.children;for(let H=0,V=D.length;H<V;H++)E(D[H],m,S,C,R,I)}function A(b){b.target.removeEventListener("dispose",A);for(const S in c){const C=c[S],R=b.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function a_(s,t){function e(){let P=!1;const Y=new ye;let nt=null;const rt=new ye(0,0,0,0);return{setMask:function(ft){nt!==ft&&!P&&(s.colorMask(ft,ft,ft,ft),nt=ft)},setLocked:function(ft){P=ft},setClear:function(ft,pt,Bt,it,Xt){Xt===!0&&(ft*=it,pt*=it,Bt*=it),Y.set(ft,pt,Bt,it),rt.equals(Y)===!1&&(s.clearColor(ft,pt,Bt,it),rt.copy(Y))},reset:function(){P=!1,nt=null,rt.set(-1,0,0,0)}}}function n(){let P=!1,Y=!1,nt=null,rt=null,ft=null;return{setReversed:function(pt){if(Y!==pt){const Bt=t.get("EXT_clip_control");pt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),Y=pt;const it=ft;ft=null,this.setClear(it)}},getReversed:function(){return Y},setTest:function(pt){pt?xt(s.DEPTH_TEST):Ht(s.DEPTH_TEST)},setMask:function(pt){nt!==pt&&!P&&(s.depthMask(pt),nt=pt)},setFunc:function(pt){if(Y&&(pt=Uu[pt]),rt!==pt){switch(pt){case uo:s.depthFunc(s.NEVER);break;case fo:s.depthFunc(s.ALWAYS);break;case po:s.depthFunc(s.LESS);break;case ks:s.depthFunc(s.LEQUAL);break;case mo:s.depthFunc(s.EQUAL);break;case go:s.depthFunc(s.GEQUAL);break;case _o:s.depthFunc(s.GREATER);break;case xo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}rt=pt}},setLocked:function(pt){P=pt},setClear:function(pt){ft!==pt&&(ft=pt,Y&&(pt=1-pt),s.clearDepth(pt))},reset:function(){P=!1,nt=null,rt=null,ft=null,Y=!1}}}function i(){let P=!1,Y=null,nt=null,rt=null,ft=null,pt=null,Bt=null,it=null,Xt=null;return{setTest:function(Rt){P||(Rt?xt(s.STENCIL_TEST):Ht(s.STENCIL_TEST))},setMask:function(Rt){Y!==Rt&&!P&&(s.stencilMask(Rt),Y=Rt)},setFunc:function(Rt,mt,Yt){(nt!==Rt||rt!==mt||ft!==Yt)&&(s.stencilFunc(Rt,mt,Yt),nt=Rt,rt=mt,ft=Yt)},setOp:function(Rt,mt,Yt){(pt!==Rt||Bt!==mt||it!==Yt)&&(s.stencilOp(Rt,mt,Yt),pt=Rt,Bt=mt,it=Yt)},setLocked:function(Rt){P=Rt},setClear:function(Rt){Xt!==Rt&&(s.clearStencil(Rt),Xt=Rt)},reset:function(){P=!1,Y=null,nt=null,rt=null,ft=null,pt=null,Bt=null,it=null,Xt=null}}}const r=new e,a=new n,o=new i;let l={};const c=new WeakMap;let h={},d={},u={},f=new WeakMap,_=[],x=null,p=!1,g=null,v=null,w=null,E=null,A=null,b=null,m=null,S=new qt(0,0,0),C=0,R=!1,I=null,O=null,D=null,H=null,V=null;const Q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,j=0;const q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(q)[1]),z=j>=1):q.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),z=j>=2);let tt=null,Mt={};const yt=s.getParameter(s.SCISSOR_BOX),Zt=s.getParameter(s.VIEWPORT),Z=new ye().fromArray(yt),_t=new ye().fromArray(Zt);function bt(P,Y,nt,rt){const ft=new Uint8Array(4),pt=s.createTexture();s.bindTexture(P,pt),s.texParameteri(P,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(P,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Bt=0;Bt<nt;Bt++)P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY?s.texImage3D(Y,0,s.RGBA,1,1,rt,0,s.RGBA,s.UNSIGNED_BYTE,ft):s.texImage2D(Y+Bt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ft);return pt}const Nt={};Nt[s.TEXTURE_2D]=bt(s.TEXTURE_2D,s.TEXTURE_2D,1),Nt[s.TEXTURE_CUBE_MAP]=bt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[s.TEXTURE_2D_ARRAY]=bt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Nt[s.TEXTURE_3D]=bt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(s.DEPTH_TEST),a.setFunc(ks),ge(!1),xn(Kl),xt(s.CULL_FACE),Se(is);function xt(P){h[P]!==!0&&(s.enable(P),h[P]=!0)}function Ht(P){h[P]!==!1&&(s.disable(P),h[P]=!1)}function Re(P,Y){return P===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===Y&&u[s.READ_FRAMEBUFFER]===Y?!1:(s.bindFramebuffer(s.FRAMEBUFFER,Y),u[s.DRAW_FRAMEBUFFER]=Y,u[s.READ_FRAMEBUFFER]=Y,!0):u[P]===Y?!1:(s.bindFramebuffer(P,Y),u[P]=Y,!0)}function Ft(P){return P===s.FRAMEBUFFER&&(P=s.DRAW_FRAMEBUFFER),u[P]||null}function oe(P,Y){let nt=_,rt=!1;if(P){nt=f.get(Y),nt===void 0&&(nt=[],f.set(Y,nt));const ft=P.textures;if(nt.length!==ft.length||nt[0]!==s.COLOR_ATTACHMENT0){for(let pt=0,Bt=ft.length;pt<Bt;pt++)nt[pt]=s.COLOR_ATTACHMENT0+pt;nt.length=ft.length,rt=!0}}else nt[0]!==s.BACK&&(nt[0]=s.BACK,rt=!0);rt&&s.drawBuffers(nt)}function me(P){return x!==P?(s.useProgram(P),x=P,!0):!1}const Qt={[es]:s.FUNC_ADD,[su]:s.FUNC_SUBTRACT,[ru]:s.FUNC_REVERSE_SUBTRACT};Qt[au]=s.MIN,Qt[ou]=s.MAX;const Ge={[lu]:s.ZERO,[cu]:s.ONE,[du]:s.SRC_COLOR,[_d]:s.SRC_ALPHA,[gu]:s.SRC_ALPHA_SATURATE,[pu]:s.DST_COLOR,[uu]:s.DST_ALPHA,[hu]:s.ONE_MINUS_SRC_COLOR,[xd]:s.ONE_MINUS_SRC_ALPHA,[mu]:s.ONE_MINUS_DST_COLOR,[fu]:s.ONE_MINUS_DST_ALPHA,[_u]:s.CONSTANT_COLOR,[xu]:s.ONE_MINUS_CONSTANT_COLOR,[vu]:s.CONSTANT_ALPHA,[Mu]:s.ONE_MINUS_CONSTANT_ALPHA};function Se(P,Y,nt,rt,ft,pt,Bt,it,Xt,Rt){if(P===is){p===!0&&(Ht(s.BLEND),p=!1);return}if(p===!1&&(xt(s.BLEND),p=!0),P!==iu){if(P!==g||Rt!==R){if((v!==es||A!==es)&&(s.blendEquation(s.FUNC_ADD),v=es,A=es),Rt)switch(P){case Os:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Zl:s.blendFunc(s.ONE,s.ONE);break;case Jl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ql:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ie("WebGLState: Invalid blending: ",P);break}else switch(P){case Os:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Zl:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Jl:ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ql:ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ie("WebGLState: Invalid blending: ",P);break}w=null,E=null,b=null,m=null,S.set(0,0,0),C=0,g=P,R=Rt}return}ft=ft||Y,pt=pt||nt,Bt=Bt||rt,(Y!==v||ft!==A)&&(s.blendEquationSeparate(Qt[Y],Qt[ft]),v=Y,A=ft),(nt!==w||rt!==E||pt!==b||Bt!==m)&&(s.blendFuncSeparate(Ge[nt],Ge[rt],Ge[pt],Ge[Bt]),w=nt,E=rt,b=pt,m=Bt),(it.equals(S)===!1||Xt!==C)&&(s.blendColor(it.r,it.g,it.b,Xt),S.copy(it),C=Xt),g=P,R=!1}function ln(P,Y){P.side===Ne?Ht(s.CULL_FACE):xt(s.CULL_FACE);let nt=P.side===en;Y&&(nt=!nt),ge(nt),P.blending===Os&&P.transparent===!1?Se(is):Se(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);const rt=P.stencilWrite;o.setTest(rt),rt&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),nn(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?xt(s.SAMPLE_ALPHA_TO_COVERAGE):Ht(s.SAMPLE_ALPHA_TO_COVERAGE)}function ge(P){I!==P&&(P?s.frontFace(s.CW):s.frontFace(s.CCW),I=P)}function xn(P){P!==tu?(xt(s.CULL_FACE),P!==O&&(P===Kl?s.cullFace(s.BACK):P===eu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ht(s.CULL_FACE),O=P}function He(P){P!==D&&(z&&s.lineWidth(P),D=P)}function nn(P,Y,nt){P?(xt(s.POLYGON_OFFSET_FILL),(H!==Y||V!==nt)&&(H=Y,V=nt,a.getReversed()&&(Y=-Y,nt=-nt),s.polygonOffset(Y,nt))):Ht(s.POLYGON_OFFSET_FILL)}function cn(P){P?xt(s.SCISSOR_TEST):Ht(s.SCISSOR_TEST)}function dn(P){P===void 0&&(P=s.TEXTURE0+Q-1),tt!==P&&(s.activeTexture(P),tt=P)}function U(P,Y,nt){nt===void 0&&(tt===null?nt=s.TEXTURE0+Q-1:nt=tt);let rt=Mt[nt];rt===void 0&&(rt={type:void 0,texture:void 0},Mt[nt]=rt),(rt.type!==P||rt.texture!==Y)&&(tt!==nt&&(s.activeTexture(nt),tt=nt),s.bindTexture(P,Y||Nt[P]),rt.type=P,rt.texture=Y)}function hn(){const P=Mt[tt];P!==void 0&&P.type!==void 0&&(s.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function _e(){try{s.compressedTexImage2D(...arguments)}catch(P){ie("WebGLState:",P)}}function xe(){try{s.compressedTexImage3D(...arguments)}catch(P){ie("WebGLState:",P)}}function ct(){try{s.texSubImage2D(...arguments)}catch(P){ie("WebGLState:",P)}}function Ie(){try{s.texSubImage3D(...arguments)}catch(P){ie("WebGLState:",P)}}function Ot(){try{s.compressedTexSubImage2D(...arguments)}catch(P){ie("WebGLState:",P)}}function Gt(){try{s.compressedTexSubImage3D(...arguments)}catch(P){ie("WebGLState:",P)}}function T(){try{s.texStorage2D(...arguments)}catch(P){ie("WebGLState:",P)}}function M(){try{s.texStorage3D(...arguments)}catch(P){ie("WebGLState:",P)}}function B(){try{s.texImage2D(...arguments)}catch(P){ie("WebGLState:",P)}}function et(){try{s.texImage3D(...arguments)}catch(P){ie("WebGLState:",P)}}function J(P){return d[P]!==void 0?d[P]:s.getParameter(P)}function ot(P,Y){d[P]!==Y&&(s.pixelStorei(P,Y),d[P]=Y)}function dt(P){Z.equals(P)===!1&&(s.scissor(P.x,P.y,P.z,P.w),Z.copy(P))}function $(P){_t.equals(P)===!1&&(s.viewport(P.x,P.y,P.z,P.w),_t.copy(P))}function K(P,Y){let nt=c.get(Y);nt===void 0&&(nt=new WeakMap,c.set(Y,nt));let rt=nt.get(P);rt===void 0&&(rt=s.getUniformBlockIndex(Y,P.name),s.uniformBlockBinding(Y,rt,rt),nt.set(P,rt))}function lt(P,Y,nt){const ft=c.get(Y).get(P);l[ft]!==nt&&(s.bindBufferBase(s.UNIFORM_BUFFER,ft,nt),l[ft]=nt)}function St(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},tt=null,Mt={},u={},l={},f=new WeakMap,_=[],x=null,p=!1,g=null,v=null,w=null,E=null,A=null,b=null,m=null,S=new qt(0,0,0),C=0,R=!1,I=null,O=null,D=null,H=null,V=null,Z.set(0,0,s.canvas.width,s.canvas.height),_t.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:Ht,bindFramebuffer:Re,getBoundFramebuffer:Ft,drawBuffers:oe,useProgram:me,setBlending:Se,setMaterial:ln,setFlipSided:ge,setCullFace:xn,setLineWidth:He,setPolygonOffset:nn,setScissorTest:cn,activeTexture:dn,bindTexture:U,unbindTexture:hn,compressedTexImage2D:_e,compressedTexImage3D:xe,texImage2D:B,texImage3D:et,pixelStorei:ot,getParameter:J,updateUBOMapping:K,uniformBlockBinding:lt,texStorage2D:T,texStorage3D:M,texSubImage2D:ct,texSubImage3D:Ie,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Gt,scissor:dt,viewport:$,reset:St}}function o_(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ut,h=new WeakMap,d=new Set;let u;const f=new WeakMap,_=new Set,x=new FinalizationRegistry(T=>_.delete(T));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,M){return p?new OffscreenCanvas(T,M):jr("canvas")}function v(T,M,B){let et=1;const J=Gt(T);if((J.width>B||J.height>B)&&(et=B/Math.max(J.width,J.height)),et<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const ot=Math.floor(et*J.width),dt=Math.floor(et*J.height);u===void 0&&(u=g(ot,dt));const $=M?g(ot,dt):u;return $.width=ot,$.height=dt,$.getContext("2d").drawImage(T,0,0,ot,dt),zt("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+ot+"x"+dt+")."),$}else return"data"in T&&zt("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),T;return T}function w(T){return T.type===An&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function E(T){s.generateMipmap(T)}function A(T){return T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?s.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(T,M,B,et,J,ot=!1){if(T!==null){if(s[T]!==void 0)return s[T];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let dt;et&&(dt=t.get("EXT_texture_norm16"),dt||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=M;if(M===s.RED&&(B===s.FLOAT&&($=s.R32F),B===s.HALF_FLOAT&&($=s.R16F),B===s.UNSIGNED_BYTE&&($=s.R8),B===s.UNSIGNED_SHORT&&dt&&($=dt.R16_EXT),B===s.SHORT&&dt&&($=dt.R16_SNORM_EXT)),M===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&($=s.R8UI),B===s.UNSIGNED_SHORT&&($=s.R16UI),B===s.UNSIGNED_INT&&($=s.R32UI),B===s.BYTE&&($=s.R8I),B===s.SHORT&&($=s.R16I),B===s.INT&&($=s.R32I)),M===s.RG&&(B===s.FLOAT&&($=s.RG32F),B===s.HALF_FLOAT&&($=s.RG16F),B===s.UNSIGNED_BYTE&&($=s.RG8),B===s.UNSIGNED_SHORT&&dt&&($=dt.RG16_EXT),B===s.SHORT&&dt&&($=dt.RG16_SNORM_EXT)),M===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&($=s.RG8UI),B===s.UNSIGNED_SHORT&&($=s.RG16UI),B===s.UNSIGNED_INT&&($=s.RG32UI),B===s.BYTE&&($=s.RG8I),B===s.SHORT&&($=s.RG16I),B===s.INT&&($=s.RG32I)),M===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&($=s.RGB8UI),B===s.UNSIGNED_SHORT&&($=s.RGB16UI),B===s.UNSIGNED_INT&&($=s.RGB32UI),B===s.BYTE&&($=s.RGB8I),B===s.SHORT&&($=s.RGB16I),B===s.INT&&($=s.RGB32I)),M===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&($=s.RGBA8UI),B===s.UNSIGNED_SHORT&&($=s.RGBA16UI),B===s.UNSIGNED_INT&&($=s.RGBA32UI),B===s.BYTE&&($=s.RGBA8I),B===s.SHORT&&($=s.RGBA16I),B===s.INT&&($=s.RGBA32I)),M===s.RGB&&(B===s.UNSIGNED_SHORT&&dt&&($=dt.RGB16_EXT),B===s.SHORT&&dt&&($=dt.RGB16_SNORM_EXT),B===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),B===s.UNSIGNED_INT_10F_11F_11F_REV&&($=s.R11F_G11F_B10F)),M===s.RGBA){const K=ot?Qr:te.getTransfer(J);B===s.FLOAT&&($=s.RGBA32F),B===s.HALF_FLOAT&&($=s.RGBA16F),B===s.UNSIGNED_BYTE&&($=K===le?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT&&dt&&($=dt.RGBA16_EXT),B===s.SHORT&&dt&&($=dt.RGBA16_SNORM_EXT),B===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function m(T,M){let B;return T?M===null||M===Gn||M===os?B=s.DEPTH24_STENCIL8:M===An?B=s.DEPTH32F_STENCIL8:M===Gs&&(B=s.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Gn||M===os?B=s.DEPTH_COMPONENT24:M===An?B=s.DEPTH_COMPONENT32F:M===Gs&&(B=s.DEPTH_COMPONENT16),B}function S(T,M){return w(T)===!0||T.isFramebufferTexture&&T.minFilter!==Te&&T.minFilter!==$e?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function C(T){const M=new WeakRef(T);n.get(T).__ref=M,_.add(M),x.register(T,M,M)}function R(T){const M=n.get(T).__ref;M!==void 0&&(_.delete(M),x.unregister(M))}function I(T){D(T.target)}function O(T){H(T.target)}function D(T){T.removeEventListener("dispose",I),R(T),Q(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&d.delete(T)}function H(T){T.removeEventListener("dispose",O),R(T),j(T)}function V(){for(const T of _){const M=T.deref();M!==void 0&&(M.isRenderTarget===!0?H(M):D(M))}_.clear(),d.clear()}function Q(T){const M=n.get(T);if(M.__webglInit===void 0)return;const B=T.source,et=f.get(B);if(et){const J=et[M.__cacheKey];J.usedTimes--,J.usedTimes===0&&z(T),Object.keys(et).length===0&&f.delete(B)}n.remove(T)}function z(T){const M=n.get(T);s.deleteTexture(M.__webglTexture);const B=T.source,et=f.get(B);delete et[M.__cacheKey],a.memory.textures--}function j(T){const M=n.get(T);M.__depthDisposeCallback&&M.__depthDisposeCallback();const B=T.depthTexture;if(B&&B.renderTarget===T&&D(B),T.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(M.__webglFramebuffer[J]))for(let ot=0;ot<M.__webglFramebuffer[J].length;ot++)s.deleteFramebuffer(M.__webglFramebuffer[J][ot]);else s.deleteFramebuffer(M.__webglFramebuffer[J]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[J])}else{if(Array.isArray(M.__webglFramebuffer))for(let J=0;J<M.__webglFramebuffer.length;J++)s.deleteFramebuffer(M.__webglFramebuffer[J]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let J=0;J<M.__webglColorRenderbuffer.length;J++)M.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[J]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const et=T.textures;for(let J=0,ot=et.length;J<ot;J++){const dt=n.get(et[J]);dt.__webglTexture&&(s.deleteTexture(dt.__webglTexture),a.memory.textures--),n.remove(et[J])}n.remove(T)}let q=0;function tt(){q=0}function Mt(){return q}function yt(T){q=T}function Zt(){const T=q;return T>=i.maxTextures&&zt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+i.maxTextures),q+=1,T}function Z(T){const M=[];return M.push(T.wrapS),M.push(T.wrapT),M.push(T.wrapR||0),M.push(T.magFilter),M.push(T.minFilter),M.push(T.anisotropy),M.push(T.internalFormat),M.push(T.format),M.push(T.type),M.push(T.generateMipmaps),M.push(T.mipmapsAutoUpdate),M.push(T.premultiplyAlpha),M.push(T.flipY),M.push(T.unpackAlignment),M.push(T.colorSpace),M.join()}function _t(T,M){const B=n.get(T);if(T.isVideoTexture&&Ie(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&B.__version!==T.version){const et=T.image;if(et===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{Se(B,T,M);return}}else T.isExternalTexture&&(B.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+M)}function bt(T,M){const B=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){Se(B,T,M);return}else T.isExternalTexture&&(B.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+M)}function Nt(T,M){const B=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){Se(B,T,M);return}e.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+M)}function xt(T,M){const B=n.get(T);if(T.version>0&&B.__version!==T.version){ln(B,T,M);return}e.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+M)}const Ht={[zs]:s.REPEAT,[Qn]:s.CLAMP_TO_EDGE,[vo]:s.MIRRORED_REPEAT},Re={[Te]:s.NEAREST,[Aa]:s.NEAREST_MIPMAP_NEAREST,[jl]:s.NEAREST_MIPMAP_LINEAR,[$e]:s.LINEAR,[bu]:s.LINEAR_MIPMAP_NEAREST,[as]:s.LINEAR_MIPMAP_LINEAR},Ft={[Au]:s.NEVER,[Fd]:s.ALWAYS,[Ru]:s.LESS,[Nd]:s.LEQUAL,[Cu]:s.EQUAL,[Ud]:s.GEQUAL,[Pu]:s.GREATER,[Lu]:s.NOTEQUAL};function oe(T,M){let B=M.magFilter,et=M.minFilter;if(M.type===An&&M.format!==ii&&M.format!==Jn&&t.has("OES_texture_float_linear")===!1&&((B!==Te||et!==Te&&et!==Aa)&&Cn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=Te,et=et!==Te&&et!==$e&&M.mipmaps.length>0?Aa:Te),s.texParameteri(T,s.TEXTURE_WRAP_S,Ht[M.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,Ht[M.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,Ht[M.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,Re[B]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,Re[et]),M.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,Ft[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Te||M.minFilter!==jl&&M.minFilter!==as||M.type===An&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const J=t.get("EXT_texture_filter_anisotropic");s.texParameterf(T,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function me(T,M){let B=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",I),C(M));const et=M.source;let J=f.get(et);J===void 0&&(J={},f.set(et,J));const ot=Z(M);if(ot!==T.__cacheKey){J[ot]===void 0&&(J[ot]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,B=!0),J[ot].usedTimes++;const dt=J[T.__cacheKey];dt!==void 0&&(J[T.__cacheKey].usedTimes--,dt.usedTimes===0&&z(M)),T.__cacheKey=ot,T.__webglTexture=J[ot].texture}return B}function Qt(T,M,B){return Math.floor(Math.floor(T/B)/M)}function Ge(T,M,B,et){const ot=T.updateRanges;if(ot.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,B,et,M.data);else{ot.sort((St,P)=>St.start-P.start);let dt=0;for(let St=1;St<ot.length;St++){const P=ot[dt],Y=ot[St],nt=P.start+P.count,rt=Qt(Y.start,M.width,4),ft=Qt(P.start,M.width,4);Y.start<=nt+1&&rt===ft&&Qt(Y.start+Y.count-1,M.width,4)===rt?P.count=Math.max(P.count,Y.start+Y.count-P.start):(++dt,ot[dt]=Y)}ot.length=dt+1;const $=e.getParameter(s.UNPACK_ROW_LENGTH),K=e.getParameter(s.UNPACK_SKIP_PIXELS),lt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let St=0,P=ot.length;St<P;St++){const Y=ot[St],nt=Math.floor(Y.start/4),rt=Math.ceil(Y.count/4),ft=nt%M.width,pt=Math.floor(nt/M.width),Bt=rt,it=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(s.UNPACK_SKIP_ROWS,pt),e.texSubImage2D(s.TEXTURE_2D,0,ft,pt,Bt,it,B,et,M.data)}T.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,$),e.pixelStorei(s.UNPACK_SKIP_PIXELS,K),e.pixelStorei(s.UNPACK_SKIP_ROWS,lt)}}function Se(T,M,B){let et=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(et=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(et=s.TEXTURE_3D);const J=me(T,M),ot=M.source;e.bindTexture(et,T.__webglTexture,s.TEXTURE0+B);const dt=n.get(ot);if(ot.version!==dt.__version||J===!0){if(e.activeTexture(s.TEXTURE0+B),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){const it=te.getPrimaries(te.workingColorSpace),Xt=M.colorSpace===On?null:te.getPrimaries(M.colorSpace),Rt=M.colorSpace===On||it===Xt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}e.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment);let K=v(M.image,!1,i.maxTextureSize);K=Ot(M,K);const lt=r.convert(M.format,M.colorSpace),St=r.convert(M.type);let P=b(M.internalFormat,lt,St,M.normalized,M.colorSpace,M.isVideoTexture);oe(et,M);let Y;const nt=M.mipmaps,rt=M.isVideoTexture!==!0,ft=dt.__version===void 0||J===!0,pt=ot.dataReady,Bt=S(M,K);if(M.isDepthTexture)P=m(M.format===Jn,M.type),ft&&(rt?e.texStorage2D(s.TEXTURE_2D,1,P,K.width,K.height):e.texImage2D(s.TEXTURE_2D,0,P,K.width,K.height,0,lt,St,null));else if(M.isDataTexture)if(nt.length>0){rt&&ft&&e.texStorage2D(s.TEXTURE_2D,Bt,P,nt[0].width,nt[0].height);for(let it=0,Xt=nt.length;it<Xt;it++)Y=nt[it],rt?pt&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,Y.width,Y.height,lt,St,Y.data):e.texImage2D(s.TEXTURE_2D,it,P,Y.width,Y.height,0,lt,St,Y.data);M.generateMipmaps=!1}else rt?(ft&&e.texStorage2D(s.TEXTURE_2D,Bt,P,K.width,K.height),pt&&Ge(M,K,lt,St)):e.texImage2D(s.TEXTURE_2D,0,P,K.width,K.height,0,lt,St,K.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){rt&&ft&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Bt,P,nt[0].width,nt[0].height,K.depth);for(let it=0,Xt=nt.length;it<Xt;it++)if(Y=nt[it],M.format!==kn)if(lt!==null)if(rt){if(pt)if(M.layerUpdates.size>0){const Rt=Uc(Y.width,Y.height,M.format,M.type);for(const mt of M.layerUpdates){const Yt=Y.data.subarray(mt*Rt/Y.data.BYTES_PER_ELEMENT,(mt+1)*Rt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,mt,Y.width,Y.height,1,lt,Yt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,Y.width,Y.height,K.depth,lt,Y.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,it,P,Y.width,Y.height,K.depth,0,Y.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?pt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,Y.width,Y.height,K.depth,lt,St,Y.data):e.texImage3D(s.TEXTURE_2D_ARRAY,it,P,Y.width,Y.height,K.depth,0,lt,St,Y.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{rt&&ft&&e.texStorage2D(s.TEXTURE_2D,Bt,P,nt[0].width,nt[0].height);for(let it=0,Xt=nt.length;it<Xt;it++)Y=nt[it],M.format!==kn?lt!==null?rt?pt&&e.compressedTexSubImage2D(s.TEXTURE_2D,it,0,0,Y.width,Y.height,lt,Y.data):e.compressedTexImage2D(s.TEXTURE_2D,it,P,Y.width,Y.height,0,Y.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?pt&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,Y.width,Y.height,lt,St,Y.data):e.texImage2D(s.TEXTURE_2D,it,P,Y.width,Y.height,0,lt,St,Y.data)}else if(M.isDataArrayTexture)if(rt){if(ft&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Bt,P,K.width,K.height,K.depth),pt)if(M.layerUpdates.size>0){const it=Uc(K.width,K.height,M.format,M.type);for(const Xt of M.layerUpdates){const Rt=K.data.subarray(Xt*it/K.data.BYTES_PER_ELEMENT,(Xt+1)*it/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Xt,K.width,K.height,1,lt,St,Rt)}M.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,lt,St,K.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,P,K.width,K.height,K.depth,0,lt,St,K.data);else if(M.isData3DTexture)rt?(ft&&e.texStorage3D(s.TEXTURE_3D,Bt,P,K.width,K.height,K.depth),pt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,lt,St,K.data)):e.texImage3D(s.TEXTURE_3D,0,P,K.width,K.height,K.depth,0,lt,St,K.data);else if(M.isFramebufferTexture){if(ft)if(rt)e.texStorage2D(s.TEXTURE_2D,Bt,P,K.width,K.height);else{let it=K.width,Xt=K.height;for(let Rt=0;Rt<Bt;Rt++)e.texImage2D(s.TEXTURE_2D,Rt,P,it,Xt,0,lt,St,null),it>>=1,Xt>>=1}}else if(M.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){const it=s.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==it){it.appendChild(K),d.add(M),it.onpaint=Yt=>{const Ce=Yt.changedElements;for(const vn of d)Ce.includes(vn.image)&&(vn.needsUpdate=!0)},it.requestPaint();return}let Xt;try{Xt=it.getElementImageDefaultSize(K)}catch(Yt){if(Yt.name!=="InvalidStateError")throw Yt;it.requestPaint();return}const Rt=Math.ceil(Xt.width),mt=Math.ceil(Xt.height);if(Rt===0||mt===0)return;(ft||T.__width!==Rt||T.__height!==mt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Rt,mt,0,s.RGBA,s.UNSIGNED_BYTE,null),T.__width=Rt,T.__height=mt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,K,{width:Rt,height:mt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(nt.length>0){if(rt&&ft){const it=Gt(nt[0]);e.texStorage2D(s.TEXTURE_2D,Bt,P,it.width,it.height)}for(let it=0,Xt=nt.length;it<Xt;it++)Y=nt[it],rt?pt&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,lt,St,Y):e.texImage2D(s.TEXTURE_2D,it,P,lt,St,Y);M.generateMipmaps=!1}else if(rt){if(ft){const it=Gt(K);e.texStorage2D(s.TEXTURE_2D,Bt,P,it.width,it.height)}pt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,lt,St,K)}else e.texImage2D(s.TEXTURE_2D,0,P,lt,St,K);w(M)&&M.mipmapsAutoUpdate===!0&&E(et),dt.__version=ot.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function ln(T,M,B){if(M.image.length!==6)return;const et=me(T,M),J=M.source;e.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+B);const ot=n.get(J);if(J.version!==ot.__version||et===!0){e.activeTexture(s.TEXTURE0+B);const dt=te.getPrimaries(te.workingColorSpace),$=M.colorSpace===On?null:te.getPrimaries(M.colorSpace),K=M.colorSpace===On||dt===$?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);const lt=M.isCompressedTexture||M.image[0].isCompressedTexture,St=M.image[0]&&M.image[0].isDataTexture,P=[];for(let mt=0;mt<6;mt++)!lt&&!St?P[mt]=v(M.image[mt],!0,i.maxCubemapSize):P[mt]=St?M.image[mt].image:M.image[mt],P[mt]=Ot(M,P[mt]);const Y=P[0],nt=r.convert(M.format,M.colorSpace),rt=r.convert(M.type);let ft=b(M.internalFormat,nt,rt,M.normalized,M.colorSpace);const pt=M.isVideoTexture!==!0,Bt=ot.__version===void 0||et===!0,it=J.dataReady;let Xt=S(M,Y);oe(s.TEXTURE_CUBE_MAP,M);let Rt;if(M.isDepthTexture){if(ft=m(M.format===Jn,M.type),Bt)if(pt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ft,Y.width,Y.height);else for(let mt=0;mt<6;mt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ft,Y.width,Y.height,0,nt,rt,null)}else if(lt){pt&&Bt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Xt,ft,Y.width,Y.height);for(let mt=0;mt<6;mt++){Rt=P[mt].mipmaps;for(let Yt=0;Yt<Rt.length;Yt++){const Ce=Rt[Yt];M.format!==kn?nt!==null?pt?it&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Yt,0,0,Ce.width,Ce.height,nt,Ce.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Yt,ft,Ce.width,Ce.height,0,Ce.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Yt,0,0,Ce.width,Ce.height,nt,rt,Ce.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Yt,ft,Ce.width,Ce.height,0,nt,rt,Ce.data)}}}else{if(Rt=M.mipmaps,pt&&Bt){Rt.length>0&&Xt++;const mt=Gt(P[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Xt,ft,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(St){pt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,P[mt].width,P[mt].height,nt,rt,P[mt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ft,P[mt].width,P[mt].height,0,nt,rt,P[mt].data);for(let Yt=0;Yt<Rt.length;Yt++){const vn=Rt[Yt].image[mt].image;pt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Yt+1,0,0,vn.width,vn.height,nt,rt,vn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Yt+1,ft,vn.width,vn.height,0,nt,rt,vn.data)}}else{pt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,nt,rt,P[mt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ft,nt,rt,P[mt]);for(let Yt=0;Yt<Rt.length;Yt++){const Ce=Rt[Yt];pt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Yt+1,0,0,nt,rt,Ce.image[mt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Yt+1,ft,nt,rt,Ce.image[mt])}}}w(M)&&M.mipmapsAutoUpdate===!0&&E(s.TEXTURE_CUBE_MAP),ot.__version=J.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function ge(T,M,B,et,J,ot){const dt=r.convert(B.format,B.colorSpace),$=r.convert(B.type),K=b(B.internalFormat,dt,$,B.normalized,B.colorSpace),lt=n.get(M),St=n.get(B);if(St.__renderTarget=M,!lt.__hasExternalTextures){const P=Math.max(1,M.width>>ot),Y=Math.max(1,M.height>>ot);J===s.TEXTURE_3D||J===s.TEXTURE_2D_ARRAY?e.texImage3D(J,ot,K,P,Y,M.depth,0,dt,$,null):e.texImage2D(J,ot,K,P,Y,0,dt,$,null)}e.bindFramebuffer(s.FRAMEBUFFER,T),ct(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,et,J,St.__webglTexture,0,xe(M)):(J===s.TEXTURE_2D||J>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,et,J,St.__webglTexture,ot),e.bindFramebuffer(s.FRAMEBUFFER,null)}function xn(T,M,B){if(s.bindRenderbuffer(s.RENDERBUFFER,T),M.depthBuffer){const et=M.depthTexture,J=et&&et.isDepthTexture?et.type:null,ot=m(M.stencilBuffer,J),dt=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ct(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xe(M),ot,M.width,M.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,xe(M),ot,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,ot,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,dt,s.RENDERBUFFER,T)}else{const et=M.textures;for(let J=0;J<et.length;J++){const ot=et[J],dt=r.convert(ot.format,ot.colorSpace),$=r.convert(ot.type),K=b(ot.internalFormat,dt,$,ot.normalized,ot.colorSpace);ct(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xe(M),K,M.width,M.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,xe(M),K,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,K,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function He(T,M,B){const et=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const J=n.get(M.depthTexture);J.__renderTarget=M;const ot=et?M.depthTexture.image[0]:M.depthTexture.image;(!J.__webglTexture||ot.width!==M.width||ot.height!==M.height)&&(ot.width=M.width,ot.height=M.height,M.depthTexture.needsUpdate=!0),et?xt(M.depthTexture,0):_t(M.depthTexture,0);const dt=J.__webglTexture,$=xe(M),K=et?s.TEXTURE_CUBE_MAP_POSITIVE_X+B:s.TEXTURE_2D,lt=M.depthTexture.format===Jn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(M.depthTexture.format===ii)ct(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,lt,K,dt,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,lt,K,dt,0);else if(M.depthTexture.format===Jn)ct(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,lt,K,dt,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,lt,K,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function nn(T){const M=n.get(T),B=T.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==T.depthTexture){const et=T.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),et){const J=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,et.removeEventListener("dispose",J)};et.addEventListener("dispose",J),M.__depthDisposeCallback=J}M.__boundDepthTexture=et}if(T.depthTexture&&!M.__autoAllocateDepthBuffer)if(B)for(let et=0;et<6;et++)He(M.__webglFramebuffer[et],T,et);else T.texture.mipmaps.length>0?He(M.__webglFramebuffer[0],T,0):He(M.__webglFramebuffer,T,0);else if(B){M.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[et]),M.__webglDepthbuffer[et]===void 0)M.__webglDepthbuffer[et]=s.createRenderbuffer(),xn(M.__webglDepthbuffer[et],T,!1);else{const J=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=M.__webglDepthbuffer[et];s.bindRenderbuffer(s.RENDERBUFFER,ot),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,ot)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),xn(M.__webglDepthbuffer,T,!1);else{const J=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ot),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,ot)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function cn(T,M,B){const et=n.get(T);M!==void 0&&ge(et.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&nn(T)}function dn(T){const M=T.texture,B=n.get(T),et=n.get(M);T.addEventListener("dispose",O),C(T);const J=T.textures,ot=T.isWebGLCubeRenderTarget===!0,dt=J.length>1;if(dt||(et.__webglTexture===void 0&&(et.__webglTexture=s.createTexture()),et.__version=M.version,a.memory.textures++),ot){B.__webglFramebuffer=[];for(let $=0;$<6;$++)if(M.mipmaps.length>0){B.__webglFramebuffer[$]=[];for(let K=0;K<M.mipmaps.length;K++)B.__webglFramebuffer[$][K]=s.createFramebuffer()}else B.__webglFramebuffer[$]=s.createFramebuffer()}else{if(M.mipmaps.length>0){B.__webglFramebuffer=[];for(let $=0;$<M.mipmaps.length;$++)B.__webglFramebuffer[$]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(dt)for(let $=0,K=J.length;$<K;$++){const lt=n.get(J[$]);lt.__webglTexture===void 0&&(lt.__webglTexture=s.createTexture(),a.memory.textures++)}if(T.samples>0&&ct(T)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let $=0;$<J.length;$++){const K=J[$];B.__webglColorRenderbuffer[$]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[$]);const lt=r.convert(K.format,K.colorSpace),St=r.convert(K.type),P=b(K.internalFormat,lt,St,K.normalized,K.colorSpace,T.isXRRenderTarget===!0),Y=xe(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,Y,P,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+$,s.RENDERBUFFER,B.__webglColorRenderbuffer[$])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),xn(B.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ot){e.bindTexture(s.TEXTURE_CUBE_MAP,et.__webglTexture),oe(s.TEXTURE_CUBE_MAP,M);for(let $=0;$<6;$++)if(M.mipmaps.length>0)for(let K=0;K<M.mipmaps.length;K++)ge(B.__webglFramebuffer[$][K],T,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,K);else ge(B.__webglFramebuffer[$],T,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);w(M)?E(s.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let $=0,K=J.length;$<K;$++){const lt=J[$],St=n.get(lt);let P=s.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(P=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(P,St.__webglTexture),oe(P,lt),ge(B.__webglFramebuffer,T,lt,s.COLOR_ATTACHMENT0+$,P,0),w(lt)&&E(P)}e.unbindTexture()}else{let $=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&($=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture($,et.__webglTexture),oe($,M),M.mipmaps.length>0)for(let K=0;K<M.mipmaps.length;K++)ge(B.__webglFramebuffer[K],T,M,s.COLOR_ATTACHMENT0,$,K);else ge(B.__webglFramebuffer,T,M,s.COLOR_ATTACHMENT0,$,0);w(M)?E($):M.mipmaps.length>0&&s.texParameteri($,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&nn(T)}function U(T){const M=T.textures;for(let B=0,et=M.length;B<et;B++){const J=M[B];if(w(J)&&J.mipmapsAutoUpdate===!0){const ot=A(T),dt=n.get(J).__webglTexture;e.bindTexture(ot,dt),E(ot),e.unbindTexture()}}}const hn=[];function _e(T){if(T.samples>0){if(ct(T)===!1){const M=T.textures,B=T.width,et=T.height;let J=s.COLOR_BUFFER_BIT;const ot=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=n.get(T),$=M.length>1;if($)for(let lt=0;lt<M.length;lt++)e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let lt=0;lt<M.length;lt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(J|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(J|=s.STENCIL_BUFFER_BIT)),$){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,dt.__webglColorRenderbuffer[lt]);const St=n.get(M[lt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,St,0)}s.blitFramebuffer(0,0,B,et,0,0,B,et,J,s.NEAREST),l===!0&&(hn.length=0,hn.push(s.COLOR_ATTACHMENT0+lt),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&hn.push(ot),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,hn))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),$)for(let lt=0;lt<M.length;lt++){e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,dt.__webglColorRenderbuffer[lt]);const St=n.get(M[lt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,St,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){const M=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function xe(T){return Math.min(i.maxSamples,T.samples)}function ct(T){const M=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ie(T){const M=a.render.frame;h.get(T)!==M&&(h.set(T,M),T.update())}function Ot(T,M){const B=T.colorSpace,et=T.format,J=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||B!==Jr&&B!==On&&(te.getTransfer(B)===le?(et!==kn||J!==an)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ie("WebGLTextures: Unsupported texture color space:",B)),M}function Gt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Zt,this.resetTextureUnits=tt,this.getTextureUnits=Mt,this.setTextureUnits=yt,this.setTexture2D=_t,this.setTexture2DArray=bt,this.setTexture3D=Nt,this.setTextureCube=xt,this.rebindTextures=cn,this.setupRenderTarget=dn,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=nn,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=ct,this.dispose=V}function l_(s,t){function e(n,i=On){let r;const a=te.getTransfer(i);if(n===an)return s.UNSIGNED_BYTE;if(n===pl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ml)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Cd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Pd)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ad)return s.BYTE;if(n===Rd)return s.SHORT;if(n===Gs)return s.UNSIGNED_SHORT;if(n===fl)return s.INT;if(n===Gn)return s.UNSIGNED_INT;if(n===An)return s.FLOAT;if(n===Hn)return s.HALF_FLOAT;if(n===Ld)return s.ALPHA;if(n===Id)return s.RGB;if(n===kn)return s.RGBA;if(n===ii)return s.DEPTH_COMPONENT;if(n===Jn)return s.DEPTH_STENCIL;if(n===Dd)return s.RED;if(n===gl)return s.RED_INTEGER;if(n===Ai)return s.RG;if(n===_l)return s.RG_INTEGER;if(n===xl)return s.RGBA_INTEGER;if(n===Br||n===kr||n===zr||n===Gr)if(a===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Mo||n===yo||n===So||n===bo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Mo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===So)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Eo||n===wo||n===To||n===Ao||n===Ro||n===Kr||n===Co)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Eo||n===wo)return a===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===To)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ao)return r.COMPRESSED_R11_EAC;if(n===Ro)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Kr)return r.COMPRESSED_RG11_EAC;if(n===Co)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Po||n===Lo||n===Io||n===Do||n===No||n===Uo||n===Fo||n===Oo||n===Bo||n===ko||n===zo||n===Go||n===Ho||n===Vo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Po)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Lo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Io)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Do)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===No)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Uo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ko)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Go)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ho)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wo||n===Xo||n===qo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Wo)return a===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yo||n===$o||n===Zr||n===Ko)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$o)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ko)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===os?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const c_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,d_=`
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

}`;class h_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Zd(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ci({vertexShader:c_,fragmentShader:d_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new cs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class u_ extends Ii{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,_=null;const x=typeof XRWebGLBinding<"u",p=new h_,g={},v=e.getContextAttributes();let w=null,E=null;const A=[],b=[],m=new Ut;let S=null,C=null;const R=new Tn;R.viewport=new ye;const I=new Tn;I.viewport=new ye;const O=[R,I],D=new vf;let H=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let _t=A[Z];return _t===void 0&&(_t=new Oa,A[Z]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(Z){let _t=A[Z];return _t===void 0&&(_t=new Oa,A[Z]=_t),_t.getGripSpace()},this.getHand=function(Z){let _t=A[Z];return _t===void 0&&(_t=new Oa,A[Z]=_t),_t.getHandSpace()};function Q(Z){const _t=b.indexOf(Z.inputSource);if(_t===-1)return;const bt=A[_t];bt!==void 0&&(bt.update(Z.inputSource,Z.frame,c||a),bt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){i.removeEventListener("select",Q),i.removeEventListener("selectstart",Q),i.removeEventListener("selectend",Q),i.removeEventListener("squeeze",Q),i.removeEventListener("squeezestart",Q),i.removeEventListener("squeezeend",Q),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",j);for(let Z=0;Z<A.length;Z++){const _t=b[Z];_t!==null&&(b[Z]=null,A[Z].disconnect(_t))}H=null,V=null,p.reset();for(const Z in g)delete g[Z];if(t.setRenderTarget(w),f=null,u=null,d=null,i=null,E=null,Zt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(m.width,m.height,!1),C!==null){const Z=C.camera;Z.fov=C.fov,Z.zoom=C.zoom,Z.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(w=t.getRenderTarget(),i.addEventListener("select",Q),i.addEventListener("selectstart",Q),i.addEventListener("selectend",Q),i.addEventListener("squeeze",Q),i.addEventListener("squeezestart",Q),i.addEventListener("squeezeend",Q),i.addEventListener("end",z),i.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(m),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Nt=null,xt=null;v.depth&&(xt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=v.stencil?Jn:ii,Nt=v.stencil?os:Gn);const Ht={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ht),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),E=new zn(u.textureWidth,u.textureHeight,{format:kn,type:an,depthTexture:new ls(u.textureWidth,u.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const bt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,bt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new zn(f.framebufferWidth,f.framebufferHeight,{format:kn,type:an,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Zt.setContext(i),Zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function j(Z){for(let _t=0;_t<Z.removed.length;_t++){const bt=Z.removed[_t],Nt=b.indexOf(bt);Nt>=0&&(b[Nt]=null,A[Nt].disconnect(bt))}for(let _t=0;_t<Z.added.length;_t++){const bt=Z.added[_t];let Nt=b.indexOf(bt);if(Nt===-1){for(let Ht=0;Ht<A.length;Ht++)if(Ht>=b.length){b.push(bt),Nt=Ht;break}else if(b[Ht]===null){b[Ht]=bt,Nt=Ht;break}if(Nt===-1)break}const xt=A[Nt];xt&&xt.connect(bt)}}function q(Z,_t){_t===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(_t.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let _t=Z.near,bt=Z.far;p.texture!==null&&(p.depthNear>0&&(_t=p.depthNear),p.depthFar>0&&(bt=p.depthFar)),D.near=I.near=R.near=_t,D.far=I.far=R.far=bt,(H!==D.near||V!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),H=D.near,V=D.far),D.layers.mask=Z.layers.mask|6,R.layers.mask=D.layers.mask&-5,I.layers.mask=D.layers.mask&-3;const Nt=Z.parent,xt=D.cameras;q(D,Nt);for(let Ht=0;Ht<xt.length;Ht++)q(xt[Ht],Nt);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&Z.isPerspectiveCamera&&(C={camera:Z,fov:Z.fov,zoom:Z.zoom}),tt(Z,D,Nt)};function tt(Z,_t,bt){bt===null?Z.matrix.copy(_t.matrixWorld):(Z.matrix.copy(bt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(_t.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(_t.projectionMatrix),Z.projectionMatrixInverse.copy(_t.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Jo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(Z){return g[Z]};let Mt=null;function yt(Z,_t){if(h=_t.getViewerPose(c||a),_=_t,h!==null){const bt=h.views;f!==null&&(t.setRenderTargetFramebuffer(E,f.framebuffer),t.setRenderTarget(E));let Nt=!1;bt.length!==D.cameras.length&&(D.cameras.length=0,Nt=!0);for(let Ft=0;Ft<bt.length;Ft++){const oe=bt[Ft];let me=null;if(f!==null)me=f.getViewport(oe);else{const Ge=d.getViewSubImage(u,oe);me=Ge.viewport,Ft===0&&(t.setRenderTargetTextures(E,Ge.colorTexture,Ge.depthStencilTexture),t.setRenderTarget(E))}let Qt=O[Ft];Qt===void 0&&(Qt=new Tn,Qt.layers.enable(Ft),Qt.viewport=new ye,O[Ft]=Qt),Qt.matrix.fromArray(oe.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(oe.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(me.x,me.y,me.width,me.height),Ft===0&&(D.matrix.copy(Qt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Nt===!0&&D.cameras.push(Qt)}const xt=i.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();const Ft=d.getDepthInformation(bt[0]);Ft&&Ft.isValid&&Ft.texture&&p.init(Ft,i.renderState)}if(xt&&xt.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let Ft=0;Ft<bt.length;Ft++){const oe=bt[Ft].camera;if(oe){let me=g[oe];me||(me=new Zd,g[oe]=me);const Qt=d.getCameraImage(oe);me.sourceTexture=Qt}}}}for(let bt=0;bt<A.length;bt++){const Nt=b[bt],xt=A[bt];Nt!==null&&xt!==void 0&&xt.update(Nt,_t,c||a)}Mt&&Mt(Z,_t),_t.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_t}),_=null}const Zt=new nh;Zt.setAnimationLoop(yt),this.setAnimationLoop=function(Z){Mt=Z},this.dispose=function(){}}}const f_=new ue,fh=new Vt;fh.set(-1,0,0,0,1,0,0,0,1);function p_(s,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Jd(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function i(p,g,v,w,E){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),d(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&f(p,g,E)):g.isMeshMatcapMaterial?(r(p,g),_(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,v,w):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===en&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===en&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const v=t.get(g),w=v.envMap,E=v.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(f_.makeRotationFromEuler(E)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(fh),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,v,w){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=w*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,v){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===en&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){const v=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function m_(s,t,e,n){let i={},r={};function a(v,w){const E=w.program;n.uniformBlockBinding(v,E,i[v.id])}function o(v,w){let E=i[v.id];E===void 0&&(_(v),E=l(v),i[v.id]=E,v.addEventListener("dispose",p));const A=w.program;n.updateUBOMapping(v,A);const b=t.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){const w=s.createBuffer(),E=v.__size,A=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,E,A),s.bindBuffer(s.UNIFORM_BUFFER,null),w}function c(v){const w=i[v.id],E=v.uniforms,A=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let b=0,m=E.length;b<m;b++){const S=E[b];if(Array.isArray(S))for(let C=0,R=S.length;C<R;C++)h(S[C],b,C,A);else h(S,b,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,w,E,A){if(u(v,w,E,A)===!0){const b=v.__offset,m=v.value;if(Array.isArray(m)){let S=0;for(let C=0;C<m.length;C++){const R=m[C],I=x(R,!0);d(R,v.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,v.__data)}}function d(v,w,E){typeof v=="number"||typeof v=="boolean"?w[E]=v:v.isMatrix3?(w[E]=v.elements[0],w[E+1]=v.elements[1],w[E+2]=v.elements[2],w[E+3]=0,w[E+4]=v.elements[3],w[E+5]=v.elements[4],w[E+6]=v.elements[5],w[E+7]=0,w[E+8]=v.elements[6],w[E+9]=v.elements[7],w[E+10]=v.elements[8],w[E+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-E),E):v.toArray(w,E)}function u(v,w,E,A){const b=v.value,m=w+"_"+E;if(Array.isArray(b)){A[m]===void 0&&(A[m]=[]);const S=A[m];let C=!1;for(let R=0;R<b.length;R++)f(b[R],S,R)===!0&&(C=!0);return C}return f(b,A,m)}function f(v,w,E){if(w[E]===void 0)return typeof v=="number"||typeof v=="boolean"?w[E]=v:ArrayBuffer.isView(v)?w[E]=v.slice():w[E]=v.clone(),!0;{const A=w[E];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return w[E]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function _(v){const w=v.uniforms;let E=0;const A=16;for(let m=0,S=w.length;m<S;m++){const C=Array.isArray(w[m])?w[m]:[w[m]];for(let R=0,I=C.length;R<I;R++){const O=C[R],D=Array.isArray(O.value)?O.value:[O.value],H=Array.isArray(w[m])||Array.isArray(O.value);let V=E;for(let z=0,j=D.length;z<j;z++){const q=D[z],tt=x(q,H),Mt=E%A,yt=Mt%tt.boundary,Zt=Mt+yt;E+=yt,Zt!==0&&A-Zt<tt.storage&&(E+=A-Zt),z===0&&(V=E),E+=tt.storage}const Q=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new Q((E-V)/Float32Array.BYTES_PER_ELEMENT),O.__offset=V}}const b=E%A;return b>0&&(E+=A-b),v.__size=E,v.__cache={},this}function x(v,w){const E={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(E.boundary=4,E.storage=4):v.isVector2?(E.boundary=8,E.storage=8):v.isVector3||v.isColor?(E.boundary=16,E.storage=12):v.isVector4?(E.boundary=16,E.storage=16):v.isMatrix3?(E.boundary=16,E.storage=48):v.isMatrix4?(E.boundary=16,E.storage=64):v.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(E.boundary=16,E.storage=v.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function p(v){const w=v.target;w.removeEventListener("dispose",p),s.deleteBuffer(i[w.id]),delete i[w.id],delete r[w.id]}function g(){for(const v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:a,update:o,dispose:g}}const g_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Dn=null;function __(){return Dn===null&&(Dn=new af(g_,16,16,Ai,Hn),Dn.name="DFG_LUT",Dn.minFilter=$e,Dn.magFilter=$e,Dn.wrapS=Qn,Dn.wrapT=Qn,Dn.generateMipmaps=!1,Dn.needsUpdate=!0),Dn}class ph{constructor(t={}){const{canvas:e=Du(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=an}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;const x=f,p=new Set([xl,_l,gl]),g=new Set([an,Gn,Gs,os,pl,ml]),v=new Uint32Array(4),w=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]};let A=null,b=null;const m=[],S=[];let C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let I=!1,O=null,D=null,H=null,V=null;this._outputColorSpace=ze;let Q=0,z=0,j=null,q=-1,tt=null;const Mt=new ye,yt=new ye;let Zt=null;const Z=new qt(0);let _t=0,bt=e.width,Nt=e.height,xt=1,Ht=null,Re=null;const Ft=new ye(0,0,bt,Nt),oe=new ye(0,0,bt,Nt);let me=!1;const Qt=new Vs,Ge=new bl;let Se=!1,ln=!1;const ge=new ue,xn=new N,He=new ye,nn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let cn=!1;function dn(){return j===null?xt:1}let U=n;function hn(y,L){return e.getContext(y,L)}let _e,xe,ct,Ie,Ot,Gt,T,M,B,et,J,ot,dt,$,K,lt,St,P,Y,nt,rt,ft,pt;try{const y={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ul}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),U===null){const L="webgl2";if(U=hn(L,y),U===null)throw hn(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Bt()}catch(y){throw e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),ie("WebGLRenderer: "+y.message),y}function Bt(){_e=new y0(U),_e.init(),rt=new l_(U,_e),xe=new d0(U,_e,t,rt),ct=new a_(U,_e),xe.reversedDepthBuffer&&u&&ct.buffers.depth.setReversed(!0),D=U.createFramebuffer(),H=U.createFramebuffer(),V=U.createFramebuffer(),Ie=new E0(U),Ot=new qg,Gt=new o_(U,_e,ct,Ot,xe,rt,Ie),T=new M0(R),M=new Sf(U),ft=new l0(U,M),B=new S0(U,M,Ie,ft),et=new T0(U,B,M,ft,Ie),P=new w0(U,xe,Gt),K=new h0(Ot),J=new Xg(R,T,_e,xe,ft,K),ot=new p_(R,Ot),dt=new $g,$=new t_(_e),St=new o0(R,T,ct,et,_,l),lt=new r_(R,et,xe),pt=new m_(U,Ie,xe,ct),Y=new c0(U,_e,Ie),nt=new b0(U,_e,Ie),Ie.programs=J.programs,R.capabilities=xe,R.extensions=_e,R.properties=Ot,R.renderLists=dt,R.shadowMap=lt,R.state=ct,R.info=Ie}x!==an&&(C=new R0(x,e.width,e.height,o,i,r));const it=new u_(R,U);this.xr=it,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const y=_e.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=_e.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(y){y===void 0||y===xt||(xt=y,this.setSize(bt,Nt,!1))},this.getSize=function(y){return y.set(bt,Nt)},this.setSize=function(y,L,W=!0){if(it.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=y,Nt=L,e.width=Math.floor(y*xt),e.height=Math.floor(L*xt),W===!0&&(e.style.width=y+"px",e.style.height=L+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,y,L)},this.getDrawingBufferSize=function(y){return y.set(bt*xt,Nt*xt).floor()},this.setDrawingBufferSize=function(y,L,W){bt=y,Nt=L,xt=W,e.width=Math.floor(y*W),e.height=Math.floor(L*W),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,y,L)},this.setEffects=function(y){if(x===an){ie("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let L=0;L<y.length;L++)if(y[L].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(Mt)},this.getViewport=function(y){return y.copy(Ft)},this.setViewport=function(y,L,W,k){y.isVector4?Ft.set(y.x,y.y,y.z,y.w):Ft.set(y,L,W,k),ct.viewport(Mt.copy(Ft).multiplyScalar(dn()).round())},this.getScissor=function(y){return y.copy(oe)},this.setScissor=function(y,L,W,k){y.isVector4?oe.set(y.x,y.y,y.z,y.w):oe.set(y,L,W,k),ct.scissor(yt.copy(oe).multiplyScalar(dn()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(y){ct.setScissorTest(me=y)},this.setOpaqueSort=function(y){Ht=y},this.setTransparentSort=function(y){Re=y},this.getClearColor=function(y){return y.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(y=!0,L=!0,W=!0){let k=0;if(y){let G=!1;if(j!==null){const ht=j.texture.format;G=p.has(ht)}if(G){const ht=j.texture.type,Et=g.has(ht),ut=St.getClearColor(),vt=St.getClearAlpha(),Pt=ut.r,kt=ut.g,jt=ut.b;Et?(v[0]=Pt,v[1]=kt,v[2]=jt,v[3]=vt,U.clearBufferuiv(U.COLOR,0,v)):(w[0]=Pt,w[1]=kt,w[2]=jt,w[3]=vt,U.clearBufferiv(U.COLOR,0,w))}else k|=U.COLOR_BUFFER_BIT}L&&(k|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(k|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&U.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),O=y},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),C!==null&&C.dispose(),St.dispose(),dt.dispose(),$.dispose(),Gt.dispose(),Ot.dispose(),T.dispose(),et.dispose(),B.dispose(),ft.dispose(),pt.dispose(),J.dispose(),it.dispose(),it.removeEventListener("sessionstart",Fl),it.removeEventListener("sessionend",Ol),pi.stop()};function Xt(y){y.preventDefault(),ta("WebGLRenderer: Context Lost."),I=!0}function Rt(){ta("WebGLRenderer: Context Restored."),I=!1;const y=Ie.autoReset,L=lt.enabled,W=lt.autoUpdate,k=lt.needsUpdate,G=lt.type;Bt(),Ie.autoReset=y,lt.enabled=L,lt.autoUpdate=W,lt.needsUpdate=k,lt.type=G}function mt(y){ie("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Yt(y){const L=y.target;L.removeEventListener("dispose",Yt),Ce(L)}function Ce(y){vn(y),Ot.remove(y)}function vn(y){const L=Ot.get(y).programs;L!==void 0&&(L.forEach(function(W){J.releaseProgram(W)}),(y.isShaderMaterial||y.isNodeMaterial)&&J.releaseShaderCache(y))}this.renderBufferDirect=function(y,L,W,k,G,ht){L===null&&(L=nn);const Et=G.isMesh&&G.matrixWorld.determinantAffine()<0,ut=Nh(y,L,W,k,G);ct.setMaterial(k,Et);let vt=W.index,Pt=1;if(k.wireframe===!0){if(vt=B.getWireframeAttribute(W),vt===void 0)return;Pt=2}const kt=W.drawRange,jt=W.attributes.position;let At=kt.start*Pt,Kt=(kt.start+kt.count)*Pt;ht!==null&&(At=Math.max(At,ht.start*Pt),Kt=Math.min(Kt,(ht.start+ht.count)*Pt)),vt!==null?(At=Math.max(At,0),Kt=Math.min(Kt,vt.count)):jt!=null&&(At=Math.max(At,0),Kt=Math.min(Kt,jt.count));const be=Kt-At;if(be<0||be===1/0)return;ft.setup(G,k,ut,W,vt);let he,de=Y;if(vt!==null&&(he=M.get(vt),de=nt,de.setIndex(he)),G.isMesh)k.wireframe===!0?(ct.setLineWidth(k.wireframeLinewidth*dn()),de.setMode(U.LINES)):de.setMode(U.TRIANGLES);else if(G.isLine){let Ve=k.linewidth;Ve===void 0&&(Ve=1),ct.setLineWidth(Ve*dn()),G.isLineSegments?de.setMode(U.LINES):G.isLineLoop?de.setMode(U.LINE_LOOP):de.setMode(U.LINE_STRIP)}else G.isPoints?de.setMode(U.POINTS):G.isSprite&&de.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(_e.get("WEBGL_multi_draw"))de.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Ve=G._multiDrawStarts,wt=G._multiDrawCounts,Ze=G._multiDrawCount,re=vt?M.get(vt).bytesPerElement:1,mi=Ot.get(k).currentProgram.getUniforms();for(let We=0;We<Ze;We++)mi.setValue(U,"_gl_DrawID",We),de.render(Ve[We]/re,wt[We])}else if(G.isInstancedMesh)de.renderInstances(At,be,G.count);else if(W.isInstancedBufferGeometry){const Ve=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,wt=Math.min(W.instanceCount,Ve);de.renderInstances(At,be,wt)}else de.render(At,be)};function Ul(y,L,W,k){O!==null&&y.isNodeMaterial&&O.setObject(k,y),Se===!0&&K.setState(y,W,!1),y.transparent===!0&&y.side===Ne&&y.forceSinglePass===!1?(y.side=en,y.needsUpdate=!0,Ms(y,L,k),y.side=wi,y.needsUpdate=!0,Ms(y,L,k),y.side=Ne):Ms(y,L,k)}this.compile=function(y,L,W=null){W===null&&(W=y),O!==null&&O.renderStart(y,L,W),b=$.get(W),b.init(L),S.push(b),W.traverseVisible(function(G){G.isLight&&G.layers.test(L.layers)&&(b.pushLight(G),G.castShadow&&b.pushShadow(G))}),y!==W&&y.traverseVisible(function(G){G.isLight&&G.layers.test(L.layers)&&(b.pushLight(G),G.castShadow&&b.pushShadow(G))}),b.setupLights(),O!==null&&O.updateLights(b.state.lightsArray),ln=this.localClippingEnabled,Se=K.init(this.clippingPlanes,ln),Se===!0&&K.setGlobalState(this.clippingPlanes,L),O!==null&&lt.render(b.state.shadowsArray,W,L);const k=new Set;return y.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const ht=G.material;if(ht)if(Array.isArray(ht))for(let Et=0;Et<ht.length;Et++){const ut=ht[Et];Ul(ut,W,L,G),k.add(ut)}else Ul(ht,W,L,G),k.add(ht)}),b=S.pop(),O!==null&&O.renderEnd(),k},this.compileAsync=function(y,L,W=null){const k=this.compile(y,L,W);return new Promise(G=>{function ht(){if(k.forEach(function(Et){const vt=Ot.get(Et).currentProgram;(vt===void 0||vt.isReady())&&k.delete(Et)}),k.size===0){G(y);return}setTimeout(ht,10)}_e.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let ba=null;function Ih(y){ba&&ba(y)}function Fl(){pi.stop()}function Ol(){pi.start()}const pi=new nh;pi.setAnimationLoop(Ih),typeof self<"u"&&pi.setContext(self),this.setAnimationLoop=function(y){ba=y,it.setAnimationLoop(y),y===null?pi.stop():pi.start()},it.addEventListener("sessionstart",Fl),it.addEventListener("sessionend",Ol),this.render=function(y,L){if(L!==void 0&&L.isCamera!==!0){ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;O!==null&&O.renderStart(y,L);const W=it.enabled===!0&&it.isPresenting===!0,k=C!==null&&(j===null||W)&&C.begin(R,j);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(L),L=it.getCamera()),y.isScene===!0&&y.onBeforeRender(R,y,L,j),b=$.get(y,S.length),b.init(L),b.state.textureUnits=Gt.getTextureUnits(),S.push(b),ge.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?Ge.setFromArrayCamera(L):Qt.setFromProjectionMatrix(ge,Rn,L.reversedDepth),ln=this.localClippingEnabled,Se=K.init(this.clippingPlanes,ln),A=dt.get(y,m.length),A.init(),m.push(A),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){const Et=R.xr.getDepthSensingMesh();Et!==null&&Ea(Et,L,-1/0,R.sortObjects)}Ea(y,L,0,R.sortObjects),A.finish(),O!==null&&O.updateLights(b.state.lightsArray),R.sortObjects===!0&&A.sort(Ht,Re),cn=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,cn&&St.addToRenderList(A,y),this.info.autoReset===!0&&this.info.reset(),Se===!0&&K.beginShadows();const G=b.state.shadowsArray;if(lt.render(G,y,L),Se===!0&&K.endShadows(),(k&&C.hasRenderPass())===!1){const Et=A.opaque,ut=A.transmissive;if(b.setupLights(),L.isArrayCamera){const vt=L.cameras;if(ut.length>0)for(let Pt=0,kt=vt.length;Pt<kt;Pt++){const jt=vt[Pt];kl(Et,ut,y,jt)}cn&&St.render(y);for(let Pt=0,kt=vt.length;Pt<kt;Pt++){const jt=vt[Pt];Bl(A,y,jt,jt.viewport)}}else ut.length>0&&kl(Et,ut,y,L),cn&&St.render(y),Bl(A,y,L)}j!==null&&z===0&&(Gt.updateMultisampleRenderTarget(j),Gt.updateRenderTargetMipmap(j)),k&&C.end(R),y.isScene===!0&&y.onAfterRender(R,y,L),ft.resetDefaultState(),q=-1,tt=null,S.pop(),S.length>0?(b=S[S.length-1],Gt.setTextureUnits(b.state.textureUnits),Se===!0&&K.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,m.pop(),m.length>0?A=m[m.length-1]:A=null,O!==null&&O.renderEnd()};function Ea(y,L,W,k){if(y.visible===!1)return;if(y.layers.test(L.layers)){if(y.isGroup)W=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(L);else if(y.isLight)b.pushLight(y),y.castShadow&&b.pushShadow(y);else if(y.isSprite){const Et=L.isArrayCamera?Ge:Qt;if(!y.frustumCulled||y.intersectsFrustum(Et)){k&&He.setFromMatrixPosition(y.matrixWorld).applyMatrix4(ge);const ut=et.update(y),vt=y.material;vt.visible&&A.push(y,ut,vt,W,He.z,null,L)}}else if(y.isMesh||y.isLine||y.isPoints){const Et=L.isArrayCamera?Ge:Qt;if(!y.frustumCulled||y.intersectsFrustum(Et)){const ut=et.update(y),vt=y.material;if(k&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),He.copy(y.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),He.copy(ut.boundingSphere.center)),He.applyMatrix4(y.matrixWorld).applyMatrix4(ge)),Array.isArray(vt)){const Pt=ut.groups;for(let kt=0,jt=Pt.length;kt<jt;kt++){const At=Pt[kt],Kt=vt[At.materialIndex];Kt&&Kt.visible&&A.push(y,ut,Kt,W,He.z,At,L)}}else vt.visible&&A.push(y,ut,vt,W,He.z,null,L)}}}const ht=y.children;for(let Et=0,ut=ht.length;Et<ut;Et++)Ea(ht[Et],L,W,k)}function Bl(y,L,W,k){const{opaque:G,transmissive:ht,transparent:Et}=y;b.setupLightsView(W),Se===!0&&K.setGlobalState(R.clippingPlanes,W),k&&ct.viewport(Mt.copy(k)),G.length>0&&Js(G,L,W),ht.length>0&&Js(ht,L,W),Et.length>0&&Js(Et,L,W),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function kl(y,L,W,k){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[k.id]===void 0){const At=_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[k.id]=new zn(1,1,{generateMipmaps:!0,type:At?Hn:an,minFilter:as,samples:Math.max(4,xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:te.workingColorSpace})}const ht=b.state.transmissionRenderTarget[k.id],Et=k.viewport||Mt;ht.setSize(Et.z*R.transmissionResolutionScale,Et.w*R.transmissionResolutionScale);const ut=R.getRenderTarget(),vt=R.getActiveCubeFace(),Pt=R.getActiveMipmapLevel();R.setRenderTarget(ht),R.getClearColor(Z),_t=R.getClearAlpha(),_t<1&&R.setClearColor(16777215,.5),R.clear(),cn&&St.render(W);const kt=R.toneMapping;R.toneMapping=jn;const jt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),b.setupLightsView(k),Se===!0&&K.setGlobalState(R.clippingPlanes,k),Js(y,W,k),Gt.updateMultisampleRenderTarget(ht),Gt.updateRenderTargetMipmap(ht),_e.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let Kt=0,be=L.length;Kt<be;Kt++){const he=L[Kt],{object:de,geometry:Ve,material:wt,group:Ze}=he;if(wt.side===Ne&&de.layers.test(k.layers)){const re=wt.side;wt.side=en,wt.needsUpdate=!0,zl(de,W,k,Ve,wt,Ze),wt.side=re,wt.needsUpdate=!0,At=!0}}At===!0&&(Gt.updateMultisampleRenderTarget(ht),Gt.updateRenderTargetMipmap(ht))}R.setRenderTarget(ut,vt,Pt),R.setClearColor(Z,_t),jt!==void 0&&(k.viewport=jt),R.toneMapping=kt}function Js(y,L,W){const k=L.isScene===!0?L.overrideMaterial:null;for(let G=0,ht=y.length;G<ht;G++){const Et=y[G],{object:ut,geometry:vt,group:Pt}=Et;let kt=Et.material;kt.allowOverride===!0&&k!==null&&(kt=k),ut.layers.test(W.layers)&&zl(ut,L,W,vt,kt,Pt)}}function zl(y,L,W,k,G,ht){O!==null&&G.isNodeMaterial&&O.setObject(y,G),y.onBeforeRender(R,L,W,k,G,ht),y.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),G.onBeforeRender(R,L,W,k,y,ht),G.transparent===!0&&G.side===Ne&&G.forceSinglePass===!1?(G.side=en,G.needsUpdate=!0,R.renderBufferDirect(W,L,k,G,y,ht),G.side=wi,G.needsUpdate=!0,R.renderBufferDirect(W,L,k,G,y,ht),G.side=Ne):R.renderBufferDirect(W,L,k,G,y,ht),y.onAfterRender(R,L,W,k,G,ht)}function Gl(y){let L=0;for(const W of y)W.texture!==null&&L++;return L}function Ms(y,L,W){L.isScene!==!0&&(L=nn);const k=Ot.get(y),G=b.state.lights,ht=b.state.shadowsArray,Et=G.state.version,ut=J.getParameters(y,G.state,ht,L,W,b.state.lightProbeGridArray),vt=J.getProgramCacheKey(ut);let Pt=k.programs;k.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?L.environment:null,k.fog=L.fog;const kt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;k.envMap=T.get(y.envMap||k.environment,kt),k.envMapRotation=k.environment!==null&&y.envMap===null?L.environmentRotation:y.envMapRotation,Pt===void 0&&(y.addEventListener("dispose",Yt),Pt=new Map,k.programs=Pt,k.programVariants=new Map);let jt=Pt.get(vt);if(jt!==void 0){if(k.currentProgram===jt&&k.lightsStateVersion===Et)return Vl(y,ut),jt}else ut.uniforms=J.getUniforms(y),O!==null&&y.isNodeMaterial&&O.build(y,W,ut),y.onBeforeCompile(ut,R),jt=J.acquireProgram(ut,vt),Pt.set(vt,jt),k.uniforms=ut.uniforms;const At=k.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(At.clippingPlanes=K.uniform),Vl(y,ut),k.needsLights=Fh(y),k.lightsStateVersion=Et,k.needsLights&&(At.ambientLightColor.value=G.state.ambient,At.sunLights.value=G.state.sun,At.sunLightShadows.value=G.state.sunShadow,At.directionalLights.value=G.state.directional,At.directionalLightShadows.value=G.state.directionalShadow,At.spotLights.value=G.state.spot,At.spotLightShadows.value=G.state.spotShadow,At.rectAreaLights.value=G.state.rectArea,At.ltc_1.value=G.state.rectAreaLTC1,At.ltc_2.value=G.state.rectAreaLTC2,At.pointLights.value=G.state.point,At.pointLightShadows.value=G.state.pointShadow,At.hemisphereLights.value=G.state.hemi,At.sunShadowMatrix.value=G.state.sunShadowMatrix,At.sunShadowCascade.value=G.state.sunShadowCascade,At.directionalShadowMatrix.value=G.state.directionalShadowMatrix,At.spotLightMatrix.value=G.state.spotLightMatrix,At.spotLightMap.value=G.state.spotLightMap,At.pointShadowMatrix.value=G.state.pointShadowMatrix),k.numLightProbeGrids=Gl(b.state.lightProbeGridArray),k.currentProgram=jt,k.uniformsList=null,jt}function Dh(y,L,W,k,G){const ht=Ot.get(y),Et=ht.currentProgram.id+","+k+","+G;let ut=ht.programVariants.get(Et);return ut===void 0?(ut=Ms(y,L,W),ht.programVariants.set(Et,ut)):(ht.currentProgram=ut,ht.uniformsList=null,ht.outputColorSpace=k,ht.toneMapping=G),ut}function Hl(y){if(y.uniformsList===null){const L=y.currentProgram.getUniforms();y.uniformsList=Vr.seqWithValue(L.seq,y.uniforms)}return y.uniformsList}function Vl(y,L){const W=Ot.get(y);W.outputColorSpace=L.outputColorSpace,W.batching=L.batching,W.batchingColor=L.batchingColor,W.instancing=L.instancing,W.instancingColor=L.instancingColor,W.instancingMorph=L.instancingMorph,W.skinning=L.skinning,W.morphTargets=L.morphTargets,W.morphNormals=L.morphNormals,W.morphColors=L.morphColors,W.morphTargetsCount=L.morphTargetsCount,W.numClippingPlanes=L.numClippingPlanes,W.numIntersection=L.numClipIntersection,W.vertexAlphas=L.vertexAlphas,W.vertexTangents=L.vertexTangents,W.toneMapping=L.toneMapping}function Nh(y,L,W,k,G){L.isScene!==!0&&(L=nn),Gt.resetTextureUnits();const ht=L.fog,Et=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?L.environment:null,ut=j===null?R.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:te.workingColorSpace,vt=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Pt=T.get(k.envMap||Et,vt),kt=k.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,jt=!!W.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),At=!!W.morphAttributes.position,Kt=!!W.morphAttributes.normal,be=!!W.morphAttributes.color;let he=jn;k.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(he=R.toneMapping);const de=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ve=de!==void 0?de.length:0,wt=Ot.get(k),Ze=b.state.lights;if(Se===!0&&(ln===!0||y!==tt)){const fe=y===tt&&k.id===q;K.setState(k,y,fe)}let re=!1,mi=!1;k.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==Ze.state.version||G.isBatchedMesh&&wt.batching===!1||!G.isBatchedMesh&&wt.batching===!0||G.isBatchedMesh&&wt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&wt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&wt.instancing===!1||!G.isInstancedMesh&&wt.instancing===!0||G.isSkinnedMesh&&wt.skinning===!1||!G.isSkinnedMesh&&wt.skinning===!0||G.isInstancedMesh&&wt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&wt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&wt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&wt.instancingMorph===!1&&G.morphTexture!==null||wt.envMap!==Pt||k.fog===!0&&wt.fog!==ht||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==K.numPlanes||wt.numIntersection!==K.numIntersection)||wt.vertexAlphas!==kt||wt.vertexTangents!==jt||wt.morphTargets!==At||wt.morphNormals!==Kt||wt.morphColors!==be||wt.morphTargetsCount!==Ve||wt.numLightProbeGrids!==Gl(b.state.lightProbeGridArray)?re=!0:(wt.outputColorSpace!==ut||wt.toneMapping!==he)&&(mi=!0):(re=!0,wt.__version=k.version);let We=wt.currentProgram;(re===!0||mi===!0)&&(We=mi===!0?Dh(k,L,G,ut,he):Ms(k,L,G),O&&k.isNodeMaterial&&O.onUpdateProgram(k,We,wt));let Qs=!1,si=!1,gi=!1;const ne=We.getUniforms(),ke=wt.uniforms;if(ct.useProgram(We.program)&&(Qs=!0,si=!0,gi=!0),k.id!==q&&(q=k.id,si=!0),Qs||tt!==y){ct.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),ne.setValue(U,"projectionMatrix",y.projectionMatrix),ne.setValue(U,"viewMatrix",y.matrixWorldInverse);const De=ne.map.cameraPosition;De!==void 0&&De.setValue(U,xn.setFromMatrixPosition(y.matrixWorld)),xe.logarithmicDepthBuffer&&ne.setValue(U,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&ne.setValue(U,"isOrthographic",y.isOrthographicCamera===!0),tt!==y&&(tt=y,si=!0,gi=!0)}if(wt.needsLights&&(Ze.state.sunShadowMap.length>0&&ne.setValue(U,"sunShadowMap",Ze.state.sunShadowMap,Gt),Ze.state.directionalShadowMap.length>0&&ne.setValue(U,"directionalShadowMap",Ze.state.directionalShadowMap,Gt),Ze.state.spotShadowMap.length>0&&ne.setValue(U,"spotShadowMap",Ze.state.spotShadowMap,Gt),Ze.state.pointShadowMap.length>0&&ne.setValue(U,"pointShadowMap",Ze.state.pointShadowMap,Gt)),G.isSkinnedMesh){ne.setOptional(U,G,"bindMatrix"),ne.setOptional(U,G,"bindMatrixInverse");const fe=G.skeleton;fe&&(fe.boneTexture===null&&fe.computeBoneTexture(),ne.setValue(U,"boneTexture",fe.boneTexture,Gt))}G.isBatchedMesh&&(ne.setOptional(U,G,"batchingTexture"),ne.setValue(U,"batchingTexture",G._matricesTexture,Gt),ne.setOptional(U,G,"batchingIdTexture"),ne.setValue(U,"batchingIdTexture",G._indirectTexture,Gt),ne.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&ne.setValue(U,"batchingColorTexture",G._colorsTexture,Gt));const Mn=W.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&P.update(G,W,We),(si||wt.receiveShadow!==G.receiveShadow)&&(wt.receiveShadow=G.receiveShadow,ne.setValue(U,"receiveShadow",G.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&L.environment!==null&&(ke.envMapIntensity.value=L.environmentIntensity),ke.dfgLUT!==void 0&&(ke.dfgLUT.value=__()),si){if(ne.setValue(U,"toneMappingExposure",R.toneMappingExposure),wt.needsLights&&Uh(ke,gi),ht&&k.fog===!0&&ot.refreshFogUniforms(ke,ht),ot.refreshMaterialUniforms(ke,k,xt,Nt,b.state.transmissionRenderTarget[y.id]),wt.needsLights&&wt.numLightProbeGrids>0){const fe=E;let De=0;for(const Pn of b.state.lightProbeGridArray)Pn.texture!==null&&(fe.textures[De]=Pn.texture,fe.min[De]=Pn.boundingBox.min,fe.max[De]=Pn.boundingBox.max,fe.resolution[De]=Pn.resolution,fe.intensity[De]=Pn.intensity,De++);for(const Pn in fe)fe[Pn].length=De;ke.probesSH.value=fe.textures,ke.probesMin.value=fe.min,ke.probesMax.value=fe.max,ke.probesResolution.value=fe.resolution,ke.probesIntensity.value=fe.intensity}Vr.upload(U,Hl(wt),ke,Gt)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Vr.upload(U,Hl(wt),ke,Gt),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&ne.setValue(U,"center",G.center),ne.setValue(U,"modelViewMatrix",G.modelViewMatrix),ne.setValue(U,"normalMatrix",G.normalMatrix),ne.setValue(U,"modelMatrix",G.matrixWorld),k.uniformsGroups!==void 0){const fe=k.uniformsGroups;for(let De=0,Pn=fe.length;De<Pn;De++){const Xl=fe[De];pt.update(Xl,We),pt.bind(Xl,We)}}return We}function Uh(y,L){y.ambientLightColor.needsUpdate=L,y.sunLights.needsUpdate=L,y.sunLightShadows.needsUpdate=L,y.directionalLights.needsUpdate=L,y.directionalLightShadows.needsUpdate=L,y.pointLights.needsUpdate=L,y.pointLightShadows.needsUpdate=L,y.spotLights.needsUpdate=L,y.spotLightShadows.needsUpdate=L,y.rectAreaLights.needsUpdate=L,y.hemisphereLights.needsUpdate=L}function Fh(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(y,L,W){const k=Ot.get(y);k.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Ot.get(y.texture).__webglTexture=L,Ot.get(y.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:W,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,L){const W=Ot.get(y);W.__webglFramebuffer=L,W.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(y,L=0,W=0){j=y,Q=L,z=W;let k=null,G=!1,ht=!1;if(y){const ut=Ot.get(y);if(ut.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(U.FRAMEBUFFER,ut.__webglFramebuffer),Mt.copy(y.viewport),yt.copy(y.scissor),Zt=y.scissorTest,ct.viewport(Mt),ct.scissor(yt),ct.setScissorTest(Zt),q=-1;return}else if(ut.__webglFramebuffer===void 0)Gt.setupRenderTarget(y);else if(ut.__hasExternalTextures)Gt.rebindTextures(y,Ot.get(y.texture).__webglTexture,Ot.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const kt=y.depthTexture;if(ut.__boundDepthTexture!==kt){if(kt!==null&&Ot.has(kt)&&(y.width!==kt.image.width||y.height!==kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(y)}}const vt=y.texture;(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)&&(ht=!0);const Pt=Ot.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Pt[L])?k=Pt[L][W]:k=Pt[L],G=!0):y.samples>0&&Gt.useMultisampledRTT(y)===!1?k=Ot.get(y).__webglMultisampledFramebuffer:Array.isArray(Pt)?k=Pt[W]:k=Pt,Mt.copy(y.viewport),yt.copy(y.scissor),Zt=y.scissorTest}else Mt.copy(Ft).multiplyScalar(xt).round(),yt.copy(oe).multiplyScalar(xt).round(),Zt=me;if(W!==0&&(k=D),ct.bindFramebuffer(U.FRAMEBUFFER,k)&&ct.drawBuffers(y,k),ct.viewport(Mt),ct.scissor(yt),ct.setScissorTest(Zt),G){const ut=Ot.get(y.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+L,ut.__webglTexture,W)}else if(ht){const ut=L;for(let vt=0;vt<y.textures.length;vt++){const Pt=Ot.get(y.textures[vt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+vt,Pt.__webglTexture,W,ut)}}else if(y!==null&&W!==0){const ut=Ot.get(y.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ut.__webglTexture,W)}q=-1};function Wl(y){const L=Ot.get(y);return(L.__readFormat!==y.format||L.__readType!==y.type)&&(L.__readFormat=y.format,L.__readType=y.type,L.__formatReadable=xe.textureFormatReadable(y.format),L.__typeReadable=xe.textureTypeReadable(y.type)),L}this.readRenderTargetPixels=function(y,L,W,k,G,ht,Et,ut=0){if(!(y&&y.isWebGLRenderTarget)){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=Ot.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Et!==void 0&&(vt=vt[Et]),Array.isArray(vt)&&(vt=vt[0]),vt){const Pt=ct.getBoundFramebuffer(U.READ_FRAMEBUFFER);ct.bindFramebuffer(U.READ_FRAMEBUFFER,vt);try{const kt=y.textures[ut],jt=kt.format,At=kt.type;y.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ut);const Kt=Wl(kt);if(Kt.__formatReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Kt.__typeReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=y.width-k&&W>=0&&W<=y.height-G&&U.readPixels(L,W,k,G,rt.convert(jt),rt.convert(At),ht)}finally{ct.bindFramebuffer(U.READ_FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(y,L,W,k,G,ht,Et,ut=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=Ot.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Et!==void 0&&(vt=vt[Et]),Array.isArray(vt)&&(vt=vt[0]),vt)if(L>=0&&L<=y.width-k&&W>=0&&W<=y.height-G){const Pt=ct.getBoundFramebuffer(U.READ_FRAMEBUFFER);ct.bindFramebuffer(U.READ_FRAMEBUFFER,vt);const kt=y.textures[ut],jt=kt.format,At=kt.type;y.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ut);const Kt=Wl(kt);if(Kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const be=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,be),U.bufferData(U.PIXEL_PACK_BUFFER,ht.byteLength,U.STREAM_READ),U.readPixels(L,W,k,G,rt.convert(jt),rt.convert(At),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(U.READ_FRAMEBUFFER,Pt);const he=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Nu(U,he,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,be),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ht),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(be),U.deleteSync(he),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,L=null,W=0){const k=Math.pow(2,-W),G=Math.floor(y.image.width*k),ht=Math.floor(y.image.height*k),Et=L!==null?L.x:0,ut=L!==null?L.y:0;Gt.setTexture2D(y,0),ct.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,Et,ut,G,ht),ct.unbindTexture()},this.copyTextureToTexture=function(y,L,W=null,k=null,G=0,ht=0){let Et,ut,vt,Pt,kt,jt,At,Kt,be;const he=y.isCompressedTexture?y.mipmaps[ht]:y.image;if(W!==null)Et=W.max.x-W.min.x,ut=W.max.y-W.min.y,vt=W.isBox3?W.max.z-W.min.z:1,Pt=W.min.x,kt=W.min.y,jt=W.isBox3?W.min.z:0;else{const ne=Math.pow(2,-G);Et=Math.floor(y.width*ne),ut=Math.floor(y.height*ne),y.isDataArrayTexture?vt=he.depth:y.isData3DTexture?vt=Math.floor(he.depth*ne):vt=1,Pt=0,kt=0,jt=0}k!==null?(At=k.x,Kt=k.y,be=k.z):(At=0,Kt=0,be=0);const de=rt.convert(L.format),Ve=rt.convert(L.type);let wt;L.isData3DTexture?(Gt.setTexture3D(L,0),wt=U.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Gt.setTexture2DArray(L,0),wt=U.TEXTURE_2D_ARRAY):(Gt.setTexture2D(L,0),wt=U.TEXTURE_2D),ct.activeTexture(U.TEXTURE0),ct.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,L.flipY),ct.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),ct.pixelStorei(U.UNPACK_ALIGNMENT,L.unpackAlignment);const Ze=ct.getParameter(U.UNPACK_ROW_LENGTH),re=ct.getParameter(U.UNPACK_IMAGE_HEIGHT),mi=ct.getParameter(U.UNPACK_SKIP_PIXELS),We=ct.getParameter(U.UNPACK_SKIP_ROWS),Qs=ct.getParameter(U.UNPACK_SKIP_IMAGES);ct.pixelStorei(U.UNPACK_ROW_LENGTH,he.width),ct.pixelStorei(U.UNPACK_IMAGE_HEIGHT,he.height),ct.pixelStorei(U.UNPACK_SKIP_PIXELS,Pt),ct.pixelStorei(U.UNPACK_SKIP_ROWS,kt),ct.pixelStorei(U.UNPACK_SKIP_IMAGES,jt);const si=y.isDataArrayTexture||y.isData3DTexture,gi=L.isDataArrayTexture||L.isData3DTexture;if(y.isDepthTexture){const ne=Ot.get(y),ke=Ot.get(L),Mn=Ot.get(ne.__renderTarget),fe=Ot.get(ke.__renderTarget);ct.bindFramebuffer(U.READ_FRAMEBUFFER,Mn.__webglFramebuffer),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let De=0;De<vt;De++)si&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ot.get(y).__webglTexture,G,jt+De),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ot.get(L).__webglTexture,ht,be+De)),U.blitFramebuffer(Pt,kt,Pt+Et,kt+ut,At,Kt,At+Et,Kt+ut,U.DEPTH_BUFFER_BIT,U.NEAREST);ct.bindFramebuffer(U.READ_FRAMEBUFFER,null),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||y.isRenderTargetTexture||Ot.has(y)){const ne=Ot.get(y),ke=Ot.get(L);ct.bindFramebuffer(U.READ_FRAMEBUFFER,H),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,V);for(let Mn=0;Mn<vt;Mn++)si?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ne.__webglTexture,G,jt+Mn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ne.__webglTexture,G),gi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ke.__webglTexture,ht,be+Mn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ke.__webglTexture,ht),G!==0?U.blitFramebuffer(Pt,kt,Pt+Et,kt+ut,At,Kt,At+Et,Kt+ut,U.COLOR_BUFFER_BIT,U.NEAREST):gi?U.copyTexSubImage3D(wt,ht,At,Kt,be+Mn,Pt,kt,Et,ut):U.copyTexSubImage2D(wt,ht,At,Kt,Pt,kt,Et,ut);ct.bindFramebuffer(U.READ_FRAMEBUFFER,null),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else gi?y.isDataTexture||y.isData3DTexture?U.texSubImage3D(wt,ht,At,Kt,be,Et,ut,vt,de,Ve,he.data):L.isCompressedArrayTexture?U.compressedTexSubImage3D(wt,ht,At,Kt,be,he.width,he.height,vt,de,he.data):U.texSubImage3D(wt,ht,At,Kt,be,Et,ut,vt,de,Ve,he):y.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ht,At,Kt,Et,ut,de,Ve,he.data):y.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ht,At,Kt,he.width,he.height,de,he.data):U.texSubImage2D(U.TEXTURE_2D,ht,At,Kt,Et,ut,de,Ve,he);ct.pixelStorei(U.UNPACK_ROW_LENGTH,Ze),ct.pixelStorei(U.UNPACK_IMAGE_HEIGHT,re),ct.pixelStorei(U.UNPACK_SKIP_PIXELS,mi),ct.pixelStorei(U.UNPACK_SKIP_ROWS,We),ct.pixelStorei(U.UNPACK_SKIP_IMAGES,Qs),ht===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&U.generateMipmap(wt),ct.unbindTexture()},this.initRenderTarget=function(y){Ot.get(y).__webglFramebuffer===void 0&&Gt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Gt.setTextureCube(y,0):y.isData3DTexture?Gt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Gt.setTexture2DArray(y,0):Gt.setTexture2D(y,0),ct.unbindTexture()},this.resetState=function(){Q=0,z=0,j=null,ct.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}}function Ys(s,t){const e=document.createElement("canvas");e.width=s,e.height=t;const n=e.getContext("2d",{willReadFrequently:!0});return[e,n]}function so(s,t,e=1){const n=new Ei(s);return n.wrapS=zs,n.wrapT=zs,n.repeat.set(e,e),n.anisotropy=8,n.colorSpace=t?ze:On,n.needsUpdate=!0,n}function x_(s,t){const e=new Float32Array(s*s);for(let n=0;n<s;n++)for(let i=0;i<s;i++)e[n*s+i]=t(i/s,n/s);return e}function v_(s,t,e){const[n,i]=Ys(t,t),r=i.createImageData(t,t),a=(o,l)=>s[(l+t)%t*t+(o+t)%t];for(let o=0;o<t;o++)for(let l=0;l<t;l++){const c=(a(l+1,o)-a(l-1,o))*e,h=(a(l,o+1)-a(l,o-1))*e,d=-c,u=-h,f=1,_=Math.hypot(d,u,f)||1,x=(o*t+l)*4;r.data[x]=(d/_*.5+.5)*255,r.data[x+1]=(u/_*.5+.5)*255,r.data[x+2]=(f/_*.5+.5)*255,r.data[x+3]=255}return i.putImageData(r,0,0),n}function M_(s,t,e,n){const[i,r]=Ys(t,t),a=r.createImageData(t,t);for(let o=0;o<s.length;o++){const l=Math.max(0,Math.min(255,e+s[o]*(n-e)));a.data[o*4]=l,a.data[o*4+1]=l,a.data[o*4+2]=l,a.data[o*4+3]=255}return r.putImageData(a,0,0),i}function $s(s,t,e,n,i,r,a){const[o,l]=Ys(s,s);t(l,s);const c=x_(s,e);return{map:so(o,!0,a),normalMap:so(v_(c,s,n),!1,a),roughnessMap:so(M_(c,s,i,r),!1,a)}}function y_(){return $s(512,(s,t)=>{const e=s.createImageData(t,t);for(let n=0;n<t;n++)for(let i=0;i<t;i++){const r=pe(i*.035,n*.035),a=pe(i*.11+8,n*.11),o=Math.abs(pe(i*.08,n*.08)-.5);let l=148+r*52,c=78+r*28,h=38+r*16;a>.62&&(l+=18,c+=8),o<.035&&(l*=.55,c*=.5,h*=.45);const d=gn(i,n)*18,u=(n*t+i)*4;e.data[u]=l+d,e.data[u+1]=c+d*.6,e.data[u+2]=h+d*.3,e.data[u+3]=255}s.putImageData(e,0,0)},(s,t)=>pe(s*18,t*18)*.7+pe(s*46,t*46)*.3,3.2,170,235,18)}function Si(s,t){return $s(256,(e,n)=>{const i=e.createImageData(n,n);for(let r=0;r<n;r++)for(let a=0;a<n;a++){const o=pe(a*.07,r*.07),l=Math.max(0,pe(a*.05+3,r*.05)-(1-t)),c=gn(a*.3,r)>.985?30:0,h=(r*n+a)*4;i.data[h]=s[0]*(.75+o*.35)+l*90+c,i.data[h+1]=s[1]*(.75+o*.3)+l*40+c*.5,i.data[h+2]=s[2]*(.75+o*.25)+l*12,i.data[h+3]=255}e.putImageData(i,0,0),e.strokeStyle="rgba(20,16,12,0.25)";for(let r=0;r<18;r++)e.beginPath(),e.moveTo(gn(r,2)*n,gn(r,5)*n),e.lineTo(gn(r,7)*n,gn(r,9)*n),e.stroke()},(e,n)=>pe(e*16,n*16)*.6+(gn(e*40,n*40)>.97?1:0),2.8,70,180,2)}function S_(){return $s(256,(s,t)=>{const e=s.createImageData(t,t);for(let n=0;n<t;n++)for(let i=0;i<t;i++){const r=pe(i*.09,n*.09),a=(n*t+i)*4;e.data[a]=92+r*50,e.data[a+1]=48+r*22,e.data[a+2]=32+r*14,e.data[a+3]=255}s.putImageData(e,0,0)},(s,t)=>pe(s*20,t*20),3.5,160,220,2)}function b_(){return $s(128,(s,t)=>{s.fillStyle="#d8ccb0",s.fillRect(0,0,t,t);const e=s.getImageData(0,0,t,t);for(let n=0;n<e.data.length;n+=4){const i=gn(n,n*.1)*24;e.data[n]=210+i,e.data[n+1]=196+i*.8,e.data[n+2]=164+i*.5}s.putImageData(e,0,0)},(s,t)=>pe(s*14,t*14),1.8,120,180,1)}function E_(){return $s(256,(s,t)=>{const e=s.createImageData(t,t);for(let n=0;n<t;n++)for(let i=0;i<t;i++){const r=pe(i*.06,n*.06),a=Math.sin(n*.18+r*4)*.5+.5,o=(n*t+i)*4;e.data[o]=110+r*40+a*28,e.data[o+1]=62+r*22+a*12,e.data[o+2]=40+r*12,e.data[o+3]=255}s.putImageData(e,0,0)},(s,t)=>pe(s*12,t*12)*.5+Math.sin(t*28)*.15,4.2,150,220,3)}function w_(s,t,e){return t<0||e<0||t>=s.cols||e>=s.rows?3:s.tiles[e*s.cols+t]??0}function bi(s,t,e){const n=t/s.tile-.5,i=e/s.tile-.5,r=Math.floor(n),a=Math.floor(i),o=n-r,l=i-a,c=(_,x)=>w_(s,_,x)===1?1:0,h=c(r,a),d=c(r+1,a),u=c(r,a+1),f=c(r+1,a+1);return h*(1-o)*(1-l)+d*o*(1-l)+u*(1-o)*l+f*o*l}function T_(s){const e=Math.floor(s.w*1),n=Math.floor(s.h*1),[i,r]=Ys(e,n),a=r.createImageData(e,n);for(let l=0;l<n;l++)for(let c=0;c<e;c++){const h=c/1,d=l/1,u=Math.min(s.cols-1,Math.floor(h/s.tile)),f=Math.min(s.rows-1,Math.floor(d/s.tile)),_=s.tiles[f*s.cols+u]??0,x=pe(h*.02,d*.02),p=pe(h*.07+4,d*.07),g=pe(h*.18,d*.18);let v=198+x*28+g*8,w=142+x*20+g*5,E=68+x*12;const A=bi(s,h,d);if(A>.04){const m=Math.abs(pe(h*.11,d*.11)-.5);let S=52+p*18,C=48+p*14,R=42+p*12;if(m<.04&&(S*=.55,C*=.55,R*=.55),A>.9){const O=bi(s,h+8,d)-bi(s,h-8,d),D=bi(s,h,d+8)-bi(s,h,d-8),H=Math.hypot(O,D)||1,V=-D/H,Q=O/H,z=Math.min(bi(s,h+V*10,d+Q*10),bi(s,h-V*10,d-Q*10)),j=Math.abs(O)>Math.abs(D)?d:h;z<.86&&Math.abs(j%46)<18&&p>.18&&(S=198,C=194,R=180)}const I=Math.min(1,A*1.15);v=v*(1-I)+S*I,w=w*(1-I)+C*I,E=E*(1-I)+R*I}else if(_===2){const m=Math.abs(pe(h*.21,d*.21)-.5);v=176+x*18-m*22,w=128+x*12-m*14,E=64+x*8-m*8}else if(_===3){const m=Math.sin(d*.11+x*5)*.5+.5;v=186+x*22+m*18,w=136+x*14+m*10,E=72+x*8+m*6}else _===4&&(v=28+x*10,w=18+x*6,E=12);p>.78&&_===0&&A<.04&&(v-=18,w-=12,E-=6),_===0&&A<.04&&g>.7&&p<.38&&(v-=6,w+=4,E-=2);const b=(l*e+c)*4;a.data[b]=v,a.data[b+1]=w,a.data[b+2]=E,a.data[b+3]=255}r.putImageData(a,0,0);for(const l of s.decor){const c=l.x*1,h=l.y*1;r.save(),r.translate(c,h),r.rotate(l.rot),l.kind==="crack"&&(r.strokeStyle="rgba(50,28,14,0.45)",r.beginPath(),r.moveTo(-8,0),r.lineTo(8,2),r.stroke()),r.restore()}const o=new Ei(i);return o.colorSpace=ze,o.anisotropy=8,o.needsUpdate=!0,o}function A_(){const[s,t]=Ys(256,256),e=t.createImageData(256,256);for(let i=0;i<256;i++)for(let r=0;r<256;r++){const a=r-128,o=i-128,l=Math.hypot(a,o)/128,c=pe(r*.05,i*.05),h=(i*256+r)*4,d=Math.max(0,1-l)*(40+c*50);e.data[h]=12+d*.4,e.data[h+1]=10+d*.25,e.data[h+2]=8+d*.7,e.data[h+3]=l<.98?255:0}t.putImageData(e,0,0);const n=new Ei(s);return n.colorSpace=ze,n.needsUpdate=!0,n}function Nn(s,t,e,n=16777215){return new we({map:s.map,normalMap:s.normalMap,roughnessMap:s.roughnessMap,metalness:t,roughness:e,color:n})}function mh(){return{olive:Nn(Si([78,96,52],.28),.42,.55),cobalt:Nn(Si([86,112,124],.2),.52,.42),steel:Nn(Si([168,172,176],.16),.62,.36),rust:Nn(Si([138,74,40],.72),.48,.62),crimson:Nn(Si([132,68,38],.28),.38,.48),canvas:new we({color:12889734,roughness:.86,metalness:.03}),dark:Nn(Si([42,40,38],.4),.6,.5),concrete:Nn(Si([128,118,102],.15),.08,.86),hide:Nn(S_(),.04,.82),bone:Nn(b_(),.05,.62),rock:Nn(E_(),.04,.9),rubber:new we({color:1710102,roughness:.92,metalness:.05}),glass:new we({color:6981784,roughness:.15,metalness:.4,transparent:!0,opacity:.7}),khaki:new we({color:12889720,roughness:.74,metalness:.04}),flesh:new we({color:11889224,roughness:.68,metalness:.02}),chitin:new we({color:9063980,roughness:.46,metalness:.16}),oil:new Qd({color:789e3,roughness:.12,metalness:.35,clearcoat:.8,clearcoatRoughness:.18}),sandbag:new we({color:10126424,roughness:.9,metalness:.02}),lamp:new we({color:16764006,emissive:16755251,emissiveIntensity:.8,roughness:.3}),dome:new we({color:7177360,roughness:.36,metalness:.42}),flagBlue:new we({color:6123584,roughness:.7,metalness:.05,side:Ne}),flagWhite:new we({color:15921386,roughness:.7,metalness:.04,side:Ne}),fire:new we({color:16756800,emissive:16738840,emissiveIntensity:1.4,roughness:.4}),foliage:new we({color:9075256,roughness:.88,metalness:.02}),trunk:new we({color:5913122,roughness:.92,metalness:.02}),stripe:new we({color:7174725,roughness:.55,metalness:.12})}}function Le(s,t,e=0,n=0,i=0,r=0,a=0,o=0){const l=new ce(s,t);return l.position.set(e,n,i),l.rotation.set(r,a,o),l.castShadow=!0,l.receiveShadow=!0,l}function X(s,t,e,n,i=0,r=0,a=0){return Le(new ni(s,t,e),n,i,r,a)}function st(s,t,e,n,i=0,r=0,a=0,o=0,l=0,c=14){return Le(new Ri(s,t,e,c),n,i,r,a,o,0,l)}function Me(s,t,e=0,n=0,i=0,r=1,a=1,o=1){const l=Le(new rs(s,14,12),t,e,n,i);return l.scale.set(r,a,o),l}function mn(s,t,e,n=0,i=0,r=0,a=0,o=0){return Le(new El(s,t,5,10),e,n,i,r,a,0,o)}function fn(s,t,e,n,i=3.2){const r=new Wt;return r.add(st(i,i,2.2,t,0,0,0,0,Math.PI/2,14)),r.add(st(i*.45,i*.45,2.4,s,0,0,0,0,Math.PI/2,10)),r.position.set(e,i,n),r.userData.wheel=!0,r}function Un(s,t,e){const n=new Wt;return n.add(st(1.6,2.1,2.4,s.dark,0,1.2,0,0,0,8)),n.add(Me(1.5,s.fire,0,3.1,0,.8,1.3,.8)),n.position.set(t,0,e),n.name="brazier",n}function R_(s,t,e,n){s.add(X(2.6,3.2,n,t.dark,-e/2-.4,2.4,0)),s.add(X(2.6,3.2,n,t.dark,e/2+.4,2.4,0));const i=Math.max(4,Math.floor(n/3.2));for(let r=0;r<i;r++){const a=-n/2+1.6+r*((n-3.2)/Math.max(1,i-1));s.add(st(1.5,1.5,2.6,t.rubber,-e/2-.4,2,a,0,Math.PI/2,10)),s.add(st(1.5,1.5,2.6,t.rubber,e/2+.4,2,a,0,Math.PI/2,10))}}function Ji(s){const t=s.clone(!0);return t.traverse(e=>{const n=e;n.isMesh&&(Array.isArray(n.material)?n.material=n.material.map(i=>i.clone()):n.material=n.material.clone())}),t}function id(s,t,e,n,i){const r=new Wt;r.name=s<0?"legL":"legR",r.position.set(s*(i?.92:.78),7.18,.04);const a=i?.46:.38;r.add(mn(a,2.15,t,0,-1.55,.02)),r.add(Me(a*.92,t,0,-2.95,.04,1,.72,1)),n&&r.add(X(.78,.42,.28,n,0,-2.92,.42)),i&&r.add(X(.7,.55,.22,t,s*.12,-1.2,.38));const o=new Wt;o.name=s<0?"shinL":"shinR",o.position.set(0,-3.12,.02);const l=i?.38:.32;return o.add(mn(l,1.85,t,0,-1.28,.02)),o.add(X(i?.92:.78,.62,1.42,e,0,-2.72,.28)),o.add(X(i?.98:.84,.16,1.52,e,0,-3.08,.32)),o.add(X(.7,.28,.42,e,0,-2.48,.92)),r.add(o),r}function sd(s,t,e,n,i){const r=new Wt;r.name=s<0?"armL":"armR",r.position.set(s*(i?2.55:2.12),i?10.95:11.42,i?.18:.16),r.rotation.z=s*(i?.18:.06),r.rotation.x=i?-.35:-.55,r.rotation.y=s*(i?-.12:-.28),r.userData.restX=r.rotation.x;const a=i?.5:.36;r.add(X(i?1.45:1.18,i?.68:.5,i?1.5:1.22,n,s*.2,.14,.04)),r.add(mn(a,1.45,t,0,-1.05,.1));const o=new Wt;o.name=s<0?"foreL":"foreR",o.position.set(0,-2.05,.08),o.rotation.x=i?-.85:-.72,o.rotation.y=s*(i?-.35:-.55),o.rotation.z=s*.12,o.userData.restX=o.rotation.x;const l=i?.4:.3;return o.add(Me(l*1.05,t,0,0,0,1,.8,1)),o.add(mn(l,1.35,t,0,-.95,.08)),o.add(X(i?.62:.5,.42,.7,e,0,-1.82,.16)),r.add(o),r}function rd(s,t,e){const n=e?8.8:6.6;s.add(X(.42,.5,1.65,t.dark,0,.02,-1.4)),s.add(X(.34,.78,.48,t.dark,0,-.3,-1.95)),s.add(X(.62,.7,2.25,t.steel,0,.06,.22)),s.add(X(.36,1.05,.48,t.dark,0,-.52,-.05)),s.add(X(.28,.78,.62,t.dark,0,-.46,.58)),s.add(st(.16,.18,n,t.dark,0,.16,1.4+n*.42,Math.PI/2,0,8)),s.add(X(.2,.26,.6,t.steel,0,.42,.95)),s.add(X(.24,.2,1.45,t.dark,0,-.08,1.6)),e?(s.add(st(.2,.2,1.35,t.steel,0,.48,.15,Math.PI/2,0,8)),s.add(X(.12,.12,.45,t.dark,0,.48,.9)),s.add(st(.08,.08,.7,t.steel,0,.14,1.35+n*.42+n*.48,Math.PI/2,0,6))):s.add(X(.2,.18,.85,t.steel,0,.32,2.4))}function C_(s,t){s.add(X(.5,.58,1.8,t.rust,0,.02,-1.25)),s.add(X(.62,.68,1.65,t.dark,0,.06,.18)),s.add(st(.2,.22,5.4,t.steel,0,.16,2.4,Math.PI/2,0,8)),s.add(st(.15,.15,4.3,t.dark,0,-.12,2.1,Math.PI/2,0,8)),s.add(X(.68,.38,1.2,t.rust,0,-.08,1.1)),s.add(X(.32,.78,.42,t.rust,0,-.34,-.15))}function P_(s,t){s.add(X(.7,.68,2.05,t.dark,0,0,-.25)),s.add(st(.26,.3,4.4,t.steel,0,.1,2.05,Math.PI/2,0,8)),s.add(st(.4,.26,.7,t.rust,0,.1,4.35,Math.PI/2,0,8)),s.add(X(.28,.7,.4,t.dark,0,-.4,-.1)),s.add(st(.08,.08,2.2,t.rubber,.32,-.28,-.7,.7,0,6))}function ad(s,t,e){const n=new Wt;n.name=e<0?"clubL":"clubR",n.position.set(e*1.05,.15,.55),n.rotation.x=-1.25,n.rotation.z=e*.42,n.rotation.y=e*.18,n.add(st(.2,.3,4.6,t.rust,0,1.7,0,0,0,7)),n.add(X(.95,.75,.95,t.bone,0,3.85,0)),n.add(st(.1,.02,1.15,t.bone,.52,3.9,.05,0,.45,5)),n.add(st(.1,.02,1.05,t.bone,-.46,4.05,.12,0,-.4,5)),n.add(st(.08,.02,.9,t.bone,.05,4.2,.4,.55,0,5)),s.add(n)}function L_(s,t,e){const n=new Wt;n.userData.infantry=!0;const i=t==="evolved",r=i?e.flesh:e.khaki,a=i?e.hide:e.olive,o=i?e.rust:e.cobalt,l=i?e.bone:e.steel,c=i?e.rust:e.dark,h=i?e.canvas:e.olive;n.add(id(-1,h,c,i?null:e.steel,i)),n.add(id(1,h,c,i?null:e.steel,i));const d=new Wt;d.name="torso",d.position.set(0,0,0),d.userData.restX=i?.26:.04,d.rotation.x=i?.26:.04,d.add(X(i?2.7:2.28,1.05,1.48,a,0,7.28,.02)),d.add(X(i?2.85:2.42,.28,1.6,e.dark,0,7.78,.04)),d.add(X(.42,.38,.28,i?e.bone:e.steel,-.85,7.72,.78)),d.add(X(.42,.38,.28,i?e.bone:e.steel,.85,7.72,.78)),d.add(X(i?2.45:2.05,1.15,1.32,a,0,8.48,.04)),d.add(X(i?3.55:2.95,2.35,i?1.95:1.62,o,0,10.15,.08)),d.add(X(i?3.9:3.2,.62,i?2.1:1.72,a,0,11.28,.04)),d.add(X(.95,1.45,.22,i?e.bone:e.steel,-.95,10.25,.95)),d.add(X(.95,1.45,.22,i?e.bone:e.steel,.95,10.25,.95)),i?(d.add(X(.22,2.15,.18,e.rust,-1.35,10.15,.92)),d.add(X(.22,2.35,.18,e.rust,1.22,10.05,.92)),d.add(X(1.7,.22,.18,e.bone,.15,11.05,1.02)),d.add(X(.55,.7,.28,e.bone,-1.55,11.15,.15)),d.add(mn(.42,.7,r,-1.85,10.55,.2,0,.4))):(d.add(X(2.15,.16,.14,e.steel,0,11.05,.95)),d.add(X(.55,.7,.22,e.dark,-1.15,9.55,.95)),d.add(X(.55,.7,.22,e.dark,1.15,9.55,.95))),d.add(sd(-1,i?r:a,r,l,i)),d.add(sd(1,i?r:a,r,l,i));const u=new Wt;u.name="head",u.position.set(0,i?11.85:12.18,i?.28:.06),u.add(st(.24,.3,.5,r,0,-.16,0,0,0,8)),u.add(X(i?.92:1.02,i?1.05:1.18,i?.9:.98,r,0,.58,.04)),u.add(X(.22,.18,.28,r,0,.48,.58)),u.add(X(.78,.16,.12,e.dark,0,.78,.52)),i?s==="berserker"?(u.add(X(.14,1.05,.22,e.crimson,0,1.52,-.18)),u.add(X(.12,.85,.18,e.crimson,.02,1.62,.12)),u.add(X(.1,.7,.16,e.crimson,-.02,1.55,.38)),u.add(X(.95,.32,.16,e.bone,0,.32,.55)),u.add(X(.32,.12,.1,e.dark,-.22,.78,.54)),u.add(X(.32,.12,.1,e.dark,.22,.78,.54)),u.add(X(.18,.55,.7,e.flesh,.52,.55,-.05))):s==="shotgunner"?(u.add(X(1.22,.55,1.15,e.hide,0,1.12,-.04)),u.add(X(1.28,.7,.42,e.hide,0,.68,.32)),u.add(X(.9,.18,.1,e.dark,0,.72,.58)),u.add(X(.32,.7,.55,e.crimson,.62,.58,-.12)),u.add(X(.7,.22,.9,e.hide,-.15,1.28,-.35))):(u.add(X(1.12,.85,1.02,e.dark,0,.7,.08)),u.add(st(.18,.18,.16,e.glass,-.24,.82,.58,Math.PI/2,0,8)),u.add(st(.18,.18,.16,e.glass,.24,.82,.58,Math.PI/2,0,8)),u.add(st(.16,.2,.48,e.steel,0,.32,.62,Math.PI/2,0,8)),u.add(X(.95,.22,.72,e.rust,0,1.22,-.02)),u.add(X(.7,.55,.18,e.rust,.15,.95,-.48))):(u.add(X(1.38,.58,1.32,e.steel,0,1.14,-.02)),u.add(X(1.62,.14,1.55,e.steel,0,.86,.08)),u.add(X(1.22,.26,.14,e.dark,0,.68,.58)),u.add(X(1.02,.14,.1,e.glass,0,.7,.68)),u.add(X(.12,.55,.12,e.dark,-.62,.62,.04)),u.add(X(.12,.55,.12,e.dark,.62,.62,.04)),u.add(X(.18,.28,.7,e.steel,0,1.28,-.35)),s==="sniper"&&(u.add(X(1.15,.18,.42,e.dark,0,.92,.48)),u.add(st(.11,.11,.5,e.steel,.32,.98,.78,Math.PI/2,0,8))),s==="flamer"&&(u.add(X(1.15,.48,.22,e.dark,0,.52,.62)),u.add(st(.16,.16,.24,e.steel,-.26,.54,.78,Math.PI/2,0,8)),u.add(st(.16,.16,.24,e.steel,.26,.54,.78,Math.PI/2,0,8)))),d.add(u),s==="flamer"||s==="rioter"?(d.add(st(.48,.48,2.55,e.rust,-.62,10.15,-1.22,0,0,10)),d.add(st(.48,.48,2.55,e.rust,.62,10.15,-1.22,0,0,10)),d.add(X(1.7,.28,.55,e.dark,0,11.35,-1.22)),d.add(st(.08,.08,2.15,e.rubber,.85,9.15,-.55,.85,0,6))):i?(d.add(X(1.7,1.65,.7,e.hide,.12,10.15,-1.15)),d.add(X(.55,1.05,.28,e.bone,-1.05,10.85,-1.05)),d.add(X(.7,.22,1.15,e.rust,.2,11.05,-1.15))):(d.add(X(1.85,2.05,.85,e.dark,0,10.15,-1.15)),d.add(X(1.35,.28,.55,e.steel,0,11.05,-1.15)),d.add(X(.7,.55,.35,e.dark,0,9.35,-1.45)));const f=new Wt;return f.name="weapon",f.userData.restZ=i?2.55:2.25,f.userData.restX=i?.08:-.04,f.userData.restY=s==="berserker"?0:-.18,f.position.set(s==="berserker"?0:.05,i?9.55:9.62,f.userData.restZ),f.rotation.x=-.04,f.rotation.y=f.userData.restY,s==="berserker"?(ad(f,e,-1),ad(f,e,1),n.userData.muzzle=new N(1.35,8.6,2.8)):s==="shotgunner"?(C_(f,e),n.userData.muzzle=new N(.22,9.85,5.6)):s==="flamer"||s==="rioter"?(P_(f,e),n.userData.muzzle=new N(.22,9.85,5.8)):s==="sniper"?(rd(f,e,!0),n.userData.muzzle=new N(.22,9.9,7.4)):(rd(f,e,!1),n.userData.muzzle=new N(.22,9.85,6.2)),d.add(f),n.add(d),n}function gh(s,t,e){if(s==="rifleman"||s==="flamer"||s==="sniper"||s==="berserker"||s==="shotgunner"||s==="rioter")return L_(s,t,e);const n=new Wt;if(s==="tanker"||s==="mutant_tanker"){const i=s==="tanker"?e.olive:e.rust;n.add(X(10.4,1.4,21,e.dark,0,2.2,0)),n.add(Me(4.6,i,0,5.6,8,1.15,.85,1.05)),n.add(X(7.6,2.6,2.4,e.glass,0,7.2,10.6));const r=st(5.1,5.1,15.6,s==="tanker"?e.steel:e.hide,0,7.2,-3,Math.PI/2,0,16);return n.add(r),n.add(st(5.35,5.35,1,i,0,7.2,4.2,Math.PI/2,0,16)),n.add(st(5.35,5.35,1,i,0,7.2,-10.2,Math.PI/2,0,16)),n.add(fn(e.steel,e.rubber,-5.4,8,3.05)),n.add(fn(e.steel,e.rubber,5.4,8,3.05)),n.add(fn(e.steel,e.rubber,-5.4,-2,3.05)),n.add(fn(e.steel,e.rubber,5.4,-2,3.05)),n.add(fn(e.steel,e.rubber,-5.4,-7.2,3.05)),n.add(fn(e.steel,e.rubber,5.4,-7.2,3.05)),n.userData.tankFill=r,n}if(s==="dirtbike")return n.add(mn(1.05,5.2,e.olive,0,4.4,0,Math.PI/2)),n.add(X(1.7,1.1,2.4,e.steel,0,5.35,-.15)),n.add(X(1.55,1.7,1.15,e.cobalt,0,6.55,-.55)),n.add(X(1.85,.42,1.25,e.dark,0,7.35,-.45)),n.add(X(.95,1.05,.9,e.khaki,0,8.15,-.35)),n.add(X(1.15,.42,1.1,e.steel,0,8.72,-.38)),n.add(X(1.22,.1,1.18,e.steel,0,8.52,-.28)),n.add(X(.85,.16,.1,e.dark,0,8.22,.12)),n.add(mn(.28,1.15,e.olive,-.85,6.85,.15,.7,.35)),n.add(mn(.28,1.15,e.olive,.85,6.85,.15,.7,-.35)),n.add(mn(.26,1.35,e.olive,-.55,5.15,-.15,.9,.15)),n.add(mn(.26,1.35,e.olive,.55,5.15,-.15,.9,-.15)),n.add(X(.55,.35,.95,e.dark,-.55,4.35,.35)),n.add(X(.55,.35,.95,e.dark,.55,4.35,.35)),n.add(fn(e.steel,e.rubber,0,4.6,2.6)),n.add(fn(e.steel,e.rubber,0,-4.2,2.6)),n.add(st(.22,.22,3.6,e.dark,1.1,5.6,2,Math.PI/2)),n;if(s==="atv"){n.add(Me(5.2,e.olive,0,4.6,0,1.05,.62,1.35)),n.add(Me(3.4,e.steel,0,6.6,-.8,1.15,.7,1.05)),n.add(X(5.8,1.4,2,e.glass,0,7.2,2));const i=new Wt;return i.add(st(2.1,2.3,1.5,e.steel,0,0,0,0,0,12)),i.add(st(.28,.28,6.2,e.dark,-.8,.3,3.4,Math.PI/2)),i.add(st(.28,.28,6.2,e.dark,.8,.3,3.4,Math.PI/2)),i.position.set(0,8,0),i.name="turret",n.add(i),n.add(fn(e.steel,e.rubber,-4.6,4.2,2.75)),n.add(fn(e.steel,e.rubber,4.6,4.2,2.75)),n.add(fn(e.steel,e.rubber,-4.6,-4.2,2.75)),n.add(fn(e.steel,e.rubber,4.6,-4.2,2.75)),n}if(s==="anaconda"||s==="juggernaut"){const i=s==="juggernaut",r=i?22:18,a=i?13:11;n.add(Me(a*.48,e.olive,0,4.6,0,1.05,.55,r/a)),n.add(X(a-2.2,1.5,r-4.2,e.steel,0,6.5,-.3));const o=Le(new Ri(a*.28,a*.42,4.4,4),e.cobalt,0,5.2,r/2-2.2,Math.PI/2);o.rotation.z=Math.PI/4,n.add(o),R_(n,e,a,r);const l=new Wt;l.add(st(i?4.1:3.4,i?4.5:3.8,2.2,e.steel,0,0,0,0,0,14)),l.add(Me(i?3.6:2.9,e.olive,0,.6,0,1.15,.7,1.2));const c=st(i?.7:.55,i?.7:.55,i?14.2:12,e.dark,i?-1.3:0,.5,i?8:7,Math.PI/2);if(c.name="barrel",l.add(c),i){const h=st(.55,.55,12.2,e.dark,1.5,.5,7,Math.PI/2);h.name="barrel2",l.add(h)}return l.position.set(0,8.2,-.4),l.name="turret",n.add(l),n}if(s==="scorpion"){n.add(X(9.4,2.4,14.5,e.rust,0,4.6,-.4)),n.add(X(7.2,1.6,6.2,e.chitin,0,6.2,1.4)),n.add(X(4.6,1.8,3.4,e.bone,0,5.4,8.2)),n.add(Le(new wn(.7,3.2,6),e.bone,-1.6,5.2,10.4,Math.PI/2)),n.add(Le(new wn(.7,3.2,6),e.bone,1.6,5.2,10.4,Math.PI/2));for(const r of[-1,1])for(const a of[-4.6,.2,4.8])n.add(mn(.55,3.4,e.rust,r*5.6,3.4,a,.15,r*.85)),n.add(X(1.3,.7,2.2,e.dark,r*7.4,1.5,a+.4));const i=new Wt;return i.name="tail",i.add(X(1.1,1.1,5.4,e.bone,0,.4,-2.4)),i.add(st(.28,.28,4.2,e.steel,0,2.4,-4.2,.4,0,6)),i.position.set(0,6.2,-6.4),n.add(i),n}if(s==="beetle"){n.add(X(11.5,3.2,16.5,e.hide,0,4.4,0)),n.add(X(8.4,2.2,10.2,e.rust,0,6.6,-.8));for(let r=0;r<5;r++)n.add(Le(new wn(.7,3.4,5),e.bone,0,8.6,-5.2+r*2.4,-.35));n.add(X(5.2,2,3.6,e.bone,0,4.8,8.4));const i=new Wt;i.name="turret",i.add(X(3.4,1.6,3.2,e.rust,0,0,0)),i.add(st(.55,.85,6.4,e.dark,0,.2,3.6,Math.PI/2)),i.position.set(0,8.2,1.2),n.add(i);for(const r of[-1,1])n.add(X(1.6,1.4,12.5,e.dark,r*6.2,2.2,0)),n.add(mn(.45,3.2,e.bone,r*5.4,5.6,5.5,.2,r*.6));return n}if(s==="mastodon"){n.add(X(18.4,4.6,24.5,e.hide,0,6.4,-.4)),n.add(X(14.8,2.4,16.2,e.rust,0,9.4,-1.6)),n.add(X(11.2,1.6,8.4,e.bone,0,11,-2.4)),n.add(X(8.6,3.2,6.2,e.chitin,0,7.2,12.6)),n.add(Le(new wn(1.15,4.6,5),e.bone,-2.4,6.6,16.4,Math.PI/2)),n.add(Le(new wn(1.15,4.6,5),e.bone,2.4,6.6,16.4,Math.PI/2)),n.add(X(4.8,1.4,2.6,e.dark,0,8.4,15.4));for(let r=0;r<4;r++)n.add(Le(new wn(.85,3.8,5),e.bone,0,12.2,-8.4+r*3.4,-.55));for(const r of[-1,1]){n.add(X(1.8,3.6,18.4,e.rust,r*9.6,6.8,-.8));for(const a of[-8.2,-2.4,3.6,9.2])n.add(st(1.35,1.7,5.6,e.chitin,r*8.2,3.2,a,0,0,7)),n.add(X(2.8,1.1,3.4,e.dark,r*8.6,1.2,a+.3)),n.add(X(1.1,2.4,1.1,e.bone,r*10.4,8.8,a))}const i=new Wt;return i.name="turret",i.add(X(9.2,2.6,7.4,e.rust,0,0,0)),i.add(X(6.4,1.4,4.2,e.bone,0,1.8,-.6)),i.add(st(.7,.7,14.2,e.steel,-2.6,.4,8,Math.PI/2)),i.add(st(.7,.7,14.2,e.steel,2.6,.4,8,Math.PI/2)),i.position.set(0,13.6,-2.2),n.add(i),n}return n.add(Me(4,e.steel,0,4,0)),n}function _h(s,t){const e=new Wt;if(s==="outpost"){e.add(X(78,5,70,t.concrete,0,2.5,0)),e.add(X(64,16,52,t.olive,0,12,-2)),e.add(X(48,10,28,t.cobalt,0,24,-6)),e.add(X(18,8,10,t.dark,0,10,28)),e.add(X(22,3,16,t.steel,-22,20,8)),e.add(X(22,3,16,t.steel,22,20,8));for(const a of[-28,28])e.add(X(8,12,8,t.steel,a,12,22)),e.add(st(.35,.35,10,t.dark,a,22,22,0,0,6));e.add(st(1.1,1.4,28,t.steel,-18,36,-16,0,0,8));const n=new Wt;n.name="flag",n.add(X(11,6.4,.22,t.flagWhite,5.6,0,0)),n.add(X(5.2,6.4,.26,t.flagBlue,2.8,0,.02)),n.position.set(-18,48,-16),e.add(n);const i=X(18,1.4,20,t.steel,0,3.6,38);i.rotation.x=-.32,e.add(i),e.add(X(3,.28,18,t.stripe,-4.4,4.4,38)),e.add(X(3,.28,18,t.stripe,4.4,4.4,38));const r=new Wt;r.name="spinner",r.add(st(1,1,8,t.steel,0,4,0)),r.add(Le(new rs(6.2,12,8,0,Math.PI*2,0,Math.PI/2),t.steel,0,9,0,Math.PI)),r.position.set(18,28,-14),e.add(r);for(let a=-2;a<=2;a++)e.add(Me(3.2,t.sandbag,a*8,4.4,32,1.15,.65,.8));return e}if(s==="clanhall"){e.add(X(72,4,64,t.rock,0,2,0)),e.add(X(52,16,40,t.hide,0,12,-2)),e.add(X(58,3.2,46,t.canvas,0,21,-2)),e.add(X(50,8,6,t.rust,0,26,-2)),e.add(X(14,12,3,t.dark,0,10,20));for(const n of[-22,22])e.add(st(1.3,1.6,28,t.bone,n,16,16,0,0,7)),e.add(X(3.2,1.2,3.2,t.rust,n,30,16));return e.add(st(1.1,1.4,22,t.bone,-16,14,-18,0,0,7)),e.add(st(1.1,1.4,22,t.bone,16,14,-18,0,0,7)),e.add(Un(t,-24,20)),e.add(Un(t,24,20)),e.add(Un(t,-20,-22)),e.add(Un(t,20,-22)),e}if(s==="power")return e.add(X(84,6,54,t.concrete,0,3,0)),e.add(st(18,20,22,t.steel,-18,16,0,0,0,12)),e.add(st(9.5,9.5,22,t.olive,16,16,-10,0,0,14)),e.add(st(9.5,9.5,22,t.olive,16,16,12,0,0,14)),e.add(st(2,2,28,t.steel,0,14,2,0,Math.PI/2)),e.add(X(14,6,10,t.dark,-18,30,0)),e;if(s==="windpower"){e.add(st(36,38,4,t.rock,0,2,0,0,0,14)),e.add(st(14,16,16,t.crimson,-12,12,0,0,0,10)),e.add(Me(10,t.canvas,-12,22,0,1.1,.6,1.1));const n=new Wt;n.name="spinner",n.add(st(1.3,1.3,28,t.bone,0,14,0));for(let i=0;i<3;i++){const r=X(2.2,20,.5,t.bone,0,28,0);r.rotation.z=i*Math.PI*2/3,r.position.x=Math.sin(i*Math.PI*2/3)*9,r.position.y=28+Math.cos(i*Math.PI*2/3)*9,n.add(r)}return n.position.set(18,10,0),e.add(n),e.add(Un(t,16,16)),e}if(s==="barracks"){e.add(X(56,4,56,t.concrete,0,2,0)),e.add(st(24,26,14,t.steel,0,11,0,0,0,8)),e.add(st(22,22,2.4,t.olive,0,19,0,0,0,8));for(let n=-2;n<=2;n++)e.add(Me(3.4,t.sandbag,n*8.4,4.2,28,1.2,.7,.8));return e.add(X(12,8,2.4,t.dark,0,8,26)),e}if(s==="mutantpit")return e.add(st(26,28,3,t.rock,0,1.5,0,0,0,14)),e.add(Le(new Bs(20,3.4,8,20,Math.PI),t.bone,0,2,10)),e.add(Le(new Bs(16,2.6,8,18,Math.PI),t.bone,0,2,2)),e.add(Me(18,t.canvas,0,8,-6,1.15,.55,1.05)),e.add(st(8,10,6,t.dark,0,4,10,0,0,12)),e.add(Un(t,-16,14)),e.add(Un(t,16,14)),e;if(s==="machineshop")return e.add(X(84,5,84,t.concrete,0,2.5,0)),e.add(st(28,30,20,t.steel,0,16,-6,0,0,8)),e.add(X(36,12,3,t.dark,0,12,28)),e.add(st(2.2,2.2,26,t.steel,28,22,18)),e.add(X(20,2.6,2.6,t.olive,18,34,18)),e;if(s==="beast"){e.add(st(40,42,3,t.rock,0,1.5,0,0,0,16)),e.add(st(12,13,28,t.sandbag,0,16,-4,0,0,14)),e.add(st(12.4,12.4,2,t.rust,0,30,-4,0,0,14));for(let n=0;n<6;n++){const i=-18+n*7.2,r=Le(new Bs(24,2.4,8,18,Math.PI),t.bone,0,1.2,i);r.scale.set(1,1.15,1),e.add(r)}return e.add(X(28,2,28,t.crimson,0,2.2,18)),e.add(Un(t,-20,22)),e.add(Un(t,20,22)),e}if(s==="lab"){e.add(st(26,28,4,t.concrete,0,2,0,0,0,12)),e.add(st(18,20,14,t.steel,0,12,0,0,0,12)),e.add(Le(new rs(14,16,12,0,Math.PI*2,0,Math.PI/2),t.dome,0,19,0));const n=new Wt;return n.name="spinner",n.add(Le(new rs(6.2,12,8,0,Math.PI*2,0,Math.PI/2),t.steel,0,0,0,Math.PI)),n.position.set(14,24,10),e.add(n),e}if(s==="alchemy")return e.add(st(26,28,3,t.rock,0,1.5,0,0,0,12)),e.add(Le(new wn(22,16,8),t.canvas,0,12,0)),e.add(Me(10,t.bone,0,22,0,1.1,.7,1.1)),e.add(Me(3.4,t.oil,10,16,10)),e.add(Un(t,-14,12)),e;if(s==="derrick"){e.add(st(18,20,5,t.steel,0,2.5,0,0,0,16)),e.add(st(16,16,1.2,t.dark,0,5.4,0,0,0,16)),e.add(st(1.3,3.4,42,t.steel,0,26,0,0,0,8)),e.add(st(.7,.7,40,t.rust,-6,24,-6,.18,.18,6)),e.add(st(.7,.7,40,t.rust,6,24,-6,.18,-.18,6)),e.add(st(.7,.7,40,t.rust,-6,24,6,-.18,.18,6)),e.add(st(.7,.7,40,t.rust,6,24,6,-.18,-.18,6));const n=new Wt;return n.name="pump",n.add(X(2.6,2.2,26,t.rust,0,0,0)),n.add(st(1,1,14,t.steel,0,-7,11)),n.position.set(0,46,0),e.add(n),e}if(s==="mgtower"){e.add(st(10,12,5,t.concrete,0,2.5,0,0,0,12)),e.add(st(6.4,7.4,16,t.steel,0,13,0,0,0,10));const n=new Wt;return n.name="turret",n.add(st(4.6,5,3.6,t.olive,0,0,0,0,0,12)),n.add(st(.4,.4,12,t.dark,0,.4,7,Math.PI/2)),n.position.set(0,23,0),e.add(n),e}if(s==="spiketurret"||s==="acidmortar"){e.add(st(3.2,4.2,10,t.crimson,-8,5,6,.5,.4,8)),e.add(st(3.2,4.2,10,t.crimson,8,5,6,.5,-.4,8)),e.add(st(3.2,4.2,10,t.crimson,0,5,-9,-.55,0,8)),e.add(st(7,8,4,t.crimson,0,10,0,0,0,10));const n=new Wt;return n.name="turret",s==="spiketurret"?(n.add(st(1.3,1.6,12,t.bone,-2.2,1.2,5,.9,0,8)),n.add(st(1.3,1.6,12,t.bone,2.2,1.2,5,.9,0,8))):(n.add(st(2.4,3.2,12,t.crimson,-2.4,3.2,2,.7,0,10)),n.add(st(2.4,3.2,12,t.crimson,2.4,3.2,2,.7,0,10)),n.add(Me(2,t.oil,0,8,6))),n.position.set(0,14,0),e.add(n),e}if(s==="cannontower"){e.add(st(16,18,6,t.concrete,0,3,0,0,0,12)),e.add(st(11,12.5,14,t.steel,0,13,0,0,0,12));const n=new Wt;return n.name="turret",n.add(st(7.2,8,5.4,t.olive,0,0,0,0,0,12)),n.add(st(1.1,1.1,22,t.dark,0,1,12,Math.PI/2)),n.position.set(0,23,0),e.add(n),e}return e.add(st(18,20,16,t.steel,0,8,0)),e}function I_(s){const t=new Wt;return t.add(Me(8,s.rust,0,3.2,0,1.1,.45,1.6)),t.add(Me(4.2,s.dark,0,5.4,4,1.1,.7,1)),t.add(st(2.8,2.8,2,s.rubber,-7,2.2,7,0,Math.PI/2)),t}function xh(s,t){const e=Le(new Tl(6*t,1),s.rock);return e.scale.set(1.25,.72+t*.22,1.05),e}function D_(s,t){const e=new Wt;return e.add(st(.7*t,1.1*t,10*t,s.trunk,0,5*t,0,0,0,7)),e.add(Me(5.4*t,s.foliage,.4*t,12*t,0,1.25,.75,1.15)),e.add(Me(3.8*t,s.foliage,-2.6*t,10.2*t,1.2*t,1,.7,1)),e.add(st(.35*t,.2*t,5*t,s.trunk,2.2*t,8*t,0,0,.8,6)),e}function N_(s,t){const e=new Wt;for(let n=0;n<5;n++){const i=Le(new wn(.35*t,3.4*t,4),s.foliage,(n-2)*.7*t,1.6*t,(n%2-.5)*.8*t);i.rotation.z=(n-2)*.12,e.add(i)}return e}function U_(s){const t=new Wt;return t.add(st(14,15,2.4,s.concrete,0,1.2,0,0,0,8)),t.add(Me(4,s.rust,-5,3.4,3,1.2,.7,1)),t.add(xh(s,.7)),t}function F_(s){const t=new Wt;return t.add(st(3.1,3.1,8.4,s.rust,0,4.2,0,0,0,12)),t.add(st(3.25,3.25,.6,s.steel,0,6.4,0,0,0,12)),t}function O_(s){const t=new Wt;return t.add(st(.7,.9,12,s.bone,0,1.2,0,0,Math.PI/2,8)),t.add(Me(1.3,s.bone,-6.2,1.2,0)),t.add(Me(1.3,s.bone,6.2,1.2,0)),t}function B_(s){const t=new Wt;return t.add(st(.45,.55,14,s.rust,0,7,0,0,0,8)),t.add(X(10,5,.5,s.steel,0,13,0)),t}function od(s){const t=new Wt;return t.add(X(16,26,16,s.concrete,-40,13,0)),t.add(X(16,20,16,s.concrete,40,10,8)),t.add(X(110,5,26,s.concrete,0,28,0)),t}const ro=52*Math.PI/180,ld=42*Math.PI/180,ao=980,k_=198,z_=.55,G_=2.2;function Ir(s){return Math.PI/2-s}function aa(s,t,e){const n=Math.floor(t/at),i=Math.floor(e/at);return n<0||i<0||n>=s.map.cols||i>=s.map.rows?3:s.map.tiles[i*s.map.cols+n]??0}function ae(s,t,e){const n=aa(s,t,e),i=pe(t*.012,e*.012),r=pe(t*.04+9,e*.04);let a=i*3.4+r*1.4;if(n===1&&(a-=.55),n===2&&(a+=.8),n===4&&(a-=2.6),n===3){let o=0;for(let l=-1;l<=1;l++)for(let c=-1;c<=1;c++)aa(s,t+c*at,e+l*at)===3&&o++;a+=16+o*2.4+i*8}return a}function H_(s,t=64){const e=document.createElement("canvas");e.width=t,e.height=t;const n=e.getContext("2d");s(n,t);const i=new Ei(e);return i.colorSpace=ze,i.needsUpdate=!0,i}function Dr(s,t,e){return H_((n,i)=>{const r=n.createRadialGradient(i/2,i/2,2,i/2,i/2,i/2);r.addColorStop(0,s),r.addColorStop(.45,t),r.addColorStop(1,e),n.fillStyle=r,n.fillRect(0,0,i,i)})}class V_{canvas;overlay;renderer;scene=new Vd;camera;sun;mats;game=null;terrain=null;fogMesh=null;fogTex=null;fogCanvas=null;fogSmall=null;props=new Wt;entities=new Wt;fx=new Wt;unitNodes=new Map;bldNodes=new Map;wreckNodes=new Map;rubbleNodes=new Map;craterNodes=[];oilNodes=[];sprites=[];spriteI=0;fireTex;smokeTex;sparkTex;dustTex;ghost=null;ghostKind=null;ghostPad=null;ghostFill=null;radiusRings=[];radiusFills=[];orderNodes=[];raycaster=new Mf;groundPlane=new Kn(new N(0,1,0),0);ndc=new Ut;hit=new N;viewW=800;viewH=600;zoom=1;targetZoom=1;time=0;fogTick=0;lastCraterN=0;shockwaves=[];unitProto=new Map;bldProto=new Map;wreckProto;rubbleProto;ready=!1;constructor(t,e){this.canvas=t,this.overlay=e,this.renderer=new ph({canvas:t,antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(1),this.renderer.outputColorSpace=ze,this.renderer.toneMapping=fa,this.renderer.toneMappingExposure=1.28,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Fs,this.renderer.setClearColor(9067058,1),this.camera=new Al(-1,1,1,-1,4,4200),this.scene.background=new qt(12093528),this.scene.fog=new yl(12884584,28e-5);const n=new th(16769712,9067056,1.15);this.scene.add(n),this.sun=new el(16770748,2.7),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(1024,1024),this.sun.shadow.camera.near=40,this.sun.shadow.camera.far=1800,this.sun.shadow.camera.left=-520,this.sun.shadow.camera.right=520,this.sun.shadow.camera.top=520,this.sun.shadow.camera.bottom=-520,this.sun.shadow.bias=-8e-4,this.sun.shadow.normalBias=.04,this.sun.shadow.intensity=.55,this.scene.add(this.sun),this.scene.add(this.sun.target);const i=new el(8954040,.28);i.position.set(-400,280,-200),this.scene.add(i),this.mats=mh(),this.wreckProto=I_(this.mats),this.rubbleProto=U_(this.mats),this.scene.add(this.props,this.entities,this.fx),this.fireTex=Dr("rgba(255,240,180,1)","rgba(255,120,30,0.85)","rgba(80,20,0,0)"),this.smokeTex=Dr("rgba(40,36,32,0.8)","rgba(22,18,16,0.45)","rgba(10,8,6,0)"),this.sparkTex=Dr("rgba(255,230,160,1)","rgba(255,160,40,0.7)","rgba(255,80,0,0)"),this.dustTex=Dr("rgba(168,120,70,0.55)","rgba(120,80,42,0.28)","rgba(80,50,24,0)");for(let r=0;r<720;r++){const a=new gc(new jo({map:this.fireTex,transparent:!0,depthWrite:!1}));a.visible=!1,this.sprites.push(a),this.fx.add(a)}this.ready=!0}resize(t,e){this.viewW=t,this.viewH=e,this.renderer.setSize(t,e,!1),this.canvas.style.width=`${t}px`,this.canvas.style.height=`${e}px`,this.overlay.width=t,this.overlay.height=e,this.overlay.style.width=`${t}px`,this.overlay.style.height=`${e}px`,this.applyCameraFrustum()}setZoom(t){this.targetZoom=Math.max(z_,Math.min(G_,t))}nudgeZoom(t){this.setZoom(this.targetZoom*(t>0?1/1.12:1.12))}resetZoom(){this.targetZoom=1}snapZoom(){this.zoom=1,this.targetZoom=1,this.applyCameraFrustum()}getZoom(){return this.zoom}zoomSettled(){return Math.abs(this.targetZoom-this.zoom)<.001}applyCameraFrustum(){const t=this.viewW/Math.max(1,this.viewH),e=k_*this.zoom;this.camera.left=-e*t,this.camera.right=e*t,this.camera.top=e,this.camera.bottom=-e,this.camera.updateProjectionMatrix();const n=520*Math.max(1,this.zoom);this.sun.shadow.camera.left=-n,this.sun.shadow.camera.right=n,this.sun.shadow.camera.top=n,this.sun.shadow.camera.bottom=-n,this.sun.shadow.camera.updateProjectionMatrix()}stepZoom(t){if(this.zoomSettled())return;const e=1-Math.exp(-t*12);this.zoom+=(this.targetZoom-this.zoom)*e,this.zoomSettled()&&(this.zoom=this.targetZoom),this.applyCameraFrustum()}loadMatch(t){this.unload(),this.game=t,this.buildTerrain(t),this.buildCliffWalls(t),this.buildProps(t),this.buildOil(t),this.lastCraterN=0}unload(){this.game=null,this.clearGroup(this.props),this.clearGroup(this.entities),this.terrain&&(this.scene.remove(this.terrain),this.terrain.geometry.dispose(),this.terrain=null),this.fogMesh&&(this.scene.remove(this.fogMesh),this.fogMesh.geometry.dispose(),this.fogMesh=null),this.fogTex=null,this.fogSmall=null,this.unitNodes.clear(),this.bldNodes.clear(),this.wreckNodes.clear(),this.rubbleNodes.clear(),this.craterNodes=[],this.oilNodes=[],this.shockwaves=[],this.ghost&&(this.entities.remove(this.ghost),this.ghost=null),this.ghostKind=null,this.ghostPad&&(this.fx.remove(this.ghostPad),this.ghostPad=null),this.ghostFill&&(this.fx.remove(this.ghostFill),this.ghostFill=null);for(const t of this.radiusRings)this.fx.remove(t);this.radiusRings=[];for(const t of this.radiusFills)this.fx.remove(t);this.radiusFills=[];for(const t of this.orderNodes)this.fx.remove(t);this.orderNodes=[]}clearGroup(t){for(;t.children.length;)t.remove(t.children[0])}protoUnit(t,e){const n=`${e}:${t}`;let i=this.unitProto.get(n);return i||(i=gh(t,e,this.mats),this.unitProto.set(n,i)),i}protoBld(t){let e=this.bldProto.get(t);return e||(e=_h(t,this.mats),this.bldProto.set(t,e)),e}buildTerrain(t){const i=new cs(t.map.w,t.map.h,160,120);i.rotateX(-Math.PI/2);const r=i.attributes.position,a=new Float32Array(r.count*3),o=document.createElement("canvas");o.width=256,o.height=192;const l=o.getContext("2d"),c=l.createImageData(256,192);for(let w=0;w<r.count;w++){const E=r.getX(w)+t.map.w/2,A=r.getZ(w)+t.map.h/2,b=ae(t,E,A);r.setY(w,b);const m=aa(t,E,A);let S=.86,C=.66,R=.34;m===1?(S=.28,C=.26,R=.24):m===3?(S=.7,C=.52,R=.3):m===4&&(S=.16,C=.1,R=.07),a[w*3]=S,a[w*3+1]=C,a[w*3+2]=R}i.setAttribute("color",new ei(a,3)),i.computeVertexNormals(),i.translate(t.map.w/2,0,t.map.h/2),i.computeBoundingBox(),i.computeBoundingSphere();for(let w=0;w<192;w++)for(let E=0;E<256;E++){const A=E/255*t.map.w,b=w/191*t.map.h,m=aa(t,A,b),S=m===4?28:m===1?90:m===3?170:210,C=(w*256+E)*4;c.data[C]=S,c.data[C+1]=S,c.data[C+2]=S,c.data[C+3]=255}l.putImageData(c,0,0);const h=new Ei(o);h.colorSpace=On,h.needsUpdate=!0,this.fogCanvas=document.createElement("canvas"),this.fogCanvas.width=t.map.cols*6,this.fogCanvas.height=t.map.rows*6,this.fogTex=new Ei(this.fogCanvas),this.fogTex.magFilter=$e,this.fogTex.minFilter=$e,this.updateFog(t);const d=y_(),u=T_(t.map),f=new we({map:u,normalMap:d.normalMap,roughnessMap:h,metalness:.06,roughness:.92,vertexColors:!1});d.normalMap.repeat.set(36,27),f.normalScale=new Ut(1.15,1.15),f.customProgramCacheKey=()=>"terrain-fog",f.onBeforeCompile=w=>{w.uniforms.fogMap={value:this.fogTex},w.fragmentShader=w.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
          {
            vec4 fogS = texture2D(fogMap, vMapUv);
            diffuseColor.rgb *= mix(vec3(0.07, 0.05, 0.04), vec3(1.0), 1.0 - fogS.a);
          }`),w.fragmentShader=`uniform sampler2D fogMap;
${w.fragmentShader}`};const _=new ce(i,f);_.receiveShadow=!0,_.castShadow=!1,_.name="terrain",this.terrain=_,this.scene.add(_);const x=new ce(new cs(t.map.w*2.4,t.map.h*2.4),new we({color:12093512,roughness:1,metalness:0}));x.rotation.x=-Math.PI/2,x.position.set(t.map.w/2,-2.4,t.map.h/2),x.receiveShadow=!0,this.props.add(x);const p=i.clone(),g=p.attributes.position;for(let w=0;w<g.count;w++)g.setY(w,g.getY(w)+2.4);p.computeVertexNormals();const v=new Ye({map:this.fogTex,transparent:!0,depthWrite:!1,opacity:.92});this.fogMesh=new ce(p,v),this.fogMesh.renderOrder=8,this.fogMesh.visible=!1,this.scene.add(this.fogMesh)}buildCliffWalls(t){const e=[],n=[],i=(o,l,c,h,d,u,f,_,x,p,g,v,w,E)=>{e.push(o,l,c,h,d,u,f,_,x,o,l,c,f,_,x,p,g,v);for(let A=0;A<6;A++)n.push(w,0,E)};for(let o=0;o<t.map.rows;o++)for(let l=0;l<t.map.cols;l++){if(t.map.tiles[o*t.map.cols+l]!==3)continue;const c=l*at,h=o*at,d=c+at,u=h+at,f=ae(t,c+1,h+1),_=[[c,h,d,h,0,-1],[d,h,d,u,1,0],[d,u,c,u,0,1],[c,u,c,h,-1,0]];for(const[x,p,g,v,w,E]of _){const A=l+w,b=o+E;if(A>=0&&b>=0&&A<t.map.cols&&b<t.map.rows?t.map.tiles[b*t.map.cols+A]===3:!1)continue;const S=Math.min(ae(t,x+w*4,p+E*4),f-8);i(x,S,p,g,S,v,g,f,v,x,f,p,w,E)}}if(!e.length)return;const r=new Fe;r.setAttribute("position",new ee(e,3)),r.setAttribute("normal",new ee(n,3));const a=new ce(r,new we({color:12886118,roughness:.92,metalness:.02}));a.castShadow=!0,a.receiveShadow=!0,this.props.add(a)}buildProps(t){for(const e of t.map.decor){const n=ae(t,e.x,e.y);let i=null;e.kind==="wreck"?i=Ji(this.wreckProto):e.kind==="rock"?i=xh(this.mats,e.scale):e.kind==="barrel"?i=F_(this.mats):e.kind==="bone"?i=O_(this.mats):e.kind==="sign"?i=B_(this.mats):e.kind==="tree"?i=D_(this.mats,e.scale):e.kind==="grass"&&(i=N_(this.mats,e.scale)),i&&(i.position.set(e.x,n,e.y),i.rotation.y=e.rot,i.scale.multiplyScalar(e.kind==="rock"?1:.85+e.scale*.2),this.props.add(i))}if(t.map.id==="highway"){const e=od(this.mats);e.position.set(1480,ae(t,1480,1180)+.2,1180),e.rotation.y=.7,this.props.add(e)}if(t.map.id==="canyon"){const e=od(this.mats);e.position.set(1600,ae(t,1600,1220)+.2,1220),e.rotation.y=1.2,this.props.add(e)}}buildOil(t){const e=A_();for(const n of t.map.oil){const i=new ns(n.r*.92,28);i.rotateX(-Math.PI/2);const r=new Qd({map:e,color:1183242,roughness:.08,metalness:.42,clearcoat:1,clearcoatRoughness:.12,iridescence:.85,iridescenceIOR:1.35,transparent:!0,opacity:.94}),a=new ce(i,r),o=ae(t,n.x,n.y)+.35;a.position.set(n.x,o,n.y),a.receiveShadow=!0,a.userData.oilR=n.r,this.oilNodes.push(a),this.props.add(a);const l=new ce(new ci(n.r*.88,n.r*1.08,28),new we({color:3810324,roughness:.95,metalness:.04}));l.rotation.x=-Math.PI/2,l.position.set(n.x,o-.15,n.y),l.receiveShadow=!0,this.props.add(l)}}updateCamera(t){const e=this.game?ae(this.game,t.x,t.y):0,n=t.x+Math.sin(ld)*Math.cos(ro)*ao,i=e+Math.sin(ro)*ao,r=t.y+Math.cos(ld)*Math.cos(ro)*ao;this.camera.position.set(n,i,r),this.camera.lookAt(t.x,e,t.y),this.camera.updateMatrixWorld(),this.sun.position.set(t.x+280,520,t.y+160),this.sun.target.position.set(t.x,e,t.y),this.sun.target.updateMatrixWorld()}panAxes(){const t=new N;this.camera.getWorldDirection(t),t.y=0,t.lengthSq()<1e-6&&t.set(0,0,-1),t.normalize();const e=new N().crossVectors(t,new N(0,1,0)).normalize();return{fx:t.x,fy:t.z,rx:e.x,ry:e.z}}screenToWorld(t,e){if(this.ndc.set(t/this.viewW*2-1,-(e/this.viewH)*2+1),this.raycaster.setFromCamera(this.ndc,this.camera),this.terrain){const n=this.raycaster.intersectObject(this.terrain,!1);if(n[0])return{x:n[0].point.x,y:n[0].point.z}}return this.screenToGround(t,e)}screenToGround(t,e){return this.ndc.set(t/this.viewW*2-1,-(e/this.viewH)*2+1),this.raycaster.setFromCamera(this.ndc,this.camera),this.raycaster.ray.intersectPlane(this.groundPlane,this.hit)?{x:this.hit.x,y:this.hit.z}:null}worldToScreen(t,e,n=0){const i=new N(t,n,e).project(this.camera);return{x:(i.x*.5+.5)*this.viewW,y:(-i.y*.5+.5)*this.viewH}}groundCorners(){return[this.screenToGround(0,0)??this.screenToWorld(0,0),this.screenToGround(this.viewW,0)??this.screenToWorld(this.viewW,0),this.screenToGround(this.viewW,this.viewH)??this.screenToWorld(this.viewW,this.viewH),this.screenToGround(0,this.viewH)??this.screenToWorld(0,this.viewH)].map(e=>e??{x:0,y:0})}viewBounds(){const t=[];for(let o=0;o<=8;o++){const l=o/8,c=[this.screenToWorld(l*this.viewW,0)??this.screenToGround(l*this.viewW,0),this.screenToWorld(l*this.viewW,this.viewH)??this.screenToGround(l*this.viewW,this.viewH),this.screenToWorld(0,l*this.viewH)??this.screenToGround(0,l*this.viewH),this.screenToWorld(this.viewW,l*this.viewH)??this.screenToGround(this.viewW,l*this.viewH)];for(const h of c)h&&Number.isFinite(h.x)&&Number.isFinite(h.y)&&t.push(h)}if(t.length<4)return null;let n=1/0,i=-1/0,r=1/0,a=-1/0;for(const o of t)n=Math.min(n,o.x),i=Math.max(i,o.x),r=Math.min(r,o.y),a=Math.max(a,o.y);return{minX:n,maxX:i,minY:r,maxY:a}}onScreen(t,e,n=0){const i=this.worldToScreen(t,e,n);return i.x>=0&&i.y>=0&&i.x<=this.viewW&&i.y<=this.viewH}dismissPlacement(){this.ghost&&(this.ghost.visible=!1),this.ghostPad&&(this.ghostPad.visible=!1),this.ghostFill&&(this.ghostFill.visible=!1);for(const n of this.radiusRings)n.visible=!1;for(const n of this.radiusFills)n.visible=!1;const t=this.overlay.width,e=this.overlay.height;this.overlay.width=t,this.overlay.height=e,this.overlay.style.visibility="hidden",this.drawOverlay(null),this.ready&&this.game&&this.renderer.render(this.scene,this.camera)}drawOverlay(t,e,n){const i=this.overlay.getContext("2d");i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,this.overlay.width,this.overlay.height);const r=!!(t||e?.text||n);if(this.overlay.style.visibility=r?"visible":"hidden",!!r){if(n&&this.game&&this.drawPlaceGuides(i,this.game,n),t){const a=Math.min(t.x0,t.x1),o=Math.min(t.y0,t.y1),l=Math.abs(t.x1-t.x0),c=Math.abs(t.y1-t.y0);i.strokeStyle="#7dff6a",i.fillStyle="rgba(90, 220, 80, 0.16)",i.lineWidth=2,i.fillRect(a,o,l,c),i.strokeRect(a+.5,o+.5,l,c)}if(e?.text){i.font="bold 13px Trebuchet MS, sans-serif";const a=7,o=i.measureText(e.text).width,l=Math.min(this.viewW-o-18,Math.max(8,e.x+16)),c=Math.min(this.viewH-28,Math.max(18,e.y-18));i.fillStyle=e.ok?"rgba(18, 42, 16, 0.88)":"rgba(48, 12, 10, 0.9)",i.strokeStyle=e.ok?"#8dff78":"#ff7a62",i.lineWidth=1.5,i.fillRect(l-a,c-14,o+a*2,22),i.strokeRect(l-a+.5,c-13.5,o+a*2,22),i.fillStyle=e.ok?"#d8ffc8":"#ffd2c8",i.fillText(e.text,l,c+2)}}}drawPlaceGuides(t,e,n){const i=e.buildings.filter(r=>!r.dead&&r.team===0&&r.construct>=.35);t.save();try{for(const d of i){t.beginPath();for(let u=0;u<=72;u++){const f=u/72*Math.PI*2,_=d.x+Math.cos(f)*ts,x=d.y+Math.sin(f)*ts,p=this.worldToScreen(_,x,ae(e,_,x)+1.2);u===0?t.moveTo(p.x,p.y):t.lineTo(p.x,p.y)}t.closePath(),t.strokeStyle="rgba(8, 36, 14, 0.55)",t.lineWidth=5,t.stroke(),t.strokeStyle="rgba(168, 255, 176, 0.95)",t.lineWidth=2.5,t.stroke()}const r=Tt[n.kind],a=n.tx*at,o=n.ty*at,l=a+r.tw*at,c=o+r.th*at,h=[this.worldToScreen(a,o,ae(e,a,o)+1.4),this.worldToScreen(l,o,ae(e,l,o)+1.4),this.worldToScreen(l,c,ae(e,l,c)+1.4),this.worldToScreen(a,c,ae(e,a,c)+1.4)];t.beginPath(),t.moveTo(h[0].x,h[0].y);for(let d=1;d<h.length;d++)t.lineTo(h[d].x,h[d].y);t.closePath(),t.fillStyle=n.ok?"rgba(70, 255, 110, 0.12)":"rgba(255, 70, 50, 0.16)",t.strokeStyle=n.ok?"#b6ffbe":"#ff8a78",t.lineWidth=3.5,t.fill(),t.stroke()}finally{t.restore()}}render(t,e,n,i){this.ready&&(this.time+=i,this.spriteI=0,this.updateCamera(e),this.syncEntities(t,i),this.syncFx(t,i),this.fogTick++,this.fogTick%4===1&&this.updateFog(t),this.updateGhost(t,n),this.updateOrderMarks(t),this.updateOil(t),this.renderer.render(this.scene,this.camera))}renderIdle(){this.renderer.setClearColor(1182728,1),this.renderer.clear(),this.renderer.setClearColor(9067058,1)}updateFog(t){if(!this.fogCanvas||!this.fogTex)return;const e=this.fogCanvas.getContext("2d");this.fogSmall||(this.fogSmall=document.createElement("canvas"),this.fogSmall.width=t.map.cols,this.fogSmall.height=t.map.rows);const n=this.fogSmall.getContext("2d"),i=n.createImageData(t.map.cols,t.map.rows);for(let r=0;r<t.fogVis.length;r++){const a=r*4;i.data[a]=10,i.data[a+1]=6,i.data[a+2]=4,t.fogVis[r]?i.data[a+3]=0:t.fogExp[r]?i.data[a+3]=120:i.data[a+3]=228}n.putImageData(i,0,0),e.clearRect(0,0,this.fogCanvas.width,this.fogCanvas.height),e.imageSmoothingEnabled=!0,e.filter="blur(7px)",e.drawImage(this.fogSmall,0,0,this.fogCanvas.width,this.fogCanvas.height),e.filter="none",this.fogTex.needsUpdate=!0}updateOil(t){for(let e=0;e<this.oilNodes.length;e++){const n=this.oilNodes[e],i=t.map.oil[e];if(!i)continue;const r=i.oil/Math.max(1,i.maxOil);n.scale.setScalar(.55+r*.45),n.position.y=ae(t,i.x,i.y)+.28+Math.sin(this.time*2.2+e)*.12,n.visible=i.oil>0&&t.exploredAt(i.x,i.y)}}prepareGhost(t){const e=[];t.traverse(i=>{const r=i;r.isMesh&&e.push(r)});for(const i of e){const r=()=>new Ye({color:3800938,transparent:!0,opacity:.78,depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!1,side:Ne});i.material=Array.isArray(i.material)?i.material.map(()=>r()):r(),i.castShadow=!1,i.receiveShadow=!1,i.frustumCulled=!1,i.renderOrder=20;const a=new lf(new cf(i.geometry,18),new tl({color:14221280,transparent:!0,opacity:.98,depthTest:!1,fog:!1,toneMapped:!1}));a.name="ghostEdge",a.renderOrder=21,a.frustumCulled=!1,i.add(a)}const n=new ce(new Ri(1.6,1.6,46,8),new Ye({color:12124100,transparent:!0,opacity:.55,depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!1}));n.name="ghostBeacon",n.position.y=28,n.renderOrder=19,n.frustumCulled=!1,t.add(n),t.frustumCulled=!1}tintGhost(t){if(!this.ghost)return;const e=t?3800938:16726826,n=t?15269864:16765128;this.ghost.traverse(i=>{const r=i;if(r.isLineSegments){const l=r.material;l.color.set(n),l.opacity=.98,l.depthTest=!1;return}const a=i;if(!a.isMesh)return;const o=Array.isArray(a.material)?a.material:[a.material];for(const l of o){const c=l;c.color.set(a.name==="ghostBeacon"?t?12124100:16756900:e),c.opacity=a.name==="ghostBeacon"?.62:.8,c.transparent=!0,c.depthWrite=!1,c.depthTest=!1,c.toneMapped=!1}})}updateGhost(t,e){if(!e){this.ghost&&(this.ghost.visible=!1),this.ghostPad&&(this.ghostPad.visible=!1),this.ghostFill&&(this.ghostFill.visible=!1);for(const d of this.radiusRings)d.visible=!1;for(const d of this.radiusFills)d.visible=!1;return}(!this.ghost||this.ghostKind!==e.kind)&&(this.ghost&&this.entities.remove(this.ghost),this.ghost=Ji(this.protoBld(e.kind)),this.prepareGhost(this.ghost),this.entities.add(this.ghost),this.ghostKind=e.kind);const n=Tt[e.kind],i=(e.tx+n.tw/2)*at,r=(e.ty+n.th/2)*at,a=ae(t,i,r);this.ghost.visible=!0,this.ghost.position.set(i,a+.4,r),this.ghost.scale.set(1.45,1.55,1.45),this.tintGhost(e.ok);const o=.72+Math.sin(this.time*7)*.18;this.ghostPad||(this.ghostPad=new ce(new ci(.78,1,28),new Ye({color:8257400,transparent:!0,opacity:.95,side:Ne,depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!1})),this.ghostPad.rotation.x=-Math.PI/2,this.ghostPad.renderOrder=18,this.fx.add(this.ghostPad)),this.ghostFill||(this.ghostFill=new ce(new ns(1,28),new Ye({color:8257400,transparent:!0,opacity:.22,side:Ne,depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!1})),this.ghostFill.rotation.x=-Math.PI/2,this.ghostFill.renderOrder=17,this.fx.add(this.ghostFill));const l=Math.max(n.tw,n.th)*at*.62;this.ghostPad.visible=!0,this.ghostFill.visible=!0,this.ghostPad.position.set(i,a+.85,r),this.ghostFill.position.set(i,a+.7,r),this.ghostPad.scale.setScalar(l),this.ghostFill.scale.setScalar(l*.92);const c=e.ok?8257400:16738898;this.ghostPad.material.color.set(c),this.ghostFill.material.color.set(c),this.ghostPad.material.opacity=.78+o*.18,this.ghostFill.material.opacity=.12+o*.08;const h=t.buildings.filter(d=>!d.dead&&d.team===0&&d.construct>=.35);for(;this.radiusRings.length<h.length;){const d=new ce(new ci(ts-46,ts+8,80),new Ye({color:10354608,transparent:!0,opacity:.95,side:Ne,depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!1}));d.rotation.x=-Math.PI/2,d.frustumCulled=!1,d.renderOrder=16,this.fx.add(d),this.radiusRings.push(d);const u=new ce(new ns(ts,64),new Ye({color:7208824,transparent:!0,opacity:.16,side:Ne,depthWrite:!1,fog:!1,toneMapped:!1}));u.rotation.x=-Math.PI/2,u.frustumCulled=!1,u.renderOrder=3,u.scale.setScalar(1),this.fx.add(u),this.radiusFills.push(u)}for(let d=0;d<this.radiusRings.length;d++){const u=this.radiusRings[d],f=this.radiusFills[d],_=h[d];if(!_){u.visible=!1,f.visible=!1;continue}const x=ae(t,_.x,_.y);u.visible=!0,f.visible=!0,u.position.set(_.x,x+1.8,_.y),f.position.set(_.x,x+1.35,_.y),u.material.opacity=.72+Math.sin(this.time*2.4+d)*.16,f.material.opacity=.08+Math.sin(this.time*2.2+d)*.02}}updateOrderMarks(t){for(;this.orderNodes.length<t.orderMarks.length;){const e=new Wt,n=new ce(new ci(18,30,36),new Ye({color:8257400,transparent:!0,opacity:.95,side:Ne,depthWrite:!1,depthTest:!1,fog:!1}));n.rotation.x=-Math.PI/2,n.renderOrder=21,n.name="ring";const i=new ce(new Ri(2.2,2.2,28,8),new Ye({color:11992986,transparent:!0,opacity:.85,depthWrite:!1,depthTest:!1,fog:!1}));i.name="beam",i.position.y=16,i.renderOrder=22;const r=new ce(new wn(11,20,3),new Ye({color:15269844,transparent:!0,opacity:.98,depthWrite:!1,depthTest:!1,fog:!1}));r.name="chev",r.rotation.x=Math.PI,r.position.y=30,r.renderOrder=23;const a=new ce(new ni(54,2.4,7),new Ye({color:16726826,transparent:!0,opacity:1,depthWrite:!1,depthTest:!1,fog:!1}));a.name="crossA",a.rotation.x=-Math.PI/2,a.rotation.z=Math.PI/4,a.position.y=2.4,a.renderOrder=23;const o=new ce(new ni(54,2.4,7),new Ye({color:16726826,transparent:!0,opacity:1,depthWrite:!1,depthTest:!1,fog:!1}));o.name="crossB",o.rotation.x=-Math.PI/2,o.rotation.z=-Math.PI/4,o.position.y=2.4,o.renderOrder=23,e.add(n,i,r,a,o),this.fx.add(e),this.orderNodes.push(e)}for(let e=0;e<this.orderNodes.length;e++){const n=this.orderNodes[e],i=t.orderMarks[e];if(!i){n.visible=!1;continue}n.visible=!0;const r=ae(t,i.x,i.y);n.position.set(i.x,r+.8,i.y);const a=1+Math.sin(this.time*10)*.18;n.scale.setScalar(a*(.7+i.life*.4));const o=n.getObjectByName("ring"),l=n.getObjectByName("beam"),c=n.getObjectByName("chev"),h=n.getObjectByName("crossA"),d=n.getObjectByName("crossB"),u=i.kind==="attack",f=u?16734792:8257400;if(o.material.color.set(f),o.material.opacity=Math.min(1,i.life*1.2),l.material.color.set(f),l.material.opacity=Math.min(.9,i.life),c.material.color.set(u?16765128:14221252),c.visible=!u,c.rotation.z=0,c.position.y=26+Math.sin(this.time*8)*3,h&&d){h.visible=u,d.visible=u,h.rotation.z=Math.PI/4+this.time*1.6,d.rotation.z=-Math.PI/4+this.time*1.6;const _=1+Math.sin(this.time*12)*.12;h.scale.setScalar(_),d.scale.setScalar(_)}}}syncEntities(t,e){const n=new Set;for(const a of t.units){if(a.dead||a.team===1&&!t.visibleAt(a.x,a.y))continue;n.add(a.id);let o=this.unitNodes.get(a.id);o||(o=Ji(this.protoUnit(a.kind,t.side(a.team).faction)),o.userData.kind=a.kind,this.unitNodes.set(a.id,o),this.entities.add(o)),this.placeUnit(t,o,a,e)}for(const[a,o]of this.unitNodes)n.has(a)||(this.entities.remove(o),this.unitNodes.delete(a));const i=new Set;for(const a of t.buildings){if(a.dead){if(t.exploredAt(a.x,a.y)&&!this.rubbleNodes.has(a.id)){const c=Ji(this.rubbleProto);c.position.set(a.x,ae(t,a.x,a.y),a.y),this.rubbleNodes.set(a.id,c),this.entities.add(c)}const l=this.bldNodes.get(a.id);l&&(this.entities.remove(l),this.bldNodes.delete(a.id));continue}if(a.team===1&&!t.exploredAt(a.x,a.y))continue;i.add(a.id);let o=this.bldNodes.get(a.id);o||(o=Ji(this.protoBld(a.kind)),this.bldNodes.set(a.id,o),this.entities.add(o)),this.placeBuilding(t,o,a,e)}for(const[a,o]of this.bldNodes)i.has(a)||(this.entities.remove(o),this.bldNodes.delete(a));const r=new Set;for(const a of t.wrecks){if(!t.exploredAt(a.x,a.y))continue;const o=`${a.x.toFixed(1)}:${a.y.toFixed(1)}:${a.kind}`;if(r.add(o),!this.wreckNodes.has(o)){const l=Ji(this.wreckProto);l.position.set(a.x,ae(t,a.x,a.y),a.y),l.rotation.y=Ir(a.rot),this.wreckNodes.set(o,l),this.entities.add(l)}}for(const[a,o]of this.wreckNodes)r.has(a)||(this.entities.remove(o),this.wreckNodes.delete(a))}placeUnit(t,e,n,i){const r=ae(t,n.x,n.y);e.position.set(n.x,r,n.y),e.rotation.y=Ir(n.facing),e.scale.setScalar(Lt[n.kind].armor==="infantry"?3.85:3.15);const a=e.getObjectByName("turret");a&&(a.rotation.y=Ir(n.turret)-e.rotation.y);const o=e.getObjectByName("tail");o&&(o.rotation.x=Math.sin(this.time*3+n.id)*.12);const l=Math.hypot(n.vx,n.vy);e.traverse(h=>{h.userData.wheel&&(h.rotation.x+=l*i*.18)}),e.userData.infantry&&this.animateInfantry(e,n,l),this.tintDamage(e,n.hp/n.maxHp,n.flash),this.syncMarkers(e,n.selected,n.hp,n.maxHp,Lt[n.kind].radius+4,n.team===0),l>18&&Lt[n.kind].armor!=="infantry"&&Math.random()<i*10&&this.spawnLocalDust(n.x,r+1.5,n.y);const c=e.getObjectByName("barrel");if(c){const h=n.cooldown>Lt[n.kind].cooldown*.82?1.6:0;c.position.z=(n.kind==="juggernaut"?8.2:7.2)-h}n.cooldown>Lt[n.kind].cooldown*.9&&Lt[n.kind].weapon!=="none"&&Lt[n.kind].weapon!=="melee"&&this.muzzleFlash(e,r)}animateInfantry(t,e,n){const i=n>10,r=!i&&(e.order==="attack"||e.order==="attackmove"||e.cooldown>Lt[e.kind].cooldown*.2),a=this.time*(i?9.5:1.4)+e.id*.73,o=i?Math.sin(a):0,l=t.getObjectByName("legL"),c=t.getObjectByName("legR"),h=t.getObjectByName("shinL"),d=t.getObjectByName("shinR"),u=t.getObjectByName("armL"),f=t.getObjectByName("armR"),_=t.getObjectByName("torso"),x=t.getObjectByName("weapon");l&&(l.rotation.x=o*.7,l.rotation.z=r?.28:.05),c&&(c.rotation.x=-o*.7,c.rotation.z=r?-.28:-.05),h&&(h.rotation.x=i?Math.max(.08,-o)*.95:r?.22:.06),d&&(d.rotation.x=i?Math.max(.08,o)*.95:r?.22:.06);const p=typeof u?.userData.restX=="number"?u.userData.restX:-.18,g=typeof f?.userData.restX=="number"?f.userData.restX:-.18;if(u&&(u.rotation.x=p+(i?-o*.16:r?-.1:0)),f&&(f.rotation.x=g+(i?o*.16:r?-.1:0)),_){const v=typeof _.userData.restX=="number"?_.userData.restX:0;_.rotation.x=v,_.position.y=i?Math.abs(Math.sin(a))*.1:0}if(x){const v=typeof x.userData.restZ=="number"?x.userData.restZ:x.position.z,w=typeof x.userData.restX=="number"?x.userData.restX:0,E=typeof x.userData.restY=="number"?x.userData.restY:0,A=e.cooldown>Lt[e.kind].cooldown*.78?.55:0;x.position.z=v-A,x.rotation.x=w+A*.22,x.rotation.y=E}}placeBuilding(t,e,n,i){const r=ae(t,n.x,n.y);e.position.set(n.x,r,n.y);const a=.25+n.construct*.75;e.scale.set(1.08,a*1.12,1.08);const o=e.getObjectByName("turret");o&&(o.rotation.y=Ir(n.turret));const l=e.getObjectByName("spinner");l&&(l.rotation.y+=i*(n.kind==="windpower"?2.4:.8));const c=e.getObjectByName("pump");c&&(c.rotation.z=Math.sin(this.time*2.1)*.38);const h=e.getObjectByName("flag");h&&(h.rotation.y=Math.sin(this.time*3.4)*.28),e.traverse(u=>{if(u.name!=="brazier")return;const f=u.children[1];f&&(f.scale.y=1.15+Math.sin(this.time*9+u.position.x)*.18)}),this.tintDamage(e,n.hp/n.maxHp,n.flash);const d=Tt[n.kind];this.syncMarkers(e,n.selected,n.hp,n.maxHp,Math.max(d.tw,d.th)*at*.42,n.team===0),n.selected&&d.produces.length&&this.drawRally(n)}tintDamage(t,e,n){t.traverse(i=>{const r=i;if(!r.isMesh)return;const a=r.material;!a||!a.emissive||(n>0?(a.emissive.setRGB(.55,.38,.16),a.emissiveIntensity=.7):e<.5?(a.emissive.setRGB(.18,.05,.01),a.emissiveIntensity=.4):(a.emissive.setRGB(0,0,0),a.emissiveIntensity=0))})}syncMarkers(t,e,n,i,r,a){let o=t.getObjectByName("selring");if(!o){const p=new ci(r,r+2.4,24);p.rotateX(-Math.PI/2),o=new ce(p,new Ye({color:8244834,transparent:!0,opacity:.92,side:Ne,depthWrite:!1})),o.name="selring",o.position.y=.45,t.add(o);for(let g=0;g<4;g++){const v=new ce(new ni(r*.55,.4,1.1),new Ye({color:11989130})),w=g*Math.PI/2+Math.PI/4;v.position.set(Math.cos(w)*(r+1),.6,Math.sin(w)*(r+1)),v.rotation.y=-w,v.name="bracket",t.add(v)}}const l=Math.max(.001,t.scale.x),c=Math.max(.001,t.scale.y),h=Math.max(.001,t.scale.z);o.visible=e,o.scale.set(1/l,1/c,1/h),o.position.y=.45/c;let d=0;t.traverse(p=>{if(p.name!=="bracket")return;p.visible=e;const g=d*Math.PI/2+Math.PI/4;p.position.set(Math.cos(g)*(r+1)/l,.6/c,Math.sin(g)*(r+1)/h),p.scale.set(1/l,1/c,1/h),d++});let u=t.getObjectByName("hpbar");const f=e||n<i;if(!u){const p=document.createElement("canvas");p.width=64,p.height=10;const g=new Ei(p);u=new gc(new jo({map:g,transparent:!0,depthWrite:!1})),u.name="hpbar",u.scale.set(22,3.4,1),u.position.y=r+16,t.add(u)}u.visible=f;const _=Math.max(.001,t.scale.x),x=Math.max(.001,t.scale.y);if(u.scale.set(22/_,3.4/x,1),u.position.y=(r+16)/x,f){const p=u.material.map,v=p.image.getContext("2d");v.clearRect(0,0,64,10),v.fillStyle="#111",v.fillRect(0,0,64,10);const w=Math.max(0,n/i);v.fillStyle=a?w>.45?"#7dba62":"#d0a040":"#e07050",v.fillRect(1,1,62*w,8),v.strokeStyle="#d8d0b0",v.strokeRect(.5,.5,63,9),p.needsUpdate=!0}}rallyLine=null;drawRally(t){if(!this.game)return;const e=[new N(t.x,ae(this.game,t.x,t.y)+8,t.y),new N(t.rallyX,ae(this.game,t.rallyX,t.rallyY)+4,t.rallyY)];this.rallyLine||(this.rallyLine=new Yd(new Fe().setFromPoints(e),new tl({color:14205040,transparent:!0,opacity:.75})),this.fx.add(this.rallyLine)),this.rallyLine.geometry.setFromPoints(e),this.rallyLine.visible=!0}syncFx(t,e){this.rallyLine&&(this.rallyLine.visible=t.buildings.some(n=>n.selected&&Tt[n.kind].produces.length));for(const n of t.projectiles){const i=ae(t,n.x,n.y)+8;this.pushSprite(n.x,i,n.y,n.kind==="acid"?7:5,this.sparkTex,1)}for(const n of t.particles)this.drawParticle(t,n);if(t.craters.length>this.lastCraterN)for(let n=this.lastCraterN;n<t.craters.length;n++){const i=t.craters[n];this.addShockwave(t,i.x,i.y,i.r)}if(this.lastCraterN=t.craters.length,this.craterNodes.length!==t.craters.length){for(const n of this.craterNodes)this.fx.remove(n);this.craterNodes=[];for(const n of t.craters)this.addCrater(t,n.x,n.y,n.r)}for(let n=this.shockwaves.length-1;n>=0;n--){const i=this.shockwaves[n];i.life-=e;const r=1-Math.max(0,i.life)/.45;i.mesh.scale.setScalar(1+r*3.2),i.mesh.material.opacity=Math.max(0,i.life/.45)*.55,i.life<=0&&(this.fx.remove(i.mesh),this.shockwaves.splice(n,1))}for(let n=this.spriteI;n<this.sprites.length;n++)this.sprites[n].visible=!1}drawParticle(t,e){const n=Math.max(0,e.life/e.max),i=ae(t,e.x,e.y)+(e.kind==="smoke"?10+(1-n)*18:6);let r=this.sparkTex,a=e.size*1.6;e.kind==="smoke"?(r=this.smokeTex,a=e.size*3.2):e.kind==="fire"||e.kind==="flame"?(r=this.fireTex,a=e.size*2.6):e.kind==="oil"&&(r=this.smokeTex,a=e.size*1.8),this.pushSprite(e.x,i,e.y,a,r,n)}pushSprite(t,e,n,i,r,a){if(this.spriteI>=this.sprites.length)return;const o=this.sprites[this.spriteI++];o.visible=!0,o.position.set(t,e,n),o.scale.set(i,i,1);const l=o.material;l.map=r,l.opacity=a,l.needsUpdate=!0}spawnLocalDust(t,e,n){this.pushSprite(t+(Math.random()-.5)*6,e,n+(Math.random()-.5)*6,8+Math.random()*6,this.dustTex,.45)}muzzleFlash(t,e){const n=t.userData.muzzle,i=new N;n?(i.copy(n),t.localToWorld(i)):(t.getWorldPosition(i),i.y=e+8),this.pushSprite(i.x,i.y,i.z,10,this.fireTex,.9)}addCrater(t,e,n,i){const r=new ce(new ns(i,18),new we({color:1708042,roughness:1,metalness:0,transparent:!0,opacity:.72}));r.rotation.x=-Math.PI/2,r.position.set(e,ae(t,e,n)+.2,n),r.receiveShadow=!0,this.craterNodes.push(r),this.fx.add(r)}addShockwave(t,e,n,i){const r=new ce(new ci(i*.4,i*.55,24),new Ye({color:16760944,transparent:!0,opacity:.55,side:Ne,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.set(e,ae(t,e,n)+1.2,n),this.fx.add(r),this.shockwaves.push({mesh:r,life:.45})}}function W_(s){const t=document.createElement("canvas");t.width=128,t.height=96;const e=new ph({canvas:t,antialias:!0,alpha:!0});e.setSize(128,96,!1),e.outputColorSpace=ze,e.toneMapping=fa,e.setClearColor(0,0);const n=new Vd;n.add(new th(16770752,4860436,1.15));const i=new el(16769456,2.4);i.position.set(40,70,30),n.add(i);const r=new Tn(32,128/96,.5,400),a=mh(),o={},l=(d,u)=>{const f=new ms().setFromObject(u),_=f.getSize(new N),x=f.getCenter(new N);u.position.sub(x);const p=Math.max(_.x,_.y,_.z,8);n.add(u),r.position.set(p*1.15,p*.95,p*1.25),r.lookAt(0,0,0),e.render(n,r),o[d]=t.toDataURL("image/png"),n.remove(u)},c=s==="survivors"?["tanker","rifleman","flamer","sniper","dirtbike","atv","anaconda","juggernaut"]:["mutant_tanker","berserker","shotgunner","rioter","scorpion","beetle","mastodon"];for(const d of c)l(d,gh(d,s,a));const h=s==="survivors"?["outpost","power","barracks","machineshop","lab","derrick","mgtower","cannontower"]:["clanhall","windpower","mutantpit","beast","alchemy","derrick","spiketurret","acidmortar"];for(const d of h)l(d,_h(d,a));return e.dispose(),o}function X_(){const s=document.createElement("canvas");s.width=256,s.height=256;const t=s.getContext("2d"),e=t.createImageData(256,256);for(let n=0;n<256;n++)for(let i=0;i<256;i++){const r=pe(i*.08,n*.08),a=Math.abs(Math.sin(i*.4+r*6))*10,o=58+r*28+a,l=(n*256+i)*4;e.data[l]=o+6,e.data[l+1]=o+4,e.data[l+2]=o,e.data[l+3]=255}t.putImageData(e,0,0),t.fillStyle="rgba(20,16,12,0.35)";for(let n=10;n<256;n+=28)for(let i=10;i<256;i+=28)t.beginPath(),t.arc(i,n,3.2,0,Math.PI*2),t.fill(),t.fillStyle="rgba(180,170,150,0.28)",t.beginPath(),t.arc(i-.8,n-.8,1.3,0,Math.PI*2),t.fill(),t.fillStyle="rgba(20,16,12,0.35)";return s.toDataURL("image/png")}function tn(s,t,e){return e*s+t}function xa(s,t,e,n){return e>=0&&n>=0&&e<s&&n<t}function Qi(s,t,e,n,i,r){for(let a=i-r;a<=i+r;a++)for(let o=n-r;o<=n+r;o++){if(!xa(t,e,o,a))continue;const l=o-n,c=a-i;l*l+c*c<=r*r+.4&&(s[tn(t,o,a)]=3)}}function Ps(s,t,e,n,i,r,a,o){const l=Math.ceil(Math.hypot(r-n,a-i)*2);for(let c=0;c<=l;c++){const h=c/l,d=n+(r-n)*h,u=i+(a-i)*h;for(let f=-o;f<=o;f++)for(let _=-o;_<=o;_++){const x=Math.round(d+_),p=Math.round(u+f);xa(t,e,x,p)&&s[tn(t,x,p)]!==3&&_*_+f*f<=o*o&&(s[tn(t,x,p)]=1)}}}function oo(s,t,e,n,i,r){const a=Math.floor(n/at),o=Math.floor(i/at),l=Math.ceil(r/at);for(let c=o-l;c<=o+l;c++)for(let h=a-l;h<=a+l;h++){if(!xa(t,e,h,c))continue;const d=h*at+at/2,u=c*at+at/2;if(Math.hypot(d-n,u-i)<=r){const f=s[tn(t,h,c)];(f===3||f===1||f===2)&&(s[tn(t,h,c)]=0)}}}function ve(s,t,e,n){s.push({id:s.length,x:t,y:e,r:n?46:36,oil:n?9e3:6200,maxOil:n?9e3:6200,rich:n})}function q_(s,t,e,n,i){const r=[],a=t==="canyon"?90:120;for(let o=0;o<a;o++){const l=s.range(40,Ns-40),c=s.range(40,Us-40),h=Math.floor(l/at),d=Math.floor(c/at),u=e[tn(n,h,d)];if(u===3){r.push({kind:"rock",x:l,y:c,rot:s.range(0,Math.PI*2),scale:s.range(.7,1.4)});continue}const f=s.next();let _="crack";f>.82?_="wreck":f>.7?_="barrel":f>.6?_="bone":f>.54?_="sign":u===1&&f>.4&&(_="wreck"),r.push({kind:_,x:l,y:c,rot:s.range(0,Math.PI*2),scale:s.range(.6,1.5)})}for(let o=0;o<i;o++)for(let l=0;l<n;l++)e[tn(n,l,o)]===0&&(s.next()>.035||pe(l*.18,o*.18)<.55||(e[tn(n,l,o)]=2));for(let o=0;o<70;o++){const l=s.range(50,Ns-50),c=s.range(50,Us-50),h=Math.floor(l/at),d=Math.floor(c/at);e[tn(n,h,d)]===0&&r.push({kind:"tree",x:l,y:c,rot:s.range(0,Math.PI*2),scale:s.range(.75,1.35)})}for(let o=0;o<160;o++){const l=s.range(40,Ns-40),c=s.range(40,Us-40),h=Math.floor(l/at),d=Math.floor(c/at);e[tn(n,h,d)]===0&&r.push({kind:"grass",x:l,y:c,rot:s.range(0,Math.PI*2),scale:s.range(.7,1.4)})}return r}function Y_(s,t,e,n){for(const i of n){const r=Math.floor(i.x/at),a=Math.floor(i.y/at),o=Math.ceil(i.r/at)+1;for(let l=a-o;l<=a+o;l++)for(let c=r-o;c<=r+o;c++){if(!xa(t,e,c,l))continue;const h=c*at+at/2,d=l*at+at/2;Math.hypot(h-i.x,d-i.y)<=i.r&&s[tn(t,c,l)]!==3&&(s[tn(t,c,l)]=4)}}}function $_(s){const t=Ns/at,e=Us/at,n=new Uint8Array(t*e),i=new Yh(s==="highway"?1103:s==="basin"?2207:3301),r=[];let a,o;if(s==="highway"){o="Scorched Highway",a=[{x:420,y:1880},{x:2760,y:500}],Ps(n,t,e,4,62,96,12,3),Ps(n,t,e,18,70,80,8,2);for(let c=0;c<18;c++)Qi(n,t,e,i.int(8,90),i.int(6,68),i.int(1,3));Qi(n,t,e,48,36,4),Qi(n,t,e,55,40,3),ve(r,620,1680,!1),ve(r,860,1980,!1),ve(r,2520,700,!1),ve(r,2360,380,!1),ve(r,1500,1180,!0),ve(r,1760,980,!0),ve(r,1280,1420,!0)}else if(s==="basin"){o="Oil Basin",a=[{x:480,y:1200},{x:2720,y:1200}];for(let c=0;c<e;c++)for(let h=0;h<t;h++){const d=h/t,u=c/e;Math.min(d,1-d,u,1-u)<.06+pe(h*.08,c*.08)*.04&&(n[tn(t,h,c)]=3)}Qi(n,t,e,40,28,3),Qi(n,t,e,62,48,3),Qi(n,t,e,50,38,2),Ps(n,t,e,10,38,90,38,2),ve(r,700,980,!1),ve(r,720,1420,!1),ve(r,2480,980,!1),ve(r,2460,1420,!1),ve(r,1400,1100,!0),ve(r,1680,1280,!0),ve(r,1560,900,!0),ve(r,1800,1500,!0),ve(r,1200,1500,!0)}else{o="Canyon Chokepoint",a=[{x:460,y:520},{x:2740,y:1880}];for(let c=0;c<e;c++){const h=50+Math.sin(c*.12)*4;for(let d=0;d<t;d++)!(c>32&&c<44)&&Math.abs(d-h)<7+pe(d*.1,c*.1)*3&&(n[tn(t,d,c)]=3)}Ps(n,t,e,8,16,48,38,2),Ps(n,t,e,52,38,92,60,2),ve(r,700,780,!1),ve(r,380,900,!1),ve(r,2500,1660,!1),ve(r,2780,1540,!1),ve(r,1580,1180,!0),ve(r,1620,1320,!0),ve(r,1480,1240,!0)}oo(n,t,e,a[0].x,a[0].y,220),oo(n,t,e,a[1].x,a[1].y,220);for(const c of r)oo(n,t,e,c.x,c.y,c.r+20);Y_(n,t,e,r);const l=q_(i,s,n,t,e);return{id:s,name:o,w:Ns,h:Us,tile:at,cols:t,rows:e,tiles:n,oil:r,decor:l,starts:a}}class K_{blocked;cols;rows;tile;constructor(t){this.cols=t.cols,this.rows=t.rows,this.tile=t.tile,this.blocked=new Uint8Array(this.cols*this.rows);for(let e=0;e<t.tiles.length;e++)this.blocked[e]=t.tiles[e]===3?1:0}setRect(t,e,n,i,r){for(let a=e;a<e+i;a++)for(let o=t;o<t+n;o++)o<0||a<0||o>=this.cols||a>=this.rows||(this.blocked[a*this.cols+o]=r?1:0)}walkable(t,e){return t<0||e<0||t>=this.cols||e>=this.rows?!1:this.blocked[e*this.cols+t]===0}worldToTile(t,e){return{x:Math.max(0,Math.min(this.cols-1,Math.floor(t/this.tile))),y:Math.max(0,Math.min(this.rows-1,Math.floor(e/this.tile)))}}tileCenter(t,e){return{x:t*this.tile+this.tile/2,y:e*this.tile+this.tile/2}}nearestWalkable(t,e){if(this.walkable(t,e))return{x:t,y:e};for(let n=1;n<18;n++)for(let i=e-n;i<=e+n;i++)for(let r=t-n;r<=t+n;r++)if(this.walkable(r,i))return{x:r,y:i};return{x:t,y:e}}findPath(t,e,n,i){const r=this.worldToTile(t,e),a=this.worldToTile(n,i),o=this.nearestWalkable(r.x,r.y),l=this.nearestWalkable(a.x,a.y),c=(g,v)=>v*this.cols+g,h=[c(o.x,o.y)],d=new Int32Array(this.cols*this.rows).fill(-1),u=new Float32Array(this.cols*this.rows).fill(1e9),f=new Float32Array(this.cols*this.rows).fill(1e9),_=new Uint8Array(this.cols*this.rows);u[c(o.x,o.y)]=0,f[c(o.x,o.y)]=cd(o.x,o.y,l.x,l.y);const x=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.41],[1,-1,1.41],[-1,1,1.41],[-1,-1,1.41]];let p=0;for(;h.length&&p++<this.cols*this.rows*2;){let g=0,v=f[h[0]];for(let b=1;b<h.length;b++){const m=f[h[b]];m<v&&(v=m,g=b)}const w=h[g];if(h[g]=h[h.length-1],h.pop(),_[w])continue;_[w]=1;const E=w%this.cols,A=Math.floor(w/this.cols);if(E===l.x&&A===l.y){const m=this.walkable(a.x,a.y)?{x:n,y:i}:this.tileCenter(l.x,l.y);return this.reconstruct(d,w,m.x,m.y)}for(const[b,m,S]of x){const C=E+b,R=A+m;if(!this.walkable(C,R)||b!==0&&m!==0&&(!this.walkable(E+b,A)||!this.walkable(E,A+m)))continue;const I=c(C,R);if(_[I])continue;const O=u[w]+S;O<u[I]&&(d[I]=w,u[I]=O,f[I]=O+cd(C,R,l.x,l.y),h.push(I))}}return[]}reconstruct(t,e,n,i){const r=[];let a=e;for(;a>=0;)r.push({x:a%this.cols,y:Math.floor(a/this.cols)}),a=t[a];r.reverse();const o=[];for(let l=1;l<r.length;l++){const c=r[l];o.push(this.tileCenter(c.x,c.y))}return(o.length===0||Math.hypot(o[o.length-1].x-n,o[o.length-1].y-i)>8)&&o.push({x:n,y:i}),Z_(o)}}function cd(s,t,e,n){const i=Math.abs(s-e),r=Math.abs(t-n);return Math.max(i,r)+.41*Math.min(i,r)}function Z_(s){if(s.length<=2)return s;const t=[s[0]];for(let e=1;e<s.length-1;e++){const n=t[t.length-1],i=s[e],r=s[e+1],a=i.x-n.x,o=i.y-n.y,l=r.x-i.x,c=r.y-i.y;Math.abs(a*c-o*l)>8&&t.push(i)}return t.push(s[s.length-1]),t}class J_{map;grid;units=[];buildings=[];projectiles=[];particles=[];craters=[];wrecks=[];nextId=1;time=0;player;enemy;fogVis;fogExp;winner=null;paused=!1;config;alertT=0;lastSfx=0;sounds=[];orderMarks=[];stuck=new Map;constructor(t){this.config=t,this.map=$_(t.mapId),this.grid=new K_(this.map),this.fogVis=new Uint8Array(this.map.cols*this.map.rows),this.fogExp=new Uint8Array(this.map.cols*this.map.rows);const e=t.faction==="survivors"?"evolved":"survivors";this.player=dd(0,t.faction,!1,t.difficulty),this.enemy=dd(1,e,!0,t.difficulty),this.spawnBase(this.player,this.map.starts[0]),this.spawnBase(this.enemy,this.map.starts[1]),this.updateFog()}side(t){return t===0?this.player:this.enemy}spawnBase(t,e){const n=zh(t.faction),i=Nr(t.faction),r=pd(t.faction);this.forcePlace(t.team,n,e.x-20,e.y-10),this.forcePlace(t.team,i,e.x+110,e.y+20),this.forcePlace(t.team,r,e.x-30,e.y+110),this.forcePlace(t.team,md(t.faction),e.x+90,e.y-80);const a=this.map.oil.slice().sort((l,c)=>Ee(l.x,l.y,e.x,e.y)-Ee(c.x,c.y,e.x,e.y))[0];a&&this.forcePlace(t.team,"derrick",a.x,a.y);const o=Ur(t.faction);this.spawnUnit(t.team,o,e.x+40,e.y+70);for(let l=0;l<5;l++)this.spawnUnit(t.team,Wh(t.faction),e.x-70+l*18,e.y+40);this.spawnUnit(t.team,Xh(t.faction),e.x+70,e.y-20),t.faction==="evolved"?this.spawnUnit(t.team,"shotgunner",e.x-50,e.y+10):this.spawnUnit(t.team,"rifleman",e.x-50,e.y+10)}forcePlace(t,e,n,i){const r=Tt[e],a=Ae(Math.floor(n/at)-Math.floor(r.tw/2),1,this.map.cols-r.tw-1),o=Ae(Math.floor(i/at)-Math.floor(r.th/2),1,this.map.rows-r.th-1),l=this.addBuilding(t,e,a,o,!0);if(l)return l;for(let c=1;c<10;c++)for(let h=o-c;h<=o+c;h++)for(let d=a-c;d<=a+c;d++){const u=this.addBuilding(t,e,d,h,!0);if(u)return u}return null}addBuilding(t,e,n,i,r){const a=Tt[e];if(!this.canPlace(t,e,n,i,r))return null;const o={id:this.nextId++,team:t,kind:e,tx:n,ty:i,x:n*at+a.tw*at/2,y:i*at+a.th*at/2,hp:r?a.hp:Math.max(20,a.hp*.15),maxHp:a.hp,construct:r?1:0,queue:[],prod:0,rallyX:n*at+a.tw*at/2+50,rallyY:i*at+a.th*at+30,cooldown:0,turret:0,oil:0,selected:!1,repair:!1,dead:!1,flash:0,patchId:-1};if(e==="derrick"){const l=this.map.oil.find(c=>Ee(c.x,c.y,o.x,o.y)<c.r+18);l&&(o.patchId=l.id)}return this.buildings.push(o),this.grid.setRect(n,i,a.tw,a.th,!0),o}spawnUnit(t,e,n,i){const r=Lt[e],a={id:this.nextId++,team:t,kind:e,x:n,y:i,hp:r.hp,maxHp:r.hp,facing:t===0?-.6:2.4,turret:t===0?-.6:2.4,order:"idle",tx:n,ty:i,targetId:0,path:[],pathI:0,cooldown:0,selected:!1,harvestState:r.harvest?"toDerrick":"none",cargo:0,derrickId:0,loadT:0,vx:0,vy:0,dead:!1,flash:0};return this.units.push(a),this.side(t).unitsBuilt++,a}canPlace(t,e,n,i,r=!1){return this.placeReason(t,e,n,i,r)===null}placeReason(t,e,n,i,r=!1){const a=Tt[e];if(n<1||i<1||n+a.tw>=this.map.cols-1||i+a.th>=this.map.rows-1)return"Too close to the map edge";const o=n*at+a.tw*at/2,l=i*at+a.th*at/2;let c=0;for(let h=i;h<i+a.th;h++)for(let d=n;d<n+a.tw;d++){const u=this.map.tiles[h*this.map.cols+d]??3;if(u===3)return"Blocked by cliff";if(this.buildingAtTile(d,h))return"Blocked by building";u===4&&c++}if(e==="derrick"){const h=this.map.oil.find(d=>Ee(d.x,d.y,o,l)<d.r+18&&d.oil>0);if(!h)return"Need an oil patch";if(this.buildings.some(d=>!d.dead&&d.kind==="derrick"&&d.patchId===h.id))return"Oil patch already claimed"}else if(c>0)return"Can't build on oil";return!r&&e!=="derrick"&&!this.buildings.some(d=>!d.dead&&d.team===t&&d.construct>=.35&&Ee(d.x,d.y,o,l)<ts)?"Too far from base":null}buildingAtTile(t,e){return this.buildings.find(n=>{if(n.dead)return!1;const i=Tt[n.kind];return t>=n.tx&&e>=n.ty&&t<n.tx+i.tw&&e<n.ty+i.th})}buildingAt(t,e){return this.buildings.find(n=>{if(n.dead)return!1;const i=Tt[n.kind];return Math.abs(t-n.x)<=i.tw*at/2&&Math.abs(e-n.y)<=i.th*at/2})}unitAt(t,e,n){let i,r=22;for(const a of this.units){if(a.dead||n!==void 0&&a.team!==n)continue;const o=Ee(a.x,a.y,t,e),l=Lt[a.kind].radius+(Lt[a.kind].armor==="infantry"?16:10);o<l&&o<r&&(i=a,r=o)}return i}entityById(t){return this.units.find(e=>e.id===t&&!e.dead)??this.buildings.find(e=>e.id===t&&!e.dead)}startBuilding(t,e){const n=this.side(t),i=Tt[e];return i.faction!==n.faction&&e!=="derrick"||n.tech<i.tech||n.credits<i.cost?!1:n.buildKind||n.readyBuilding?n.buildQueue.length<4?(n.credits-=i.cost,n.buildQueue.push(e),!0):!1:(n.credits-=i.cost,n.buildKind=e,n.buildProgress=0,!0)}tryPlaceReady(t,e,n){const i=this.side(t);return!i.readyBuilding||!this.addBuilding(t,i.readyBuilding,e,n,!1)?!1:(i.readyBuilding=null,i.placing=null,this.advanceBuildQueue(i),!0)}advanceBuildQueue(t){if(t.buildKind||t.readyBuilding)return;const e=t.buildQueue.shift();e&&(t.buildKind=e,t.buildProgress=0)}cancelBuild(t){const e=this.side(t);e.readyBuilding?(e.credits+=Tt[e.readyBuilding].cost,e.readyBuilding=null,e.placing=null):e.buildKind&&(e.credits+=Tt[e.buildKind].cost,e.buildKind=null,e.buildProgress=0),this.advanceBuildQueue(e)}train(t,e){const n=this.buildings.find(o=>o.id===t&&!o.dead);if(!n||n.construct<1)return!1;const i=Tt[n.kind],r=Lt[e],a=this.side(n.team);return!i.produces.includes(e)||a.tech<r.tech||a.credits<r.cost||n.queue.length>=5?!1:(a.credits-=r.cost,n.queue.push(e),!0)}upgradeTech(t){const e=this.side(t),n=this.buildings.some(r=>!r.dead&&r.team===t&&Tt[r.kind].lab&&r.construct>=1);return this.buildings.some(r=>!r.dead&&r.team===t&&Tt[r.kind].hq&&r.construct>=1)?e.tech===1?!n||e.credits<700?!1:(e.credits-=700,e.tech=2,!0):e.tech===2?!n||e.credits<1200?!1:(e.credits-=1200,e.tech=3,!0):!1:!1}issueMove(t,e,n,i){const r=t.map(o=>this.units.find(l=>l.id===o&&!l.dead)).filter(o=>!!o),a=r.length;r.forEach((o,l)=>{const c=a>1?(l%4-1.5)*18:0,h=a>1?(Math.floor(l/4)-1)*18:0,d=this.snapWalkable(e+c,n+h);o.order=i?"attackmove":"move",o.tx=d.x,o.ty=d.y,o.targetId=0,o.path=this.grid.findPath(o.x,o.y,o.tx,o.ty),o.pathI=0,o.facing=Math.atan2(o.ty-o.y,o.tx-o.x),Lt[o.kind].turret||(o.turret=o.facing),Lt[o.kind].harvest&&(o.harvestState="none"),this.stuck.delete(o.id)}),this.orderMarks.push({x:e,y:n,kind:"move",life:1.8})}issueAttack(t,e){for(const i of t){const r=this.units.find(o=>o.id===i&&!o.dead);if(!r||Lt[r.kind].weapon==="none")continue;r.order="attack",r.targetId=e;const a=this.entityById(e);a&&(r.tx=a.x,r.ty=a.y,r.path=this.grid.findPath(r.x,r.y,a.x,a.y),r.pathI=0),Lt[r.kind].harvest&&(r.harvestState="none")}const n=this.entityById(e);n&&this.orderMarks.push({x:n.x,y:n.y,kind:"attack",life:1.8})}issueStop(t){for(const e of t){const n=this.units.find(i=>i.id===e&&!i.dead);n&&(n.order="stop",n.path=[],n.targetId=0,Lt[n.kind].harvest&&(n.harvestState="toDerrick"))}}setRally(t,e,n){const i=this.buildings.find(r=>r.id===t&&!r.dead);i&&(i.rallyX=e,i.rallyY=n)}sellBuilding(t){const e=this.buildings.find(i=>i.id===t&&!i.dead);if(!e||e.team!==0)return;const n=Math.floor(Tt[e.kind].cost*.5*(e.hp/e.maxHp));this.player.credits+=n,this.killBuilding(e,!1)}update(t){if(this.paused||this.winner!==null){this.updateParticles(t);return}this.time+=t,this.updateConstruction(t),this.updateProduction(t),this.updateHarvest(t),this.updateUnits(t),this.updateBuildingsCombat(t),this.updateProjectiles(t),this.updateParticles(t),this.separateUnits(),this.updateFog(),this.checkVictory(),this.alertT>0&&(this.alertT-=t);for(let e=this.orderMarks.length-1;e>=0;e--)this.orderMarks[e].life-=t,this.orderMarks[e].life<=0&&this.orderMarks.splice(e,1)}updateConstruction(t){for(const e of[this.player,this.enemy])if(e.buildKind){const n=Tt[e.buildKind];e.buildProgress+=t/n.buildTime,e.buildProgress>=1&&(e.readyBuilding=e.buildKind,e.buildKind=null,e.buildProgress=1,e.team===0&&this.hear("ready"),e.isAI&&this.aiPlaceReady(e))}for(const e of this.buildings){if(e.dead||e.construct>=1)continue;const n=e.construct;e.construct=Math.min(1,e.construct+t/Tt[e.kind].buildTime),e.hp=Math.min(e.maxHp,e.hp+e.maxHp*t/Tt[e.kind].buildTime),n<1&&e.construct>=1&&e.team===0&&this.hear("ready")}for(const e of this.buildings){if(e.dead||!e.repair||e.hp>=e.maxHp)continue;const n=this.side(e.team),i=8*t;n.credits<i||(n.credits-=i,e.hp=Math.min(e.maxHp,e.hp+28*t))}for(const e of this.buildings){if(e.dead||e.kind!=="derrick"||e.construct<1||e.patchId<0)continue;const n=this.map.oil[e.patchId];if(!n||n.oil<=0)continue;const i=n.rich?28:20,r=Math.min(n.oil,i*t,80-e.oil);r>0&&(n.oil-=r,e.oil+=r)}}updateProduction(t){for(const e of this.buildings){if(e.dead||e.construct<1||e.queue.length===0)continue;const n=e.queue[0];if(e.prod+=t/Lt[n].buildTime,e.prod>=1){e.prod=0,e.queue.shift();const i=this.findSpawn(e),r=this.spawnUnit(e.team,n,i.x,i.y);this.unstickUnit(r),Lt[n].harvest?(r.order="idle",r.harvestState="toDerrick"):(r.order="move",r.tx=e.rallyX,r.ty=e.rallyY,r.path=this.grid.findPath(r.x,r.y,r.tx,r.ty))}}}snapWalkable(t,e){const n=this.grid.worldToTile(t,e);if(this.grid.walkable(n.x,n.y))return{x:t,y:e};const i=this.grid.nearestWalkable(n.x,n.y);return this.grid.tileCenter(i.x,i.y)}findSpawn(t){const e=Tt[t.kind],n=e.tw*at/2,i=e.th*at/2,r=(l,c,h)=>this.units.some(d=>!d.dead&&Ee(d.x,d.y,l,c)<h+Lt[d.kind].radius+4);for(let l=0;l<8;l++){const c=28+l*16,h=[{x:t.x,y:t.y+i+c},{x:t.x+n+c,y:t.y},{x:t.x-n-c,y:t.y},{x:t.x,y:t.y-i-c},{x:t.x+n+c*.7,y:t.y+i+c*.7},{x:t.x-n-c*.7,y:t.y+i+c*.7},{x:t.x+n+c*.7,y:t.y-i-c*.7},{x:t.x-n-c*.7,y:t.y-i-c*.7}];for(const d of h){const u=this.grid.worldToTile(d.x,d.y);if(this.grid.walkable(u.x,u.y)&&!r(d.x,d.y,16))return d}}const a=this.grid.worldToTile(t.rallyX,t.rallyY);if(this.grid.walkable(a.x,a.y))return{x:t.rallyX,y:t.rallyY};const o=this.grid.nearestWalkable(a.x,a.y);return this.grid.tileCenter(o.x,o.y)}updateHarvest(t){for(const e of this.units){if(e.dead||!Lt[e.kind].harvest||e.order==="move"||e.order==="attack"||e.order==="attackmove")continue;const n=this.buildings.filter(r=>!r.dead&&r.team===e.team&&r.kind==="derrick"&&r.construct>=1),i=this.buildings.filter(r=>!r.dead&&r.team===e.team&&Tt[r.kind].dropoff&&r.construct>=1);if(!(n.length===0||i.length===0)){if(e.harvestState==="none"||e.harvestState==="toDerrick"){let a=n.find(o=>o.id===e.derrickId);if(a||(a=n.slice().sort((o,l)=>{const c=this.units.filter(d=>!d.dead&&d.derrickId===o.id&&Lt[d.kind].harvest).length,h=this.units.filter(d=>!d.dead&&d.derrickId===l.id&&Lt[d.kind].harvest).length;return c!==h?c-h:$n(e.x,e.y,o.x,o.y)-$n(e.x,e.y,l.x,l.y)})[0]),!a)continue;e.derrickId=a.id,e.harvestState="toDerrick",Ee(e.x,e.y,a.x,a.y)<54?(e.harvestState="loading",e.loadT=0,e.path=[]):(e.path.length===0||e.pathI>=e.path.length)&&(e.path=this.grid.findPath(e.x,e.y,a.x,a.y+28),e.pathI=0,e.tx=a.x,e.ty=a.y)}else if(e.harvestState==="loading"){const r=this.buildings.find(c=>c.id===e.derrickId&&!c.dead);if(!r){e.harvestState="toDerrick",e.derrickId=0;continue}e.loadT+=t;const a=Math.min(r.oil,55*t,100-e.cargo);r.oil-=a,e.cargo+=a;const o=r.patchId>=0?this.map.oil[r.patchId]:void 0,l=!!o&&o.oil>0&&e.loadT<6;(e.cargo>=99||!l&&e.cargo>8||e.loadT>6)&&(e.harvestState=e.cargo>8?"toDrop":"toDerrick",e.path=[])}else if(e.harvestState==="toDrop"){const r=i.slice().sort((a,o)=>$n(e.x,e.y,a.x,a.y)-$n(e.x,e.y,o.x,o.y))[0];Ee(e.x,e.y,r.x,r.y)<78?(e.harvestState="unloading",e.loadT=0,e.path=[]):(e.path.length===0||e.pathI>=e.path.length)&&(e.path=this.grid.findPath(e.x,e.y,r.x,r.y+30),e.pathI=0)}else if(e.harvestState==="unloading"&&(e.loadT+=t,e.loadT>.7)){const r=Math.floor(e.cargo*1.15);this.side(e.team).credits+=r,this.side(e.team).oilDelivered+=r,e.team===0&&this.hear("cash"),e.cargo=0,e.harvestState="toDerrick",e.path=[]}}}}updateUnits(t){for(const e of this.units){if(e.dead)continue;const n=Lt[e.kind];e.cooldown=Math.max(0,e.cooldown-t),e.flash=Math.max(0,e.flash-t),(e.order==="attack"||e.order==="attackmove"||e.order==="idle"&&n.weapon!=="none")&&this.unitCombat(e,t);const i=n.harvest&&(e.harvestState==="toDerrick"||e.harvestState==="toDrop")&&e.order!=="move";if((e.order==="move"||e.order==="attackmove"||e.order==="attack"||i)&&this.followPath(e,t),e.order==="attack"&&e.targetId){const r=this.entityById(e.targetId);r?Ee(e.x,e.y,r.x,r.y)>n.range*.85?e.pathI>=e.path.length&&(e.path=this.grid.findPath(e.x,e.y,r.x,r.y),e.pathI=0):e.path=[]:(e.order="idle",e.targetId=0)}}}followPath(t,e){if(t.path.length===0||t.pathI>=t.path.length){if((t.order==="move"||t.order==="attackmove")&&Ee(t.x,t.y,t.tx,t.ty)>22&&(t.path=this.grid.findPath(t.x,t.y,t.tx,t.ty),t.pathI=0,t.path.length))return;(t.order==="move"||t.order==="attackmove")&&(t.order="idle");return}const n=t.path[t.pathI],i=this.grid.worldToTile(n.x,n.y);if(!this.grid.walkable(i.x,i.y)){t.pathI++;return}const r=Ee(t.x,t.y,n.x,n.y);if(r<18){t.pathI++;return}const a=Lt[t.kind],o=(n.x-t.x)/r,l=(n.y-t.y)/r,c=a.speed*(this.map.tiles[this.tileIndex(t.x,t.y)]===1?1.12:1),h=Math.min(r,c*e);let d=t.x+o*h,u=t.y+l*h;const f=this.grid.worldToTile(d,u);if(!this.grid.walkable(f.x,f.y)){const _=this.grid.worldToTile(t.x+o*h,t.y),x=this.grid.worldToTile(t.x,t.y+l*h);if(this.grid.walkable(_.x,_.y))u=t.y;else if(this.grid.walkable(x.x,x.y))d=t.x;else{t.path=this.grid.findPath(t.x,t.y,t.tx,t.ty),t.pathI=0;return}}t.vx=o*c,t.vy=l*c,t.x=d,t.y=u,t.facing=Ta(t.facing,Math.atan2(l,o),46*e),a.turret||(t.turret=t.facing),t.x=Ae(t.x,12,this.map.w-12),t.y=Ae(t.y,12,this.map.h-12),this.unstickUnit(t),this.recoverStuck(t,e,o,l)}recoverStuck(t,e,n,i){const r=this.stuck.get(t.id);if(!r||Ee(r.x,r.y,t.x,t.y)>5){this.stuck.set(t.id,{x:t.x,y:t.y,t:0});return}if(r.t+=e,r.t<.55)return;const a=t.id%2===0?1:-1,o=t.x-i*a*16,l=t.y+n*a*16,c=this.grid.worldToTile(o,l);this.grid.walkable(c.x,c.y)&&(t.x=o,t.y=l),t.path=this.grid.findPath(t.x,t.y,t.tx,t.ty),t.pathI=0,r.x=t.x,r.y=t.y,r.t=0,this.unstickUnit(t)}unstickUnit(t){const e=this.grid.worldToTile(t.x,t.y);if(!this.grid.walkable(e.x,e.y)){const i=this.grid.nearestWalkable(e.x,e.y),r=this.grid.tileCenter(i.x,i.y);t.x+=(r.x-t.x)*.55,t.y+=(r.y-t.y)*.55}const n=Lt[t.kind].radius;for(const i of this.buildings){if(i.dead)continue;const r=Tt[i.kind],a=r.tw*at/2+n+2,o=r.th*at/2+n+2,l=t.x-i.x,c=t.y-i.y;if(Math.abs(l)>=a||Math.abs(c)>=o)continue;const h=a-Math.abs(l),d=o-Math.abs(c);h<d?t.x+=(l===0?1:Math.sign(l))*h:t.y+=(c===0?1:Math.sign(c))*d}t.x=Ae(t.x,12,this.map.w-12),t.y=Ae(t.y,12,this.map.h-12)}tileIndex(t,e){const n=Ae(Math.floor(t/at),0,this.map.cols-1);return Ae(Math.floor(e/at),0,this.map.rows-1)*this.map.cols+n}unitCombat(t,e){const n=Lt[t.kind];if(n.weapon==="none")return;let i=t.targetId?this.entityById(t.targetId):void 0;if(i&&"team"in i&&i.team===t.team&&(i=void 0),(!i||Ee(t.x,t.y,i.x,i.y)>n.sight)&&(t.order==="attack"&&i||(i=this.acquire(t.team,t.x,t.y,t.order==="attackmove"||t.order==="idle"?n.sight:n.range+20),i&&t.order==="idle"&&(t.targetId=i.id))),!i)return;const r=Ee(t.x,t.y,i.x,i.y);t.turret=Ta(t.turret,Yl(t.x,t.y,i.x,i.y),5),r<=n.range+Q_(i)?(t.order==="attackmove"&&(t.path=[]),t.cooldown<=0&&(this.fire(t.team,n.weapon,t.x,t.y,i,n.damage,n.splash,n.vsInf,n.vsArmor,t.kind),t.cooldown=n.cooldown,n.weapon==="flame"&&this.flameBurst(t.x,t.y,t.turret))):t.order==="attackmove"&&(t.path.length===0||t.pathI>=t.path.length)&&(t.path=this.grid.findPath(t.x,t.y,i.x,i.y),t.pathI=0)}acquire(t,e,n,i){let r,a=i;for(const o of this.units){if(o.dead||o.team===t)continue;const l=Ee(e,n,o.x,o.y);l<a&&(r=o,a=l)}for(const o of this.buildings){if(o.dead||o.team===t)continue;const l=Ee(e,n,o.x,o.y);l<a&&(r=o,a=l)}return r}updateBuildingsCombat(t){for(const e of this.buildings){if(e.dead||e.construct<1)continue;const n=Tt[e.kind];if(e.flash=Math.max(0,e.flash-t),n.weapon==="none")continue;e.cooldown=Math.max(0,e.cooldown-t);const i=this.acquire(e.team,e.x,e.y,n.range);i&&(e.turret=Ta(e.turret,Yl(e.x,e.y,i.x,i.y),4*t),Ee(e.x,e.y,i.x,i.y)<=n.range&&e.cooldown<=0&&(this.fire(e.team,n.weapon,e.x,e.y,i,n.damage,n.splash,1.2,1,e.kind),e.cooldown=n.cooldown))}}fire(t,e,n,i,r,a,o,l,c,h){if((t===0||r.team===0||this.visibleAt(n,i))&&this.hear(this.weaponSfx(e,h)),e==="melee"||e==="flame"){this.applyDamage(r,a,l,c,t),o>0&&this.splashAt(r.x,r.y,o,a*.45,l,c,t,r.id),this.burst(r.x,r.y,e==="flame"?"fire":"spark",6);return}const d=e==="shell"||e==="acid"?280:e==="sniper"?620:480;this.projectiles.push({id:this.nextId++,team:t,kind:e,x:n,y:i,tx:r.x,ty:r.y,speed:d,damage:a,splash:o,targetId:r.id,life:2.2,vsInf:l,vsArmor:c}),this.particles.push({x:n,y:i,vx:0,vy:0,life:.08,max:.08,size:5,color:"#ffe6a0",kind:"spark"})}updateProjectiles(t){for(const e of this.projectiles){e.life-=t;const n=this.entityById(e.targetId);n&&(e.tx=n.x,e.ty=n.y);const i=Ee(e.x,e.y,e.tx,e.ty);if(i<10||e.life<=0){const a=n??this.unitAt(e.tx,e.ty)??this.buildingAt(e.tx,e.ty);a&&a.team!==e.team&&this.applyDamage(a,e.damage,e.vsInf,e.vsArmor,e.team),e.splash>0&&this.splashAt(e.tx,e.ty,e.splash,e.damage*.5,e.vsInf,e.vsArmor,e.team,a?.id??0),e.kind==="shell"||e.kind==="acid"?this.explode(e.tx,e.ty,e.kind==="acid"?"#88c040":"#ffb050"):this.burst(e.tx,e.ty,"spark",4),e.life=0;continue}const r=Math.min(i,e.speed*t);e.x+=(e.tx-e.x)/i*r,e.y+=(e.ty-e.y)/i*r,(e.kind==="bullet"||e.kind==="mg"||e.kind==="sniper")&&this.particles.push({x:e.x,y:e.y,vx:0,vy:0,life:.06,max:.06,size:2,color:"#ffe08a",kind:"tracer"})}this.projectiles=this.projectiles.filter(e=>e.life>0)}splashAt(t,e,n,i,r,a,o,l){for(const c of this.units)c.dead||c.team===o||c.id===l||Ee(t,e,c.x,c.y)<=n+Lt[c.kind].radius&&this.applyDamage(c,i,r,a,o);for(const c of this.buildings)c.dead||c.team===o||c.id===l||Ee(t,e,c.x,c.y)<=n+20&&this.applyDamage(c,i,r,a,o)}applyDamage(t,e,n,i,r){const a="kind"in t&&"harvestState"in t?Lt[t.kind].armor:"building";let o=1;a==="infantry"?o=n:a==="light"||a==="heavy"?o=i*(a==="heavy"?.85:1):o=.9,t.hp-=e*o,t.flash=.12,t.team===0&&this.alertT<=0&&(this.alertT=2.5,this.hear("alert")),t.hp<=0&&("harvestState"in t?this.killUnit(t):this.killBuilding(t,!0))}killUnit(t){if(t.dead)return;t.dead=!0,t.selected=!1,this.side(t.team).unitsLost++;const e=Lt[t.kind];e.armor!=="infantry"?(this.explode(t.x,t.y,"#ff9040"),this.wrecks.push({x:t.x,y:t.y,rot:t.facing,kind:t.kind,life:40}),this.craters.push({x:t.x,y:t.y,r:16+e.radius,life:80})):this.burst(t.x,t.y,"debris",8)}killBuilding(t,e){if(t.dead)return;t.dead=!0,t.selected=!1,this.side(t.team).buildingsLost++;const n=Tt[t.kind];this.grid.setRect(t.tx,t.ty,n.tw,n.th,!1),this.map.tiles[t.ty*this.map.cols+t.tx]===3&&this.grid.setRect(t.tx,t.ty,n.tw,n.th,!0),e&&(this.explode(t.x,t.y,"#ff7030"),this.craters.push({x:t.x,y:t.y,r:28,life:90}))}explode(t,e,n){this.visibleAt(t,e)&&this.hear("boom");for(let i=0;i<18;i++){const r=Math.random()*Math.PI*2,a=30+Math.random()*90;this.particles.push({x:t,y:e,vx:Math.cos(r)*a,vy:Math.sin(r)*a,life:.4+Math.random()*.4,max:.8,size:3+Math.random()*5,color:n,kind:i%3===0?"smoke":"fire"})}this.burst(t,e,"debris",10)}burst(t,e,n,i){for(let r=0;r<i;r++){const a=Math.random()*Math.PI*2,o=20+Math.random()*50;this.particles.push({x:t,y:e,vx:Math.cos(a)*o,vy:Math.sin(a)*o,life:.25+Math.random()*.3,max:.5,size:2+Math.random()*3,color:n==="fire"?"#ff8030":"#d8c090",kind:n})}}flameBurst(t,e,n){for(let i=0;i<5;i++){const r=n+(Math.random()-.5)*.5;this.particles.push({x:t,y:e,vx:Math.cos(r)*(80+Math.random()*60),vy:Math.sin(r)*(80+Math.random()*60),life:.22,max:.22,size:6,color:"#ff7020",kind:"flame"})}}updateParticles(t){for(const e of this.particles)e.life-=t,e.x+=e.vx*t,e.y+=e.vy*t,e.vx*=.96,e.vy*=.96,e.kind==="smoke"&&(e.vy-=12*t);this.particles=this.particles.filter(e=>e.life>0).slice(-700);for(const e of this.craters)e.life-=t;this.craters=this.craters.filter(e=>e.life>0);for(const e of this.wrecks)e.life-=t;this.wrecks=this.wrecks.filter(e=>e.life>0);for(const e of this.buildings)e.dead||e.hp>e.maxHp*.45||Math.random()<t*6&&this.particles.push({x:e.x+(Math.random()-.5)*16,y:e.y,vx:(Math.random()-.5)*10,vy:-20-Math.random()*20,life:.8,max:.8,size:6,color:"#555",kind:"smoke"});for(const e of this.map.oil)e.oil<=0||Math.random()<t*3&&this.particles.push({x:e.x+(Math.random()-.5)*e.r,y:e.y+(Math.random()-.5)*e.r*.6,vx:0,vy:-8,life:.6,max:.6,size:3,color:"#1a120c",kind:"oil"})}separateUnits(){for(let t=0;t<this.units.length;t++){const e=this.units[t];if(!e.dead){for(let n=t+1;n<this.units.length;n++){const i=this.units[n];if(i.dead)continue;const r=Lt[e.kind].radius,a=Lt[i.kind].radius,o=Ee(e.x,e.y,i.x,i.y),l=r+a;if(o>0&&o<l){const c=(l-o)*.55,h=(e.x-i.x)/o,d=(e.y-i.y)/o;e.x+=h*c,e.y+=d*c,i.x-=h*c,i.y-=d*c}}this.unstickUnit(e)}}for(const t of this.units)t.dead||((t.order==="idle"||t.order==="stop")&&(t.vx*=.4,t.vy*=.4),this.unstickUnit(t))}updateFog(){this.fogVis.fill(0);const t=(e,n,i)=>{const r=Math.ceil(i/at),a=Math.floor(e/at),o=Math.floor(n/at);for(let l=o-r;l<=o+r;l++)for(let c=a-r;c<=a+r;c++){if(c<0||l<0||c>=this.map.cols||l>=this.map.rows)continue;const h=c*at+at/2,d=l*at+at/2;if($n(e,n,h,d)<=i*i){const u=l*this.map.cols+c;this.fogVis[u]=1,this.fogExp[u]=1}}};for(const e of this.units)!e.dead&&e.team===0&&t(e.x,e.y,Lt[e.kind].sight+30);for(const e of this.buildings)!e.dead&&e.team===0&&t(e.x,e.y,Tt[e.kind].sight+40)}hear(t){this.sounds.length<28&&this.sounds.push(t)}drainSounds(){const t=this.sounds;return this.sounds=[],t}weaponSfx(t,e){return e==="mastodon"?"mastodon":e==="scorpion"?"claw":t==="mg"?"mg":t==="sniper"?"sniper":t==="shell"?"shell":t==="flame"?"flame":t==="acid"?"acid":t==="melee"?"melee":"shot"}visibleAt(t,e){const n=Ae(Math.floor(t/at),0,this.map.cols-1),i=Ae(Math.floor(e/at),0,this.map.rows-1);return this.fogVis[i*this.map.cols+n]===1}exploredAt(t,e){const n=Ae(Math.floor(t/at),0,this.map.cols-1),i=Ae(Math.floor(e/at),0,this.map.rows-1);return this.fogExp[i*this.map.cols+n]===1}checkVictory(){const t=this.buildings.some(n=>!n.dead&&n.team===0);this.buildings.some(n=>!n.dead&&n.team===1)?t||(this.winner=1):this.winner=0}stats(){return{time:this.time,playerCredits:Math.floor(this.player.credits),enemyCredits:Math.floor(this.enemy.credits),playerBuilt:this.player.unitsBuilt,enemyBuilt:this.enemy.unitsBuilt,playerLost:this.player.unitsLost,enemyLost:this.enemy.unitsLost,oil:this.player.oilDelivered,winner:this.winner??0}}aiPlaceReady(t){if(!t.readyBuilding)return;const e=t.readyBuilding,n=this.findAiSpot(t.team,e);n&&this.tryPlaceReady(t.team,n.x,n.y)||(t.credits+=Tt[e].cost,t.readyBuilding=null,this.advanceBuildQueue(t))}findAiSpot(t,e){if(e==="derrick"){const i=new Set(this.buildings.filter(o=>!o.dead&&o.kind==="derrick").map(o=>o.patchId)),r=this.buildings.find(o=>!o.dead&&o.team===t&&Tt[o.kind].hq),a=this.map.oil.filter(o=>o.oil>0&&!i.has(o.id)).sort((o,l)=>{const c=r?$n(o.x,o.y,r.x,r.y):0,h=r?$n(l.x,l.y,r.x,r.y):0;return c-h});for(const o of a){const l=Math.floor(o.x/at)-1,c=Math.floor(o.y/at)-1;for(let h=0;h<4;h++)for(let d=c-h;d<=c+h;d++)for(let u=l-h;u<=l+h;u++)if(this.canPlace(t,e,u,d))return{x:u,y:d}}return null}const n=this.buildings.find(i=>!i.dead&&i.team===t&&Tt[i.kind].hq)??this.buildings.find(i=>!i.dead&&i.team===t);if(!n)return null;for(let i=3;i<16;i++)for(let r=0;r<20;r++){const a=r/20*Math.PI*2+this.time,o=n.tx+Math.round(Math.cos(a)*i),l=n.ty+Math.round(Math.sin(a)*i);if(this.canPlace(t,e,o,l))return{x:o,y:l}}return null}}function dd(s,t,e,n){return{team:s,faction:t,credits:Oh,tech:1,isAI:e,difficulty:n,placing:null,readyBuilding:null,buildKind:null,buildProgress:0,buildQueue:[],repairMode:!1,sellMode:!1,oilDelivered:0,unitsBuilt:0,unitsLost:0,buildingsLost:0}}function Q_(s){return"harvestState"in s?Lt[s.kind].radius:Tt[s.kind].tw*at/2}function hs(s){return s.units.filter(t=>t.selected&&!t.dead&&t.team===0)}function Pl(s){return s.buildings.filter(t=>t.selected&&!t.dead&&t.team===0)}function Ks(s){for(const t of s.units)t.selected=!1;for(const t of s.buildings)t.selected=!1}const Ue=document.getElementById("game"),j_=document.getElementById("overlay"),Ws=document.getElementById("minimap"),tx=Ws.getContext("2d"),It=new Qh,Dt=new V_(Ue,j_),vh=document.getElementById("title"),xs=document.getElementById("pause"),Pi=document.getElementById("help"),Zs=document.getElementById("end"),oa=document.getElementById("sidebar"),Wr=document.getElementById("build-grid"),ex=document.getElementById("credits"),nx=document.getElementById("tech"),ix=document.getElementById("oilflow"),ji=document.getElementById("sel-info");let sl="survivors",Mh="normal",yh="highway",F=null,Ll=null,se={x:0,y:0},_n="buildings",pn=new Set,Ct={x:0,y:0,down:!1,sx:0,sy:0,dragging:!1,mini:!1},di=!1,rl=new Map,hd=0,on=!1,al=0,lo=0,ol=!1,la=!1,Sh={},Xr=localStorage.getItem("kknd-edge-scroll")==="1",hi=!1,Xs=!1,Ds={x:0,y:0},Zn=null,us=!1,qr=null,ll="",bh=0;const Eh=14;function sx(){return!on||oa.classList.contains("hidden")?0:Math.max(ql,Math.round(oa.getBoundingClientRect().width)||ql)}function rx(){return{w:Math.max(320,window.innerWidth-sx()),h:window.innerHeight}}function va(){const s=rx();Dt.resize(s.w,s.h)}function Ma(s,t){return Dt.screenToWorld(s,t)??{x:se.x,y:se.y}}function cl(s){return F?ae(F,s.x,s.y)+(Lt[s.kind].armor==="infantry"?14:10):8}function dl(s){return F?ae(F,s.x,s.y)+16:12}function wh(s,t,e,n){const i=Dt.worldToScreen(s,t,e),r=Dt.worldToScreen(s+n,t,e);return Math.max(11,Math.hypot(r.x-i.x,r.y-i.y))}function co(s,t,e){let n=!1;for(let i=0,r=e.length-1;i<e.length;r=i++){const a=e[i],o=e[r];a.y>t!=o.y>t&&s<(o.x-a.x)*(t-a.y)/(o.y-a.y||1e-6)+a.x&&(n=!n)}return n}function Th(s,t,e,n,i,r){const a=i-e,o=r-n,l=a*a+o*o||1,c=Ae(((s-e)*a+(t-n)*o)/l,0,1);return Math.hypot(s-(e+c*a),t-(n+c*o))}function Il(s){const t=F?ae(F,s.x,s.y):0,e=Lt[s.kind].armor==="infantry",n=Dt.worldToScreen(s.x,s.y,t+1),i=Dt.worldToScreen(s.x,s.y,t+(e?28:16)),r=Dt.worldToScreen(s.x,s.y,cl(s)),a=Math.max(e?28:22,wh(s.x,s.y,cl(s),Lt[s.kind].radius+(e?18:12)));return{feet:n,head:i,body:r,r:a}}function ca(s,t,e){if(!F)return;let n,i=1/0;for(const r of F.units){if(r.dead||e!==void 0&&r.team!==e||r.team===1&&!F.visibleAt(r.x,r.y))continue;const a=Il(r),o=Math.min(Th(s,t,a.feet.x,a.feet.y,a.head.x,a.head.y),Math.hypot(s-a.body.x,t-a.body.y),Math.hypot(s-a.feet.x,t-a.feet.y),Math.hypot(s-a.head.x,t-a.head.y));o<=a.r&&o<i&&(n=r,i=o)}return n}function da(s,t){if(!F)return;let e,n=1/0;for(const i of F.buildings){if(i.dead||i.team===1&&!F.exploredAt(i.x,i.y))continue;const r=Tt[i.kind],a=r.tw*at/2,o=r.th*at/2,l=ae(F,i.x,i.y),c=l+28,h=[Dt.worldToScreen(i.x-a,i.y-o,l),Dt.worldToScreen(i.x+a,i.y-o,l),Dt.worldToScreen(i.x+a,i.y+o,l),Dt.worldToScreen(i.x-a,i.y+o,l)],d=[Dt.worldToScreen(i.x-a,i.y-o,c),Dt.worldToScreen(i.x+a,i.y-o,c),Dt.worldToScreen(i.x+a,i.y+o,c),Dt.worldToScreen(i.x-a,i.y+o,c)],u=Dt.worldToScreen(i.x,i.y,dl(i)),f=Math.hypot(u.x-s,u.y-t);let _=co(s,t,h)||co(s,t,d);for(let p=0;p<4&&!_;p++){const g=(p+1)%4;_=co(s,t,[h[p],h[g],d[g],d[p]])}const x=Math.max(18,wh(i.x,i.y,dl(i),Math.max(a,o)+10));!_&&f<=x&&(_=!0),_&&f<n&&(e=i,n=f)}return e}function ax(){const s=X_();document.documentElement.style.setProperty("--steel-tex",`url(${s})`)}function hl(){It.ensure(),It.faction=sl,It.startMusic(),It.sfx("build"),qs(!1),F=new J_({faction:sl,difficulty:Mh,mapId:yh}),Ll=new Kh(F),Dt.loadMatch(F),Sh=W_(F.player.faction),dx(),vh.classList.add("hidden"),Zs.classList.add("hidden"),xs.classList.add("hidden"),oa.classList.remove("hidden"),on=!0,ol=!1,Dt.snapZoom(),Zn=null,di=!1,rl.clear(),F.player.placing=null,us=!1,qr=null,ll="",va(),Li(),Sa("buildings"),fs(),al=performance.now()}function ud(){on=!1,F=null,Ll=null,la=!1,It.stopMusic(),Dt.unload(),oa.classList.add("hidden"),xs.classList.add("hidden"),Pi.classList.add("hidden"),Zs.classList.add("hidden"),vh.classList.remove("hidden"),va()}function ho(){const s=document.getElementById("vol-music"),t=document.getElementById("vol-sfx"),e=document.getElementById("chk-mute"),n=document.getElementById("btn-mute");s.value=String(Math.round(It.musicVol*100)),t.value=String(Math.round(It.sfxVol*100)),e.checked=It.muted,n.textContent=It.muted?"UNMUTE":"MUTE",n.classList.toggle("muted",It.muted)}function ox(s){for(const t of document.querySelectorAll("#help-tabs button"))t.classList.toggle("active",t.dataset.help===s);for(const t of["basics","controls","factions"])document.getElementById(`help-${t}`).classList.toggle("hidden",t!==s)}function Yr(){It.ensure(),It.sfx("click"),Pi.classList.remove("hidden"),on&&F&&!F.paused&&(F.paused=!0,la=!0)}function qs(s){Pi.classList.add("hidden"),s&&la&&F&&xs.classList.contains("hidden")&&Zs.classList.contains("hidden")&&(F.paused=!1),la=!1}function lx(){Pi.classList.contains("hidden")?Yr():qs(!0)}function cx(s){if(!F)return null;let t=1/0,e=-1/0,n=1/0,i=-1/0;const r=(a,o,l)=>{t=Math.min(t,a-l),e=Math.max(e,a+l),n=Math.min(n,o-l),i=Math.max(i,o+l)};for(const a of F.buildings){if(a.dead||a.team!==0||!s(a.kind,a.x,a.y))continue;const o=Tt[a.kind];r(a.x,a.y,Math.max(o.tw,o.th)*at*.62)}for(const a of F.units)a.dead||a.team!==0||!s(a.kind,a.x,a.y)||r(a.x,a.y,Lt[a.kind].radius+14);return Number.isFinite(t)?{minX:t,maxX:e,minY:n,maxY:i}:null}function dx(){if(!F)return;const s=F.buildings.find(i=>i.team===0&&Tt[i.kind].hq),t=s?.x??F.map.starts[0].x,e=s?.y??F.map.starts[0].y,n=cx((i,r,a)=>i!=="derrick"&&Math.hypot(r-t,a-e)<320)??{minX:t-80,maxX:t+80,minY:e-80,maxY:e+80};se.x=(n.minX+n.maxX)/2,se.y=(n.minY+n.maxY)/2}function Li(){if(!F)return;const s=F.map.w,t=F.map.h;for(let e=0;e<12;e++){Dt.updateCamera(se);const n=Dt.viewBounds();if(!n){se.x=Ae(se.x,0,s),se.y=Ae(se.y,0,t);break}const i=Math.max(80,n.maxX-n.minX),r=Math.max(80,n.maxY-n.minY),a=Math.max(180,i*.28),o=Math.max(180,r*.28),l=Math.min(i*.42,Math.max(140,s*.05)),c=Math.min(r*.42,Math.max(140,t*.05));let h=0,d=0;if(i>=s+a*2?h=s*.5-(n.minX+n.maxX)*.5:(n.minX<-a?h=-a-n.minX:n.maxX>s+a&&(h=s+a-n.maxX),n.maxX+h<l&&(h+=l-(n.maxX+h)),n.minX+h>s-l&&(h+=s-l-(n.minX+h))),r>=t+o*2?d=t*.5-(n.minY+n.maxY)*.5:(n.minY<-o?d=-o-n.minY:n.maxY>t+o&&(d=t+o-n.maxY),n.maxY+d<c&&(d+=c-(n.maxY+d)),n.minY+d>t-c&&(d+=t-c-(n.minY+d))),se.x+=h,se.y+=d,Math.abs(h)<.35&&Math.abs(d)<.35)break}se.x=Ae(se.x,-s*.35,s*1.35),se.y=Ae(se.y,-t*.35,t*1.35),Dt.updateCamera(se)}function vs(){return!Pi.classList.contains("hidden")||!xs.classList.contains("hidden")||!Zs.classList.contains("hidden")}function Ah(s,t){const e=Ue.getBoundingClientRect();return s>=e.left&&s<e.right&&t>=e.top&&t<e.bottom}function ha(s,t,e){if(!on||!F)return;const n=t??Ue.width*.5,i=e??Ue.height*.5,r=Dt.screenToWorld(n,i);Dt.nudgeZoom(s),r&&(Zn={sx:n,sy:i,wx:r.x,wy:r.y})}function ya(s,t){const e=Ue.getBoundingClientRect();return{x:(s-e.left)/Math.max(1,e.width)*Ue.width,y:(t-e.top)/Math.max(1,e.height)*Ue.height}}function hx(){if(Zn){for(let s=0;s<4;s++){Dt.updateCamera(se);const t=Dt.screenToWorld(Zn.sx,Zn.sy);if(!t)break;const e=Zn.wx-t.x,n=Zn.wy-t.y;if(se.x+=e,se.y+=n,Li(),Math.hypot(e,n)<.35)break}Dt.zoomSettled()&&(Zn=null)}}function ux(s,t){const e=Dt.panAxes(),n=1.15*Dt.getZoom();se.x-=(e.rx*s+e.fx*t)*n,se.y-=(e.ry*s+e.fy*t)*n,Li()}function fd(s){const t=Sh[s];return t?`<img class="ico" alt="" src="${t}" />`:""}function Dl(s){if(!F)return;const t=Pl(F).find(e=>e.construct>=1&&Tt[e.kind].produces.includes(s));return t||F.buildings.find(e=>!e.dead&&e.team===0&&e.construct>=1&&Tt[e.kind].produces.includes(s))}function Rh(s){if(!F)return"No match";const t=Lt[s],e=Dl(s);return e?F.player.tech<t.tech?`Requires Tech ${t.tech}`:e.queue.length>=5?"Queue full":F.player.credits<t.cost?`Need ${t.cost} cr`:null:`Build ${Tt[t.producer].name} first`}function Ch(s){if(!F)return"No match";const t=Tt[s];return F.player.readyBuilding===s?null:F.player.tech<t.tech?`Requires Tech ${t.tech}`:F.player.buildKind!==s&&F.player.credits<t.cost?`Need ${t.cost} cr`:null}function Nl(){if(!F)return;const s=F.player.faction,t=`${_n}:${s}`;if(ll!==t)if(ll=t,Wr.innerHTML="",_n==="infantry"||_n==="vehicles")for(const e of Bh(s).filter(n=>n.tab===_n)){const n=document.createElement("button");n.className="build-btn",n.dataset.kind=e.kind,n.innerHTML=`${fd(e.kind)}<span class="bn">${e.name}</span><span class="bc">${e.cost} cr</span><span class="bt"></span><span class="why"></span><span class="prog"><i></i></span><span class="badge hidden">0</span>`,n.onclick=()=>{if(!F)return;const i=Dl(e.kind),r=Rh(e.kind);if(!i||r){It.sfx("alert");return}F.train(i.id,e.kind)&&(It.sfx("click"),$r())},Wr.appendChild(n)}else{const e=kh(s).filter(n=>_n==="defenses"?n.tab==="defenses":n.tab==="buildings");for(const n of e){const i=document.createElement("button");i.className="build-btn",i.dataset.kind=n.kind,i.innerHTML=`${fd(n.kind)}<span class="bn">${n.name}</span><span class="bc">${n.cost} cr</span><span class="bt"></span><span class="why"></span><span class="prog"><i></i></span><span class="badge hidden">0</span>`,i.onclick=()=>{if(!F)return;if(F.player.readyBuilding===n.kind){F.player.placing=n.kind,us=!1,It.sfx("click");return}if(Ch(n.kind)){It.sfx("alert");return}F.startBuilding(0,n.kind)&&(It.sfx("click"),$r())},Wr.appendChild(i)}}$r()}function $r(){if(F)for(const s of Wr.querySelectorAll(".build-btn")){const t=s,e=t.dataset.kind??"",n=t.querySelector(".why"),i=t.querySelector(".bt"),r=t.querySelector(".prog > i"),a=t.querySelector(".badge");if(r.style.width="0%",a.classList.add("hidden"),t.classList.remove("ready","locked"),_n==="infantry"||_n==="vehicles"){const o=Lt[e];if(!o)continue;const l=Dl(o.kind),c=Rh(o.kind);if(i.textContent=`T${o.tech} · ${l?Tt[l.kind].name:Tt[o.producer].name}`,n.textContent=c??"Ready to train",t.classList.toggle("locked",!!c),t.title=c??`Train ${o.name}`,t.disabled=!1,l){const h=l.queue.filter(d=>d===o.kind).length;h&&(a.textContent=String(h),a.classList.remove("hidden")),l.queue[0]===o.kind&&(r.style.width=`${Math.floor(l.prod*100)}%`)}}else{const o=Tt[e];if(!o)continue;const l=F.player.buildQueue.filter(d=>d===o.kind).length+(F.player.buildKind===o.kind?1:0),c=F.player.readyBuilding===o.kind,h=Ch(o.kind);i.textContent=`T${o.tech}${c?" · READY":""}`,n.textContent=c?"Click to place":h??(F.player.buildKind===o.kind?"Building…":"Ready to build"),t.classList.toggle("ready",c),t.classList.toggle("locked",!!h&&!c),t.title=c?`Place ${o.name}`:h??`Build ${o.name}`,t.disabled=!1,l&&(a.textContent=String(l),a.classList.remove("hidden")),F.player.buildKind===o.kind&&(r.style.width=`${Math.floor(F.player.buildProgress*100)}%`),c&&(r.style.width="100%")}}}function fs(){if(!F)return;ex.textContent=String(Math.floor(F.player.credits)),nx.textContent=`T${F.player.tech}`,ix.textContent=String(F.player.oilDelivered);const s=hs(F),t=Pl(F),e=F.units.find(i=>i.selected&&!i.dead),n=F.buildings.find(i=>i.selected&&!i.dead);if(s.length===1){const i=s[0],r=Lt[i.kind];ji.textContent=`${r.name}  HP ${Math.ceil(i.hp)}/${i.maxHp}${r.harvest?`  OIL ${Math.floor(i.cargo)}`:""}`}else if(s.length>1)ji.textContent=`${s.length} units selected`;else if(t.length===1){const i=t[0],r=Tt[i.kind],a=i.queue.length?`  Queue ${i.queue.map(o=>Lt[o].name).join(", ")}`:"";ji.textContent=`${r.name}  HP ${Math.ceil(i.hp)}/${i.maxHp}${i.kind==="derrick"?`  OIL ${Math.floor(i.oil)}`:""}${a}`}else if(e){const i=Lt[e.kind];ji.textContent=`${e.team===0?"":"Enemy "}${i.name}  HP ${Math.ceil(e.hp)}/${e.maxHp}`}else if(n){const i=Tt[n.kind];ji.textContent=`${n.team===0?"":"Enemy "}${i.name}  HP ${Math.ceil(n.hp)}/${n.maxHp}`}else ji.textContent=F.player.placing?`Place ${Tt[F.player.placing].name}`:F.alertT>0?"BASE UNDER ATTACK":"No selection";document.getElementById("btn-repair").classList.toggle("active",F.player.repairMode),document.getElementById("btn-sell").classList.toggle("active",F.player.sellMode)}function fx(s){if(!F||F.paused)return;const t=620;let e=0,n=0;const i=pn.has("shift");(pn.has("w")||pn.has("arrowup"))&&(n-=1),(pn.has("arrowdown")||i&&pn.has("s"))&&(n+=1),(pn.has("arrowleft")||i&&pn.has("a"))&&(e-=1),(pn.has("d")||pn.has("arrowright"))&&(e+=1);const r=14;if(Xr&&hi&&!vs()&&!Xs&&(Ct.x<=r&&(e-=1),Ct.y<=r&&(n-=1),Ct.y>=Ue.height-r&&(n+=1)),e||n){const a=Math.hypot(e,n)||1,o=Dt.panAxes(),l=Dt.getZoom();se.x+=(o.rx*e/a+o.fx*-n/a)*t*l*s,se.y+=(o.ry*e/a+o.fy*-n/a)*t*l*s,Li()}}function px(s,t,e,n,i){if(!F)return;const r=ca(e,n,0)??F.unitAt(s,t,0),a=ca(e,n,1),o=da(e,n)??F.buildingAt(s,t);i||Ks(F),r?(r.selected=!0,It.sfx("ack")):a&&F.visibleAt(a.x,a.y)?(a.selected=!0,It.sfx("click")):o&&(o.team===0||F.exploredAt(o.x,o.y))&&(o.selected=!0,It.sfx("click"),o.team===0&&Tt[o.kind].produces.length&&(_n=Tt[o.kind].produces.some(l=>Lt[l].tab==="vehicles")?"vehicles":"infantry",(o.kind==="power"||o.kind==="windpower")&&(_n="vehicles"),Sa(_n)))}function mx(s,t,e,n,i){if(!F)return;const r=Math.min(s,e),a=Math.max(s,e),o=Math.min(t,n),l=Math.max(t,n);i||Ks(F);let c=0;for(const h of F.units){if(h.dead||h.team!==0)continue;const d=Il(h),u=p=>p.x>=r&&p.x<=a&&p.y>=o&&p.y<=l,f=Ae(d.body.x,r,a),_=Ae(d.body.y,o,l),x=Math.hypot(d.body.x-f,d.body.y-_)<=d.r;(u(d.body)||u(d.feet)||u(d.head)||x)&&(h.selected=!0,c++)}c&&It.sfx("ack")}function gx(s,t,e,n){if(!F)return;const i=ca(e,n,0)??F.unitAt(s,t,0);if(i){Ks(F);for(const r of F.units)r.dead||r.team!==0||r.kind!==i.kind||Dt.onScreen(r.x,r.y,cl(r))&&(r.selected=!0);It.sfx("ack")}}function _x(s,t,e){if(!F)return;let n,i=e;for(const r of F.units){if(r.dead||r.team!==1||!F.visibleAt(r.x,r.y))continue;const a=Il(r),o=Math.min(Th(s,t,a.feet.x,a.feet.y,a.head.x,a.head.y),Math.hypot(s-a.body.x,t-a.body.y),Math.hypot(s-a.feet.x,t-a.feet.y));o<i&&(n=r,i=o)}return n}function xx(s,t,e){if(!F)return;let n,i=e;for(const r of F.buildings){if(r.dead||r.team!==1||!F.exploredAt(r.x,r.y))continue;const a=Dt.worldToScreen(r.x,r.y,dl(r)),o=Math.hypot(a.x-s,a.y-t);o<i&&(n=r,i=o)}return n}function vx(s,t,e,n){if(!F)return;if(F.player.placing){ua();return}const i=hs(F),r=Pl(F);if(r.length&&!i.length){for(const c of r)F.setRally(c.id,s,t);It.sfx("click");return}if(!i.length)return;const a=ca(e,n,1)??_x(e,n,46)??F.unitAt(s,t,1),o=da(e,n)??F.buildingAt(s,t),l=(o&&o.team===1?o:void 0)??xx(e,n,42);a&&F.visibleAt(a.x,a.y)?F.issueAttack(i.map(c=>c.id),a.id):l&&l.team===1&&F.exploredAt(l.x,l.y)?F.issueAttack(i.map(c=>c.id),l.id):F.issueMove(i.map(c=>c.id),s,t,di),di=!1,It.sfx("order")}function ua(){F&&(F.player.placing=null,us=!0,Dt.dismissPlacement(),fs())}function Mx(s,t){if(!F||!F.player.placing)return;const e=Tt[F.player.placing],n=Math.floor(s/at)-Math.floor(e.tw/2),i=Math.floor(t/at)-Math.floor(e.th/2);F.tryPlaceReady(0,n,i)?(F.player.placing=null,us=!0,Dt.dismissPlacement(),Nl(),fs(),It.sfx("place")):It.sfx("alert")}function yx(s){if(hi=Ah(s.clientX,s.clientY),vs()||!on||!F||s.target!==Ue&&s.target!==Ws)return;It.ensure();const t=ya(s.clientX,s.clientY);if(Ct.x=t.x,Ct.y=t.y,s.target===Ws){Ct.mini=!0,Ph(s.clientX,s.clientY);return}if(s.button===1||s.button===0&&s.shiftKey&&s.altKey){s.preventDefault(),Xs=!0,Ds={x:s.clientX,y:s.clientY};return}if(s.button===2){s.preventDefault();const e=Ma(t.x,t.y);vx(e.x,e.y,t.x,t.y);return}s.button===0&&(Ct.down=!0,Ct.sx=t.x,Ct.sy=t.y,Ct.dragging=!1,Ue.setPointerCapture?.(s.pointerId))}function Sx(s){if(hi=Ah(s.clientX,s.clientY),!vs()){if(Xs){ux(s.clientX-Ds.x,s.clientY-Ds.y),Ds={x:s.clientX,y:s.clientY};return}if(s.target===Ws&&Ct.mini)Ph(s.clientX,s.clientY);else if(hi||Ct.down){const t=ya(s.clientX,s.clientY);Ct.x=t.x,Ct.y=t.y}Ct.down&&Math.hypot(Ct.x-Ct.sx,Ct.y-Ct.sy)>Eh&&(Ct.dragging=!0,pn.has("shift")&&hi&&(Xs=!0,Ds={x:s.clientX,y:s.clientY},Ct.down=!1,Ct.dragging=!1))}}function bx(s){if(Ct.mini=!1,Xs=!1,vs()){Ct.down=!1,Ct.dragging=!1;return}if(hi||s.target===Ue){const i=ya(s.clientX,s.clientY);Ct.x=i.x,Ct.y=i.y}if(!on||!F||!Ct.down){Ct.down=!1;return}Ct.down=!1;const t=Ma(Ct.x,Ct.y);if(F.player.repairMode){const i=da(Ct.x,Ct.y)??F.buildingAt(t.x,t.y);i&&i.team===0&&(i.repair=!i.repair);return}if(F.player.sellMode){const i=da(Ct.x,Ct.y)??F.buildingAt(t.x,t.y);i&&i.team===0&&(F.sellBuilding(i.id),It.sfx("cash"));return}if(F.player.placing){Mx(t.x,t.y);return}if(di){const i=hs(F);i.length&&(F.issueMove(i.map(r=>r.id),t.x,t.y,!0),It.sfx("order")),di=!1;return}const e=Math.hypot(Ct.x-Ct.sx,Ct.y-Ct.sy);if(Ct.dragging&&e>Eh){mx(Ct.sx,Ct.sy,Ct.x,Ct.y,s.shiftKey),fs();return}const n=performance.now();n-hd<280?gx(t.x,t.y,Ct.x,Ct.y):px(t.x,t.y,Ct.x,Ct.y,s.shiftKey),hd=n,fs()}function Ph(s,t){if(!F)return;const e=Ws.getBoundingClientRect(),n=Ae((s-e.left)/Math.max(1,e.width),0,1),i=Ae((t-e.top)/Math.max(1,e.height),0,1);se.x=n*F.map.w,se.y=i*F.map.h,Li()}function Sa(s){_n=s;for(const t of document.querySelectorAll("#tabs button"))t.classList.toggle("active",t.dataset.tab===_n);Nl()}function Ex(){if(!F||ol)return;ol=!0;const s=F.stats(),t=s.winner===0,e=document.getElementById("end-title");e.textContent=t?"VICTORY":"DEFEAT",e.className=t?"win":"lose";const n=Math.floor(s.time/60),i=Math.floor(s.time%60).toString().padStart(2,"0");document.getElementById("end-stats").innerHTML=`
    Time ${n}:${i}<br/>
    Oil credits delivered: ${s.oil}<br/>
    Units fielded: ${s.playerBuilt} &nbsp; Lost: ${s.playerLost}<br/>
    Enemy units fielded: ${s.enemyBuilt} &nbsp; Lost: ${s.enemyLost}<br/>
    Credits remaining: ${s.playerCredits}
  `,Zs.classList.remove("hidden"),It.sfx(t?"win":"lose")}function Lh(s){try{wx(s)}catch(t){console.error("frame crash",t)}requestAnimationFrame(Lh)}function wx(s){const t=(s-al)/1e3,e=Math.min(.05,Math.max(.001,Number.isFinite(t)&&t>0?t:.016)),n=Math.min(.25,Math.max(.001,Number.isFinite(t)&&t>0?t:.016));if(al=s,on&&F){Dt.stepZoom(n),Dt.updateCamera(se),hx(),fx(n),F.paused?F.updateParticles(e):(F.update(e),Ll?.update(e));for(const o of F.drainSounds())It.sfx(o,F.player.faction);F.player.readyBuilding?(F.player.readyBuilding!==qr&&(qr=F.player.readyBuilding,us=!1),us||(F.player.placing=F.player.readyBuilding)):(qr=null,F.player.placing=null);let i=null,r=null;if(F.player.placing){const o=Ma(Ct.x,Ct.y),l=Tt[F.player.placing],c=Math.floor(o.x/at)-Math.floor(l.tw/2),h=Math.floor(o.y/at)-Math.floor(l.th/2),d=F.placeReason(0,F.player.placing,c,h);i={kind:F.player.placing,tx:c,ty:h,ok:d===null},r={x:Ct.x,y:Ct.y,text:d??`Place ${l.name}`,ok:d===null}}const a=Ct.down&&Ct.dragging?{x0:Ct.sx,y0:Ct.sy,x1:Ct.x,y1:Ct.y}:null;try{Dt.render(F,se,i,e)}catch(o){console.error("frame crash",o)}Dt.drawOverlay(a,r,i),jh(tx,F,Dt.groundCorners()),$r(),lo+=e,lo>.15&&(lo=0,fs(),Nl()),F.winner!==null&&Ex()}else Dt.renderIdle(),Dt.drawOverlay(null);bh++}function Tx(){document.querySelectorAll(".faction-card").forEach(i=>{i.addEventListener("click",()=>{sl=i.dataset.faction,document.querySelectorAll(".faction-card").forEach(r=>r.classList.remove("selected")),i.classList.add("selected"),It.sfx("click")})}),document.querySelectorAll("#diff-seg button").forEach(i=>{i.addEventListener("click",()=>{Mh=i.dataset.diff,document.querySelectorAll("#diff-seg button").forEach(r=>r.classList.remove("active")),i.classList.add("active")})}),document.querySelectorAll("#map-seg button").forEach(i=>{i.addEventListener("click",()=>{yh=i.dataset.map,document.querySelectorAll("#map-seg button").forEach(r=>r.classList.remove("active")),i.classList.add("active")})}),document.getElementById("btn-start").onclick=()=>hl(),document.getElementById("btn-title-help").onclick=()=>Yr(),document.getElementById("btn-help").onclick=()=>Yr(),document.getElementById("btn-pause-help").onclick=()=>Yr(),document.getElementById("btn-help-close").onclick=()=>qs(!0),document.querySelectorAll("#help-tabs button").forEach(i=>{i.addEventListener("click",()=>{ox(i.dataset.help??"basics"),It.sfx("click")})}),document.getElementById("btn-resume").onclick=()=>{F&&(F.paused=!1),xs.classList.add("hidden"),qs(!1)},document.getElementById("btn-quit").onclick=()=>ud(),document.getElementById("btn-rematch").onclick=()=>hl(),document.getElementById("btn-title").onclick=()=>ud(),document.querySelectorAll("#tabs button").forEach(i=>{i.addEventListener("click",()=>{Sa(i.dataset.tab),It.sfx("click")})}),document.getElementById("btn-repair").onclick=()=>{F&&(F.player.repairMode=!F.player.repairMode,F.player.sellMode=!1,ua(),It.sfx("click"))},document.getElementById("btn-sell").onclick=()=>{F&&(F.player.sellMode=!F.player.sellMode,F.player.repairMode=!1,ua(),It.sfx("click"))},document.getElementById("btn-upgrade").onclick=()=>{F&&(F.upgradeTech(0)?It.sfx("build"):It.sfx("alert"))};const s=document.getElementById("vol-music"),t=document.getElementById("vol-sfx"),e=document.getElementById("chk-mute");s.oninput=()=>{It.musicVol=Number(s.value)/100,It.apply(),It.save()},t.oninput=()=>{It.sfxVol=Number(t.value)/100,It.apply(),It.save()},e.onchange=()=>{It.muted=e.checked,It.apply(),It.save(),ho()},document.getElementById("btn-zoom-in").onclick=()=>ha(1),document.getElementById("btn-zoom-out").onclick=()=>ha(-1);const n=document.getElementById("chk-edge");n.checked=Xr,n.onchange=()=>{Xr=n.checked,localStorage.setItem("kknd-edge-scroll",Xr?"1":"0")},document.getElementById("btn-mute").onclick=()=>{It.muted=!It.muted,It.apply(),It.save(),It.sfx("click"),ho()},ho()}window.addEventListener("resize",va);window.addEventListener("contextmenu",s=>s.preventDefault());window.addEventListener("pointerdown",()=>It.ensure());window.addEventListener("pointerdown",yx);window.addEventListener("pointermove",Sx);window.addEventListener("pointerup",bx);window.addEventListener("pointerleave",()=>{hi=!1});Ue.addEventListener("pointerleave",()=>{hi=!1});Ue.addEventListener("wheel",s=>{if(!on||!F||(s.preventDefault(),vs()))return;const t=ya(s.clientX,s.clientY);ha(s.deltaY>0?-1:1,t.x,t.y)},{passive:!1});window.addEventListener("wheel",s=>{if(!on||!F)return;const t=s.target;(t===Ue||t instanceof Node&&Ue.contains(t))&&s.preventDefault()},{passive:!1});window.addEventListener("keydown",s=>{const t=s.key.toLowerCase();pn.add(t);const e=s.key==="+"||s.key==="="||s.code==="NumpadAdd",n=s.key==="-"||s.key==="_"||s.code==="NumpadSubtract",i=s.key==="0"||s.code==="Numpad0";if(on&&F&&!vs()&&(e||n||i)){if(s.preventDefault(),i){const r=Dt.screenToWorld(Ue.width*.5,Ue.height*.5);Dt.resetZoom(),r&&(Zn={sx:Ue.width*.5,sy:Ue.height*.5,wx:r.x,wy:r.y})}else ha(n?-1:1);return}if(t==="h"){s.preventDefault(),s.repeat||lx();return}if(t==="escape"){if(!Pi.classList.contains("hidden")){qs(!0);return}if(!on||!F)return;if(F.player.placing||di){di=!1,ua();return}F.paused=!F.paused,xs.classList.toggle("hidden",!F.paused);return}if(Pi.classList.contains("hidden")&&!(!on||!F||F.paused)&&(t==="a"&&(di=!0),t==="s"&&(F.issueStop(hs(F).map(r=>r.id)),It.sfx("click")),t>="1"&&t<="5")){const r=Number(t);if(s.ctrlKey)rl.set(r,hs(F).map(a=>a.id));else{const a=rl.get(r)??[];Ks(F);for(const o of a){const l=F.units.find(c=>c.id===o&&!c.dead);l&&(l.selected=!0)}}}});window.addEventListener("keyup",s=>pn.delete(s.key.toLowerCase()));ax();Tx();va();requestAnimationFrame(Lh);window.__kknd={start:()=>hl(),game:()=>F,cam:()=>({x:se.x,y:se.y}),zoom:()=>Dt.getZoom(),setZoom:s=>{Dt.setZoom(s),Dt.snapZoom(),Dt.setZoom(s);for(let t=0;t<20;t++)Dt.stepZoom(.05);Li()},panTo:(s,t)=>{se.x=s,se.y=t,Li(),Dt.updateCamera(se)},viewBounds:()=>(Dt.updateCamera(se),Dt.viewBounds()),worldToScreen:(s,t,e=0)=>Dt.worldToScreen(s,t,e),screenToWorld:(s,t)=>Ma(s,t),selectInfantry:()=>{if(!F)return 0;Ks(F);let s=0;for(const t of F.units)!t.dead&&t.team===0&&Lt[t.kind].armor==="infantry"&&(t.selected=!0,s++);return s},issueMove:(s,t)=>{F&&F.issueMove(hs(F).map(e=>e.id),s,t,!1)},setTab:s=>Sa(s),placing:()=>F?.player.placing??null,frames:()=>bh};
