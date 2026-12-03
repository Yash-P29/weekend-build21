import { useState } from 'react';

const MEMORIES = [
  {
    src: '/memories/little-bears.png',
    alt: 'Two cute chibi bear avatars in Roblox standing side by side with a speech bubble saying saw mwah',
    caption: 'us being two baby bears',
  },
  {
    src: '/memories/fishing-together.png',
    alt: 'Two Roblox avatars fishing together by the water with a frog named Tater nearby',
    caption: '',
  },
  {
    src: '/memories/city-nights.png',
    alt: 'Two Roblox avatars together on a neon-lit city crosswalk at night',
    caption: '',
  },
  {
    src: '/memories/scrapbook-collage.jpg',
    alt: 'A pink scrapbook collage of Tanaya smiling and cute Roblox moments together',
    caption: 'little pieces of you that make everything brighter',
  },
];

const VIDEO_MEMORIES = [
  {
    src: '/memories/marriage.mp4',
    caption: 'our little Roblox wedding 💍',
    ariaLabel: 'Video of us roleplaying getting married in Roblox',
  },
  {
    src: '/memories/dandiya.mp4',
    caption: 'dandiya nights with you',
    ariaLabel: 'Video of us playing dandiya together in Roblox',
  },
  {
    src: '/memories/garba.mp4',
    caption: 'garba together (best partner ever)',
    ariaLabel: 'Video of us doing garba together in Roblox',
  },
  {
    src: '/memories/bike-riding.mp4',
    caption: 'just us two, out for a bike ride',
    ariaLabel: 'Video of us riding a bike together in Roblox',
  },
];

