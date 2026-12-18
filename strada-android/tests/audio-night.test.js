import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {parseHTML} from 'linkedom'
import {LightRig} from '../src/light.js'
import {engineBank,MotorSynth} from '../src/engine.js'
import {AudioDirector} from '../src/audio.js'
import {setLocale,getLocale,tr} from '../src/i18n.js'
import {exchange} from '../server/index.js'
import {previewDatabase,randomKey,sha} from '../tools/drive-preview.mjs'
import {TextureLoader,Texture} from 'three'
import {Glance} from '../src/glance.js'
import {Renderer} from '../src/renderer.js'
import {WorkTimer,resolutionPlan} from '../src/driving-resolution.js'
import {outputExtent} from '../src/reconstruct.js'
import {profiles} from '../src/fidelity.js'
import {loadFunivia} from '../src/funivia.js'
import {loadVillages} from '../src/villages.js'

const {window,document}=parseHTML(await readFile(new URL('../index.html',import.meta.url),'utf8'))
const saved=new Map(), listeners=new Map()
const empty=()=>{}
class Pen{
  setTransform=empty;save=empty;restore=empty;clip=empty
  beginPath=empty;closePath=empty;arc=empty;moveTo=empty;lineTo=empty
  clearRect=empty;fillRect=empty;rotate=empty;translate=empty;scale=empty
  fill=empty;stroke=empty;setLineDash=empty;fillText=empty
  createLinearGradient=()=>({addColorStop:empty})
}
Object.assign(globalThis,{
  window,document,devicePixelRatio:1,location:{search:''},Path2D:Pen,matchMedia:()=>({matches:false}),
  localStorage:{setItem:(k,v)=>saved.set(k,v),getItem:k=>saved.get(k),removeItem:k=>saved.delete(k)},
  addEventListener:(type,fn)=>listeners.set(type,fn),requestAnimationFrame:()=>{}
})
window.HTMLElement.prototype.scrollIntoView=()=>{}
window.HTMLCanvasElement.prototype.getContext=()=>new Pen()
TextureLoader.prototype.loadAsync=async()=>new Texture()
globalThis.fetch=async p=>new Response(await readFile(new URL('../public/'+p,import.meta.url)))
const {Strada}=await import('../src/main.js')
const u=new LightRig({}).u
const villages=await loadVillages(u)
const funivia=await loadFunivia(u)
const by=id=>document.getElementById(id)
const q=sel=>document.querySelector(sel)
const key=(code,kind='keydown',repeat=false)=>listeners.get(kind)?.({code,repeat,preventDefault:empty})

function makeApp(){
  saved.clear()
  const a=new Strada()
  a.ready=true
  a.game={
    canvas:{clientWidth:1920,clientHeight:1200},rig:new LightRig({}),look:new Glance(),data:{},cockpit:{repair:empty},villages,funivia,
    resize:empty,crashes:{reset:empty,impact:empty},trails:{reset:empty},leaves:{reset:empty},
    nature:{density:1},draw:empty,refine:empty,
    setFidelity:Renderer.prototype.setFidelity,u:new LightRig({}).u,sunCache:{},
    landscape:{configure:empty},cubeTarget:{setSize:empty},
    async changeCar(id,tint){this.id=id;this.color=tint},
    car:{setPaint(tint){this.tint=tint},setDesign(order){this.order=[...order]}}
  }
  a.workTimer=new WorkTimer({getExtension:()=>null})
  a.hud.chart.attach(a.game)
  a.applyPrefs()
  a.hud.root.hidden=false
  a.menu.close()
  return a
}

function rms(buf){
  let sum=0
  for(let i=0;i<buf.length;i++)sum+=buf[i]*buf[i]
  return Math.sqrt(sum/buf.length)
}

