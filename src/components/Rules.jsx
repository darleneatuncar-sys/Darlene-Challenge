import { ArrowLeft, Layers2, LockKeyhole, Play, Star, Timer, Trophy, UserRoundCheck, Zap } from 'lucide-react';

const rules = [
  { Icon: UserRoundCheck, text: 'Una participación por usuario.', tone: 'violet' },
  { Icon: Layers2, text: '12 desafíos divididos en 3 rondas.', tone: 'pink' },
  { Icon: Star, text: 'Cada acierto equivale a 100 puntos (máx. 1200).', tone: 'gold' },
  { Icon: Trophy, text: 'Gana quien obtenga más aciertos.', tone: 'gold' },
  { Icon: Zap, text: 'En caso de empate, gana quien haya enviado primero sus respuestas.', tone: 'violet' },
  { Icon: LockKeyhole, text: 'No se puede regresar a desafíos anteriores.', tone: 'pink' },
  { Icon: Timer, text: 'Cada desafío tiene un límite de tiempo.', tone: 'gold' },
];

export function RulesHeader({ onBack }) {
  return <header className="rules-header"><button className="rules-back" onClick={onBack} aria-label="Volver a la portada"><ArrowLeft size={20} /></button><span className="rules-score">MAX 1200 PTS</span></header>;
}

export default function Rules({ onBack, onBegin }) {
  return <main className="rules-screen"><RulesHeader onBack={onBack} /><section className="rules-intro"><h1>Reglas del desafío</h1><p>Lee con atención antes de iniciar la cuenta regresiva.</p></section><section className="rules-grid" aria-label="Lista de reglas">{rules.map(({ Icon, text, tone }) => <article className="rule-card" key={text}><span className={`rule-icon ${tone}`}><Icon size={20} /></span><p>{text}</p></article>)}</section><button className="stitch-start rules-start" onClick={onBegin}>Comenzar ahora <Play size={17} /></button></main>;
}
