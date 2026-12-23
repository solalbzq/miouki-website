/** Les dessins du site : une façade du Sud, son chat, ses volets et l’ombre du platane. */

/** L’ombre d’un platane sur le mur, floue comme au soleil. Purement décoratif. */
export function PlaneShade() {
  return <img className="shade" src="/img/ombre-platane.webp" width={900} height={384} alt="" />;
}

/** Miou, couché sur le rebord. Les oreilles reprennent le M du logo. */
export function Cat({ x = 0, y = 0, awake = false }: { x?: number; y?: number; awake?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path className="cat-tail" d="M168-14c26 4 30 34 20 58-6 15 6 24 15 14" fill="none" stroke="#1C1915" strokeWidth="13" strokeLinecap="round" />
      <path d="M22 0C20-34 52-58 98-58c50 0 82 24 82 58Z" fill="#1C1915" />
      <path d="M-14-8C-16-28-13-62-8-82c1-5 5-6 8-2l17 21c8-2 18-2 26 0l17-21c3-4 7-3 8 2 5 20 8 54 6 74C72 4 56 8 30 8S-12 4-14-8Z" fill="#1C1915" />
      {awake ? (
        <g className="cat-eyes" fill="#F6C667">
          <circle cx="12" cy="-34" r="7" />
          <circle cx="48" cy="-34" r="7" />
        </g>
      ) : (
        <path d="M4-33q8 7 16 0M40-33q8 7 16 0" fill="none" stroke="#F6C667" strokeWidth="4" strokeLinecap="round" />
      )}
      <path d="M26-20h8l-4 5Z" fill="#D9532B" />
    </g>
  );
}

function Shutter({ side }: { side: 'l' | 'r' }) {
  const x = side === 'l' ? 170 : 300;
  return (
    <g className={`shutter shutter-${side}`}>
      <rect x={x} y="110" width="130" height="350" fill="#2F6E9E" />
      <rect x={x + 6} y="116" width="118" height="338" fill="none" stroke="#1F5076" strokeWidth="4" />
      {[0, 1].map((p) => (
        <g key={p}>
          <rect x={x + 18} y={132 + p * 162} width="94" height="146" fill="#255C87" />
          {Array.from({ length: 9 }, (_, i) => (
            <path key={i} d={`M${x + 18} ${140 + p * 162 + i * 16}h94`} stroke="#5E9AC6" strokeWidth="6" />
          ))}
        </g>
      ))}
      <path d={side === 'l' ? 'M170 150h34M170 420h34' : 'M430 150h-34M430 420h-34'} stroke="#17364F" strokeWidth="7" strokeLinecap="round" />
    </g>
  );
}

/** Le petit toit de tuiles canal au-dessus de la fenêtre. */
function TileRoof({ night }: { night: boolean }) {
  const n = 11;
  const top = (i: number) => 128 + (i * 344) / n;
  const low = (i: number) => 96 + (i * 408) / n;
  const w = 408 / n;
  const c = night ? ['#8E3A20', '#A5472A', '#5A2212', '#6E2C18'] : ['#C9481F', '#E2673C', '#7A2E16', '#A83B19'];
  return (
    <g>
      <path d="M146 84h308v20H146Z" fill="#000" opacity=".16" />
      <path d="M112 74h376v12H112Z" fill={night ? '#4A2D1B' : '#8A5426'} />
      <path d="M128 14h344l32 54H96Z" fill={c[2]} />
      {Array.from({ length: n }, (_, i) => (
        <g key={i}>
          <path d={`M${top(i) + 2} 14H${top(i + 1) - 2}L${low(i + 1) - 2} 68H${low(i) + 2}Z`} fill={c[0]} />
          <path d={`M${top(i) + 6} 14h8L${low(i) + 16} 68H${low(i) + 7}Z`} fill={c[1]} />
          <path d={`M${low(i) + 2} 68a${w / 2 - 2} 14 0 0 0 ${w - 4} 0Z`} fill={c[3]} />
          <path d={`M${low(i) + 9} 68a${w / 2 - 9} 7 0 0 0 ${w - 18} 0Z`} fill={c[2]} />
        </g>
      ))}
      <path d="M115 38h370M105 54h390" stroke={c[2]} strokeWidth="2.5" opacity=".7" />
      <rect x="122" y="6" width="356" height="13" rx="6.5" fill={c[1]} />
    </g>
  );
}

const notes = [
  ['Réservation', 'Table de 4, ce soir 20 h'],
  ['Nouvel avis Google', '5 étoiles de Nadia'],
  ['Carte de fidélité', '10e tampon atteint'],
];