test('LightRig renders dark finite night lighting and full 180s day/night cycle',()=>{
  const rig=new LightRig({})
  rig.style='night'
  rig.weather=0
  rig.update(1000,12)
  assert.equal(rig.u.dusk.value,1)
  assert.equal(rig.u.nightfall.value,1)
  assert.ok(rig.u.sun.value.y<0)
  assert.ok(rig.u.keyLight.value.z>rig.u.keyLight.value.x)
  assert.ok(rig.u.mist.value.length()<0.2)

  // Stormy night stays dark rather than jumping to bright daytime storm mist.
  rig.weather=2
  rig.update(2000,20)
  assert.equal(rig.u.nightfall.value,1)
  assert.ok(rig.u.mist.value.length()<0.2)
  for(const v of [rig.u.keyLight.value,rig.u.bounce.value,rig.u.mist.value,rig.u.sun.value]){
    assert.ok(Number.isFinite(v.x)&&Number.isFinite(v.y)&&Number.isFinite(v.z))
  }

  // Dynamic cycle passes smoothly through day, dusk, night, and back to day.
  rig.style='cycle'
  rig.weather=0
  let maxNight=0,minNight=1,sawSunset=false,sawDay=false
  for(let t=0;t<=200;t+=2){
    rig.update(5000,t)
    const n=rig.u.nightfall.value,d=rig.u.dusk.value
    assert.ok(n>=0&&n<=1&&d>=0&&d<=1)
    maxNight=Math.max(maxNight,n)
    minNight=Math.min(minNight,n)
    if(d>0.5&&n<0.2)sawSunset=true
    if(d<0.05&&n<0.05)sawDay=true
    for(const v of [rig.u.keyLight.value,rig.u.bounce.value,rig.u.mist.value,rig.u.sun.value]){
      assert.ok(Number.isFinite(v.x)&&Number.isFinite(v.y)&&Number.isFinite(v.z))
    }
  }
  assert.ok(minNight<0.01&&maxNight>0.99,'cycle must hit both full day and full night')
  assert.ok(sawSunset&&sawDay,'cycle must pass through sunset and daylight')
})

test('MotorSynth separates engine and SFX stems cleanly without mutual leakage',()=>{
  const rate=48000,bank=engineBank(rate)
  const makePacket=(rpm,speed,rain)=>{
    const p=new Float32Array(111)
    p[0]=rpm;p[5]=speed;p[9]=0.8;p[10]=1;p[19]=1;p[29]=0;p[37]=rain;p[44]=1
    return p
  }
  const runBuffer=(engine,sfx,packet)=>{
    const m=new MotorSynth(rate,bank)
    m.set({type:'levels',engine,sfx})
    m.set(packet)
    const L=new Float32Array(128),R=new Float32Array(128)
    const tail=new Float32Array(128*12)
    for(let b=0;b<24;b++){
      L.fill(0);R.fill(0)
      m.process(L,R)
      if(b>=12)tail.set(L,(b-12)*128)
    }
    return tail
  }

  // 1) Both off -> exact digital silence
  const allOff=runBuffer(0,0,makePacket(5200,35,0.95))
  assert.equal(rms(allOff),0,'engine=0 and sfx=0 must produce exact silence')

  // 2) engine=0, sfx=1 -> output is deterministic and unaffected by huge RPM jump (5200 vs 926)
  const sfxIdleRpm=runBuffer(0,1,makePacket(926,28,0.8))
  const sfxHighRpm=runBuffer(0,1,makePacket(5200,28,0.8))
  let diffSfx=0
  for(let i=0;i<sfxIdleRpm.length;i++)diffSfx=Math.max(diffSfx,Math.abs(sfxIdleRpm[i]-sfxHighRpm[i]))
  assert.ok(rms(sfxHighRpm)>0.005,'sfx stem must remain active in rain/road when engine=0')
  assert.equal(diffSfx,0,'engine RPM must not leak when engine volume is 0')

  // 3) engine=1, sfx=0 -> output is unaffected by road speed or heavy rain
  const engDryStill=runBuffer(1,0,makePacket(4800,0,0))
  const engWetFast=runBuffer(1,0,makePacket(4800,45,1))
  let diffEng=0
  for(let i=0;i<engDryStill.length;i++)diffEng=Math.max(diffEng,Math.abs(engDryStill[i]-engWetFast[i]))
  assert.ok(rms(engDryStill)>0.01,'engine stem must produce sound at high RPM when sfx=0')
  assert.equal(diffEng,0,'road noise and rain must not leak when sfx volume is 0')
})

