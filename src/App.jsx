import { useRef, useState, useMemo, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Environment, MeshDistortMaterial, Sparkles, Stars } from '@react-three/drei'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowDown, ArrowUpRight, AudioLines, Command, Github, MousePointer2, Orbit, Sparkles as SparkleIcon, Volume2, VolumeX, X } from 'lucide-react'
import * as THREE from 'three'

function Core({ chaos }) {
  const group = useRef()
  const knot = useRef()
  useFrame((state, delta) => {
    if (!group.current) return
    group.current.rotation.y += delta * (0.12 + chaos * 0.5)
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, state.pointer.y * 0.28, 3, delta)
    group.current.rotation.z = THREE.MathUtils.damp(group.current.rotation.z, -state.pointer.x * 0.22, 3, delta)
    if (knot.current) knot.current.rotation.x += delta * (0.12 + chaos * 0.9)
  })
  return <group ref={group}>
    <Float speed={1.5 + chaos * 2} rotationIntensity={0.35} floatIntensity={0.7 + chaos}>
      <mesh ref={knot} scale={1.22}>
        <torusKnotGeometry args={[0.78, 0.22, 220, 32, 2, 5]} />
        <MeshDistortMaterial color="#d7ff55" roughness={0.13} metalness={0.78} distort={0.18 + chaos * 0.16} speed={2.2 + chaos * 3} />
      </mesh>
      <mesh scale={0.48}>
        <icosahedronGeometry args={[1, 5]} />
        <meshPhysicalMaterial color="#ff6b4a" metalness={0.9} roughness={0.16} clearcoat={1} />
      </mesh>
    </Float>
    <mesh scale={2.05}>
      <torusGeometry args={[1, 0.006, 8, 160]} />
      <meshBasicMaterial color="#d7ff55" transparent opacity={0.55} />
    </mesh>
    <mesh rotation={[1.1, 0.4, 0.2]} scale={2.35}>
      <torusGeometry args={[1, 0.004, 8, 160]} />
      <meshBasicMaterial color="#ff6b4a" transparent opacity={0.45} />
    </mesh>
  </group>
}

function Scene({ chaos }) {
  return <Canvas camera={{ position: [0, 0, 6.2], fov: 42 }} dpr={[1, 1.7]} gl={{ antialias: true, alpha: true }}>
    <ambientLight intensity={0.65} />
    <pointLight position={[4, 3, 4]} intensity={35} color="#d7ff55" />
    <pointLight position={[-4, -2, 3]} intensity={24} color="#ff6b4a" />
    <Suspense fallback={null}>
      <Core chaos={chaos} />
      <Sparkles count={110} scale={7} size={2.1} speed={0.25 + chaos} color="#d7ff55" />
      <Stars radius={32} depth={20} count={900} factor={2} saturation={0} fade speed={0.4} />
      <Environment preset="city" />
    </Suspense>
  </Canvas>
}

const experiments = [
  { n: '01', title: 'THE CHAOS ENGINE', tag: 'INTERACTIVE / 3D', desc: 'A tiny universe that refuses to sit still.', color: 'lime', icon: Orbit },
  { n: '02', title: 'CTRL + FEEL', tag: 'A LITTLE EXPERIMENT', desc: 'Press things. Move things. See what happens.', color: 'orange', icon: Command },
  { n: '03', title: 'BEAUTIFUL NONSENSE', tag: 'IN PROGRESS', desc: 'Not everything needs a reason to exist.', color: 'blue', icon: SparkleIcon },
]

