export default function Ambient() {
  return <><div className="aurora aurora-one" /><div className="aurora aurora-two" /><div className="grain" /><div className="stars" aria-hidden="true">{Array.from({ length: 24 }, (_, i) => <i key={i} style={{ '--x': `${(i * 37) % 100}%`, '--y': `${(i * 59) % 100}%`, '--d': `${1 + (i % 4)}s` }} />)}</div></>;
}
