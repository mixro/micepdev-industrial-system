import { prototypes } from '../data/prototypes.js';

const featured = ['tanzania-grid-twin', 'industrial-scada-twin', 'gridtwin-microgrid', 'robotic-arm-twin'];

export default function HeroStrip() {
  const items = featured.map((id) => prototypes.find((p) => p.id === id)).filter(Boolean);
  return (
    <section className="wrap hero-strip" aria-label="Prototype previews">
      <div className="strip-grid">
        {items.map((p) => (
          <img key={p.id} src={p.image} alt={`${p.title} screenshot`} width="1200" height="674" />
        ))}
      </div>
    </section>
  );
}
