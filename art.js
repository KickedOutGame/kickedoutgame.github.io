const calm=matchMedia('(prefers-reduced-motion:reduce)');
const INK='#17130f';
/* ---------- Sound ---------- */
let ac=null;
function tone(f0,f1,sec,vol,type='sine',at=0){if(!ac||save.mute)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+at;o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+sec);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+sec);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+sec+.02)}
const sfx=k=>{if(k===2)[523,659,784].forEach((f,i)=>tone(f,f,.2,.14,'triangle',i*.07));if(k===1){tone(392,392,.14,.13,'triangle');tone(370,360,.24,.12,'triangle',.13)}if(k===0){tone(150,50,.3,.42,'square');tone(95,42,.45,.35,'sawtooth',.05)}if(k==='pick')tone(420,560,.07,.12,'triangle');if(k==='tick')tone(900,880,.04,.07,'square');
  if(k==='kick'){tone(170,45,.22,.4,'square');tone(900,300,.05,.14,'square')}if(k==='win')[523,659,784,1047].forEach((f,i)=>tone(f,f,.28,.13,'triangle',i*.08))};