function Heart({ filled = false }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="heart-icon">
      <path
        d="M20.8 4.8a5.5 5.5 0 0 0-7.8 0L12 5.9l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.3 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"
        fill={filled ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Envelope({ opened, onClick }) {
  return (
    <button
      type="button"
      className={`envelope ${opened ? 'is-open' : ''}`}
      onClick={onClick}
      aria-label={opened ? 'Close your letter' : 'Open your letter'}
      aria-expanded={opened}
      aria-controls="love-letter"
    >
      <span className="envelope-back" />
      <span className="letter-paper">
        <span className="letter-paper-heart">♡</span>
        <span className="letter-paper-line" />
      </span>
      <span className="envelope-front" />
      <span className="envelope-flap" />
      <span className="seal">
        <Heart filled />
      </span>
    </button>
  );
}

export default function App() {
  const [opened, setOpened] = useState(false);
  const [saved, setSaved] = useState(false);

  function toggleLetter() {
    const nextOpened = !opened;
    setOpened(nextOpened);
    if (nextOpened) {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.setTimeout(() => {
        document.getElementById('love-letter')?.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }, 260);
    }
  }

  return (
    <main className="page-shell">
      <div className="paper-grain" aria-hidden="true" />
      <header className="topbar">
        <a className="brand" href="#top" aria-label="For Misha, home">
          <span className="brand-mark">
            <Heart filled />
          </span>
          <span>for my favourite person</span>
        </a>
        <span className="top-note">
          a little something, just for you <span>♡</span>
        </span>
      </header>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-dot" /> knitted with a whole lot of love
          </p>
          <h1 id="hero-title">
            For you,
            <br />
            <em>Misha.</em>
          </h1>
          <p className="intro">
            A little sweater for the girl who makes
            <br className="desktop-break" /> everything feel a bit warmer.
          </p>
          <div className="gift-instruction">
            <span className="instruction-icon">
              <Heart />
            </span>
            <span>
              There’s a little note tucked inside.
              <br />
              <strong>Go on, have a peek.</strong>
            </span>
            <span className="instruction-arrow" aria-hidden="true">
              ↘
            </span>
          </div>
        </div>

        <div className="gift-scene" aria-label="A soft rose pink sweater with a love letter tucked inside">
          <div className="sun-wash" aria-hidden="true" />
          <span className="doodle doodle-one" aria-hidden="true">
            ✳
          </span>
          <span className="doodle doodle-two" aria-hidden="true">
            ✿
          </span>
          <span className="doodle doodle-three" aria-hidden="true">
            ♡
          </span>
          <img
            className="sweater-art"
            src="/sweater.svg"
            alt="A hand-drawn rose pink knitted sweater with a tiny heart"
            fetchPriority="high"
          />
          <div className="envelope-wrap">
            <Envelope opened={opened} onClick={toggleLetter} />
          </div>
          <span className="scene-caption">one sweater, stitched with love</span>
        </div>
        <span className="scroll-cue" aria-hidden="true">
          <span /> made with love, for you
        </span>
      </section>

      <section className={`letter-section ${opened ? 'letter-visible' : ''}`} id="love-letter" aria-live="polite" aria-label="A letter for Misha">
        {opened ? (
          <article className="letter-card">
            <div className="letter-topline">
              <span>a note for my Misha</span>
              <Heart filled />
            </div>
            <p className="letter-salutation">My sweet Tanaya,</p>
            <div className="letter-body">
              <p>
                I missed giving you a sweater, so I made this little corner of the internet as a gift until I can give you a real one. It’s soft, pink, and comes with unlimited hugs whenever you want them.
              </p>
              <p>
                Ever since you came into my life on <strong>12 August 2026</strong>, I’ve genuinely been so happy. Every time the 12th of the month rolls around, I catch myself feeling extra thankful that I met you.
              </p>
              <p>
                I love our daily yapping—talking about everything and nothing, sharing random thoughts, and jumping from topic to topic with you. Honestly, my day feels incomplete if we haven’t talked or shared something. And I love playing Roblox with you, whether we’re fishing, wandering around, or just messing about together.
              </p>
              <p>
                I’m also really grateful for how you stand by me. Whenever I’m in a disagreement or someone is giving me a hard time, you’re right there in my corner, and your arguments are always so thoughtful and on-point. More than that, thank you for holding me down when I’m vulnerable—you make it so easy to just be myself.
              </p>
              <p>
                And every night, when you send <span className="goodnight">“GOOD NIGHT BABY BEAR 💗💗💗💗💗”</span>, it means more to me than you know. Hearing that from you is literally what helps me settle down and finally fall asleep.
              </p>
              <p>
                So here’s your sweater, Misha—this little one to keep in your pocket for now, and a real one from me coming soon.
              </p>
            </div>
            <p className="letter-signoff">
              All my love, always <span>♡</span>
              <br />
              <em>your baby bear</em>
            </p>
            <div className="letter-footer">
              <span>p.s. never stop yapping to me. ♡</span>
              <span className="postmark">
                MADE FOR
                <br />
                MISHA · WITH LOVE
              </span>
            </div>
          </article>
        ) : (
          <div className="letter-hint">
            <span>
              psst… your letter is waiting up there <span aria-hidden="true">↑</span>
            </span>
          </div>
        )}
      </section>

      <section className="memories-section" aria-labelledby="memories-title">
        <div className="memories-header">
          <p className="memories-eyebrow">little moments with you</p>
          <h2 id="memories-title">A few favourite snapshots</h2>
          <p>Just a small scrapbook of us—our Roblox adventures and you making everything brighter.</p>
        </div>
        <div className="memories-grid">
          {MEMORIES.map((memory) => (
            <figure className="memory-card" key={memory.src}>
              <span className="memory-tape" aria-hidden="true" />
              <div className="memory-photo-wrap">
                <img className="memory-photo" src={memory.src} alt={memory.alt} loading="lazy" />
              </div>
              {memory.caption && <figcaption className="memory-caption">{memory.caption}</figcaption>}
            </figure>
          ))}
          {VIDEO_MEMORIES.map((video) => (
            <figure className="memory-card" key={video.src}>
              <span className="memory-tape" aria-hidden="true" />
              <div className="memory-photo-wrap">
                <video
                  className="memory-photo"
                  src={video.src}
                  controls
                  playsInline
                  preload="metadata"
                  aria-label={video.ariaLabel}
                />
              </div>
              <figcaption className="memory-caption">{video.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <footer className="footer">
        <span>
          stitched with love, just for you <Heart filled />
        </span>
        <button
          type="button"
          className={`keep-button ${saved ? 'is-saved' : ''}`}
          onClick={() => setSaved((value) => !value)}
          aria-pressed={saved}
        >
          <Heart filled />
          {saved ? 'kept close ♡' : 'keep this close'}
        </button>
      </footer>
    </main>
  );
}
