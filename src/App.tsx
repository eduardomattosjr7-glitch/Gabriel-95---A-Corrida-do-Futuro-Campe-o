/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef, ReactNode } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  Timer, 
  TrendingUp, 
  Flag, 
  Settings, 
  Zap, 
  LayoutDashboard, 
  Crosshair, 
  Sun,
  Moon,
  Volume2,
  VolumeX,
  Car
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { AppTabs, RaceMode } from './types';
import { NARRATIVE_CONTENT, IMAGES, COLORS } from './constants';
import RaceGame from './components/RaceGame';

function Paddock() {
  const pitImages = [
    "https://images.unsplash.com/photo-1596727147705-61a532a659bd?auto=format&fit=crop&q=80&w=800", // Racing Detail
    "https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&q=80&w=800", // Formula steering
    "https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&q=80&w=800", // Pit garage
    "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=800", // High speed action
    "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800", // Sports car detail
    "https://images.unsplash.com/photo-1514316454349-750a7fd3da3a?auto=format&fit=crop&q=80&w=800"  // Wheel/Tire
  ];

  const technicalData = [
    { label: "COEFICIENTE AERODINÂMICO", value: "0.29 cd" },
    { label: "DISTRIBUIÇÃO DE PESO", value: "48 / 52" },
    { label: "PRESSÃO NOS PNEUS", value: "32.4 PSI" },
    { label: "MISTURA DE COMBUSTÍVEL", value: "RICH E85" }
  ];

  return (
    <div className="py-32 px-6 max-w-7xl mx-auto min-h-screen">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="hud-element rounded-[2rem] p-8 md:p-16 border border-white/10 bg-black/60 shadow-[0_0_50px_rgba(0,0,0,0.8)]"
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div>
            <span className="race-label text-secondary tracking-[1em] mb-4 block">DIAGNÓSTICO TÉCNICO</span>
            <h2 className="font-be-vietnam text-5xl md:text-8xl font-black italic text-white uppercase leading-none">Paddock 95</h2>
          </div>
          <div className="grid grid-cols-2 gap-4 w-full md:w-auto">
            {technicalData.map((data, idx) => (
              <div key={idx} className="p-4 bg-white/5 rounded-xl border border-white/10 text-right">
                <p className="race-label text-[8px] opacity-50 mb-1">{data.label}</p>
                <p className="font-be-vietnam text-lg text-secondary">{data.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pitImages.map((src, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10, scale: 1.02, rotate: i % 2 === 0 ? 1 : -1 }}
              className="group relative aspect-video md:aspect-square rounded-3xl bg-charcoal border border-white/10 overflow-hidden"
            >
              <img 
                src={src} 
                alt="Pit Crew"
                className="w-full h-full object-cover opacity-40 group-hover:opacity-100 transition-all duration-700 grayscale group-hover:grayscale-0 scale-110 group-hover:scale-100"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-6 flex flex-col justify-end">
                <p className="race-label text-xs text-primary mb-1">SCAN COMPLETO</p>
                <p className="font-be-vietnam font-black italic text-white text-lg">SUBSISTEMA {i + 1}</p>
              </div>
              <div className="absolute top-4 left-4 flex gap-1">
                 <div className="w-1 h-1 rounded-full bg-primary animate-ping" />
                 <span className="race-label text-[8px] opacity-40 uppercase">Monitoring</span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 p-8 rounded-3xl bg-primary/5 border border-primary/20 flex flex-col md:flex-row items-center gap-8">
           <div className="flex-1">
              <h4 className="font-be-vietnam font-black italic text-2xl text-white mb-2 uppercase">Aerodinâmica de Vanguarda</h4>
              <p className="font-lexend text-white/50">Fluxo de ar otimizado para curvas de alta velocidade e redução de arrasto em retas. Otimização de downforce em tempo real através dos novos flaps ativos de titânio.</p>
           </div>
           <div className="w-full md:w-64 h-32 bg-white/5 rounded-2xl border border-white/10 relative overflow-hidden">
              <motion.div 
                animate={{ x: [-100, 300] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="absolute top-1/2 -translate-y-1/2 w-32 h-px bg-primary shadow-[0_0_10px_#E8001C]"
              />
              <motion.div 
                animate={{ x: [-200, 200] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear", delay: 0.5 }}
                className="absolute top-1/4 -translate-y-1/2 w-48 h-px bg-secondary opacity-30"
              />
           </div>
        </div>
      </motion.div>
    </div>
  );
}

function Stats() {
  const achievements = [
    { title: "ROOKIE DO ANO", year: "2019", icon: <Trophy />, desc: "Estreia histórica na Copa Pistão com manobras nunca antes vistas em circuitos tradicionais." },
    { title: "VELOCIDADE PURA", year: "2021", icon: <TrendingUp />, desc: "Recorde de pista em Radiator Springs, atingindo velocidades subsônicas no deserto." },
    { title: "TRICAMPEÃO", year: "2024", icon: <Zap />, desc: "Domínio absoluto do circuito mundial, vencendo 12 corridas consecutivas na temporada." },
    { title: "ESPÍRITO DE EQUIPE", year: "2025", icon: <Car />, desc: "Liderança exemplar nos boxes e mentoria para a nova geração de pilotos de alta performance." },
  ];

  const carStats = [
    { name: "McQueen #95", topSpeed: 95, accel: 92, handling: 98, color: "#E8001C" },
    { name: "Jackson #20", topSpeed: 98, accel: 96, handling: 92, color: "#1A1A1A" },
    { name: "Chick #51", topSpeed: 92, accel: 88, handling: 85, color: "#22c55e" },
    { name: "The King #43", topSpeed: 90, accel: 85, handling: 94, color: "#0ea5e9" },
  ];

  return (
    <div className="py-32 px-6 max-w-6xl mx-auto min-h-screen">
      <div className="text-center mb-20">
        <span className="race-label text-primary tracking-[1em]">HALL DA FAMA</span>
        <h2 className="font-be-vietnam text-6xl md:text-8xl font-black italic text-white uppercase mt-4">Conquistas</h2>
      </div>

      {/* Car Comparison Section */}
      <section className="mb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {carStats.map(car => (
            <div key={car.name} className="hud-element p-6 rounded-2xl border border-white/10 bg-black/40">
              <h4 className="font-be-vietnam font-black italic text-xl mb-6 flex items-center gap-2" style={{ color: car.color }}>
                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: car.color }} />
                {car.name}
              </h4>
              <div className="space-y-4">
                {[
                  { label: "VELOCIDADE MÁXIMA", value: car.topSpeed },
                  { label: "ACELERAÇÃO", value: car.accel },
                  { label: "DIRIGIBILIDADE", value: car.handling }
                ].map(stat => (
                  <div key={stat.label}>
                    <div className="flex justify-between text-[10px] race-label opacity-50 mb-1">
                      <span>{stat.label}</span>
                      <span>{stat.value}%</span>
                    </div>
                    <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${stat.value}%` }}
                        className="h-full"
                        style={{ backgroundColor: car.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="grid md:grid-cols-2 gap-8">
        {achievements.map((a, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="hud-element p-8 rounded-3xl border border-white/10 bg-white/5 relative group"
          >
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-30 transition-opacity">
               {a.icon}
            </div>
            <p className="font-space-grotesk text-primary font-bold text-sm tracking-widest mb-2">{a.year}</p>
            <h3 className="font-be-vietnam text-3xl font-black italic text-white mb-4 uppercase">{a.title}</h3>
            <p className="font-lexend text-white/50 leading-relaxed">{a.desc}</p>
            
            <div className="mt-8 pt-8 border-t border-white/5 flex items-center justify-between">
               <span className="race-label text-[10px] opacity-40 uppercase">Selo de Autenticidade</span>
               <div className="w-12 h-12 rounded-full border border-primary/50 flex items-center justify-center text-primary rotate-12">
                  <span className="font-be-vietnam font-black italic text-[10px]">P95</span>
               </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTabs>(AppTabs.HUD);
  const [mode, setMode] = useState<RaceMode>(RaceMode.DARK_MCQUEEN);
  const [isMuted, setIsMuted] = useState(false);
  const [speed, setSpeed] = useState(0);
  const [boostActive, setBoostActive] = useState(false);
  const [showScoreboard, setShowScoreboard] = useState(false);
  const [introStep, setIntroStep] = useState(0);
  const [isRaceHUDVisible, setIsRaceHUDVisible] = useState(false);
  const [isFinaleTriggered, setIsFinaleTriggered] = useState(false);
  const [isClimaxActive, setIsClimaxActive] = useState(false);
  const [hasSeenClimax, setHasSeenClimax] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const audioCtx = useRef<AudioContext | null>(null);
  const oscNode = useRef<OscillatorNode | null>(null);
  const gainNode = useRef<GainNode | null>(null);

  const { scrollYProgress } = useScroll({
    offset: ["start start", "end end"]
  });

  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1.1, 1.3]);

  // Audio Synthesis
  const initAudio = () => {
    if (!audioCtx.current) {
      audioCtx.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      gainNode.current = audioCtx.current.createGain();
      gainNode.current.connect(audioCtx.current.destination);
      gainNode.current.gain.value = 0;
    }
  };

  const playHeartbeat = () => {
    if (isMuted || !audioCtx.current) return;
    const now = audioCtx.current.currentTime;
    const playThump = (time: number) => {
      const osc = audioCtx.current!.createOscillator();
      const g = audioCtx.current!.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(60, time);
      osc.frequency.exponentialRampToValueAtTime(30, time + 0.1);
      g.gain.setValueAtTime(0.2, time);
      g.gain.exponentialRampToValueAtTime(0.01, time + 0.2);
      osc.connect(g);
      g.connect(audioCtx.current!.destination);
      osc.start(time);
      osc.stop(time + 0.2);
    };
    playThump(now);
    playThump(now + 0.15);
  };

  const playClimaxSound = () => {
    if (isMuted || !audioCtx.current) return;
    initAudio();
    const now = audioCtx.current.currentTime;
    // Engine Rev
    const osc = audioCtx.current.createOscillator();
    const g = audioCtx.current.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(40, now);
    osc.frequency.exponentialRampToValueAtTime(400, now + 1);
    g.gain.setValueAtTime(0.01, now);
    g.gain.linearRampToValueAtTime(0.2, now + 1);
    osc.connect(g);
    g.connect(audioCtx.current.destination);
    osc.start(now);
    osc.stop(now + 1.2);
    // Explosion sound
    setTimeout(() => {
        const whiteNoise = audioCtx.current!.createBufferSource();
        const bufferSize = audioCtx.current!.sampleRate * 2;
        const buffer = audioCtx.current!.createBuffer(1, bufferSize, audioCtx.current!.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
        whiteNoise.buffer = buffer;
        const noiseGain = audioCtx.current!.createGain();
        noiseGain.gain.setValueAtTime(0.3, audioCtx.current!.currentTime);
        noiseGain.gain.exponentialRampToValueAtTime(0.01, audioCtx.current!.currentTime + 1.5);
        whiteNoise.connect(noiseGain);
        noiseGain.connect(audioCtx.current!.destination);
        whiteNoise.start();
    }, 1000);
  };

  const playEngineTone = (freq: number, volume: number = 0.05, type: OscillatorType = 'sawtooth') => {
    if (isMuted || !audioCtx.current || !gainNode.current) return;
    if (oscNode.current) { try { oscNode.current.stop(); } catch(e) {} }
    
    oscNode.current = audioCtx.current.createOscillator();
    oscNode.current.type = type;
    oscNode.current.frequency.setValueAtTime(freq, audioCtx.current.currentTime);
    oscNode.current.connect(gainNode.current);
    oscNode.current.start();
    gainNode.current.gain.setTargetAtTime(volume * (boostActive ? 1.5 : 1), audioCtx.current.currentTime, 0.1);
  };

  const playTurboSound = () => {
    if (isMuted || !audioCtx.current) return;
    const now = audioCtx.current.currentTime;
    // High pitched whistle
    const turboOsc = audioCtx.current.createOscillator();
    const turboGain = audioCtx.current.createGain();
    turboOsc.type = 'sine';
    turboOsc.frequency.setValueAtTime(800, now);
    turboOsc.frequency.exponentialRampToValueAtTime(3000, now + 1);
    turboOsc.frequency.exponentialRampToValueAtTime(1500, now + 3);
    
    turboGain.gain.setValueAtTime(0, now);
    turboGain.gain.linearRampToValueAtTime(0.05, now + 0.5);
    turboGain.gain.exponentialRampToValueAtTime(0.001, now + 3);
    
    turboOsc.connect(turboGain);
    turboGain.connect(audioCtx.current.destination);
    turboOsc.start(now);
    turboOsc.stop(now + 3);
  };

  const playCrowdNoise = () => {
    if (isMuted || !audioCtx.current) return;
    const bufferSize = audioCtx.current.sampleRate * 2;
    const buffer = audioCtx.current.createBuffer(1, bufferSize, audioCtx.current.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
    }
    const noise = audioCtx.current.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;
    const filter = audioCtx.current.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 1000;
    const noiseGain = audioCtx.current.createGain();
    noiseGain.gain.value = 0.05;
    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(audioCtx.current.destination);
    noise.start();
    setTimeout(() => {
        noiseGain.gain.setTargetAtTime(0, audioCtx.current.currentTime, 0.5);
        setTimeout(() => noise.stop(), 1000);
    }, 4000);
  };

  const playStadiumSound = () => {
    if (isMuted || !audioCtx.current) return;
    const now = audioCtx.current.currentTime;
    const osc = audioCtx.current.createOscillator();
    const g = audioCtx.current.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(800, now);
    osc.frequency.exponentialRampToValueAtTime(1200, now + 0.1);
    osc.frequency.exponentialRampToValueAtTime(800, now + 0.2);
    g.gain.setValueAtTime(0, now);
    g.gain.linearRampToValueAtTime(0.1, now + 0.05);
    g.gain.exponentialRampToValueAtTime(0.01, now + 0.5);
    osc.connect(g);
    g.connect(audioCtx.current.destination);
    osc.start();
    osc.stop(now + 0.5);
  };

  const stopEngineTone = () => {
    if (gainNode.current && audioCtx.current) {
      gainNode.current.gain.setTargetAtTime(0, audioCtx.current.currentTime, 0.2);
    }
  };

  // Effects
  useEffect(() => {
    const timers = [
      setTimeout(() => { setIntroStep(1); initAudio(); playEngineTone(40, 0.05, 'triangle'); }, 800),
      setTimeout(() => { setIntroStep(2); playEngineTone(80, 0.1, 'sawtooth'); }, 2500),
      setTimeout(() => { setIntroStep(3); stopEngineTone(); }, 4500),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setSpeed(prev => {
        const target = boostActive ? 400 : (isRaceHUDVisible ? 310 : 0);
        const delta = boostActive ? 25 : 2;
        if (Math.abs(prev - target) < delta) return target;
        return prev < target ? prev + delta : prev - delta;
      });
    }, 50);
    return () => clearInterval(interval);
  }, [boostActive, isRaceHUDVisible]);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      if (latest > 0.1 && latest < 0.9 && !boostActive) {
        initAudio();
        // Aggressive V12-like synthesis
        const baseFreq = 40 + latest * 250;
        playEngineTone(baseFreq, 0.03, 'sawtooth');
        // Add a second higher-pitched oscillator for "mechanical scream"
        if (audioCtx.current && latest > 0.5) {
            const harmonic = audioCtx.current.createOscillator();
            const hGain = audioCtx.current.createGain();
            harmonic.type = 'sawtooth';
            harmonic.frequency.setValueAtTime(baseFreq * 2.5, audioCtx.current.currentTime);
            hGain.gain.setValueAtTime(0.01, audioCtx.current.currentTime);
            harmonic.connect(hGain);
            hGain.connect(audioCtx.current.destination);
            harmonic.start();
            harmonic.stop(audioCtx.current.currentTime + 0.1);
        }
      } else if (latest <= 0.1 || latest >= 0.9) {
        stopEngineTone();
      }

      if (latest > 0.35) setIsRaceHUDVisible(true);
      else setIsRaceHUDVisible(false);

      if (latest > 0.6 && !showScoreboard) {
        setShowScoreboard(true);
        playStadiumSound();
      }

      // Climax Mechanism
      if (latest > 0.92 && !isClimaxActive && !hasSeenClimax) {
        setIsClimaxActive(true);
        setHasSeenClimax(true);
        playHeartbeat();
        setTimeout(() => {
           playClimaxSound();
           confetti({
              particleCount: 400,
              spread: 120,
              origin: { y: 0.5 },
              colors: [COLORS.RED, COLORS.GOLD, '#FFFFFF']
           });
        }, 1200);
      }

      if (latest < 0.8) {
        setHasSeenClimax(false);
      }

      if (latest > 0.82 && !isFinaleTriggered) {
        setIsFinaleTriggered(true);
        playCrowdNoise();
      }
    });
    return () => unsubscribe();
  }, [scrollYProgress, showScoreboard, isFinaleTriggered, isMuted, boostActive, isClimaxActive]);

  const handleBoost = () => {
    initAudio();
    setBoostActive(true);
    playTurboSound();
    
    setTimeout(() => {
      setBoostActive(false);
      stopEngineTone();
    }, 3000);

    const end = Date.now() + 3000;
    const colors = [COLORS.RED, COLORS.GOLD];

    (function frame() {
      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors
      });
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    }());
  };

  const bgClass = mode === RaceMode.LIGHT_MCQUEEN ? 'bg-white text-carbon-black' : 'bg-carbon-black text-white';

  return (
    <div ref={containerRef} className={`relative min-h-[500vh] ${bgClass} transition-colors duration-1000 carbon-pattern overflow-x-hidden`}>
      
      {/* Cinematic Intro */}
      <AnimatePresence>
        {introStep < 3 && (
          <motion.div 
            exit={{ opacity: 0, scale: 1.2, filter: 'blur(20px)' }}
            transition={{ duration: 1 }}
            className="fixed inset-0 z-[100] bg-carbon-black flex items-center justify-center p-6 text-center overflow-hidden"
          >
            {/* Fly-through background simulation */}
            <motion.div 
               initial={{ scale: 1 }}
               animate={{ scale: 1.5 }}
               transition={{ duration: 5, ease: "linear" }}
               className="absolute inset-0 opacity-30"
            >
                <img src={IMAGES.HERO} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-carbon-black/60" />
            </motion.div>

            <div className="relative z-10 space-y-8">
              <motion.p 
                initial={{ opacity: 0, y: 30 }}
                animate={introStep >= 1 ? { opacity: 1, y: 0 } : {}}
                className="race-label text-xl md:text-2xl tracking-[0.5em] text-white/80"
              >
                Há 7 anos...
              </motion.p>
              <motion.h2 
                initial={{ opacity: 0, scale: 0.5 }}
                animate={introStep >= 2 ? { opacity: 1, scale: 1 } : {}}
                className="font-be-vietnam text-6xl md:text-9xl font-black italic text-secondary uppercase drop-shadow-[0_0_50px_rgba(245,197,24,0.6)] glow-red leading-tight"
              >
                Um piloto<br/>nasceu.
              </motion.h2>
            </div>

            {/* Shake Effect Layer */}
            <motion.div 
              animate={introStep === 2 ? {
                x: [-1, 1, -2, 2, 0],
                y: [1, -1, 2, -2, 0],
                transition: { repeat: Infinity, duration: 0.05 }
              } : {}}
              className="absolute inset-0 pointer-events-none bg-primary/5"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="speed-lines" />
      <div className="cinematic-bg" />

      {/* Header */}
      <nav className={`fixed top-0 w-full z-50 border-b ${mode === RaceMode.LIGHT_MCQUEEN ? 'border-charcoal/10' : 'border-white/10'} bg-carbon-black/60 backdrop-blur-xl shadow-2xl`}>
        <div className="flex justify-between items-center px-4 md:px-8 py-3 w-full">
          <div className="flex flex-col">
            <span className="race-label text-[8px] mb-1">COMMAND CENTER 95</span>
            <div className="flex items-center gap-3">
              <button onClick={() => setMode(m => m === RaceMode.DARK_MCQUEEN ? RaceMode.LIGHT_MCQUEEN : RaceMode.DARK_MCQUEEN)} className="text-secondary hover:scale-110 transition-transform">
                {mode === RaceMode.LIGHT_MCQUEEN ? <Moon size={18} /> : <Sun size={18} />}
              </button>
              <button onClick={() => setIsMuted(!isMuted)} className="text-secondary hover:scale-110 transition-transform">
                {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
              </button>
            </div>
          </div>
          <h1 className={`font-be-vietnam text-xl md:text-3xl font-black italic tracking-tighter uppercase ${mode === RaceMode.LIGHT_MCQUEEN ? 'text-charcoal' : 'text-primary'}`}>
            GABRIEL 95
          </h1>
          <button className="text-white/40 hover:text-white transition-colors">
            <Settings size={18} />
          </button>
        </div>
      </nav>

      {/* Main Content Sections */}
      <AnimatePresence mode="wait">
        {activeTab === AppTabs.HUD && (
          <motion.div
            key="hud"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full"
          >
            {/* Floating Telemetry Desktop */}
    <div className={`fixed right-8 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-40 hidden lg:flex pointer-events-none ${boostActive ? 'scale-110' : ''} transition-transform duration-500`}>
      <TelemetryCard label="VELOCIDADE" value={`${speed} km/h`} color={boostActive ? COLORS.GOLD : COLORS.RED} pulse={speed > 100} />
      <TelemetryCard label="POSIÇÃO" value="01 / 20" color={COLORS.GOLD} />
      <TelemetryCard label="PILOTO" value="GABRIEL R." color="#FFFFFF" />
    </div>

    {/* Mobile Telemetry HUD */}
    <div className={`fixed top-12 left-0 right-0 z-40 lg:hidden flex justify-between px-4 py-3 bg-gradient-to-b from-black/90 to-transparent backdrop-blur-lg border-b border-white/5 transition-all duration-500 ${boostActive ? 'border-primary' : ''}`}>
      <div className="flex flex-col">
        <span className="race-label text-[7px] opacity-50 mb-0.5">SPEED</span>
        <span className={`font-be-vietnam text-xl font-black italic transition-colors leading-none ${boostActive ? 'text-secondary' : 'text-primary'}`}>{speed} <small className="text-[9px]">KM/H</small></span>
      </div>
      <div className="flex flex-col items-center">
        <span className="race-label text-[7px] opacity-50 mb-0.5">RANK</span>
        <span className="font-be-vietnam text-xl font-black italic text-secondary leading-none">#01</span>
      </div>
      <div className="flex flex-col items-end">
        <span className="race-label text-[7px] opacity-50 mb-0.5">PILOT</span>
        <span className="font-be-vietnam text-xl font-black italic text-white leading-none uppercase tracking-tighter">GABRIEL</span>
      </div>
    </div>

            {/* Climax Dramatic Sequence */}
            <AnimatePresence>
              {isClimaxActive && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/95 backdrop-blur-xl"
                >
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ 
                       scale: [0.5, 1.1, 1],
                       opacity: 1,
                       filter: ["brightness(1) blur(10px)", "brightness(5) blur(0px)", "brightness(1.5) blur(1.2)"]
                    }}
                    transition={{ delay: 1.2, duration: 1, ease: "easeOut" }}
                    className="relative text-center flex flex-col items-center max-w-[90vw]"
                  >
                    <div className="absolute inset-0 bg-primary blur-[180px] opacity-40 animate-pulse" />
                    <div className="relative group">
                       <img 
                         src="https://images.unsplash.com/photo-1718042456455-be69e6b4f653?q=80&w=2040&auto=format&fit=crop" 
                         alt="Champion"
                         className="w-[85vw] md:w-[30vw] aspect-[4/5] object-cover rounded-[2.5rem] border-4 border-primary shadow-[0_0_150px_rgba(232,0,28,0.7)] group-hover:scale-[1.02] transition-transform duration-700"
                       />
                       <div className="absolute -inset-4 border-2 border-primary/20 rounded-[3rem] animate-pulse pointer-events-none" />
                    </div>
                    
                    <motion.div
                      initial={{ y: 50, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 2 }}
                      className="mt-12 md:mt-16"
                    >
                      <h2 className="font-be-vietnam text-6xl sm:text-7xl md:text-9xl font-black italic text-primary uppercase tracking-tighter glow-red drop-shadow-2xl">CAMPEÃO</h2>
                      <div className="flex items-center justify-center gap-4 mt-4">
                         <div className="h-px w-12 bg-white/20" />
                         <p className="font-lexend text-base md:text-2xl text-white/50 tracking-[0.6em] uppercase">Copa Pistão 2026</p>
                         <div className="h-px w-12 bg-white/20" />
                      </div>
                    </motion.div>
                  </motion.div>

                  <div className="mt-12 flex flex-col sm:flex-row gap-4">
                    <motion.button
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 3 }}
                      onClick={() => {
                        setIsClimaxActive(false);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="px-10 py-5 bg-primary hover:bg-primary-dark border border-primary/50 rounded-2xl font-be-vietnam font-black italic text-white uppercase tracking-widest transition-all hover:scale-110 shadow-[0_0_40px_rgba(232,0,28,0.4)] flex items-center gap-3"
                    >
                      <Zap size={20} /> Reiniciar Carreira
                    </motion.button>
                    
                    <motion.button
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 3.2 }}
                      onClick={() => {
                        setIsClimaxActive(false);
                        // Just a small scroll back so it doesn't retrigger
                        window.scrollBy({ top: -500, behavior: 'smooth' });
                      }}
                      className="px-10 py-5 bg-white/5 hover:bg-white/10 border border-white/20 rounded-2xl font-be-vietnam font-black italic text-white/80 uppercase tracking-widest transition-all hover:scale-105"
                    >
                      Explorar Conquistas
                    </motion.button>
                  </div>

                  {/* Heartbeat Flash */}
                  <motion.div 
                    animate={{ opacity: [0, 0.3, 0] }}
                    transition={{ duration: 0.5, repeat: 2 }}
                    className="absolute inset-0 bg-primary pointer-events-none"
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Hero */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
              <motion.div 
                style={{ 
                  scale: heroScale,
                  filter: boostActive ? 'blur(1px) brightness(1.2)' : 'none'
                }}
                className="absolute inset-0 z-0"
              >
                <img src={IMAGES.HERO} alt="Track" className="w-full h-full object-cover opacity-40 scale-105" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-carbon-black via-transparent to-carbon-black" />
              </motion.div>
              
              <div className="relative z-10 text-center px-6">
                <motion.div initial={{ opacity: 0, scale: 1.5 }} whileInView={{ opacity: 1, scale: 1 }} className="big-number mb-6">95</motion.div>
                <motion.h2 className="font-be-vietnam text-4xl md:text-7xl font-black italic uppercase leading-none text-white tracking-tighter glow-red">
                  A Corrida<br/><span className="text-secondary">Do Futuro Campeão</span>
                </motion.h2>
              </div>
            </section>

            {/* Narrative Timeline */}
            <section className="relative py-32 px-6 max-w-6xl mx-auto">
              <div className="absolute left-[50%] top-32 bottom-32 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent hidden md:block" />
              
              <div className="space-y-32">
                {NARRATIVE_CONTENT.map((section, idx) => (
                  <div key={section.id} className={`grid md:grid-cols-2 gap-16 items-center ${idx % 2 === 0 ? '' : 'md:flex-row-reverse'}`}>
                    <motion.div 
                      initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      className={`hud-element rounded-3xl p-8 md:p-10 relative overflow-hidden backdrop-blur-xl ${idx % 2 === 0 ? 'text-right md:text-left' : 'text-left'}`}
                    >
                      {/* Connection Dot */}
                      <div className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-primary shadow-[0_0_15px_#E8001C] hidden md:block ${idx % 2 === 0 ? '-right-[50px]' : '-left-[50px]'}`} />
                      
                      <div className="race-label mb-2 opacity-50">TELEMETRIA: SETOR 0{idx + 1}</div>
                      <h3 className={`font-be-vietnam text-3xl md:text-5xl ${idx % 2 === 0 ? 'text-secondary' : 'text-primary'} mb-6 italic uppercase font-black leading-tight`}>{section.title}</h3>
                      <p className="font-lexend text-lg md:text-xl leading-relaxed mb-8 opacity-70">{section.description}</p>
                      
                      <div className={`flex items-center gap-4 border border-white/10 px-6 py-4 rounded-2xl bg-white/5 w-fit ${idx % 2 === 0 ? 'ml-auto md:ml-0' : ''}`}>
                        {idx % 2 === 0 ? <Timer className="text-secondary" /> : <TrendingUp className="text-primary" />}
                        <span className={`font-space-grotesk font-black text-xl tracking-widest ${idx % 2 === 0 ? 'text-secondary' : 'text-primary'}`}>{section.metricValue}</span>
                      </div>
                    </motion.div>

                    <motion.div 
                      initial={{ opacity: 0, scale: 0.8, rotate: idx % 2 === 0 ? 5 : -5 }}
                      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      className="rounded-3xl overflow-hidden border border-white/20 shadow-[0_30px_60px_rgba(0,0,0,0.5)] group"
                    >
                      <img 
                        src={section.image} 
                        alt={section.title} 
                        className="w-full aspect-[4/5] object-cover group-hover:scale-105 transition-transform duration-700" 
                        referrerPolicy="no-referrer" 
                      />
                    </motion.div>
                  </div>
                ))}
              </div>
            </section>

            {/* Scoreboard Interativo */}
            <section className="relative h-screen flex flex-col items-center justify-center p-6 bg-[radial-gradient(circle,rgba(232,0,28,0.1)_0%,transparent_70%)]">
              <AnimatePresence>
                {showScoreboard && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.5, y: 100 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    className="w-full max-w-3xl px-6 relative z-30"
                  >
                    {/* Background Flash */}
                    <motion.div 
                      initial={{ opacity: 1 }}
                      animate={{ opacity: 0 }}
                      transition={{ duration: 0.5 }}
                      className="absolute inset-0 bg-white rounded-3xl"
                    />
                    
                    <div className="hud-element rounded-3xl p-8 md:p-16 text-center shadow-[0_0_100px_rgba(232,0,28,0.3)] border-primary/30 bg-black/60 backdrop-blur-3xl overflow-hidden">
                      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />
                      <p className="race-label mb-10 text-primary tracking-[1em] text-[10px]">ULTIMATE LEADERBOARD</p>
                      
                      <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 mb-12">
                        <div className="relative">
                          <span className="big-number text-8xl md:text-[10rem] drop-shadow-[0_0_30px_rgba(255,255,255,0.2)]">01</span>
                          <motion.div 
                            animate={{ rotate: 360 }}
                            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                            className="absolute -inset-4 border border-dashed border-secondary/30 rounded-full"
                          />
                        </div>
                        
                        <div className="text-center md:text-left border-t md:border-t-0 md:border-l border-white/10 pt-8 md:pt-0 md:pl-16">
                          <motion.p 
                            initial={{ x: 20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            className="font-be-vietnam text-4xl md:text-7xl text-white uppercase italic font-black mb-2"
                          >
                            GABRIEL
                          </motion.p>
                          <p className="font-space-grotesk text-secondary text-sm font-bold tracking-[0.4em] uppercase">PISTON CUP CHAMPION</p>
                        </div>
                      </div>

                      <div className="w-full bg-white/5 h-2 rounded-full relative overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }} 
                          animate={{ width: "100%" }} 
                          transition={{ duration: 2, ease: "easeOut" }} 
                          className="absolute top-0 left-0 h-full bg-gradient-to-r from-racing-red to-primary shadow-[0_0_20px_#E8001C]" 
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </section>

            {/* Finale */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 z-0">
                <img src={IMAGES.FINALE} alt="Champion" className="w-full h-full object-cover opacity-20 scale-110" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-carbon-black via-transparent to-carbon-black" />
              </div>
              <div className="relative z-10 text-center px-6">
                <motion.div 
                  className={`gauge-container mx-auto mb-12 shadow-[0_0_60px_rgba(232,0,28,0.4)] border-primary ${boostActive ? 'animate-pulse scale-110' : ''}`}
                >
                  <div className="gauge-value flex flex-col items-center">
                    <span className="font-be-vietnam text-5xl font-black">{speed}</span>
                    <span className="race-label">KM/H</span>
                  </div>
                </motion.div>
                <motion.h2 initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} className="font-be-vietnam text-6xl md:text-9xl font-black italic uppercase leading-none tracking-tighter">
                  VOCÊ JÁ É<br/><span className="text-primary drop-shadow-[0_0_30px_rgba(232,0,28,0.8)] glow-red">UM CAMPEÃO.</span>
                </motion.h2>
                <p className="race-label text-white mt-10 opacity-50 tracking-[1.5em] text-xs">VAI GABRIEL, VAI GABRIEL!</p>
              </div>
            </section>
          </motion.div>
        )}

        {activeTab === AppTabs.PADDOCK && (
          <motion.div key="paddock" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <Paddock />
          </motion.div>
        )}

        {activeTab === AppTabs.STATS && (
          <motion.div key="stats" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <Stats />
          </motion.div>
        )}

        {activeTab === AppTabs.RACE && (
          <motion.div key="race" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="pt-24 px-6 max-w-4xl mx-auto min-h-screen mb-32">
            <RaceGame />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="speed-lines" />
      <div className="cinematic-bg" />

      {/* Controls */}
      <div className="fixed bottom-0 w-full z-50 p-6 md:p-8 flex flex-col items-center gap-6">
        {activeTab === AppTabs.HUD && (
          <motion.button 
            onClick={handleBoost}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            disabled={boostActive}
            className={`btn-boost-clip bg-gradient-to-r from-racing-red to-red-800 px-12 md:px-20 py-5 md:py-7 font-be-vietnam font-black italic uppercase text-lg md:text-2xl shadow-[0_10px_40px_rgba(232,0,28,0.4)] flex items-center gap-4 transition-all ${boostActive ? 'brightness-150 animate-pulse cursor-not-allowed' : 'hover:shadow-[0_15px_60px_rgba(232,0,28,0.7)]'}`}
          >
            <Zap size={24} fill="currentColor" stroke="none" />
            {boostActive ? 'TURBO MAX!!!' : 'ACELERAR 🚀'}
          </motion.button>
        )}
        
        <nav className="w-full max-w-md hud-element rounded-lg flex justify-around p-1.5 border-white/10 bg-black/60 shadow-2xl backdrop-blur-3xl">
          <NavIcon icon={<LayoutDashboard size={20} />} label="HUD" active={activeTab === AppTabs.HUD} onClick={() => setActiveTab(AppTabs.HUD)} />
          <NavIcon icon={<Crosshair size={20} />} label="PADDOCK" active={activeTab === AppTabs.PADDOCK} onClick={() => setActiveTab(AppTabs.PADDOCK)} />
          <NavIcon icon={<TrendingUp size={20} />} label="STATS" active={activeTab === AppTabs.STATS} onClick={() => setActiveTab(AppTabs.STATS)} />
          <NavIcon icon={<Flag size={20} />} label="RACE" active={activeTab === AppTabs.RACE} onClick={() => setActiveTab(AppTabs.RACE)} />
        </nav>
      </div>

      <AnimatePresence>
        {boostActive && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 pointer-events-none z-40 bg-primary/10 backdrop-blur-[2px]">
            <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_40%,rgba(232,0,28,0.2)_100%)] blur-2xl" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function TelemetryCard({ label, value, color, pulse = false }: { label: string, value: string, color: string, pulse?: boolean }) {
  return (
    <motion.div 
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="hud-element p-5 rounded-2xl border border-white/5 bg-black/40 backdrop-blur-3xl min-w-[180px] shadow-[0_4px_20px_rgba(0,0,0,0.4)] relative overflow-hidden group"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
      {pulse && (
        <motion.div 
          animate={{ opacity: [0.1, 0.3, 0.1] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="absolute inset-0 bg-primary/10"
        />
      )}
      <div className="relative z-10">
        <p className="race-label text-[9px] opacity-40 mb-1 group-hover:opacity-80 transition-opacity uppercase">{label}</p>
        <p className="font-be-vietnam text-3xl font-black italic leading-none" style={{ color }}>{value}</p>
      </div>
      <div className="absolute bottom-0 left-0 w-1 h-full" style={{ backgroundColor: color }} />
    </motion.div>
  );
}

function NavIcon({ icon, label, active = false, onClick }: { icon: ReactNode, label: string, active?: boolean, onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center gap-1.5 p-3 rounded transition-all flex-1 ${active ? 'text-secondary bg-white/10' : 'text-white/30 hover:text-white/60'}`}
    >
      {icon}
      <span className="font-space-grotesk text-[8px] font-bold tracking-[0.2em]">{label}</span>
    </button>
  );
}

