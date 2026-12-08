import { useState } from 'react';
import Pizza from './components/Pizza.jsx';
import RecipeDialog from './components/RecipeDialog.jsx';
import { pizzas, filters, locations } from './data.js';

function Header() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <div className="announcement">FRESH FROM THE OVEN. DELIVERED ACROSS THE GALAXY. <span>✦</span> NOW SERVING ALL SIX CORNERS.</div>
      <header className="header">
        <a className="brand" href="#" aria-label="Stellar Pizza home">
          <span className="brand-icon" aria-hidden="true">✦</span>
          <span>STELLAR<span className="brand-bottom">PIZZA</span></span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#menu">The menu</a>
          <a href="#story">Our orbit</a>
          <a href="#locations">Find a kitchen <span>↗</span></a>
        </nav>
        <a className="button small" href="#menu">Find your pizza <span>↗</span></a>
      </header>
    </>
  );
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-dot"></span> YOUR NEIGHBORHOOD. JUST A LITTLE BIGGER.</p>
        <h1 id="hero-title">
          Good pizza.<br />No earthly<br /><em>limits.</em>
          <svg className="heading-star" viewBox="0 0 80 80" aria-hidden="true">
            <path d="M40 0 48 28 72 12 55 36 80 40 54 48 68 72 44 55 40 80 32 54 8 68 25 44 0 40 28 32 12 8 36 25Z" />
          </svg>
        </h1>
        <p className="intro">Milky Way cheese. The finest Martian Meats. A little Splorg magic. Great ingredients, brought together for a pizza that’s out of this world.</p>
        <a className="button" href="#menu">Explore the menu <span>↗</span></a>
        <div className="hero-note">
          <span className="mini-orbit" aria-hidden="true">◎</span>
          <p>Two home planets.<br /><strong>One universal love of pizza.</strong></p>
        </div>
      </div>
      <div className="hero-art">
        <div className="orbit orbit-one"></div>
        <div className="orbit orbit-two"></div>
        <span className="art-star star-one">✦</span>
        <span className="art-star star-two">✧</span>
        <span className="art-star star-three">+</span>
        <span className="orbit-label">HANDCRAFTED IN OUR CORNER OF THE COSMOS</span>
        <div className="pizza-main" id="hero-pizza">
          <Pizza kind="classic" label="Illustrated Martian Classic pizza with Martian Meats, cheese, and herbs" />
        </div>
        <div className="round-stamp"><span>100% STELLAR</span><strong>0%<br />ORDINARY</strong><span>INGREDIENTS MATTER</span></div>
        <div className="art-caption"><span>FIG. 01 — THE MARTIAN CLASSIC</span><span>MADE FOR YOUR ORBIT ↗</span></div>
      </div>
    </section>
  );
}

function Ticker() {
  const items = ['MILKY WAY DAIRY', 'MARTIAN MEATS', 'FARM-FRESH SPLORG', 'INTERPLANETARY DELIVERY'];
  return (
    <div className="ticker" aria-label="Our signature ingredients">
      {items.flatMap((item) => [<span key={item}>{item}</span>, <b key={`${item}-star`}>✦</b>])}
    </div>
  );
}

function PizzaCard({ pizza, onDetails }) {
  return (
    <article className="pizza-card" data-category={pizza.category}>
      <div className={`card-art ${pizza.tone}`}>
        <span className="tag">{pizza.tag}</span>
        <div className="menu-pizza"><Pizza kind={pizza.id} label={`Illustrated ${pizza.title} pizza`} /></div>
        <span className="card-number">{pizza.number}</span>
      </div>
      <div className="card-title"><h3>{pizza.title}</h3><span>↗</span></div>
      <p>{pizza.summary}</p>
      <button className="details" onClick={() => onDetails(pizza)}>Meet the pizza <span>+</span></button>
    </article>
  );
}