export default function App() {
  const [chaos, setChaos] = useState(0.25)
  const [sound, setSound] = useState(false)
  const [active, setActive] = useState(null)
  const [easter, setEaster] = useState(false)
  const [count, setCount] = useState(0)
  const chaosLabel = chaos > 0.72 ? 'ABSOLUTELY UNHINGED' : chaos > 0.42 ? 'A LITTLE CHAOTIC' : 'MOSTLY HARMLESS'
  const year = new Date().getFullYear()

  return <main>
    <div className="grain" />
    <header className="topbar">
      <a className="wordmark" href="#top"><span className="mark">✳</span> TANISHA<span className="muted">.DUMB</span></a>
      <div className="top-center"><span className="live-dot" /> AN EXPERIMENT IN BEING</div>
      <div className="top-actions">
        <button className="sound-btn" onClick={() => setSound(!sound)} aria-label="Toggle sound"><span className="sound-bars"><i/><i/><i/><i/></span>{sound ? <Volume2 size={14}/> : <VolumeX size={14}/>} <span>{sound ? 'SOUND ON' : 'SOUND OFF'}</span></button>
        <a className="github-link" href="https://github.com/AmolSingh1020/tanishadumb" target="_blank" rel="noreferrer"><Github size={15}/><span>SOURCE</span><ArrowUpRight size={13}/></a>
      </div>
    </header>

    <section className="hero" id="top">
      <div className="hero-copy">
        <motion.div className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .2 }}><span className="eyebrow-line"/> INTERNET, BUT MAKE IT WEIRD <span className="eyebrow-index">[ 001 — ∞ ]</span></motion.div>
        <motion.h1 initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, ease: [.2,.8,.2,1] }}>A LITTLE<br/>BIT <span className="outline">DUMB.</span><br/><span className="accent">A LOT</span> ALIVE<span className="period">.</span></motion.h1>
        <motion.p className="hero-description" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .6 }}>A corner of the internet with absolutely no intention of behaving. Made of pixels, questionable decisions & a suspicious amount of curiosity.</motion.p>
        <motion.div className="hero-cta" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .8 }}>
          <a className="pill-button" href="#playground">ENTER THE NONSENSE <ArrowDown size={15}/></a>
          <span className="tiny-note">NO TUTORIAL. JUST VIBES.</span>
        </motion.div>
      </div>
      <div className="visual-stage">
        <div className="stage-grid"/>
        <div className="stage-label label-top"><span>FIG. 001</span><span>OBJECT / 3D</span></div>
        <div className="scene-wrap"><Scene chaos={chaos}/></div>
        <div className="orbit-label"><span className="orbit-dot"/> LIVE OBJECT <span className="orbit-divider"/> DRAG YOUR CURSOR</div>
        <div className="stage-coordinate">19° 04' N<br/>72° 52' E</div>
        <div className="stage-caption">NOTHING IS<br/>UNDER CONTROL<span>↗</span></div>
        <div className="crosshair crosshair-a">+</div><div className="crosshair crosshair-b">+</div>
      </div>
      <div className="hero-foot"><span>SCROLL TO EXPLORE <ArrowDown size={12}/></span><span>DESIGNED TO BE FELT, NOT UNDERSTOOD.</span><span>01 / 03</span></div>
    </section>

    <section className="playground" id="playground">
      <div className="section-heading"><div><span className="section-kicker">[ THE PLAYGROUND ]</span><h2>YOU'RE IN<br/>THE <em>DRIVER'S</em> SEAT.</h2></div><p>Go on. Touch the thing.<br/>We made it touchable.</p></div>
      <div className="control-panel">
        <div className="panel-top"><span><span className="live-dot"/> OBJECT CONTROL</span><span>SYS. 001 / MANUAL OVERRIDE</span></div>
        <div className="control-main">
          <div className="control-info"><span className="control-label">CHAOS LEVEL</span><div className="chaos-number">{Math.round(chaos * 100)}<small>%</small></div><div className="chaos-status">{chaosLabel}</div><p>Adjust the universe's general level of nonsense. We won't judge.</p></div>
          <div className="slider-area"><div className="slider-labels"><span>ZEN MODE</span><span>FULL SEND</span></div><input aria-label="Chaos level" type="range" min="0" max="100" value={Math.round(chaos*100)} onChange={e => setChaos(Number(e.target.value)/100)} style={{'--progress': (chaos*100)+'%'}}/><div className="slider-ticks"><span>0</span><span>25</span><span>50</span><span>75</span><span>100</span></div><div className="slider-hint"><MousePointer2 size={14}/> MOVE THE SLIDER. WATCH THE OBJECT.</div></div>
          <button className="random-button" onClick={() => setChaos(Math.random())}><SparkleIcon size={18}/><span>RANDOMISE<br/>THE UNIVERSE</span><ArrowUpRight size={16}/></button>
        </div>
        <div className="panel-bottom"><span>● RENDERING IN REAL TIME</span><span>THREE.JS / REACT THREE FIBER</span><span>FPS: FEELING GOOD</span></div>
      </div>
    </section>

    <section className="experiments">
      <div className="experiments-head"><span className="section-kicker">[ THINGS THAT EXIST ]</span><span className="tiny-note">A COLLECTION OF QUESTIONABLE IDEAS</span></div>
      <div className="experiment-list">{experiments.map((item, i) => <motion.button key={item.n} className={'experiment-row '+item.color} onClick={() => setActive(item)} whileHover={{ x: 8 }} transition={{ type: 'spring', stiffness: 260, damping: 20 }}><span className="exp-num">{item.n}</span><span className="exp-icon"><item.icon size={22}/></span><span className="exp-title-wrap"><strong>{item.title}</strong><small>{item.tag}</small></span><span className="exp-desc">{item.desc}</span><span className="exp-arrow"><ArrowUpRight size={20}/></span></motion.button>)}</div>
      <div className="experiments-foot"><span>MORE NONSENSE LOADING...</span><span>3 EXPERIMENTS / 1 BRAIN CELL</span></div>
    </section>

    <section className="easter-section">
      <div className="easter-copy"><span className="section-kicker">[ A VERY IMPORTANT QUESTION ]</span><h2>HOW MANY<br/>TIMES CAN YOU<br/><em>PRESS THIS?</em></h2><p>There is no prize. There is no purpose. There is only the button.</p></div>
      <div className="button-zone"><div className="button-orbit orbit-one"/><div className="button-orbit orbit-two"/><motion.button className="big-button" whileTap={{ scale: .88, rotate: count % 2 ? -8 : 8 }} onClick={() => {setCount(c=>c+1);setEaster(true)}}><span>DO NOT<br/>PRESS</span><span className="button-star">✳</span></motion.button><AnimatePresence>{easter && <motion.div key={count} className="press-feedback" initial={{ opacity: 0, y: 12, scale: .7 }} animate={{ opacity: 1, y: -22, scale: 1 }} exit={{ opacity: 0, y: -40 }} transition={{ duration: .5 }}>{['I TOLD YOU.','NICE ONE.', 'AGAIN?!', 'YOU ABSOLUTE MENACE.', 'THE BUTTON FEELS THINGS.'][Math.min(count-1,4)]}</motion.div>}</AnimatePresence><div className="press-count">PRESSED <strong>{count}</strong> TIMES</div></div>
    </section>

    <footer><a className="wordmark" href="#top"><span className="mark">✳</span> TANISHA<span className="muted">.DUMB</span></a><span className="footer-note">MADE WITH CURIOSITY & QUESTIONABLE JUDGEMENT.</span><span className="footer-year">© {year} — ALL NONSENSE RESERVED.</span><a className="back-top" href="#top">BACK TO TOP ↑</a></footer>

    <AnimatePresence>{active && <motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={() => setActive(null)}><motion.div className="modal" initial={{y:30,scale:.96}} animate={{y:0,scale:1}} exit={{y:20,scale:.97}} onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setActive(null)}><X size={18}/></button><span className="section-kicker">EXPERIMENT {active.n} / CLASSIFIED</span><div className="modal-icon"><active.icon size={30}/></div><h3>{active.title}</h3><p>{active.desc} This little corner is still evolving. Stay curious, stay a little weird.</p><span className="modal-status"><span className="live-dot"/> {active.tag}</span></motion.div></motion.div>}</AnimatePresence>
  </main>
}
