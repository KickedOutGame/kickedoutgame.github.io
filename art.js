const calm=matchMedia('(prefers-reduced-motion:reduce)');
/* ---------- Pictures ---------- */
// The drawings are real engravings by the artists of Pearson Scott Foresman, who gave them to the public domain.
// tools/cut_art.py cuts each one out and lays a flat color under the ink. Never draw one in code.
const INK='#17130f',RED='#e23a22',PIC={},img=k=>{if(!PIC[k]){PIC[k]=new Image();PIC[k].src=`art/${k}.webp`}return PIC[k]};
// Each name is a file in art/, or the words on a slip of paper when no engraving exists.
const FILES='hat cow bell chair cathead undies xmas talk payduck kiwi ducklings tomatoeyes shrimpwich door appleegg fruits carrots ear coincake clock calendar letters spoon cup grapes kettle tea chopsticks glass bottle fork ricebowl salsa claws feet knife shoes gift'.split(' ');
const ICON={...Object.fromEntries(FILES.map(k=>[k,{file:k}])),soup:{file:'ricebowl'},ladle:{file:'spoon'},pizza:{say:'ham and pineapple'},pastry:{say:'a Danish'},kora:{say:'a kora'},coins:{say:'some cash'},leaf:{say:'one huge leaf'},speech:{say:'uh, hello'},bread:{say:'bread'},cheese:{say:'the parmesan'},spaghetti:{say:'too much spaghetti'},ticket:{say:'coffee?'},injera:{say:'injera'},bite:{say:'one bite'},knot:{say:'a doughy knot'},taco:{say:'one taco'}};
const icon=k=>ICON[k].file?`<img src="art/${ICON[k].file}.webp" alt="" draggable="false">`:`<b class="slip">${ICON[k].say}</b>`;
// Draw a picture w wide or h tall, whichever is tighter, standing on (x,y).
function stand(k,x,y,w,h){const i=img(k);if(!i.naturalWidth)return 0;const s=Math.min(w/i.naturalWidth,h/i.naturalHeight),W=i.naturalWidth*s,H=i.naturalHeight*s;c.drawImage(i,x-W/2,y-H,W,H);return H}

// Butterclaw, about three units tall, with the butter where it always is
function crawfish(x,y,rot,o={}){ // o: size, flail 0-1, scream 0-1
  const s=o.size??1,f=o.flail||0,sc=o.scream||0,i=img('crawfish');if(!i.naturalWidth)return;c.save();c.translate(x,y);c.rotate(rot+Math.sin(clock*21)*.13*f);c.scale(s*(1+Math.sin(clock*17)*.05*f),s*(1+sc*.05));
  const H=3.1,W=H*i.naturalWidth/i.naturalHeight;c.drawImage(i,-W/2,-H/2,W,H);
  c.translate(-W*.012,-H*.213+Math.sin(clock*2.2)*.012-f*.12);c.rotate(-.07+Math.sin(clock*13)*.2*f);c.lineWidth=.018;c.strokeStyle=INK;c.lineJoin='round';
  for(const[p,col]of[[[[-.36,-.02],[.22,-.02],[.22,.2],[-.36,.2]],'#ffd23f'],[[[.22,-.02],[.38,-.16],[.38,.06],[.22,.2]],'#e8a91c'],[[[-.36,-.02],[-.2,-.16],[.38,-.16],[.22,-.02]],'#fff0a8']]){c.beginPath();p.forEach(([a,b],j)=>j?c.lineTo(a,b):c.moveTo(a,b));c.closePath();c.fillStyle=col;c.fill();c.stroke()}
  c.restore();
}

const ink=(w=.05)=>{c.lineWidth=w;c.strokeStyle=INK;c.lineJoin=c.lineCap='round';c.stroke()},el=(x,y,a,b,f,w,r=0)=>{c.beginPath();c.ellipse(x,y,a,b,r,0,7);if(f){c.fillStyle=f;c.fill()}if(w)ink(w)},poly=(p,f,w)=>{c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=f;c.fill();if(w)ink(w)};
// Who's at the table: each country's own well-known animal. down: how much of the drawing the table hides
const HOST={crane:{down:.3},wolf:{down:.3},lion:{down:.42},dog:{down:.2},rooster:{down:.2},tiger:{down:.3},elephant:{down:.25},axolotl:{down:.08},horse:{down:.35}};
// Stands on y=0, at most w by h. mood: 1 hops for joy, 0 waits, -1 shakes with rage
function host(k,mo,w,h){const d=HOST[k].down,mad=Math.max(0,-mo),joy=Math.max(0,mo-.4),i=img(k);if(!i.naturalWidth)return;c.save();c.translate(mad*Math.sin(clock*46)*.07,-joy*Math.abs(Math.sin(clock*7))*.3);c.rotate(mad*Math.sin(clock*39)*.02+Math.sin(clock*1.7)*.006);
  const s=Math.min(w/i.naturalWidth,h/i.naturalHeight/(1-d))*(1+mad*.1),H=i.naturalHeight*s;stand(k,0,H*d,i.naturalWidth*s,H);c.restore()}
const FOOD={ramen:'#d9822b',spaghetti:'#ffd23f',injera:'#b98b55',khinkali:'#f5ead0',cheese:'#ffe27a',grill:'#8a3b22',curry:'#f0a22e',taco:'#f5c542',tagine:'#d9582b'};

/* ---------- Sound ---------- */
let ac=null;
function tone(f0,f1,sec,vol,type='sine',at=0){if(!ac||save.mute)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+at;o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+sec);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+sec);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+sec+.02)}
const sfx=k=>{if(k===2)[523,659,784].forEach((f,i)=>tone(f,f,.2,.14,'triangle',i*.07));if(k===1){tone(392,392,.14,.13,'triangle');tone(370,360,.24,.12,'triangle',.13)}if(k===0){tone(150,50,.3,.42,'square');tone(95,42,.45,.35,'sawtooth',.05)}if(k==='pick')tone(420,560,.07,.12,'triangle');if(k==='tick')tone(900,880,.04,.07,'square');
  if(k==='throw'){tone(240,1100,.55,.16,'triangle');tone(120,50,.2,.4,'square')}if(k==='glass')for(let i=0;i<7;i++)tone(1500+Math.random()*2200,900,.12,.1,'square',i*.03);if(k==='win')[523,659,784,1047].forEach((f,i)=>tone(f,f,.28,.13,'triangle',i*.08))};
