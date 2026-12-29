// Every drawing and sound in the game. The page sets up `c` (the canvas being drawn on) and `clock`.
const NOSE=1.18;
const calm=matchMedia('(prefers-reduced-motion:reduce)');
const P=s=>new Path2D(s),INK='#1c1411',RED='#d5341f',DARK='#9c1d10';
const ART={
  arm:P('M40 42Q24 44 22 30'),claw:P('M20 33C6 29 5 11 15 2 15 11 18 16 21 17 22 10 26 6 30 5 35 18 31 31 20 33Z'),shine:P('M12 14Q9 22 15 28'),
  legs:P('M38 48 24 53 21 59M37 54 25 62 23 68M62 48 76 53 79 59M63 54 75 62 77 68'),feel:P('M44 24Q38 6 25 5M56 24Q62 6 75 5'),
  tail:P('M42 82H58L60 86 71 93Q66 100 58 96L50 100 42 96Q34 100 29 93L40 86Z'),body:P('M50 13C65 19 70 38 66 51 63 61 37 61 34 51 30 38 35 19 50 13Z'),
  all:P('M50 13C65 19 70 38 66 51L66 60 63 74 61 84 71 93 58 96 50 100 42 96 29 93 39 84 37 74 34 60 34 51C30 38 35 19 50 13Z')};
const dots=(()=>{const d=document.createElement('canvas');d.width=d.height=8;const g=d.getContext('2d');g.fillStyle=DARK;for(const[x,y]of[[2,2],[6,6]]){g.beginPath();g.arc(x,y,1.55,0,7);g.fill()}return d})();
function rr(x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r)}
function halftone(shape,x,y,w,h){c.save();c.clip(shape);const p=c.createPattern(dots,'repeat');p.setTransform(new DOMMatrix([.62,0,0,.62,0,0]));c.fillStyle=p;c.fillRect(x,y,w,h);c.restore()}
function claw(side,ang){
  c.save();if(side){c.translate(100,0);c.scale(-1,1)}
  c.translate(38,43);c.rotate(ang);c.translate(-38,-43);
  c.lineCap='round';c.strokeStyle=INK;c.lineWidth=13;c.stroke(ART.arm);c.save();c.translate(.7,1.2);c.lineWidth=5.4;c.stroke(ART.claw);c.restore();
  c.strokeStyle=DARK;c.lineWidth=7.6;c.stroke(ART.arm);c.fillStyle=RED;c.fill(ART.claw);halftone(ART.claw,side?4:20,14,16,22);
  c.strokeStyle='#ff9d7c';c.lineWidth=2.4;c.stroke(ART.shine);c.restore();
}
function crawfish(x,y,rot,o={}){ // o: size, flail 0-1, scream 0-1
  const t=clock,s=2*NOSE/94*(o.size??1),fl=o.flail||0,sc=o.scream||0;
  c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);c.translate(-50,-50);c.lineJoin='round';c.lineCap='round';
  c.strokeStyle=INK;c.lineWidth=7;c.stroke(ART.legs);c.strokeStyle=DARK;c.lineWidth=3.2;c.stroke(ART.legs);
  c.strokeStyle=INK;c.lineWidth=2.6;c.stroke(ART.feel);
  const w=Math.sin(t*(8+fl*26))*(.05+fl*.42);claw(0,w);claw(1,fl>.3?-w:w);
  c.save();c.translate(.8,1.4);c.strokeStyle=INK;c.lineWidth=6;c.stroke(ART.all);c.restore();
  c.fillStyle=DARK;c.fill(ART.tail);c.strokeStyle=INK;c.lineWidth=1.8;
  [[38,72,24,13,6],[36,63,28,13,6],[34,54,32,14,7]].forEach(a=>{c.fillStyle=RED;rr(...a);c.fill();c.stroke()});
  c.fillStyle=RED;c.fill(ART.body);halftone(ART.body,53,12,16,50);c.strokeStyle=INK;c.lineWidth=1.8;c.stroke(ART.body);
  c.fillStyle=DARK;for(const[a,b]of[[41,46],[45,51],[39,40],[56,51]]){c.beginPath();c.arc(a,b,1,0,7);c.fill()}
  const e=6.2+sc*2.6;
  for(const[ex,k]of[[41.5,1],[58.5,1.08]]){c.fillStyle='#fffdf4';c.beginPath();c.arc(ex,23,e*k,0,7);c.fill();c.strokeStyle=INK;c.lineWidth=1.9;c.stroke();
    c.fillStyle=INK;c.beginPath();c.arc(ex+(sc?Math.sin(t*50)*.7:0),20.8-sc*1.5,3.1-sc*1.1,0,7);c.fill()}
  if(sc>.15){c.fillStyle='#3a0805';c.beginPath();c.ellipse(50,41,4.6+sc*2,2+sc*7,0,0,7);c.fill();c.lineWidth=1.8;c.stroke();c.fillStyle='#f08a7a';c.beginPath();c.ellipse(50,42+sc*4,3,1.6*sc,0,0,7);c.fill()}
  else{c.strokeStyle=INK;c.lineWidth=2.6;c.beginPath();c.moveTo(43,37);c.quadraticCurveTo(51,44,58,35.5);c.stroke()}
  // pat of butter, which lifts off when he panics
  c.save();c.translate(50,12-sc*5);c.rotate(-.1+Math.sin(t*20)*.12*sc);c.strokeStyle=INK;c.lineWidth=1.8;
  c.fillStyle='#fff4b8';c.beginPath();c.moveTo(-11,-4);c.lineTo(-7,-8);c.lineTo(12,-8);c.lineTo(9,-4);c.closePath();c.fill();c.stroke();
  c.fillStyle='#ffd53d';c.beginPath();c.moveTo(-11,-4);c.lineTo(9,-4);c.lineTo(9,3);c.lineTo(5,3);c.quadraticCurveTo(4,8,2,3);c.lineTo(-11,3);c.closePath();c.fill();c.stroke();
  c.fillStyle='#d99d12';c.beginPath();c.moveTo(9,-4);c.lineTo(12,-8);c.lineTo(12,-1);c.lineTo(9,3);c.closePath();c.fill();c.stroke();c.restore();
  c.restore();
}

