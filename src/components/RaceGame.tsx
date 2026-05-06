import { useState, useEffect, useRef, KeyboardEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RefreshCw, ChevronLeft, ChevronRight } from 'lucide-react';

const CARS = [
  { id: '95', name: 'McQueen', color: '#E8001C', number: '95' },
  { id: '20', name: 'Jackson', color: '#1A1A1A', number: '20' },
  { id: '51', name: 'Chick', color: '#22c55e', number: '51' },
  { id: '43', name: 'The King', color: '#0ea5e9', number: '43' },
];

export default function RaceGame() {
  const [gameState, setGameState] = useState<'selection' | 'racing' | 'finished'>('selection');
  const [selectedCar, setSelectedCar] = useState(CARS[0]);
  const [winner, setWinner] = useState<typeof CARS[0] | null>(null);
  const [laps, setLaps] = useState(0);
  const [carPositions, setCarPositions] = useState(
    CARS.map(car => ({ ...car, progress: 0, speed: 0, rank: 0 }))
  );
  
  const gameRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number>();
  const TOTAL_LAPS = 3;

  const startGame = () => {
    setGameState('racing');
    setLaps(0);
    setWinner(null);
    setCarPositions(CARS.map(car => ({ 
      ...car, 
      progress: 0, 
      speed: car.id === selectedCar.id ? 0 : 0.8 + Math.random() * 0.4,
      rank: 0 
    })));
  };

  useEffect(() => {
    if (gameState !== 'racing') return;

    const update = () => {
      setCarPositions(prev => {
        const next = prev.map(car => {
          let currentSpeed = car.speed;
          if (car.id === selectedCar.id) {
             currentSpeed = Math.min(currentSpeed + 0.02, 1.2);
          } else {
             // More dynamic AI behavior
             const baseSpeed = 0.85 + (parseInt(car.id) % 10) * 0.03; // id-based variation
             const noise = (Math.random() - 0.5) * 0.15; // Random variation
             
             // AI occasionally makes mistakes or pushes harder
             const drift = Math.sin(Date.now() / 1000 + parseInt(car.id)) * 0.1;
             
             currentSpeed = baseSpeed + noise + drift;
             // Ensure AI isn't consistently faster than player's standard max
             currentSpeed = Math.max(0.6, Math.min(currentSpeed, 1.15));
          }

          const newProgress = car.progress + currentSpeed;
          
          if (newProgress >= 100 * TOTAL_LAPS && !winner) {
            setWinner(car);
            setGameState('finished');
          }

          return { ...car, progress: newProgress, speed: currentSpeed };
        });

        // Calculate Laps for player
        const player = next.find(c => c.id === selectedCar.id);
        if (player) setLaps(Math.floor(player.progress / 100));

        return next;
      });

      requestRef.current = requestAnimationFrame(update);
    };

    requestRef.current = requestAnimationFrame(update);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [gameState, selectedCar, winner]);

  const handleAccelerate = () => {
    if (gameState !== 'racing') return;
    setCarPositions(prev => prev.map(c => 
      c.id === selectedCar.id ? { ...c, speed: Math.min(c.speed + 0.1, 2) } : c
    ));
  };

  return (
    <div 
      className="relative w-full h-[500px] bg-carbon-black rounded-[2rem] overflow-hidden shadow-2xl border border-white/10"
      onPointerDown={handleAccelerate}
      tabIndex={0}
      ref={gameRef}
    >
      <AnimatePresence mode="wait">
        {gameState === 'selection' && (
          <motion.div 
            key="selection"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex flex-col items-center justify-center p-8 bg-black/80 backdrop-blur-md"
          >
            <h2 className="font-be-vietnam text-4xl font-black italic text-white mb-12 uppercase">Grid de Largada</h2>
            <div className="flex flex-wrap justify-center gap-6 mb-12">
              {CARS.map(car => (
                <motion.button
                  key={car.id}
                  whileHover={{ scale: 1.1, y: -5 }}
                  onClick={() => setSelectedCar(car)}
                  className={`relative p-6 rounded-2xl border-2 transition-all ${selectedCar.id === car.id ? 'border-primary bg-primary/20 scale-110' : 'border-white/10 bg-white/5 opacity-40'}`}
                >
                  <div className="w-12 h-16 rounded mb-2 mx-auto" style={{ backgroundColor: car.color }} />
                  <p className="font-be-vietnam font-bold text-xs text-center">{car.name}</p>
                  <div className="absolute top-2 right-2 font-black italic text-primary text-sm">{car.number}</div>
                </motion.button>
              ))}
            </div>
            <button 
              onClick={startGame}
              className="bg-primary text-white font-be-vietnam font-black italic px-16 py-5 rounded-full uppercase tracking-tighter hover:brightness-125"
            >
              LARGADA!
            </button>
          </motion.div>
        )}

        {gameState === 'racing' && (
          <motion.div key="racing" className="absolute inset-0 bg-charcoal">
            {/* Speed HUD */}
            <div className="absolute top-8 left-8 z-20 space-y-2">
               <div className="hud-element px-6 py-3 rounded-xl border-primary/40">
                  <p className="race-label text-[10px] text-primary">VOLTA</p>
                  <p className="font-be-vietnam text-3xl font-black">{laps + 1} / {TOTAL_LAPS}</p>
               </div>
            </div>

            {/* Loop Track Visual */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[85%] h-[70%] border-[40px] border-black/60 rounded-[100px] relative shadow-[0_0_100px_rgba(0,0,0,0.5)]">
                {/* Track Surface Detail */}
                <div className="absolute -inset-1 border-2 border-dashed border-white/5 rounded-[100px]" />
                
                {/* Barriers */}
                <div className="absolute -inset-[42px] border-4 border-white/10 rounded-[110px]" />
                <div className="absolute inset-[38px] border-4 border-white/10 rounded-[60px]" />

                {/* Lane Markers */}
                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-10">
                   <div className="w-1 h-20 bg-white/10 rounded-full" />
                   <div className="w-1 h-20 bg-white/10 rounded-full" />
                </div>
                
                {carPositions.map((car, idx) => {
                  const angle = (car.progress % 100) * 3.6;
                  const radiusX = 40 + (idx * 5.5); // Lanes better defined
                  const radiusY = 32 + (idx * 4.5);
                  
                  return (
                    <motion.div
                      key={car.id}
                      className="absolute w-8 h-12 rounded-sm shadow-[0_0_20px_rgba(0,0,0,0.8)] flex items-center justify-center group"
                      style={{
                        backgroundColor: car.color,
                        left: `${50 + radiusX * Math.cos((angle - 90) * (Math.PI / 180))}%`,
                        top: `${50 + radiusY * Math.sin((angle - 90) * (Math.PI / 180))}%`,
                        transform: `translate(-50%, -50%) rotate(${angle}deg)`,
                      }}
                    >
                      {/* Car visual polish */}
                      <div className="absolute -top-1 inset-x-1 h-1 bg-white/20 rounded-full" />
                      <div className="absolute bottom-1 inset-x-1 h-1 bg-black/40 rounded-full" />
                      
                      {/* Speed Effects */}
                      {car.id === selectedCar.id && (
                        <>
                          {/* Smoke Effect when accelerating */}
                          <motion.div 
                            animate={{ 
                              opacity: car.speed > 1 ? [0, 0.4, 0] : 0,
                              scale: [1, 1.5, 2],
                              y: [0, 10, 20]
                            }}
                            transition={{ duration: 0.5, repeat: Infinity }}
                            className="absolute -bottom-2 w-full h-8 blur-md rounded-full pointer-events-none"
                            style={{ backgroundColor: car.color, opacity: 0 }}
                          />
                          {/* Contrail / Light Trail */}
                          <motion.div 
                            style={{ 
                              height: car.speed * 80,
                              backgroundColor: car.color,
                              opacity: car.speed * 0.3
                            }}
                            className="absolute -bottom-[100%] w-px -translate-x-1/2 blur-[2px] pointer-events-none -z-10"
                          />
                          <motion.div 
                            style={{ 
                              height: car.speed * 60,
                              backgroundColor: '#FFFFFF',
                              opacity: car.speed * 0.2
                            }}
                            className="absolute -bottom-[80%] w-0.5 -translate-x-1/2 blur-[1px] pointer-events-none -z-10"
                          />
                        </>
                      )}
                      
                      <span className="text-[10px] font-black text-white/50 select-none">{car.number}</span>
                    </motion.div>
                  );
                })}
              </div>
            </div>
            
            <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_50%,rgba(0,0,0,0.4)_100%)] pointer-events-none" />
            <p className="absolute bottom-6 w-full text-center race-label opacity-40">TOQUE PARA ACELERAR</p>
          </motion.div>
        )}

        {gameState === 'finished' && (
          <motion.div 
            key="finished"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute inset-0 flex flex-col items-center justify-center bg-black/95 p-8"
          >
            <Trophy size={80} className="text-secondary mb-6 animate-bounce" />
            <h2 className="font-be-vietnam text-6xl font-black italic text-white mb-2 uppercase">VENDEDOR!</h2>
            <div className="text-center mb-12">
               <p className="font-be-vietnam text-4xl" style={{ color: winner?.color }}>{winner?.name}</p>
               <p className="race-label text-secondary"># {winner?.number}</p>
            </div>
            <button 
              onClick={() => setGameState('selection')}
              className="bg-white text-black font-be-vietnam font-black italic px-12 py-4 rounded-full uppercase transition-transform hover:scale-105"
            >
              Nova Corrida
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
