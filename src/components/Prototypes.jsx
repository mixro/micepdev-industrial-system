import { useState } from 'react';
import { prototypes, sectors } from '../data/prototypes.js';

const sectorLabel = Object.fromEntries(sectors.map((s) => [s.id, s.label]));

function Card({ p }) {
  const live = Boolean(p.url);
  const inner = (
    <>
      <div className="proto-img">
        <img src={p.image} alt={`${p.title} screenshot`} width="1200" height="674" loading="lazy" />
      </div>
      <div className="proto-body">
        <div className="proto-meta">
          <span>{sectorLabel[p.sector]}</span>
          <span>{p.use}</span>
        </div>
        <h3>{p.title}</h3>
        <p>{p.description}</p>
        <span className="proto-cta">
          {live ? <>Open prototype <span aria-hidden="true">→</span></> : 'Link coming soon'}
        </span>
      </div>
    </>
  );

  return (
    <article className="proto" data-status={live ? undefined : 'soon'}>
      {live ? (
        <a className="proto-link" href={p.url} target="_blank" rel="noopener noreferrer">{inner}</a>
      ) : (
        <div className="proto-link">{inner}</div>
      )}
    </article>
  );
}

export default function Prototypes({ withHeading = false }) {
  const [filter, setFilter] = useState('all');
  const shown = filter === 'all' ? prototypes : prototypes.filter((p) => p.sector === filter);

  return (
    <section className="protos">
      <div className="wrap section">
        {withHeading && (
          <div className="protos-title">
            <div className="eyebrow">Prototypes</div>
            <h2 className="h2">Open a twin and try it.</h2>
          </div>
        )}
        <div className="protos-head">
          <p className="protos-count">{shown.length} of {prototypes.length} twins</p>
          <div className="chips" role="group" aria-label="Filter prototypes by sector">
            {sectors.map((s) => (
              <button
                key={s.id}
                type="button"
                className="chip"
                aria-pressed={filter === s.id}
                onClick={() => setFilter(s.id)}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
        <div className="proto-grid">
          {shown.map((p) => <Card key={p.id} p={p} />)}
        </div>
        <p className="protos-note">
          All prototypes run on simulated data. They are independent research twins, not official systems of any
          utility or operator.
        </p>
      </div>
    </section>
  );
}
