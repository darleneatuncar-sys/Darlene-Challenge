import { motion } from 'framer-motion';

export default function Countdown({ value }) {
  const subtitles = { 3: 'Respira hondo...', 2: 'Concéntrate...', 1: '¡Casi listo!' };
  return <section className="countdown-panel" aria-live="polite"><span>Prepárate</span><motion.div key={value} className={`countdown-number count-${value}`} initial={{ opacity: 0, scale: .65 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .42 }}>{value}</motion.div><p>{subtitles[value] || 'El concurso está por iniciar...'}</p></section>;
}
