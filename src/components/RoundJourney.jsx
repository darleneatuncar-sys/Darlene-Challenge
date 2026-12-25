import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Brain, Clapperboard, Heart, Sparkles, Ticket, Zap } from 'lucide-react';

const details = [
  { title: '¿Cuánto conoces a Darlene?', description: '6 preguntas rápidas sobre gustos, música y momentos favoritos. Recuerda que no puedes retroceder.', challenges: '6 preguntas', points: 600, Icon: Heart, ActionIcon: Sparkles, tone: 'rose' },
  { title: 'Darlene’s Emoji Memory', description: '3 minijuegos de memoria visual: secuencia, cuadrícula espacial y memoria extrema.', challenges: '3 minijuegos', points: 300, Icon: Brain, ActionIcon: Zap, tone: 'purple' },
  { title: 'Darlene’s Cinema', description: '3 acertijos cinematográficos. Descubre las películas y escribe sus títulos.', challenges: '3 acertijos cinematográficos', points: 300, Icon: Clapperboard, ActionIcon: Ticket, tone: 'gold' },
];

export default function RoundJourney({ current, onStart, overview = false }) {
  const [selected, setSelected] = useState(overview ? null : current);
  const round = selected === null ? null : details[selected];
  return <main className="journey"><header className="journey-heading"><span>RUTA DEL CONCURSO</span><h1>Las 3 rondas</h1><p>Toca una ronda para ver su pantalla introductoria antes de empezar.</p></header><AnimatePresence mode="wait">{selected === null ? <motion.section key="list" className="journey-list" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}} aria-label="Rondas del concurso">{details.map(({ title, challenges, points, Icon, ActionIcon, tone }, i) => <article className={`journey-card ${tone}`} key={title}><div className="journey-card-head"><div><span className="journey-number">RONDA 0{i+1}</span><h2>{title}</h2></div><span className="journey-icon"><Icon size={20}/></span></div><div className="journey-tags"><span>{challenges}</span><span>{points} puntos</span></div><button className="journey-button" onClick={() => setSelected(i)}>Ver intro de Ronda 0{i+1} <ActionIcon size={16}/></button></article>)}</motion.section> : <motion.section key={`intro-${selected}`} className={`journey-intro ${round.tone}`} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}}><span className="journey-intro-badge">RONDA 0{selected+1} · {round.points} PUNTOS</span><span className="journey-intro-icon"><round.Icon size={32}/></span><div><h2>{round.title}</h2><p>{round.description}</p></div>{selected === current ? <button className="journey-button intro-start" onClick={onStart}>Iniciar ronda <ArrowRight size={18}/></button> : <p className="journey-locked">{selected > current ? 'Disponible después de completar las rondas anteriores.' : 'Esta ronda ya fue completada.'}</p>}<button className="journey-return" onClick={() => setSelected(null)}>Volver a las rondas</button></motion.section>}</AnimatePresence></main>;
}