test('AudioDirector manages engine, sfx, and music volumes independently',()=>{
  const param=v=>({value:v,setTargetAtTime(to){this.value=to},cancelScheduledValues(){},cancelAndHoldAtTime(){}})
  const gainNode=v=>({gain:param(v),connect(){},disconnect(){}})
  const filter=()=>({type:'',frequency:param(1000),Q:param(1),gain:param(0),connect(){}})
  const delay=()=>({delayTime:param(0),connect(){}})
  const panner=()=>({pan:param(0),connect(){}})
  const shaper=()=>({curve:null,connect(){}})
  const fakeAc={
    sampleRate:48000,currentTime:1,state:'running',destination:{},
    createGain:()=>gainNode(1),createBiquadFilter:filter,createDelay:delay,
    createStereoPanner:panner,createWaveShaper:shaper,createMediaElementSource:()=>({connect(){}}),
    createBuffer:(_ch,len)=>({getChannelData:()=>new Float32Array(len)}),
    createBufferSource:()=>({buffer:null,loop:false,playbackRate:param(1),connect(){},start(){},stop(){},onended:null}),
    resume:async()=>{}
  }
  const prefs={muted:false,engine:0.8,sfx:0.8,music:0.5,track:0}
  const posted=[]
  const dir=new AudioDirector(prefs)
  dir.initGraph(fakeAc)
  dir.simple={set(msg){posted.push(msg)},run(active){this.running=active}}
  dir.apply()

  assert.ok(Math.abs(dir.effects.gain.value-0.8)<1e-6)
  assert.ok(Math.abs(dir.score.gain.value-0.5*0.492)<1e-5)
  assert.equal(dir.motorActive,true)

  // Mute engine only -> motor stays active for SFX!
  prefs.engine=0
  dir.apply()
  assert.equal(dir.motorActive,true)
  assert.deepEqual(posted.at(-1),{type:'levels',engine:0,sfx:0.8})

  // Mute SFX too -> motor stops!
  prefs.sfx=0
  dir.apply()
  assert.equal(dir.motorActive,false)
  assert.equal(dir.effects.gain.value,0)

  // Re-enable SFX only with music=0 -> motor starts again and effects gain restores.
  prefs.sfx=0.6;prefs.music=0
  dir.apply()
  assert.equal(dir.motorActive,true)
  assert.equal(dir.score.gain.value,0)
  assert.ok(Math.abs(dir.effects.gain.value-0.6)<1e-6)
})

test('Settings audio sliders, view lighting/headlights, HUD button, KeyL, persistence, and Persian i18n work end-to-end',async()=>{
  const a=makeApp(),m=a.menu
  key('Escape')
  await m.act('settings')

  // Audio tab (tab-3): Engine, Music, Sound effects sliders
  await m.act('tab-3')
  assert.ok(q('[data-action="set-engine"]')&&q('[data-action="set-music"]')&&q('[data-action="set-sfx"]'))
  const beforeEngine=a.prefs.engine,beforeSfx=a.prefs.sfx,beforeMusic=a.prefs.music
  await m.act('set-engine',1)
  await m.act('set-sfx',-1)
  await m.act('set-music',1)
  assert.ok(Math.abs(a.prefs.engine-Math.min(1,beforeEngine+0.05))<1e-6)
  assert.ok(Math.abs(a.prefs.sfx-Math.max(0,beforeSfx-0.05))<1e-6)
  assert.ok(Math.abs(a.prefs.music-Math.min(1,beforeMusic+0.05))<1e-6)

  // View tab (tab-2): Lighting includes Night (3) and Day / Night (4), plus Headlights (0..2)
  await m.act('tab-2')
  a.prefs.sky=1
  await m.act('set-sky',1);assert.equal(a.prefs.sky,2);assert.equal(a.game.rig.style,'sunset')
  await m.act('set-sky',1);assert.equal(a.prefs.sky,3);assert.equal(a.game.rig.style,'night')
  await m.act('set-sky',1);assert.equal(a.prefs.sky,4);assert.equal(a.game.rig.style,'cycle')
  await m.act('set-headlights',1);assert.equal(a.prefs.headlights,1);assert.equal(a.game.headlightMode,1)
  await m.act('set-headlights',1);assert.equal(a.prefs.headlights,2);assert.equal(a.game.headlightMode,2)

  // Controls screen lists KeyL for headlights
  await m.act('back')
  await m.act('controls')
  assert.ok(m.root.textContent.includes('Headlights'))

  // Back in live drive: KeyL & HUD quick button toggle headlights & update .lit/.manualOff
  m.close()
  const btn=by('lights')
  assert.ok(btn&&!btn.hidden)
  a.prefs.headlights=0;a.applyPrefs()
  key('KeyL')
  assert.equal(a.prefs.headlights,1)
  a.hud.setLights(true)
  assert.ok(btn.classList.contains('lit')&&!btn.classList.contains('manualOff'))
  a.action('lights')
  assert.equal(a.prefs.headlights,2)
  a.hud.setLights(false)
  assert.ok(!btn.classList.contains('lit')&&btn.classList.contains('manualOff'))
  assert.equal(by('now').textContent,'Headlights   /   Off')

  // Persistence check
  const restored=new Strada()
  assert.equal(restored.prefs.sky,4)
  assert.equal(restored.prefs.headlights,2)
  assert.ok(Math.abs(restored.prefs.engine-a.prefs.engine)<1e-6)
  assert.ok(Math.abs(restored.prefs.sfx-a.prefs.sfx)<1e-6)

  // Persian translations for all new settings & labels
  const prev=getLocale()
  try{
    setLocale('fa')
    for(const keyStr of ['Engine','Sound effects','Night','Day / Night','Headlights','Auto','On','Off']){
      assert.notEqual(tr(keyStr),keyStr,keyStr+' must have Persian translation')
    }
  }finally{setLocale(prev)}
})