function Menu({ onDetails }) {
  const [filter, setFilter] = useState('all');
  const [status, setStatus] = useState('');

  const selectFilter = (id) => {
    setFilter(id);
    const count = pizzas.filter((p) => id === 'all' || p.category === id).length;
    setStatus(`${count} pizzas shown.`);
  };

  return (
    <section className="menu-section section" id="menu" aria-labelledby="menu-heading">
      <div className="section-top">
        <div>
          <p className="eyebrow">01 / THE FLIGHT MENU</p>
          <h2 id="menu-heading">Pick your planet.<br />Find your favorite.</h2>
        </div>
        <p>Familiar comfort. Unfamiliar ingredients.<br />Every pizza starts with a little curiosity.</p>
      </div>
      <div className="menu-toolbar">
        <div className="filters" role="group" aria-label="Filter pizzas">
          {filters.map((f) => (
            <button
              key={f.id}
              className={`filter${filter === f.id ? ' active' : ''}`}
              aria-pressed={filter === f.id}
              onClick={() => selectFilter(f.id)}
            >
              {f.label}{f.count && <> <span>{f.count}</span></>}
            </button>
          ))}
        </div>
        <span className="menu-note">CRAFTED ON MARS &amp; SPLORGET</span>
      </div>
      <div className="pizza-grid">
        {pizzas
          .filter((p) => filter === 'all' || p.category === filter)
          .map((p) => <PizzaCard key={p.id} pizza={p} onDetails={onDetails} />)}
      </div>
      <p className="filter-status sr-only" aria-live="polite">{status}</p>
    </section>
  );
}

function Story() {
  return (
    <section className="story-section" id="story" aria-labelledby="story-heading">
      <div className="story-art" aria-hidden="true">
        <div className="planet"><span></span><span></span><span></span></div>
        <div className="planet-ring"></div>
        <span className="story-spark">✦</span>
        <p>LOCALLY SOURCED.<br /><em>GALACTICALLY SPEAKING.</em></p>
      </div>
      <div className="story-copy">
        <p className="eyebrow">02 / A LITTLE ABOUT OUR ORBIT</p>
        <h2 id="story-heading">Far-out ingredients.<br />Down-to-earth care.</h2>
        <p>We started with a simple mission: deliver the best pizza to all six corners of the galaxy, with quality service and ingredients you can trust.</p>
        <p>So we go straight to the source. Our Splorg grows high in the cloud-sphere of Splingling Peak. Our Martian Meats come from our neighbors on Mars. And our dairy? Only the Milky Way will do.</p>
        <a className="text-link" href="#locations">Meet our home planets <span>↗</span></a>
      </div>
    </section>
  );
}

function Locations() {
  return (
    <section className="locations-section section" id="locations" aria-labelledby="locations-heading">
      <div className="section-top">
        <div>
          <p className="eyebrow">03 / YOUR INTERPLANETARY LOCAL</p>
          <h2 id="locations-heading">Two kitchens.<br />A whole galaxy to feed.</h2>
        </div>
        <p>From our ovens to your orbit.<br />Find where your next favorite begins.</p>
      </div>
      <div className="locations-grid">
        {locations.map((loc) => (
          <article key={loc.id} className={`location ${loc.id}`}>
            <div className="location-top"><span>{loc.region}</span><span className="planet-symbol">{loc.symbol}</span></div>
            <h3>{loc.name}</h3>
            <p className="location-name">{loc.place}</p>
            <p>{loc.text}</p>
            <div className="location-bottom"><span>{loc.footer}</span><span>↗</span></div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Closing() {
  return (
    <section className="closing">
      <span aria-hidden="true">✦</span>
      <h2>However far.<br />Always stellar.</h2>
      <a className="button cream" href="#menu">Find your favorite <span>↗</span></a>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <a className="footer-wordmark" href="#">STELLAR PIZZA<span>✦</span></a>
      <div className="footer-bottom">
        <p>Good pizza. No earthly limits.</p>
        <nav aria-label="Footer navigation">
          <a href="#menu">Menu</a>
          <a href="#story">Our story</a>
          <a href="#locations">Locations</a>
        </nav>
        <p>© <span id="year">{new Date().getFullYear()}</span> Stellar Pizza</p>
      </div>
    </footer>
  );
}

export default function App() {
  const [selected, setSelected] = useState(null);

  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Ticker />
        <Menu onDetails={setSelected} />
        <Story />
        <Locations />
        <Closing />
      </main>
      <Footer />
      <RecipeDialog pizza={selected} onClose={() => setSelected(null)} />
    </>
  );
}