const ink=(w=.1)=>{c.lineWidth=w;c.strokeStyle=INK;c.lineJoin=c.lineCap='round';c.stroke()},fillInk=(f,w)=>{c.fillStyle=f;c.fill();ink(w)};
const el=(x,y,a,b,f,w,r=0)=>{c.beginPath();c.ellipse(x,y,a,b,r,0,7);if(f){c.fillStyle=f;c.fill()}if(w!==0)ink(w)},poly=(p,f,w)=>{c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();fillInk(f,w)};
// The hosts are each country's well-known animals, all drawn with the same care. mood: 1 happy, 0 waiting, -1 furious
const HOST={crane:{f:'#fffdf4',b:'#33548a'},wolf:{f:'#9aa3a6',b:'#2e6b3c'},lion:{f:'#e8b04a',b:'#fffdf4'},dog:{f:'#e8dcc0',b:'#7a2431'},rooster:{f:'#fffdf4',b:'#1f3f73'},tiger:{f:'#f0913a',b:'#fffdf4'},elephant:{f:'#a9b4bd',b:'#7a4a8c'},axolotl:{f:'#f7b0c2',b:'#1f7a6d'},horse:{f:'#a5673f',b:'#2c4fa3'}};
function host(k,mo){
  const h=HOST[k],mad=Math.max(0,-mo),joy=Math.max(0,mo),e=(x,y,s=1)=>{const bl=clock%3.9<.13&&!mad;for(const q of[-1,1]){if(bl||joy>.6){c.beginPath();joy>.6?c.arc(x+q*.36*s,y+.06,.15,3.5,5.9):(c.moveTo(x+q*.36*s-.13,y),c.lineTo(x+q*.36*s+.13,y));ink(.1)}else{el(x+q*.36*s,y,.17,.2,'#fff',.07);c.fillStyle=INK;c.beginPath();c.arc(x+q*.36*s+Math.sin(clock*.7)*.03,y+.03,.085,0,7);c.fill()}if(mad>.2){c.beginPath();c.moveTo(x+q*(.36*s+.24),y-.4);c.lineTo(x+q*(.36*s-.18),y-.17);ink(.13)}}};
  // body and apron
  c.beginPath();c.moveTo(-1.55,2.9);c.quadraticCurveTo(-1.5,.95,-.55,.8);c.lineTo(.55,.8);c.quadraticCurveTo(1.5,.95,1.55,2.9);c.closePath();fillInk(h.b,.12);c.beginPath();c.moveTo(-.75,2.9);c.lineTo(-.62,1.35);c.lineTo(.62,1.35);c.lineTo(.75,2.9);fillInk(h.b==='#fffdf4'?'#cf2f1b':'#fffdf4',.1);
  const m=(x,y,w=.3)=>{c.beginPath();if(mad>.4){c.ellipse(x,y+.06,w,.2+mad*.1,0,0,7);fillInk('#7d1a0e',.09)}else if(joy>.3){c.arc(x,y-.1,w*1.15,.25,2.9);ink(.1)}else{c.moveTo(x-w*.7,y);c.lineTo(x+w*.7,y);ink(.1)}};
  if(k==='crane'){c.beginPath();c.moveTo(-.34,1.05);c.lineTo(-.3,-.1);c.lineTo(.3,-.1);c.lineTo(.34,1.05);c.closePath();fillInk('#2e2a28',.1);el(0,-.75,.86,.78,h.f);c.beginPath();c.ellipse(0,-1.3,.5,.26,0,3.14,6.28);c.closePath();fillInk('#cf2f1b',.1);e(0,-.82,1.05);poly(mad>.4?[[-.24,-.5],[.24,-.5],[0,-.28]]:[[-.22,-.5],[.22,-.5],[0,.3]],'#d9a62e',.1);if(mad>.4)poly([[-.2,-.12],[.2,-.12],[0,.3]],'#d9a62e',.1)}
  if(k==='wolf'){for(const q of[-1,1])poly([[q*.95,-.95],[q*.86,-1.95],[q*.25,-1.4]],h.f);el(0,-.55,1.05,.98,h.f);el(0,-.12,.55,.46,'#e3e6e6',.09);e(0,-.75);el(0,-.32,.17,.12,INK,0);m(0,.02,.26)}
  if(k==='lion'){for(let i=0;i<13;i++){const a=i/13*6.283;el(Math.sin(a)*1.05,-.5+Math.cos(a)*1.02,.42,.42,'#9a4a1c',.09)}el(0,-.5,1.05,1,'#9a4a1c',0);for(const q of[-1,1])el(q*.72,-1.22,.24,.24,h.f);el(0,-.5,.88,.84,h.f);e(0,-.68);poly([[-.2,-.4],[.2,-.4],[0,-.18]],'#5f3519',.07);m(0,.02)}
  if(k==='dog'){el(0,-.55,1.06,1,h.f);for(const q of[-1,1])el(q*1.02,-.55,.32,.72,'#8a6a45',.1,q*.25);el(0,-.14,.56,.45,'#fffdf4',.09);e(0,-.76);el(0,-.34,.2,.14,INK,0);m(0,.02,.26);if(joy>.6){c.beginPath();c.ellipse(0,.24,.15,.23,0,0,7);fillInk('#f08a9a',.07)}}
  if(k==='rooster'){for(const[x,r]of[[-.42,.27],[0,.36],[.42,.27]])el(x,-1.5,r,r,'#cf2f1b');el(0,-.6,.92,.98,h.f);e(0,-.78);poly(mad>.4?[[-.28,-.52],[.28,-.52],[0,-.26]]:[[-.27,-.52],[.27,-.52],[0,-.02]],'#f0b429',.1);if(mad>.4)poly([[-.22,-.1],[.22,-.1],[0,.14]],'#f0b429',.09);for(const q of[-1,1])el(q*.15,.27,.15,.26,'#cf2f1b',.08)}
  if(k==='tiger'){for(const q of[-1,1]){el(q*.76,-1.3,.33,.33,h.f);el(q*.76,-1.3,.15,.15,'#fffdf4',0)}el(0,-.55,1.06,.98,h.f);for(const[x,y,a]of[[0,-1.42,0],[-.3,-1.36,-.25],[.3,-1.36,.25]]){c.save();c.translate(x,y);c.rotate(a);c.beginPath();c.moveTo(0,0);c.lineTo(0,.32);ink(.12);c.restore()}for(const q of[-1,1])for(const y of[-.5,-.2]){c.beginPath();c.moveTo(q*1.02,y);c.lineTo(q*.7,y+.07);ink(.12)}el(0,-.14,.52,.4,'#fffdf4',.08);e(0,-.76);poly([[-.17,-.38],[.17,-.38],[0,-.2]],'#cf5a5a',.07);m(0,.02,.24)}
  if(k==='elephant'){for(const q of[-1,1])el(q*1.25,-.6,.68,.86,h.f,.11,q*.15);el(0,-.65,.95,.98,h.f);e(0,-.86);c.lineCap='round';const sw=mad>.4?-1:1,tx=Math.sin(clock*1.3)*.08;for(const[w,s]of[[.58,INK],[.4,h.f]]){c.beginPath();c.moveTo(0,-.45);sw<0?c.bezierCurveTo(.1,.3,.9,.2,.95,-.75):c.bezierCurveTo(-.05,.1,.05+tx,.4,.3+tx,.72);c.strokeStyle=s;c.lineWidth=w;c.stroke()}if(joy>.3){c.beginPath();c.arc(-.32,-.12,.2,.3,2.2);ink(.09)}}
  if(k==='axolotl'){const sw=Math.sin(clock*1.5)*.05+mad*.16;for(const q of[-1,1])for(const[y,a,l]of[[-1.02,-.62,.95],[-.6,-.12,1.05],[-.18,.34,.9]]){c.save();c.translate(q*.88,y);c.scale(q,1);c.rotate(a-sw);for(let i=0;i<4;i++)for(const v of[-1,1])el(.32+i*l*.2,v*.15,.09,.18,'#d8436f',.06,v*.5);c.beginPath();c.moveTo(0,-.13);c.quadraticCurveTo(l*.6,-.13,l,0);c.quadraticCurveTo(l*.6,.13,0,.13);c.closePath();fillInk('#e8607f',.09);c.restore()}
    el(0,-.5,1.2,.92,h.f);for(const q of[-1,1])el(q*.78,-.2,.2,.12,'#ef8aa3',0);c.fillStyle='#d9738f';for(const[x,y]of[[-.3,-1.16],[.08,-1.24],[.38,-1.1]]){c.beginPath();c.arc(x,y,.06,0,7);c.fill()}e(0,-.66,1.45);m(0,-.06,.4)}
  if(k==='horse'){el(0,-1.5,.5,.36,'#2b1c18',.1);for(const q of[-1,1])poly([[q*.7,-1.2],[q*.72,-2.05],[q*.24,-1.5]],h.f);c.beginPath();c.moveTo(-.84,-.95);c.bezierCurveTo(-.8,-1.75,.8,-1.75,.84,-.95);c.bezierCurveTo(.84,-.45,.55,-.2,.62,.2);c.bezierCurveTo(.6,.82,-.6,.82,-.62,.2);c.bezierCurveTo(-.55,-.2,-.84,-.45,-.84,-.95);c.closePath();fillInk(h.f,.12);
    c.beginPath();c.moveTo(-.1,-1.1);c.lineTo(.1,-1.1);c.lineTo(.13,-.1);c.lineTo(-.13,-.1);c.closePath();c.fillStyle='#fffdf4';c.fill();el(0,.2,.66,.46,'#d9a883',.1);for(const q of[-1,1])el(q*.27,.04,.08,.11,INK,0,q*.3);e(0,-.82,1.25);m(0,.38,.26);
    c.beginPath();c.moveTo(-.5,-1.52);c.quadraticCurveTo(0,-2,.5,-1.52);c.quadraticCurveTo(.34,-1.36,.26,-1.1);c.quadraticCurveTo(.1,-1.34,0,-1.02);c.quadraticCurveTo(-.12,-1.34,-.3,-1.12);c.quadraticCurveTo(-.34,-1.38,-.5,-1.52);c.closePath();fillInk('#2b1c18',.08)}
}
const FOOD={ramen:'#c9772b',spaghetti:'#e8c25a',injera:'#b08d57',khinkali:'#f1e6cf',cheese:'#f5d565',grill:'#7a3b22',curry:'#d98a2b',taco:'#efc04a',tagine:'#c65f22'};

