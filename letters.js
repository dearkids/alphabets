/* shared data for the English letter pages */
var LETTERS=[
["A","Apple","🍎"],["B","Ball","⚽"],["C","Cat","🐱"],["D","Dog","🐶"],["E","Elephant","🐘"],
["F","Fish","🐟"],["G","Grapes","🍇"],["H","House","🏠"],["I","Ice cream","🍦"],["J","Juice","🧃"],
["K","Kite","🪁"],["L","Lion","🦁"],["M","Monkey","🐒"],["N","Nose","👃"],["O","Orange","🍊"],
["P","Parrot","🦜"],["Q","Queen","👸"],["R","Rabbit","🐰"],["S","Sun","☀️"],["T","Tiger","🐯"],
["U","Umbrella","☂️"],["V","Van","🚐"],["W","Watch","⌚"],["X","Fox","🦊"],["Y","Yo-yo","🪀"],["Z","Zebra","🦓"]];
/* letters children often mix up */
var LOOKALIKE={b:"dpq",d:"bqp",p:"qbd",q:"pdb",m:"nw",n:"mu",u:"nv",v:"uwy",w:"vm",i:"jl",j:"i",l:"it",t:"lf",f:"t",h:"n",a:"o",o:"ac",c:"oe",e:"c",g:"q",y:"v",
  B:"DPR",D:"BOP",P:"RB",R:"PB",M:"NW",N:"MH",W:"MV",V:"UY",U:"V",E:"F",F:"E",O:"QC",Q:"O",C:"GO",G:"C",I:"LT",T:"I",L:"I",H:"N"};
function store(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||"null");localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}
var voiceOn=store("mykids-sound"); if(voiceOn===null) voiceOn=true;
function say(t){
  if(!voiceOn||!("speechSynthesis" in window)) return;
  try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(t);u.lang="en-IN";u.rate=.8;speechSynthesis.speak(u)}catch(e){}
}
var AC=null;
function beep(fs,dur,type,vol){
  if(!voiceOn) return;
  try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var t=AC.currentTime;
    fs.forEach(function(f){var o=AC.createOscillator(),g=AC.createGain();o.type=type||"sine";o.frequency.value=f;
      g.gain.setValueAtTime(vol||.15,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur);t+=dur*.85});
  }catch(e){}
}
function soundBtn(btn){
  function draw(){btn.querySelector(".em").textContent=voiceOn?"🔊":"🔇"}
  draw();btn.onclick=function(){voiceOn=!voiceOn;store("mykids-sound",voiceOn);if(!voiceOn)try{speechSynthesis.cancel()}catch(e){}draw()};
}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),x=a[i];a[i]=a[j];a[j]=x}return a}

/* letter styles: k scales each font so all look about the same size */
var FONTS=[
 {id:"round", nm:"Round",  f:"'Baloo 2',sans-serif",            w:800,s:"normal",k:1,   wk:1,   ic:"J"},
 {id:"type",  nm:"Type",   f:"'Courier Prime',monospace",       w:700,s:"normal",k:1,   wk:.9,  ic:"g"},
 {id:"book",  nm:"Book",   f:"'EB Garamond',Georgia,serif",     w:600,s:"italic",k:.88, wk:1.05,ic:"a"},
 {id:"hand",  nm:"Hand",   f:"'Patrick Hand',cursive",          w:400,s:"normal",k:.86, wk:1.1, ic:"k"},
 {id:"joined",nm:"Joined", f:"'Playwrite IN',cursive",          w:400,s:"normal",k:.56, wk:.62, ic:"f"},
 {id:"brush", nm:"Brush",  f:"'Pacifico',cursive",              w:400,s:"normal",k:.64, wk:.75, ic:"G"},
 {id:"corinthia",nm:"Corinthia",f:"'Corinthia',cursive",         w:700,s:"normal",k:1,   wk:1.25,ic:"Q"},
 {id:"sevillana",nm:"Sevillana",f:"'Sevillana',cursive",         w:400,s:"normal",k:.72, wk:.9,  ic:"B"},
 {id:"allison",nm:"Allison",f:"'Allison',cursive",               w:400,s:"normal",k:.8,  wk:1.15,ic:"K"}];
function setFont(el,F,px){el.style.fontFamily=F.f;el.style.fontWeight=F.w;el.style.fontStyle=F.s;if(px)el.style.fontSize=Math.round(px*F.k)+"px"}
function fontButton(F){
  var b=document.createElement("button");b.className="fbtn";b.dataset.id=F.id;b.setAttribute("aria-label",F.nm+" letters");
  var ic=document.createElement("span");ic.className="ic";ic.textContent=F.ic;setFont(ic,F,32);
  var nm=document.createElement("span");nm.className="nm";nm.textContent=F.nm;
  b.appendChild(ic);b.appendChild(nm);return b;
}