test('Private room setup accepts Night (3) and Day/Night (4) sky modes and rejects invalid sky (5)',async t=>{
  const {db,host,env}=previewDatabase()
  t.after(()=>db.close())
  const url='https://strada.example'
  const room=sha('night-room'),keyTok=randomKey()
  const send=setup=>exchange(new Request(url+'/api/drive',{
    method:'POST',
    headers:{'Content-Type':'application/json',Origin:url},
    body:JSON.stringify({room,seat:0,key:keyTok,host,op:'create',setup})
  }),env,1800000000000)

  assert.equal((await send({sector:0,sky:3,weather:0,car:0})).status,200)
  assert.equal((await send({sector:0,sky:4,weather:0,car:0})).status,200)
  assert.equal((await send({sector:0,sky:5,weather:0,car:0})).status,400)
})

test('Handheld resolutionPlan and outputExtent budget mobile pixels while sub-step visualState interpolates smoothly and wraps wheel angles',()=>{
  const desktopAuto=resolutionPlan(profiles[0],900,412,3,60,false)
  const mobileAuto=resolutionPlan(profiles[0],900,412,3,60,true)
  assert.ok(mobileAuto.initial<=0.95&&mobileAuto.initial>=mobileAuto.floor)
  assert.ok(mobileAuto.floor<desktopAuto.floor)
  const [ow,oh]=outputExtent(900,412,900,412,3,true,true)
  assert.ok(ow*oh<=965000&&ow/900<=1.451&&oh/412<=1.451)

  const a=makeApp(),s=a.state
  s.d=100;s.l=1.2;s.vel=25;s.time=4.0;s.rearWheel=Math.PI*2-0.1;s.frontWheel=Math.PI*2-0.1;s.rpm=4000
  a.snapVisual(s)
  s.d=100.4;s.l=1.4;s.vel=26;s.time=4.01;s.rearWheel=0.1;s.frontWheel=0.1;s.rpm=4200

  const mid=a.visualState(s,0.5)
  assert.ok(Math.abs(mid.d-100.2)<1e-6)
  assert.ok(Math.abs(mid.l-1.3)<1e-6)
  assert.ok(Math.abs(mid.vel-25.5)<1e-6)
  assert.ok(Math.abs(mid.rpm-4100)<1e-6)
  // Angle wrap across 2*PI should interpolate through 2*PI, not backward through PI
  assert.ok(Math.abs((mid.rearWheel%(Math.PI*2))-0)<0.05||Math.abs((mid.rearWheel%(Math.PI*2))-Math.PI*2)<0.05)
  assert.equal(mid.wheel,mid.rearWheel)
  assert.equal(mid.car,s.car)

  // Reuses single renderView instance across frames
  const mid2=a.visualState(s,0.75)
  assert.equal(mid,mid2)
  assert.ok(Math.abs(mid2.d-100.3)<1e-6)

  // Recover / large distance jump disables stale interpolation
  s.d=250
  assert.equal(a.visualState(s,0.5),s)
  s.d=100;a.snapVisual(s);s.d=100.2
  a.event('recover',{penalty:0})
  assert.equal(a.visualState(s,0.5),s)
})