/** La fenêtre de l’accueil. `open` : volets rabattus contre le mur. */
export function Window({ open, night = false }: { open: boolean; night?: boolean }) {
  return (
    <svg viewBox="30 2 540 538" className={`window ${open ? 'is-open' : ''}`} aria-hidden="true">
      {/* encadrement en pierre */}
      <path d="M146 84h308v388H146Z" fill={night ? '#8D7A66' : '#FFF3DA'} />
      <path d="M146 84h308v26H146Z" fill={night ? '#A08C75' : '#FFFAEE'} />
      <rect x="170" y="110" width="260" height="350" fill={night ? '#FFC65A' : '#3B2418'} />
      {night ? (
        <g>
          <path d="M170 110h260v350H170Z" fill="#FFD98A" opacity=".45" />
          <path d="M300 110v62" stroke="#7A4A1E" strokeWidth="4" />
          <path d="M262 206c4-26 20-36 38-36s34 10 38 36Z" fill="#D9532B" />
          <path d="M200 460v-92h200v92" fill="none" stroke="#7A4A1E" strokeWidth="12" />
          <path d="M184 366h232" stroke="#7A4A1E" strokeWidth="14" />
          <path d="M236 358v-40h34v40ZM330 358c-4-20 4-30 4-52h12c0 22 8 32 4 52Z" fill="#2F6E9E" />
        </g>
      ) : (
        <g className="notes">
          <path d="M170 110h260L170 330Z" fill="#5A3826" />
          {notes.map(([t, d], i) => (
            <g key={t} className="note" style={{ transitionDelay: `${0.35 + i * 0.16}s` }}>
              <rect x="182" y={130 + i * 62} width="236" height="54" rx="14" fill="#FFFCF7" />
              <circle cx="206" cy={157 + i * 62} r="10" fill={['#D9532B', '#F6C667', '#2F6E9E'][i]} />
              <text x="226" y={153 + i * 62} fontSize="15" fontWeight="750" fill="#1C1915">{t}</text>
              <text x="226" y={172 + i * 62} fontSize="13.5" fill="#5C5146">{d}</text>
            </g>
          ))}
        </g>
      )}
      <path d="M170 110h260v16H170Z" fill="#000" opacity=".22" />
      <Shutter side="l" />
      <Shutter side="r" />
      {!night && (
        <g className="sign">
          <path d="M300 214 238 262M300 214l62 48" stroke="#1C1915" strokeWidth="3" />
          <circle cx="300" cy="213" r="5" fill="#1C1915" />
          <g transform="rotate(-3 300 300)">
            <rect x="214" y="258" width="172" height="86" rx="5" fill="#FFFCF7" stroke="#1C1915" strokeWidth="4" />
            <text x="300" y="298" textAnchor="middle" fontSize="29" className="lettrage" fill="#D9532B">Sieste</text>
            <text x="300" y="325" textAnchor="middle" fontSize="16" fontWeight="700" fill="#1C1915">retour à 16 h</text>
          </g>
        </g>
      )}
      <TileRoof night={night} />
      {/* rebord, géranium et chat */}
      <path d="M128 456h344v26H128Z" fill={night ? '#A08C75' : '#FFFAEE'} />
      <path d="M128 482h344l-12 16H140Z" fill={night ? '#5E5046' : '#D9A64B'} opacity=".8" />
      <g>
        <path d="M388 456l-9-46h70l-9 46Z" fill="#B4421F" />
        <path d="M374 400h80v14h-80Z" fill="#D9532B" />
        <path d="M414 400c-4-30-26-32-34-52M414 400c0-34 4-44 2-70M416 400c4-28 24-30 32-54" stroke="#3F6B35" strokeWidth="6" fill="none" />
        {[[380, 346], [416, 324], [448, 344], [396, 330], [434, 326]].map(([cx, cy]) => (
          <circle key={cx} cx={cx} cy={cy} r="15" fill="#D8232F" />
        ))}
        {[[392, 380, 20], [436, 384, 18], [414, 370, 16]].map(([cx, cy, r]) => (
          <circle key={cx} cx={cx} cy={cy} r={r} fill="#4F8443" />
        ))}
      </g>
      <Cat x={172} y={456} awake={open || night} />
    </svg>
  );
}

