"""AI Lab - Local simulation generator. No API needed - uses pre-built HTML simulations."""

import re

SIMULATIONS = {
    "burning_magnesium": {
        "keywords": ["magnesium", "burn", "verbrenn", "mg", "ribbon", "band"],
        "title_en": "Burning Magnesium",
        "title_de": "Magnesium verbrennen",
        "html": """<!DOCTYPE html>
<html><head><meta charset="utf-8"><title>Burning Magnesium</title>
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{background:#0f0f1a;color:#e0e0e0;font-family:system-ui;display:flex;flex-direction:column;align-items:center;padding:20px;min-height:100vh}
h1{font-size:1.8rem;background:linear-gradient(135deg,#00d4ff,#ff8844);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:10px}
.equation{font-family:monospace;font-size:1.1rem;color:#00d4ff;background:#0a0a1a;padding:10px 20px;border-radius:8px;border:1px solid #1a1a3a;margin:10px 0}
.lab{position:relative;width:400px;height:300px;background:#080814;border-radius:12px;border:1px solid #1a1a3a;margin:16px 0;overflow:hidden}
.ribbon{position:absolute;bottom:120px;left:50%;transform:translateX(-50%);width:4px;height:60px;background:linear-gradient(to bottom,#ccc,#aaa);border-radius:2px;transition:all 2s}
.ribbon.burning{background:linear-gradient(to bottom,#fff,#ff8800,#666);height:30px}
.flame{position:absolute;bottom:150px;left:50%;transform:translateX(-50%);width:0;height:0;opacity:0;transition:all 0.5s}
.flame.active{width:80px;height:120px;opacity:1}
.flame-inner{position:absolute;bottom:0;left:50%;transform:translateX(-50%);width:80px;height:120px;background:radial-gradient(ellipse at bottom,#ffffff 0%,#ffffcc 20%,#ffff88 40%,rgba(255,255,200,0) 70%);border-radius:50% 50% 50% 50%/60% 60% 40% 40%;animation:flicker 0.15s infinite alternate;filter:blur(2px)}
.sparks{position:absolute;bottom:160px;left:50%;width:2px;height:2px}
.spark{position:absolute;width:3px;height:3px;background:#fff;border-radius:50%;animation:sparkFly 1s ease-out forwards;box-shadow:0 0 6px #fff,0 0 12px #ffffaa}
@keyframes flicker{0%{transform:translateX(-50%) scaleX(1) scaleY(1)}100%{transform:translateX(-50%) scaleX(0.95) scaleY(1.04)}}
@keyframes sparkFly{0%{opacity:1;transform:translate(0,0)}100%{opacity:0;transform:translate(var(--dx),var(--dy))}}
.smoke{position:absolute;width:6px;height:6px;background:rgba(200,200,200,0.3);border-radius:50%;animation:smokeRise 3s ease-out forwards}
@keyframes smokeRise{0%{opacity:0.5;transform:translateY(0) scale(1)}100%{opacity:0;transform:translateY(-100px) scale(4)}}
.product{position:absolute;bottom:100px;left:50%;transform:translateX(-50%);color:#aaa;font-size:0.8rem;opacity:0;transition:opacity 2s}
.product.show{opacity:1}
.glow{position:absolute;bottom:100px;left:50%;transform:translateX(-50%);width:200px;height:200px;background:radial-gradient(circle,rgba(255,255,255,0.3) 0%,transparent 70%);opacity:0;transition:opacity 0.5s}
.glow.active{opacity:1}
.controls{display:flex;gap:10px;margin:10px 0}
button{padding:8px 20px;background:linear-gradient(135deg,#00d4ff,#3366ff);color:#fff;border:none;border-radius:8px;font-weight:700;cursor:pointer;font-size:0.85rem}
button:hover{filter:brightness(1.15)}
.steps{background:#0a0a1a;border:1px solid #1a1a3a;border-radius:10px;padding:16px;max-width:500px;width:100%;margin:10px 0}
.steps h3{color:#00d4ff;font-size:0.9rem;margin-bottom:8px}
.steps ol{padding-left:20px;font-size:0.82rem;color:#aaa;line-height:1.8}
.safety{background:#2a1010;border:1px solid #4a2020;border-radius:8px;padding:10px 16px;max-width:500px;width:100%;font-size:0.8rem;color:#ff8888;margin:8px 0}
.safety strong{color:#ff6666}
</style></head><body>
<h1>🔥 Burning Magnesium / Magnesium verbrennen</h1>
<div class="equation">2 Mg + O₂ → 2 MgO</div>
<div class="lab" id="lab">
  <div class="glow" id="glow"></div>
  <div class="ribbon" id="ribbon"></div>
  <div class="flame" id="flame"><div class="flame-inner"></div></div>
  <div class="sparks" id="sparks"></div>
  <div class="product" id="product">MgO (white powder / weißes Pulver)</div>
</div>
<div class="controls">
  <button onclick="startBurn()">🔥 Ignite / Anzünden</button>
  <button onclick="resetExp()">↺ Reset</button>
</div>
<div class="safety"><strong>⚠ Safety / Sicherheit:</strong> Never look directly at burning magnesium — the intense white light can damage your eyes! / Niemals direkt in brennendes Magnesium schauen — das intensive weiße Licht kann die Augen schädigen!</div>
<div class="steps">
  <h3>Step-by-Step / Schritt für Schritt</h3>
  <ol>
    <li>Hold magnesium ribbon with tongs / Magnesiumband mit Zange halten</li>
    <li>Bring to Bunsen burner flame / An Bunsenbrennerflamme halten</li>
    <li>Magnesium ignites with brilliant white flame / Magnesium entzündet sich mit gleißend weißer Flamme</li>
    <li>Burns at ~2500°C producing white sparks / Brennt bei ~2500°C mit weißen Funken</li>
    <li>White MgO powder remains / Weißes MgO-Pulver bleibt zurück</li>
  </ol>
</div>
<script>
let burning=false,sparkInterval,smokeInterval;
function startBurn(){
  if(burning)return;burning=true;
  document.getElementById('flame').classList.add('active');
  document.getElementById('glow').classList.add('active');
  document.getElementById('ribbon').classList.add('burning');
  sparkInterval=setInterval(()=>{
    for(let i=0;i<3;i++){
      const s=document.createElement('div');s.className='spark';
      s.style.setProperty('--dx',(Math.random()*120-60)+'px');
      s.style.setProperty('--dy',(-Math.random()*80-20)+'px');
      s.style.left=Math.random()*10-5+'px';
      document.getElementById('sparks').appendChild(s);
      setTimeout(()=>s.remove(),1000);
    }
  },100);
  smokeInterval=setInterval(()=>{
    const sm=document.createElement('div');sm.className='smoke';
    sm.style.left=(50+Math.random()*40-20)+'%';sm.style.bottom='180px';
    document.getElementById('lab').appendChild(sm);
    setTimeout(()=>sm.remove(),3000);
  },200);
  setTimeout(()=>{
    document.getElementById('flame').classList.remove('active');
    document.getElementById('glow').classList.remove('active');
    clearInterval(sparkInterval);clearInterval(smokeInterval);
    document.getElementById('product').classList.add('show');
  },5000);
}
function resetExp(){
  burning=false;clearInterval(sparkInterval);clearInterval(smokeInterval);
  document.getElementById('flame').classList.remove('active');
  document.getElementById('glow').classList.remove('active');
  document.getElementById('ribbon').classList.remove('burning');
  document.getElementById('product').classList.remove('show');
  document.querySelectorAll('.spark,.smoke').forEach(e=>e.remove());
}
</script></body></html>"""
    },

    "electrolysis": {
        "keywords": ["electrolysis", "elektrolyse", "water", "wasser", "hydrogen", "oxygen", "wasserstoff", "sauerstoff"],
        "title_en": "Electrolysis of Water",
        "title_de": "Wasserelektrolyse",
        "html": """<!DOCTYPE html>
<html><head><meta charset="utf-8"><title>Electrolysis of Water</title>
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{background:#0f0f1a;color:#e0e0e0;font-family:system-ui;display:flex;flex-direction:column;align-items:center;padding:20px;min-height:100vh}
h1{font-size:1.8rem;background:linear-gradient(135deg,#00d4ff,#4466ff);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:10px}
.equation{font-family:monospace;font-size:1.1rem;color:#00d4ff;background:#0a0a1a;padding:10px 20px;border-radius:8px;border:1px solid #1a1a3a;margin:10px 0}
.lab{position:relative;width:500px;height:350px;background:#080814;border-radius:12px;border:1px solid #1a1a3a;margin:16px 0;overflow:hidden}
.water{position:absolute;bottom:0;left:0;right:0;height:200px;background:linear-gradient(to bottom,rgba(30,80,180,0.3),rgba(20,60,140,0.5));border-radius:0 0 12px 12px}
.electrode{position:absolute;bottom:40px;width:8px;height:180px;border-radius:4px}
.electrode.cathode{left:150px;background:linear-gradient(to bottom,#888,#666);border:1px solid #999}
.electrode.anode{right:150px;background:linear-gradient(to bottom,#888,#666);border:1px solid #999}
.label{position:absolute;top:10px;font-size:0.7rem;color:#aaa;text-align:center}
.label.cathode-label{left:130px;width:50px}
.label.anode-label{right:130px;width:50px}
.wire{position:absolute;top:40px;height:3px;background:#cc8800}
.wire.left{left:154px;width:100px;transform-origin:right;transform:rotate(0)}
.wire.right{right:154px;width:100px}
.battery{position:absolute;top:25px;left:50%;transform:translateX(-50%);width:60px;height:30px;background:#333;border:2px solid #555;border-radius:4px;display:flex;align-items:center;justify-content:center;font-size:0.7rem;color:#ff8800}
.bubble{position:absolute;width:var(--size);height:var(--size);border-radius:50%;opacity:0.7;animation:rise var(--dur) ease-out forwards}
.bubble.h2{background:radial-gradient(circle,rgba(200,220,255,0.8),rgba(100,150,255,0.3));left:var(--x)}
.bubble.o2{background:radial-gradient(circle,rgba(255,200,200,0.8),rgba(255,100,100,0.3));left:var(--x)}
@keyframes rise{0%{bottom:60px;opacity:0.8}100%{bottom:280px;opacity:0}}
.controls{display:flex;gap:10px;margin:10px 0;align-items:center}
button{padding:8px 20px;background:linear-gradient(135deg,#00d4ff,#3366ff);color:#fff;border:none;border-radius:8px;font-weight:700;cursor:pointer;font-size:0.85rem}
button:hover{filter:brightness(1.15)}
.slider-wrap{display:flex;align-items:center;gap:8px;font-size:0.82rem;color:#aaa}
input[type=range]{accent-color:#00d4ff}
.volt-display{color:#ff8800;font-weight:700;min-width:40px}
.gas-labels{display:flex;gap:40px;margin:8px 0;font-size:0.82rem}
.gas-labels span{display:flex;align-items:center;gap:6px}
.gas-dot{width:10px;height:10px;border-radius:50%}
.gas-dot.h{background:#88aaff}.gas-dot.o{background:#ff8888}
.steps{background:#0a0a1a;border:1px solid #1a1a3a;border-radius:10px;padding:16px;max-width:500px;width:100%;margin:10px 0}
.steps h3{color:#00d4ff;font-size:0.9rem;margin-bottom:8px}
.steps ol{padding-left:20px;font-size:0.82rem;color:#aaa;line-height:1.8}
</style></head><body>
<h1>💧 Electrolysis of Water / Wasserelektrolyse</h1>
<div class="equation">2 H₂O → 2 H₂ + O₂</div>
<div class="lab" id="lab">
  <div class="water"></div>
  <div class="electrode cathode"></div>
  <div class="electrode anode"></div>
  <div class="label cathode-label">Cathode (−)<br>H₂</div>
  <div class="label anode-label">Anode (+)<br>O₂</div>
  <div class="battery">⚡ <span id="voltText">6V</span></div>
</div>
<div class="gas-labels">
  <span><span class="gas-dot h"></span> H₂ (Hydrogen / Wasserstoff)</span>
  <span><span class="gas-dot o"></span> O₂ (Oxygen / Sauerstoff)</span>
</div>
<div class="controls">
  <button onclick="toggleElectrolysis()" id="btn">⚡ Start</button>
  <div class="slider-wrap">
    <span>Voltage:</span>
    <input type="range" min="2" max="12" value="6" id="voltSlider" oninput="updateVolt()">
    <span class="volt-display" id="voltDisplay">6V</span>
  </div>
</div>
<div class="steps">
  <h3>Step-by-Step / Schritt für Schritt</h3>
  <ol>
    <li>Fill container with water + electrolyte (NaOH or H₂SO₄) / Behälter mit Wasser + Elektrolyt füllen</li>
    <li>Insert two electrodes connected to power supply / Zwei Elektroden einführen</li>
    <li>Apply voltage (6-12V DC) / Spannung anlegen</li>
    <li>H₂ bubbles form at cathode (−), O₂ at anode (+) / H₂-Blasen an Kathode, O₂ an Anode</li>
    <li>H₂ volume is 2× O₂ volume (2:1 ratio) / H₂-Volumen ist 2× O₂ (2:1 Verhältnis)</li>
  </ol>
</div>
<script>
let running=false,intervals=[];
function makeBubble(type,baseX,spread){
  const b=document.createElement('div');
  const size=3+Math.random()*6;
  b.className='bubble '+type;
  b.style.setProperty('--size',size+'px');
  b.style.setProperty('--x',(baseX+Math.random()*spread-spread/2)+'px');
  b.style.setProperty('--dur',(1.5+Math.random()*2)+'s');
  document.getElementById('lab').appendChild(b);
  setTimeout(()=>b.remove(),4000);
}
function updateVolt(){
  const v=document.getElementById('voltSlider').value;
  document.getElementById('voltText').textContent=v+'V';
  document.getElementById('voltDisplay').textContent=v+'V';
}
function toggleElectrolysis(){
  if(running){
    running=false;intervals.forEach(clearInterval);intervals=[];
    document.getElementById('btn').textContent='⚡ Start';return;
  }
  running=true;document.getElementById('btn').textContent='⏹ Stop';
  const v=parseInt(document.getElementById('voltSlider').value);
  const rate=Math.max(30,200-v*15);
  intervals.push(setInterval(()=>{makeBubble('h2',150,20);if(Math.random()>0.3)makeBubble('h2',150,20)},rate));
  intervals.push(setInterval(()=>{makeBubble('o2',342,20)},rate*2));
}
</script></body></html>"""
    },

    "volcano": {
        "keywords": ["volcano", "vulkan", "baking soda", "vinegar", "backpulver", "essig", "natron", "eruption"],
        "title_en": "Baking Soda Volcano",
        "title_de": "Backpulver-Vulkan",
        "html": """<!DOCTYPE html>
<html><head><meta charset="utf-8"><title>Volcano Reaction</title>
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{background:#0f0f1a;color:#e0e0e0;font-family:system-ui;display:flex;flex-direction:column;align-items:center;padding:20px;min-height:100vh}
h1{font-size:1.8rem;background:linear-gradient(135deg,#ff6644,#ff8800);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:10px}
.equation{font-family:monospace;font-size:1rem;color:#00d4ff;background:#0a0a1a;padding:10px 20px;border-radius:8px;border:1px solid #1a1a3a;margin:10px 0;text-align:center}
.lab{position:relative;width:450px;height:350px;background:#080814;border-radius:12px;border:1px solid #1a1a3a;margin:16px 0;overflow:hidden}
.volcano-base{position:absolute;bottom:0;left:50%;transform:translateX(-50%);width:0;height:0;border-left:180px solid transparent;border-right:180px solid transparent;border-bottom:200px solid #443322}
.volcano-top{position:absolute;bottom:180px;left:50%;transform:translateX(-50%);width:60px;height:30px;background:#332211;border-radius:50% 50% 0 0}
.crater{position:absolute;bottom:195px;left:50%;transform:translateX(-50%);width:40px;height:15px;background:#221100;border-radius:50%;z-index:2}
.foam{position:absolute;bottom:195px;left:50%;transform:translateX(-50%);width:0;height:0;background:radial-gradient(ellipse,#ff8844,#ff6622,#cc4400);border-radius:50%;opacity:0;transition:all 0.5s;z-index:3}
.foam.active{width:50px;height:40px;opacity:1}
.foam-overflow{position:absolute;z-index:1}
.lava{position:absolute;width:8px;background:linear-gradient(to bottom,#ff6600,#ff4400,#cc2200);border-radius:4px;opacity:0;z-index:1}
.bubble-co2{position:absolute;width:var(--s);height:var(--s);background:rgba(255,255,255,0.2);border-radius:50%;animation:co2rise var(--d) ease-out forwards}
@keyframes co2rise{0%{opacity:0.6;transform:translateY(0)}100%{opacity:0;transform:translateY(-120px) scale(2)}}
button{padding:10px 24px;background:linear-gradient(135deg,#ff6644,#ff8800);color:#fff;border:none;border-radius:8px;font-weight:700;cursor:pointer;font-size:0.9rem;margin:8px}
button:hover{filter:brightness(1.15)}
.steps{background:#0a0a1a;border:1px solid #1a1a3a;border-radius:10px;padding:16px;max-width:500px;width:100%;margin:10px 0}
.steps h3{color:#ff8800;font-size:0.9rem;margin-bottom:8px}
.steps ol{padding-left:20px;font-size:0.82rem;color:#aaa;line-height:1.8}
</style></head><body>
<h1>🌋 Baking Soda Volcano / Backpulver-Vulkan</h1>
<div class="equation">NaHCO₃ + CH₃COOH → CH₃COONa + H₂O + CO₂↑</div>
<div class="lab" id="lab">
  <div class="volcano-base"></div>
  <div class="volcano-top"></div>
  <div class="crater"></div>
  <div class="foam" id="foam"></div>
</div>
<div><button onclick="erupt()">🌋 Erupt! / Ausbrechen!</button><button onclick="resetV()">↺ Reset</button></div>
<div class="steps">
  <h3>Step-by-Step / Schritt für Schritt</h3>
  <ol>
    <li>Build volcano shape from clay/papier-mâché / Vulkanform aus Knete bauen</li>
    <li>Place baking soda (NaHCO₃) inside crater / Backpulver in den Krater</li>
    <li>Add dish soap + red food coloring / Spülmittel + rote Lebensmittelfarbe</li>
    <li>Pour vinegar (CH₃COOH) into crater / Essig in den Krater gießen</li>
    <li>CO₂ gas creates foam that overflows! / CO₂ erzeugt Schaum der überläuft!</li>
  </ol>
</div>
<script>
function erupt(){
  const lab=document.getElementById('lab'),foam=document.getElementById('foam');
  foam.classList.add('active');
  setTimeout(()=>{foam.style.width='80px';foam.style.height='60px';foam.style.bottom='200px'},300);
  // Lava flows
  for(let i=0;i<8;i++){
    setTimeout(()=>{
      const l=document.createElement('div');l.className='lava';
      const angle=-60+Math.random()*120;const dist=40+Math.random()*80;
      l.style.left='calc(50% + '+(Math.sin(angle*Math.PI/180)*dist)+'px)';
      l.style.bottom=(180-Math.abs(Math.sin(angle*Math.PI/180))*dist*0.5)+'px';
      l.style.height=(40+Math.random()*60)+'px';l.style.opacity='1';
      l.style.transition='all 2s ease-in';lab.appendChild(l);
      setTimeout(()=>{l.style.bottom='0px';l.style.opacity='0.5'},50);
      setTimeout(()=>l.remove(),3000);
    },i*200);
  }
  // CO2 bubbles
  const bInt=setInterval(()=>{
    const b=document.createElement('div');b.className='bubble-co2';
    const s=4+Math.random()*8;b.style.setProperty('--s',s+'px');
    b.style.setProperty('--d',(1+Math.random()*2)+'s');
    b.style.left='calc(50% + '+(Math.random()*40-20)+'px)';b.style.bottom='200px';
    lab.appendChild(b);setTimeout(()=>b.remove(),3000);
  },100);
  setTimeout(()=>clearInterval(bInt),4000);
}
function resetV(){
  document.getElementById('foam').classList.remove('active');
  document.getElementById('foam').style='';
  document.querySelectorAll('.lava,.bubble-co2').forEach(e=>e.remove());
}
</script></body></html>"""
    },

    "sodium_water": {
        "keywords": ["sodium", "natrium", "water", "wasser", "na", "explosion", "violent", "heftig"],
        "title_en": "Sodium in Water",
        "title_de": "Natrium in Wasser",
        "html": """<!DOCTYPE html>
<html><head><meta charset="utf-8"><title>Sodium in Water</title>
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{background:#0f0f1a;color:#e0e0e0;font-family:system-ui;display:flex;flex-direction:column;align-items:center;padding:20px;min-height:100vh}
h1{font-size:1.8rem;background:linear-gradient(135deg,#ff4444,#ffaa00);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:10px}
.equation{font-family:monospace;font-size:1rem;color:#00d4ff;background:#0a0a1a;padding:10px 20px;border-radius:8px;border:1px solid #1a1a3a;margin:10px 0}
.lab{position:relative;width:450px;height:320px;background:#080814;border-radius:12px;border:1px solid #1a1a3a;margin:16px 0;overflow:hidden}
.beaker{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);width:200px;height:180px;border:2px solid #557;border-top:none;border-radius:0 0 10px 10px;overflow:hidden}
.water-body{position:absolute;bottom:0;width:100%;height:130px;background:linear-gradient(to bottom,rgba(40,100,200,0.3),rgba(30,70,160,0.5))}
.na-piece{position:absolute;top:-30px;left:50%;transform:translateX(-50%);width:16px;height:14px;background:linear-gradient(135deg,#ccc,#999);border-radius:3px;transition:top 1s ease-in;z-index:5}
.na-piece.dropped{top:35px}
.na-piece.reacting{animation:skitter 0.2s infinite alternate;background:#ff8800}
@keyframes skitter{0%{transform:translateX(-50%) translateX(-10px)}100%{transform:translateX(-50%) translateX(10px)}}
.flash{position:absolute;inset:0;background:rgba(255,200,50,0);transition:background 0.1s;z-index:10;pointer-events:none}
.flash.active{background:rgba(255,200,50,0.4)}
.h2-bubble{position:absolute;width:var(--s);height:var(--s);background:rgba(200,220,255,0.5);border-radius:50%;animation:h2rise var(--d) ease-out forwards}
@keyframes h2rise{0%{opacity:0.7;transform:translateY(0)}100%{opacity:0;transform:translateY(-80px)}}
.flame-na{position:absolute;width:30px;height:40px;background:radial-gradient(ellipse at bottom,#ffcc00,#ff6600,transparent);border-radius:50%;opacity:0;animation:naflame 0.3s infinite alternate;z-index:6}
@keyframes naflame{0%{transform:scaleY(1)}100%{transform:scaleY(1.2)}}
button{padding:10px 24px;background:linear-gradient(135deg,#ff4444,#ff8800);color:#fff;border:none;border-radius:8px;font-weight:700;cursor:pointer;font-size:0.9rem;margin:8px}
.safety{background:#2a1010;border:1px solid #4a2020;border-radius:8px;padding:10px 16px;max-width:500px;width:100%;font-size:0.8rem;color:#ff8888;margin:8px 0}
.safety strong{color:#ff6666}
.steps{background:#0a0a1a;border:1px solid #1a1a3a;border-radius:10px;padding:16px;max-width:500px;width:100%;margin:10px 0}
.steps h3{color:#ff8800;font-size:0.9rem;margin-bottom:8px}
.steps ol{padding-left:20px;font-size:0.82rem;color:#aaa;line-height:1.8}
</style></head><body>
<h1>⚡ Sodium in Water / Natrium in Wasser</h1>
<div class="equation">2 Na + 2 H₂O → 2 NaOH + H₂↑ (+ heat/fire!)</div>
<div class="lab" id="lab">
  <div class="flash" id="flash"></div>
  <div class="beaker"><div class="water-body" id="water"></div></div>
  <div class="na-piece" id="na"></div>
</div>
<div><button onclick="dropNa()">⚡ Drop Sodium! / Natrium fallen lassen!</button><button onclick="resetNa()">↺ Reset</button></div>
<div class="safety"><strong>⚠ DANGER / GEFAHR:</strong> Sodium reacts VIOLENTLY with water! Can cause fire/explosion. Never handle with bare hands. Use tiny pieces only! / Natrium reagiert HEFTIG mit Wasser! Kann Feuer/Explosion verursachen. Nie mit bloßen Händen anfassen!</div>
<div class="steps">
  <h3>Step-by-Step / Schritt für Schritt</h3>
  <ol>
    <li>Fill trough with water / Wanne mit Wasser füllen</li>
    <li>Cut tiny piece of Na (under oil) / Kleines Stück Na schneiden (unter Öl)</li>
    <li>Drop Na into water from safe distance / Na aus sicherem Abstand ins Wasser geben</li>
    <li>Na floats, skitters, produces H₂ gas / Na schwimmt, zischt, erzeugt H₂-Gas</li>
    <li>H₂ may ignite with yellow/orange flame! / H₂ kann sich mit gelb/oranger Flamme entzünden!</li>
    <li>Solution becomes strongly basic (NaOH) / Lösung wird stark basisch (NaOH)</li>
  </ol>
</div>
<script>
let reacting=false,intervals=[];
function dropNa(){
  if(reacting)return;reacting=true;
  const na=document.getElementById('na');
  na.classList.add('dropped');
  setTimeout(()=>{
    na.classList.add('reacting');
    // Bubbles
    intervals.push(setInterval(()=>{
      const b=document.createElement('div');b.className='h2-bubble';
      const s=3+Math.random()*5;b.style.setProperty('--s',s+'px');
      b.style.setProperty('--d',(0.8+Math.random())+'s');
      b.style.left=(125+Math.random()*60)+'px';b.style.bottom='90px';
      document.getElementById('lab').appendChild(b);
      setTimeout(()=>b.remove(),2000);
    },80));
    // Flash
    setTimeout(()=>{document.getElementById('flash').classList.add('active');setTimeout(()=>document.getElementById('flash').classList.remove('active'),200)},500);
    // Flame
    setTimeout(()=>{
      const f=document.createElement('div');f.className='flame-na';f.id='naflame';
      f.style.left=na.offsetLeft+'px';f.style.top='60px';f.style.opacity='1';
      document.getElementById('lab').appendChild(f);
    },800);
    // Water color change (NaOH)
    setTimeout(()=>{document.getElementById('water').style.background='linear-gradient(to bottom,rgba(100,140,220,0.4),rgba(80,120,200,0.6))'},1500);
    // End
    setTimeout(()=>{
      intervals.forEach(clearInterval);
      na.style.opacity='0';
      const fl=document.getElementById('naflame');if(fl)fl.style.opacity='0';
    },4000);
  },1000);
}
function resetNa(){
  reacting=false;intervals.forEach(clearInterval);intervals=[];
  const na=document.getElementById('na');
  na.classList.remove('dropped','reacting');na.style.opacity='1';
  document.getElementById('water').style.background='';
  document.querySelectorAll('.h2-bubble,.flame-na').forEach(e=>e.remove());
}
</script></body></html>"""
    },

    "elephant_toothpaste": {
        "keywords": ["elephant", "toothpaste", "elefant", "zahnpasta", "h2o2", "peroxide", "peroxid", "foam", "schaum", "katalysator", "catalyst"],
        "title_en": "Elephant Toothpaste",
        "title_de": "Elefantenzahnpasta",
        "html": """<!DOCTYPE html>
<html><head><meta charset="utf-8"><title>Elephant Toothpaste</title>
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{background:#0f0f1a;color:#e0e0e0;font-family:system-ui;display:flex;flex-direction:column;align-items:center;padding:20px;min-height:100vh}
h1{font-size:1.8rem;background:linear-gradient(135deg,#ff44aa,#ff8800);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:10px}
.equation{font-family:monospace;font-size:0.95rem;color:#00d4ff;background:#0a0a1a;padding:10px 20px;border-radius:8px;border:1px solid #1a1a3a;margin:10px 0;text-align:center}
.lab{position:relative;width:400px;height:400px;background:#080814;border-radius:12px;border:1px solid #1a1a3a;margin:16px 0;overflow:hidden}
.bottle{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);width:60px;height:120px;background:linear-gradient(to right,rgba(200,200,220,0.15),rgba(200,200,220,0.08));border:2px solid #556;border-radius:0 0 8px 8px}
.bottle-neck{position:absolute;bottom:140px;left:50%;transform:translateX(-50%);width:30px;height:40px;background:linear-gradient(to right,rgba(200,200,220,0.15),rgba(200,200,220,0.08));border:2px solid #556;border-radius:4px 4px 0 0}
.foam-col{position:absolute;bottom:175px;left:50%;transform:translateX(-50%);width:0;height:0;border-radius:20px 20px 0 0;transition:all 2s ease-out;z-index:3}
.foam-blob{position:absolute;border-radius:50%;opacity:0;animation:blobGrow 2s ease-out forwards}
@keyframes blobGrow{0%{opacity:0;transform:scale(0)}30%{opacity:0.9;transform:scale(1)}100%{opacity:0.7;transform:scale(1.2) translateY(var(--dy))}}
.steam{position:absolute;width:8px;height:8px;background:rgba(255,255,255,0.15);border-radius:50%;animation:steamUp 2s ease-out forwards}
@keyframes steamUp{0%{opacity:0.4;transform:translateY(0) scale(1)}100%{opacity:0;transform:translateY(-60px) scale(3)}}
.controls{display:flex;gap:10px;margin:10px 0;align-items:center}
button{padding:10px 24px;background:linear-gradient(135deg,#ff44aa,#ff8800);color:#fff;border:none;border-radius:8px;font-weight:700;cursor:pointer;font-size:0.9rem}
.color-picker{display:flex;gap:6px;align-items:center;font-size:0.8rem;color:#aaa}
.color-opt{width:20px;height:20px;border-radius:50%;cursor:pointer;border:2px solid transparent;transition:border-color 0.15s}
.color-opt.active{border-color:#fff}
.steps{background:#0a0a1a;border:1px solid #1a1a3a;border-radius:10px;padding:16px;max-width:500px;width:100%;margin:10px 0}
.steps h3{color:#ff44aa;font-size:0.9rem;margin-bottom:8px}
.steps ol{padding-left:20px;font-size:0.82rem;color:#aaa;line-height:1.8}
</style></head><body>
<h1>🧪 Elephant Toothpaste / Elefantenzahnpasta</h1>
<div class="equation">2 H₂O₂ →(KI catalyst)→ 2 H₂O + O₂↑ (+ soap = FOAM!)</div>
<div class="lab" id="lab">
  <div class="bottle"></div>
  <div class="bottle-neck"></div>
  <div class="foam-col" id="foamCol"></div>
</div>
<div class="controls">
  <button onclick="startFoam()">🧪 Add Catalyst! / Katalysator!</button>
  <button onclick="resetFoam()">↺ Reset</button>
  <div class="color-picker">
    Color:
    <div class="color-opt active" style="background:#ff44aa" onclick="setColor('#ff44aa',this)"></div>
    <div class="color-opt" style="background:#44aaff" onclick="setColor('#44aaff',this)"></div>
    <div class="color-opt" style="background:#44ff88" onclick="setColor('#44ff88',this)"></div>
    <div class="color-opt" style="background:#ffaa44" onclick="setColor('#ffaa44',this)"></div>
  </div>
</div>
<div class="steps">
  <h3>Step-by-Step / Schritt für Schritt</h3>
  <ol>
    <li>Pour 30% H₂O₂ into bottle / 30% H₂O₂ in Flasche</li>
    <li>Add dish soap + food coloring / Spülmittel + Lebensmittelfarbe</li>
    <li>Mix KI solution (catalyst) / KI-Lösung (Katalysator) mischen</li>
    <li>Pour KI into bottle quickly! / KI schnell in Flasche gießen!</li>
    <li>O₂ gas trapped in soap = massive foam eruption! / O₂ im Schaum = massive Schaumeruption!</li>
  </ol>
</div>
<script>
let foamColor='#ff44aa';
function setColor(c,el){foamColor=c;document.querySelectorAll('.color-opt').forEach(e=>e.classList.remove('active'));el.classList.add('active')}
function startFoam(){
  const lab=document.getElementById('lab'),col=document.getElementById('foamCol');
  col.style.background=foamColor;col.style.width='40px';col.style.height='200px';col.style.opacity='0.8';
  setTimeout(()=>{col.style.width='60px';col.style.height='280px'},500);
  // Foam blobs
  for(let i=0;i<25;i++){
    setTimeout(()=>{
      const b=document.createElement('div');b.className='foam-blob';
      const s=15+Math.random()*30;
      b.style.width=s+'px';b.style.height=s+'px';
      b.style.background=foamColor;b.style.filter='brightness('+(0.8+Math.random()*0.4)+')';
      b.style.left=(170+Math.random()*60)+'px';
      b.style.bottom=(200+Math.random()*150)+'px';
      b.style.setProperty('--dy',(20+Math.random()*40)+'px');
      lab.appendChild(b);setTimeout(()=>b.remove(),4000);
    },i*150);
  }
  // Steam
  const sInt=setInterval(()=>{
    const s=document.createElement('div');s.className='steam';
    s.style.left=(180+Math.random()*40)+'px';s.style.bottom='350px';
    lab.appendChild(s);setTimeout(()=>s.remove(),2000);
  },150);
  setTimeout(()=>clearInterval(sInt),4000);
}
function resetFoam(){
  document.getElementById('foamCol').style='';
  document.querySelectorAll('.foam-blob,.steam').forEach(e=>e.remove());
}
</script></body></html>"""
    },
}


