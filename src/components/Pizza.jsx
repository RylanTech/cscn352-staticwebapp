import { useId } from 'react';

/* Original vector illustrations: no image downloads or runtime libraries. */
const SAUCE = { classic: '#b43622', splorg: '#728b38', cheese: '#e8a439', galaxy: '#b43622' };
const TOPPING_POINTS = [[180,124],[265,100],[332,157],[354,243],[302,318],[209,350],[126,289],[106,204],[207,218],[261,269],[245,165],[167,262]];
const HERB_POINTS = [[145,170],[281,212],[204,300],[307,130],[335,290],[142,329],[164,105]];

function Topping({ kind, x, y, i }) {
  if (kind === 'classic' || (kind === 'galaxy' && i % 2 === 0)) {
    return (
      <g transform={`translate(${x} ${y}) rotate(${i * 31})`}>
        <circle r="24" fill={SAUCE[kind]} stroke="#a5301d" strokeWidth="2" />
        <path d="M-11-10 0-14 9-5M-14 4-4 11M8 10 14 0" stroke="#ed8a49" strokeWidth="4" strokeLinecap="round" />
        <circle cx="-5" cy="-2" r="3" fill="#86251c" />
      </g>
    );
  }
  if (kind === 'splorg' || kind === 'galaxy') {
    return (
      <g transform={`translate(${x} ${y}) rotate(${i * 41})`}>
        <path d="M-20 8Q-29-9-11-19Q-2-31 12-15Q29-15 21 6Q23 25 4 21Q-14 28-20 8" fill="#759342" stroke="#527035" strokeWidth="3" />
        <path d="M-13 4Q0-12 13 4M0-12 0 16" fill="none" stroke="#b9c56e" strokeWidth="4" />
      </g>
    );
  }
  return (
    <g transform={`translate(${x} ${y}) rotate(${i * 31})`}>
      <ellipse rx="23" ry="17" fill="#fff0ac" opacity=".85" />
      <circle cx="-11" cy="3" r="4" fill="#e8a341" />
      <circle cx="10" cy="-4" r="3" fill="#e8a341" />
    </g>
  );
}

export default function Pizza({ kind, label }) {
  const uid = useId().replace(/:/g, '');
  const crustId = `crust-${kind}-${uid}`;
  const cheeseId = `cheese-${kind}-${uid}`;

  return (
    <svg className="pizza-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 460" role="img" aria-label={label}>
      <defs>
        <radialGradient id={crustId}>
          <stop offset=".7" stopColor="#eeb64f" />
          <stop offset=".89" stopColor="#d58932" />
          <stop offset=".96" stopColor="#edb45b" />
          <stop offset="1" stopColor="#b3692f" />
        </radialGradient>
        <radialGradient id={cheeseId}>
          <stop stopColor="#f5d375" />
          <stop offset="1" stopColor="#edb447" />
        </radialGradient>
      </defs>
      <path d="M230 24C345 20 437 111 438 225S354 436 235 437 24 352 23 237 106 29 230 24" fill={`url(#${crustId})`} />
      <circle cx="231" cy="230" r="183" fill="#ad4823" />
      <path d="M230 53C321 47 408 129 409 224S326 409 233 409 50 326 52 232 128 57 230 53" fill={`url(#${cheeseId})`} />
      <g fill="#c27d31" opacity=".5">
        <ellipse cx="92" cy="153" rx="8" ry="12" />
        <ellipse cx="326" cy="82" rx="12" ry="6" />
        <ellipse cx="384" cy="246" rx="5" ry="11" />
        <ellipse cx="169" cy="385" rx="13" ry="5" />
        <ellipse cx="196" cy="157" rx="8" ry="5" />
        <ellipse cx="281" cy="346" rx="8" ry="4" />
        <ellipse cx="139" cy="238" rx="8" ry="4" />
      </g>
      <g stroke="#ae692c" strokeWidth="4" opacity=".2">
        <path d="m99 90 266 282M52 246 354 95M191 49 83 356M410 215 55 275" />
      </g>
      {TOPPING_POINTS.map(([x, y], i) => <Topping key={`t${i}`} kind={kind} x={x} y={y} i={i} />)}
      {HERB_POINTS.map(([x, y], i) => (
        <g key={`h${i}`} transform={`translate(${x} ${y}) rotate(${i * 49})`}>
          <path d="M-14 0Q-4-20 15-7Q12 10-14 0" fill="#345b34" />
          <path d="m-11 0 22-5" stroke="#789249" strokeWidth="2" />
        </g>
      ))}
      <g fill="#a4612c" opacity=".65">
        <ellipse cx="105" cy="70" rx="8" ry="3" transform="rotate(-35 105 70)" />
        <ellipse cx="289" cy="36" rx="9" ry="3" transform="rotate(14 289 36)" />
        <ellipse cx="418" cy="174" rx="3" ry="9" />
        <ellipse cx="354" cy="385" rx="8" ry="3" transform="rotate(-35 354 385)" />
        <ellipse cx="89" cy="371" rx="10" ry="3" transform="rotate(42 89 371)" />
        <ellipse cx="35" cy="205" rx="3" ry="9" />
        <ellipse cx="220" cy="423" rx="10" ry="3" />
      </g>
    </svg>
  );
}