/* ---------- Pictures ---------- */
const K='#1c1411',st=(w=5)=>`stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`,ICON={
  shoes:`<g ${st()} fill="#8a5528"><path d="M14 40h20v18l18 8q6 3 5 10H14Z"/><path d="M50 26h20v18l18 8q6 3 5 10H50Z"/></g>`,
  chopsticks:`<g ${st(12)}><path d="M20 84 78 14M36 90 90 24"/></g><g stroke="#c9503a" stroke-width="5" stroke-linecap="round"><path d="M20 84 78 14M36 90 90 24"/></g>`,
  bottle:`<g ${st()}><path d="M41 8h18v24q16 8 16 26v30q0 5-5 5H30q-5 0-5-5V58q0-18 16-26Z" fill="#3f8f6a"/><path d="M27 58h46v20H27Z" fill="#fffdf4"/><path d="M41 8h18v9H41Z" fill="#cf2f1b"/></g>`,
  coins:`<g ${st()}><path d="M14 38 78 22l8 32-64 16Z" fill="#8fc79a"/><circle cx="50" cy="46" r="10" fill="#cfead5"/><circle cx="38" cy="76" r="14" fill="#ffd53d"/><circle cx="64" cy="78" r="14" fill="#ffd53d"/></g>`,
  cheese:`<g ${st()}><path d="M10 66 74 28q16 8 16 26v12Z" fill="#ffd53d"/><path d="M10 66h80v18H10Z" fill="#eeae1a"/><circle cx="60" cy="54" r="6" fill="#d9960c"/><circle cx="34" cy="75" r="4" fill="#d9960c"/><circle cx="76" cy="75" r="5" fill="#d9960c"/></g>`,
  spaghetti:`<g fill="none" ${st(11)}><path d="M18 46q14-26 32 0t32 0M16 60q16-26 34 0t34 0M24 74q12-20 26 0t26 0"/></g><g fill="none" stroke="#f2cf63" stroke-width="5" stroke-linecap="round"><path d="M18 46q14-26 32 0t32 0M16 60q16-26 34 0t34 0M24 74q12-20 26 0t26 0"/></g>`,
  bread:`<g ${st()}><path d="M16 60Q8 40 26 34 40 18 62 26q24-2 24 20 6 12-4 22-32 16-60 2-6-4-6-10Z" fill="#d99a4e"/><path d="M34 40l8 14M50 34l8 16M66 36l6 14" fill="none"/></g>`,
  ticket:`<g ${st()}><path d="M22 10h56v78l-9-7-9 7-10-7-10 7-9-7-9 7Z" fill="#fffdf4"/><path d="M33 28h34M33 42h34M33 56h20" fill="none"/></g>`,
  gift:`<g ${st()}><path d="M16 42h68v46H16Z" fill="#cf2f1b"/><path d="M10 28h80v16H10Z" fill="#e2574a"/><path d="M43 28h14v60H43Z" fill="#ffd53d"/><path d="M50 28Q26 24 32 10 46 8 50 28 54 8 68 10 74 24 50 28Z" fill="#ffd53d"/></g>`,
  injera:`<g ${st()}><path d="M12 52Q14 20 50 18q38 2 38 34 0 32-38 34Q14 84 12 52Z" fill="#b08d57"/><path d="M88 52Q70 48 62 86" fill="#d1b27c"/></g><g fill="#7d6137"><circle cx="34" cy="42" r="4"/><circle cx="50" cy="32" r="3"/><circle cx="48" cy="54" r="4"/><circle cx="66" cy="40" r="3"/><circle cx="32" cy="62" r="3"/></g>`,
  bite:`<g ${st()}><path d="M18 34q32-22 64 0 10 24-10 44-22 12-44 0Q8 58 18 34Z" fill="#c29d63"/><path d="M28 32q22-18 44 0-6 14-22 14t-22-14Z" fill="#b5421f"/></g>`,
  cup:`<g ${st()}><path d="M20 40h60q0 44-30 46-30-2-30-46Z" fill="#fffdf4"/><ellipse cx="50" cy="40" rx="30" ry="9" fill="#5a2f1a"/><path d="M27 58h46" stroke="#cf2f1b"/><path d="M40 24q-6-7 0-14M58 24q-6-7 0-14" fill="none"/></g>`,
  glass:`<g ${st()}><path d="M28 10h44q4 38-18 44v26h14v8H32v-8h14V54Q24 48 28 10Z" fill="#dff1f7"/><path d="M29 26h42q-1 24-21 28-20-4-21-28Z" fill="#c98a5a"/></g>`,
  knot:`<g ${st()}><path d="M22 84q-6-30 20-40-4-14 0-24 8-8 16 0 4 10 0 24 26 10 20 40-28 12-56 0Z" fill="#f1e6cf"/><path d="M42 44q8 6 16 0M34 56l-4 22M50 54v28M66 56l4 22" fill="none"/></g>`,
  speech:`<g ${st()}><path d="M10 18h80v50H50L30 88V68H10Z" fill="#fffdf4"/><path d="M24 36h52M24 50h36" fill="none"/></g>`,
  claws:`<g ${st()} fill="#d6341f"><path d="M44 78Q8 84 12 46 14 22 30 16q2 18 10 24 0-14 8-18 10 22 2 38Z"/><path d="M56 78q36 6 32-32-2-24-18-30-2 18-10 24 0-14-8-18-10 22-2 38Z"/></g>`,
  leaf:`<g ${st()}><path d="M50 92Q10 78 16 44q-2-14 12-16Q34 10 50 14q16-4 22 14 14 2 12 16 6 34-34 48Z" fill="#7ccf4f"/><path d="M50 90V32M50 66 32 50M50 66l18-16M50 48 38 36M50 48l12-12" fill="none"/></g>`,
  knife:`<g ${st()}><path d="M46 60V16q0-8 8-8 18 20 14 52Z" fill="#dfe6e8"/><path d="M44 60h26v30q-13 8-26 0Z" fill="#8a5528"/></g>`,
  spoon:`<g ${st()}><ellipse cx="50" cy="28" rx="18" ry="22" fill="#dfe6e8"/><path d="M45 50h10l3 40H42Z" fill="#dfe6e8"/></g>`,
  ricebowl:`<g ${st()}><path d="M18 46q4-28 32-30 28 2 32 30Z" fill="#fffdf4"/><path d="M10 46h80q-2 38-40 42Q12 84 10 46Z" fill="#9aa3a6"/><path d="M36 32h2M52 26h2M62 36h2M46 38h2" fill="none"/></g>`,
  fork:`<g ${st()}><path d="M32 10v26q0 14 13 16l-3 40h16l-3-40q13-2 13-16V10h-7v22h-7V10h-8v22h-7V10Z" fill="#dfe6e8"/></g>`,
  feet:`<g ${st()} fill="#a8231a"><path d="M20 20h20v40q0 24-16 26Q8 84 10 66q2-8 10-10Z"/><path d="M80 20H60v40q0 24 16 26 16-2 14-20-2-8-10-10Z"/></g>`,
  ladle:`<g ${st()}><path d="M70 10h10v44H70Z" fill="#dfe6e8"/><path d="M14 52h68q-2 36-34 36T14 52Z" fill="#dfe6e8"/><ellipse cx="48" cy="53" rx="34" ry="9" fill="#d98a2b"/></g>`,
  soup:`<g ${st()}><path d="M10 44h80q-2 40-40 44Q12 84 10 44Z" fill="#cf2f1b"/><ellipse cx="50" cy="44" rx="40" ry="12" fill="#e8b45a"/><path d="M26 44q8-10 14 0t14 0 14 0" fill="none" stroke="#fffdf4"/><path d="M36 24q-6-7 0-14M60 24q-6-7 0-14" fill="none"/></g>`,
  taco:`<g ${st()}><path d="M22 50Q26 22 58 20q30 4 32 44l-12 8Z" fill="#dba63a"/><path d="M16 56q-2-10 8-10 0-12 12-10 4-12 16-6 12-6 16 6 12 0 10 12 8 4 4 14Z" fill="#7ccf4f"/><circle cx="36" cy="46" r="6" fill="#cf2f1b"/><circle cx="56" cy="42" r="6" fill="#cf2f1b"/><path d="M10 78Q12 46 44 44q34 2 38 34 0 6-6 6H16q-6 0-6-6Z" fill="#f5cf63"/></g><g fill="#c98f25"><circle cx="32" cy="66" r="3"/><circle cx="50" cy="58" r="3"/><circle cx="62" cy="72" r="3"/><circle cx="44" cy="74" r="2.500"/></g>`,
  salsa:`<g ${st()}><path d="M78 12 60 46" stroke-width="13"/><path d="M78 12 60 46" stroke="#b98a55" stroke-width="5"/><path d="M12 46h76q0 26-20 32l4 12H60l-4-9H44l-4 9H28l4-12Q12 72 12 46Z" fill="#6d6a68"/><ellipse cx="50" cy="46" rx="38" ry="11" fill="#cf2f1b"/></g><g fill="#7ccf4f"><circle cx="34" cy="45" r="3"/><circle cx="50" cy="50" r="3"/><circle cx="70" cy="47" r="3"/></g>`,
  chair:`<g ${st()}><path d="M26 8h10v82H26ZM64 8h10v82H64Z" fill="#c9772b"/><path d="M30 14h40v10H30ZM30 32h40v10H30Z" fill="#e39a4a"/><path d="M20 54h60v13H20Z" fill="#cf2f1b"/></g>`,
  kettle:`<g ${st()}><path d="M32 30Q34 8 52 8t20 22" fill="none"/><path d="M34 34 12 22l-4 8 20 22Z" fill="#c4ccd0"/><path d="M34 28h36q12 14 6 34H28q-6-20 6-34Z" fill="#dfe6e8"/><path d="M10 68h80q-4 22-24 22H34Q14 90 10 68Z" fill="#d9a62e"/><path d="M34 40q-4 8-2 14" fill="none" stroke="#fffdf4"/></g>`,
  tea:`<g ${st()}><path d="M26 26h48l-7 64H33Z" fill="#dff1f7"/><path d="M29 44h42l-5 41H34Z" fill="#d99a2b"/><path d="M50 40Q30 38 28 16q18 0 22 24ZM50 40q0-22 22-28 4 20-22 28Z" fill="#4fae4a"/><path d="M27 34h46" stroke="#d9a62e"/></g>`,
  hat:`<g ${st()}><path d="M8 66q42-18 84 0-4 14-42 14T8 66Z" fill="#f3e2b6"/><path d="M26 62q-2-40 14-42 10 6 20 0 16 2 14 42-24-8-48 0Z" fill="#f3e2b6"/><path d="M26 62q0-6 0-12 24-8 48 0 0 6 0 12-24-8-48 0Z" fill="#1c1411"/></g>`,
  pizza:`<g ${st()}><path d="M12 22Q50 2 88 22L50 94Z" fill="#ffd53d"/><path d="M8 24Q50 0 92 24l-4 9Q50 14 12 33Z" fill="#d99a4e"/><path d="M34 38l16-4 2 14-14 4ZM52 56l12-3-3 13-9 1Z" fill="#fff08a"/><path d="M58 32l14 4-6 10-10-3Z" fill="#f08a9a"/><path d="M40 60l8 2-1 9-5-1Z" fill="#f08a9a"/></g>`,
  kiwi:`<g ${st()}><ellipse cx="50" cy="52" rx="40" ry="36" fill="#8a6a35"/><ellipse cx="50" cy="52" rx="31" ry="27" fill="#8fc84a"/><ellipse cx="50" cy="52" rx="10" ry="8" fill="#f4f3cf" stroke-width="3"/></g><g fill="#1c1411"><circle cx="34" cy="44" r="2.500"/><circle cx="42" cy="36" r="2.500"/><circle cx="56" cy="35" r="2.500"/><circle cx="66" cy="44" r="2.500"/><circle cx="68" cy="56" r="2.500"/><circle cx="60" cy="67" r="2.500"/><circle cx="46" cy="69" r="2.500"/><circle cx="34" cy="60" r="2.500"/></g>`,
  pastry:`<g ${st()}><path d="M10 54Q8 22 48 18q42 0 42 34T50 86Q12 84 10 54Z" fill="#d99a4e"/><path d="M24 54q0-22 26-22t26 20-24 20-14-16 14-10" fill="none"/><path d="M20 38l18 10M50 22l4 18M80 40l-16 10M36 80l6-14" fill="none" stroke="#fffdf4"/></g>`,
  undies:`<g ${st()}><path d="M12 26h76l4 22q-22 4-28 30H36Q30 52 8 48Z" fill="#cf2f1b"/><path d="M12 26h76l2 11H10Z" fill="#e2574a"/><path d="M50 37v41" fill="none"/></g>`,
  coincake:`<g ${st()}><path d="M10 44v26q0 16 40 16t40-16V44Z" fill="#d99a4e"/><ellipse cx="50" cy="44" rx="40" ry="16" fill="#f3cf86"/><path d="M50 44 86 52v20q-8 10-26 13Z" fill="#fff4d0"/><circle cx="68" cy="68" r="9" fill="#ffd53d"/></g>`,
  door:`<g ${st()}><path d="M18 8h64v84H18Z" fill="#5a3a22"/><path d="M26 14l44 10v66l-44 2Z" fill="#c9503a"/><circle cx="61" cy="56" r="5" fill="#ffd53d"/><path d="M84 30l12-6M84 48h13M84 64l12 6" fill="none"/></g>`,
  fruits:`<g ${st()}><circle cx="34" cy="36" r="20" fill="#f0913a"/><circle cx="66" cy="38" r="19" fill="#cf2f1b"/><circle cx="50" cy="56" r="19" fill="#8fc84a"/><path d="M8 60h84q-4 30-42 30T8 60Z" fill="#33548a"/><path d="M66 19q2-9 10-11" fill="none"/></g>`,
  cow:`<g ${st()}><path d="M2 78h96v16H2Z" fill="#a9dcee"/><path d="M12 86l14-4M44 88l16-5M76 87l12-3" fill="none" stroke="#fffdf4" stroke-width="3"/><path d="M14 40Q14 32 24 32h40v30q0 4-4 4l2 14h-9l-3-14H34l-3 14h-9l1-15q-9-3-9-13Z" fill="#fffdf4"/><path d="M32 33h18q2 15-9 15t-9-15Z" fill="#1c1411"/><path d="M14 42Q4 46 7 60" fill="none"/><path d="M60 20h28q2 26-6 32-8 5-16 0-8-6-6-32Z" fill="#fffdf4"/><path d="M63 41q11-5 22 0 0 13-11 13T63 41Z" fill="#f08a9a"/><path d="M61 24l-11-4 3 10ZM87 24l10-4-3 10Z" fill="#1c1411" stroke-width="3"/></g><g fill="#1c1411"><circle cx="69" cy="31" r="3"/><circle cx="80" cy="31" r="3"/><circle cx="71" cy="46" r="2"/><circle cx="78" cy="46" r="2"/></g>`,
  cathead:`<g ${st()}><path d="M26 96V66q0-22 24-22t24 22v30Z" fill="#f1cfa8"/><path d="M20 46q0-26 30-28 30 2 30 28-10 8-30 8T20 46Z" fill="#f0913a"/><path d="M24 30 24 8l16 12ZM76 30l0-22-16 12Z" fill="#f0913a"/><path d="M80 44q16 4 14-16" fill="none" stroke-width="7"/></g><g fill="#1c1411"><circle cx="40" cy="34" r="3"/><circle cx="60" cy="34" r="3"/><circle cx="41" cy="70" r="3.500"/><circle cx="59" cy="70" r="3.500"/></g><path d="M44 42q6 5 12 0M42 84q8 5 16 0" fill="none" ${st(3.5)}/>`,
  xmas:`<g ${st()}><path d="M40 78h12v14H40Z" fill="#8a5528"/><path d="M46 8 66 34H56l16 22H60l16 24H16l16-24H20l16-22H26Z" fill="#2e8b57"/><circle cx="42" cy="44" r="5" fill="#ffd53d"/><circle cx="54" cy="66" r="5" fill="#cf2f1b"/><circle cx="34" cy="68" r="5" fill="#ffd53d"/></g><g ${st()}><circle cx="85" cy="60" r="8" fill="#f1cfa8"/><path d="M85 52V36M76 48 70 38M94 48l5-10M78 36l7-8M92 36l-7-8" fill="none"/></g>`,
  payduck:`<g ${st()}><path d="M12 58q24 8 34-8-14-4-12-20 4-16 20-14 14 2 14 18l14 6-14 6q24 8 20 28-6 16-40 16-34 0-36-32Z" fill="#fffdf4"/><path d="M67 30l22 5-20 9Z" fill="#f0913a"/><path d="M36 66q14 14 32 2" fill="none"/><circle cx="82" cy="80" r="14" fill="#ffd53d"/></g><circle cx="53" cy="28" r="3.500" fill="#1c1411"/>`,
  ducklings:`<g ${st()}><path d="M8 40q12 2 16-6-6-12 6-16 12 0 12 12l8 3-8 4q10 6 2 14-22 10-36-11Z" fill="#ffd53d"/><path d="M50 66q12 2 16-6-6-12 6-16 12 0 12 12l8 3-8 4q10 6 2 14-22 10-36-11Z" fill="#ffd53d"/><path d="M8 78q10-8 20 0t20 0M56 28q8-6 16 0t16 0" fill="none"/></g><g fill="#1c1411"><circle cx="33" cy="27" r="3"/><circle cx="75" cy="53" r="3"/></g>`,
  carrots:`<g ${st()}><path d="M30 44 24 14M40 42 42 8M58 42l6-32M68 44l12-26" fill="none" stroke="#2e8b57" stroke-width="7"/><path d="M26 34h16v20H26ZM48 32h16v20H48Z" fill="#f0913a"/><path d="M10 48h80v26q0 16-18 16H28Q10 90 10 74Z" fill="#33548a"/><path d="M10 58H2M90 58h8" fill="none" stroke-width="7"/></g>`,
  tomatoeyes:`<g ${st()}><path d="M20 46q0-34 30-34t30 34q0 44-30 46-30-2-30-46Z" fill="#f1cfa8"/><circle cx="36" cy="44" r="15" fill="#cf2f1b"/><circle cx="64" cy="44" r="15" fill="#cf2f1b"/><path d="M36 32l-5-6M36 32l6-5M36 32v-7M64 32l-5-6M64 32l6-5M64 32v-7" fill="none" stroke="#2e8b57" stroke-width="4"/><path d="M40 74q10 6 20 0" fill="none"/></g>`,
  shrimpwich:`<g ${st()}><path d="M8 62h84l-6 22H14Z" fill="#c98a4a"/><path d="M8 62q8-10 16 0 8-10 16 0 8-10 16 0 8-10 16 0 8-10 20 0Z" fill="#7ccf4f"/><path d="M30 54Q14 26 44 18q32-2 34 26l-10 8q0-18-20-18-12 4-4 16Z" fill="#f79a7a"/><path d="M44 18l4 15M62 22l-6 12M74 34l-9 6" fill="none"/><path d="M44 18Q30 12 24 4" fill="none"/></g>`,
  ear:`<g ${st()}><path d="M22 94q-12-14-4-26 10-16 34-14 28 0 30 18 0 12-16 14-8 0-12 8Z" fill="#f1cfa8"/><path d="M34 80q-4-14 14-15 18 0 20 9" fill="none"/><path d="M30 2h42v44q0 12-21 12T30 46Z" fill="#a9b4bd"/><path d="M34 46q0-8 6-8t6 8v9q-10-1-12-9ZM46 46q0-8 5-8t6 8v11H46ZM57 46q0-8 5-8t6 8q-1 8-11 10Z" fill="#fffdf4"/><path d="M36 14h12M52 24h14" fill="none" stroke-width="3"/></g><path d="M8 50 16 58M92 50 84 58M4 66h10M96 66H86" ${st()}/>`,
  appleegg:`<g ${st()}><path d="M30 40q-24-8-24 18 4 30 24 30 22 0 24-30 0-26-24-18Z" fill="#cf2f1b"/><path d="M30 40q0-14 10-20" fill="none"/><path d="M40 24q12-8 16 2-10 8-16-2Z" fill="#2e8b57"/><path d="M74 34q20 14 20 34 0 20-20 20T54 68q0-20 20-34Z" fill="#fff4dc"/></g>`,
  bell:`<g ${st()}><path d="M44 6h12v12H44Z" fill="#8a5528"/><path d="M26 82V44q0-28 24-28t24 28v38Z" fill="#5f8a72"/><path d="M20 80h60v10H20ZM27 56h46M27 40h46" fill="#5f8a72"/><path d="M84 50h14M84 38l12-6M84 62l12 6" fill="none"/></g>`,
  grape:`<g ${st(6)}><path d="M50 24V8" fill="none"/><ellipse cx="50" cy="56" rx="27" ry="32" fill="#8fc84a"/><path d="M39 44q-5 8-2 17" fill="none" stroke="#fffdf4"/></g>`,
  string:`<g ${st(6)}><path d="M50 12v76" fill="none" stroke-width="12"/><path d="M50 12v76" fill="none" stroke="#e8c25a" stroke-width="5"/><circle cx="50" cy="14" r="9" fill="#8a5528"/><circle cx="50" cy="86" r="9" fill="#8a5528"/></g>`,
  grapes:`<g ${st(4)} fill="#8fc84a"><path d="M50 22V6" fill="none"/><path d="M50 14q14-14 28-4-10 14-28 4Z" fill="#2e8b57"/><circle cx="30" cy="34" r="11"/><circle cx="50" cy="32" r="11"/><circle cx="70" cy="34" r="11"/><circle cx="40" cy="52" r="11"/><circle cx="60" cy="52" r="11"/><circle cx="50" cy="70" r="11"/></g>`,
  talk:`<g ${st()}><path d="M6 10h46v30H28L16 52V40H6Z" fill="#ffd53d"/><path d="M48 30h46v30H84v12L72 60H48Z" fill="#fffdf4"/><path d="M14 62h42v24H42l-8 10v-10H14Z" fill="#8fd0e8"/><path d="M16 25h26M58 45h26M24 74h22" fill="none"/></g>`,
  kora:`<g ${st()}><path d="M46 4h8v60h-8Z" fill="#8a5528"/><circle cx="50" cy="66" r="28" fill="#d99a4e"/><path d="M34 60v14M66 60v14M42 14 34 60M58 14l8 46" fill="none"/><path d="M46 26 40 70M54 26l6 44" fill="none" stroke-width="3"/><circle cx="50" cy="78" r="6" fill="#1c1411"/></g>`,
  clock:`<g ${st()}><circle cx="50" cy="50" r="42" fill="#fffdf4"/><path d="M50 50V22M50 50l20 12" fill="none" stroke-width="7"/><path d="M50 12v6M50 82v6M12 50h6M82 50h6" fill="none"/></g><circle cx="50" cy="50" r="5" fill="#cf2f1b"/>`,
  letters:`<g ${st()}><path d="M10 20h38v38H10Z" fill="#ffd53d"/><path d="M52 34h38v38H52Z" fill="#fffdf4"/><path d="M22 60h38v32H22Z" fill="#8fd0e8"/><path d="M20 48q0-18 9-18t9 18M62 62V46q9-8 18 0v16M32 82q8-18 18-2" fill="none"/></g>`,
  calendar:`<g ${st()}><path d="M12 18h76v72H12Z" fill="#fffdf4"/><path d="M12 18h76v20H12Z" fill="#cf2f1b"/><path d="M30 8v18M70 8v18" stroke-width="7"/><path d="M26 52h10M46 52h10M66 52h10M26 66h10M46 66h10M66 66h10M26 80h10" fill="none"/></g>`};
const icon=k=>`<svg viewBox="0 0 100 100" aria-hidden="true">${ICON[k]}</svg>`;

/* ---------- Sound ---------- */
let ac=null;
function tone(f0,f1,sec,vol,type='sine',at=0){if(!ac||save.mute)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+at;o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+sec);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+sec);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+sec+.02)}
const sfx=k=>{if(k===2)[523,659,784].forEach((f,i)=>tone(f,f,.2,.14,'triangle',i*.07));if(k===1){tone(392,392,.14,.13,'triangle');tone(370,360,.24,.12,'triangle',.13)}if(k===0){tone(150,50,.3,.42,'square');tone(95,42,.45,.35,'sawtooth',.05)}if(k==='pick')tone(420,560,.07,.12,'triangle');if(k==='tick')tone(900,880,.04,.07,'square');
  if(k==='throw'){tone(240,1100,.55,.16,'triangle');tone(120,50,.2,.4,'square')}if(k==='glass')for(let i=0;i<7;i++)tone(1500+Math.random()*2200,900,.12,.1,'square',i*.03);if(k==='win')[523,659,784,1047].forEach((f,i)=>tone(f,f,.28,.13,'triangle',i*.08))};