/** Trois petits dessins, un par service. */
export function StepArt({ kind }: { kind: 'trouve' | 'choisi' | 'revenir' }) {
  return (
    <svg viewBox="0 0 360 260" aria-hidden="true">
      {kind === 'trouve' && (
        <>
          <rect width="360" height="260" fill="#9FD0E6" />
          <circle cx="296" cy="52" r="26" fill="#FFF3C4" />
          <path d="M0 190 60 150l50 26 70-58 60 44 50-30 70 46v112H0Z" fill="#7FA7A0" />
          <path d="M20 260v-80l44-26 44 26v80ZM116 260V148h62v112ZM250 260v-74l46-26 46 26v74Z" fill="#FFF3DA" />
          <path d="m12 184 52-32 52 32-6 8-46-28-46 28ZM110 140h74v12h-74ZM242 190l54-32 54 32-6 8-48-28-48 28Z" fill="#B4421F" />
          <path d="M130 172h12v22h-12ZM154 172h12v22h-12ZM52 200h22v26H52ZM284 208h24v26h-24Z" fill="#2F6E9E" />
          <path d="M214 218c-32-42-48-62-48-90a48 48 0 0 1 96 0c0 28-16 48-48 90Z" fill="#D9532B" />
          <circle cx="214" cy="126" r="19" fill="#FFFCF7" />
        </>
      )}
      {kind === 'choisi' && (
        <>
          <rect width="360" height="260" fill="#D9532B" />
          <path d="M0 214h360v46H0Z" fill="#B4421F" />
          <path d="M116 26h128a18 18 0 0 1 18 18v216H98V44a18 18 0 0 1 18-18Z" fill="#1C1915" />
          <path d="M108 50h144v210H108Z" fill="#FFFCF7" />
          <path d="M108 50h144v70H108Z" fill="#F6C667" />
          <path d="M126 120V88h108v32Z" fill="#2F6E9E" />
          <path d="M118 74h124l8 20a11 11 0 0 1-22 0 11 11 0 0 1-22 0 11 11 0 0 1-26 0 11 11 0 0 1-22 0 11 11 0 0 1-24 0 11 11 0 0 1-24 0Z" fill="#FFFCF7" />
          <path d="M118 74h20l-4 20a11 11 0 0 1-24 0ZM158 74h22v20a11 11 0 0 1-22 0ZM200 74h20l8 20a11 11 0 0 1-22 0Z" fill="#D9532B" />
          <text x="118" y="146" fontSize="13.5" fontWeight="800" fill="#1C1915">Ouvert, 9 h à 19 h</text>
          <path d="M120 162h104M120 176h78" stroke="#CFC3B2" strokeWidth="6" strokeLinecap="round" />
          <rect x="120" y="194" width="120" height="34" rx="17" fill="#1C1915" />
          <text x="180" y="216" fontSize="14" fontWeight="700" textAnchor="middle" fill="#FFFCF7">Réserver</text>
        </>
      )}
      {kind === 'revenir' && (
        <>
          <rect width="360" height="260" fill="#2F6E9E" />
          <g transform="rotate(-7 180 130)">
            <rect x="52" y="56" width="256" height="156" rx="18" fill="#1F5076" transform="translate(8 10)" />
            <rect x="52" y="56" width="256" height="156" rx="18" fill="#FFFCF7" />
            <text x="72" y="90" fontSize="19" className="lettrage" fill="#1C1915">Le 10e est offert</text>
            {Array.from({ length: 10 }, (_, i) => {
              const cx = 88 + (i % 5) * 46;
              const cy = 126 + Math.floor(i / 5) * 48;
              return i < 8 ? (
                <g key={i} transform={`translate(${cx} ${cy}) rotate(${(i * 37) % 24 - 12})`}>
                  <circle r="18" fill={i % 2 ? '#F6C667' : '#D9532B'} />
                  <path d="M-8 8-6-9 0-1 6-9 8 8" fill="none" stroke="#1C1915" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
                </g>
              ) : (
                <circle key={i} cx={cx} cy={cy} r="17" fill="none" stroke="#B9AD9C" strokeWidth="2.5" strokeDasharray="5 5" />
              );
            })}
          </g>
        </>
      )}
    </svg>
  );
}

/** La méthode en pétanque : à chaque étape, la boule se rapproche du cochonnet. */
export function Boule({ gap }: { gap: number }) {
  const x = 236 - gap;
  return (
    <svg viewBox="0 0 300 110" aria-hidden="true">
      <path d={`M0 74Q${x / 2} ${74 - gap / 3} ${x - 30} 70`} fill="none" stroke="#1C1915" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" opacity=".55" />
      <ellipse cx={x + 14} cy="98" rx="38" ry="7" fill="#1C1915" opacity=".22" />
      <circle cx={x} cy="66" r="32" fill="#8E9AA3" />
      <path d={`M${x - 32} 66a32 32 0 0 0 64 0c-14 14-50 14-64 0Z`} fill="#5F6B75" />
      <path d={`M${x - 27} 50q27 12 54 0M${x - 31} 62q31 13 62 0`} fill="none" stroke="#3F4951" strokeWidth="2.5" />
      <path d={`M${x - 16} 44q6-8 16-8`} fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="288" cy="98" rx="13" ry="4" fill="#1C1915" opacity=".22" />
      <circle cx="281" cy="86" r="12" fill="#D9532B" />
    </svg>
  );
}