def generate_simulation(experiment: str) -> dict:
    """Match experiment description to a pre-built simulation."""
    query = experiment.lower().strip()

    # Find best matching simulation
    best_match = None
    best_score = 0

    for sim_id, sim in SIMULATIONS.items():
        score = 0
        for kw in sim["keywords"]:
            if kw.lower() in query:
                score += 1
        if score > best_score:
            best_score = score
            best_match = sim_id

    if best_match and best_score > 0:
        sim = SIMULATIONS[best_match]
        return {"html": sim["html"], "matched": best_match}

    # No match found - return a helpful message as HTML
    available = [f"• {s['title_en']} / {s['title_de']}" for s in SIMULATIONS.values()]
    return {
        "html": f"""<!DOCTYPE html>
<html><head><meta charset="utf-8"><style>
body{{background:#0f0f1a;color:#e0e0e0;font-family:system-ui;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100vh;padding:40px;text-align:center}}
h2{{color:#ff8844;margin-bottom:16px}}
p{{color:#888;max-width:500px;line-height:1.6;margin-bottom:20px}}
.list{{text-align:left;color:#aaa;font-size:0.9rem;line-height:2}}
.list strong{{color:#00d4ff}}
</style></head><body>
<h2>🔍 Experiment not found / Experiment nicht gefunden</h2>
<p>Try one of these available simulations / Probiere eine dieser Simulationen:</p>
<div class="list">{'<br>'.join(available)}</div>
</body></html>""",
        "matched": None,
    }


def get_available_simulations() -> list:
    """Return list of available simulations."""
    return [
        {"id": sid, "title_en": s["title_en"], "title_de": s["title_de"], "keywords": s["keywords"]}
        for sid, s in SIMULATIONS.items()
    ]
