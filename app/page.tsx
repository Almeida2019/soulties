import type { Metadata } from "next";
import ScrollEffects from "./scroll-effects";

const AMAZON_URL =
  "https://www.amazon.co.za/s?k=Soul+Ties+%26+The+Hidden+Chains+Gabaiphiwe+Andrew+Mogale&i=stripbooks";

export const metadata: Metadata = {
  title: { absolute: "Soul Ties & The Hidden Chains | Gabaiphiwe Andrew Mogale" },
  description:
    "Discover biblical insight and practical steps for breaking unhealthy emotional attachments and finding freedom.",
};

const bookJsonLd = {
  "@context": "https://schema.org",
  "@type": "Book",
  name: "Soul Ties & The Hidden Chains",
  alternateName: "Understanding Spiritual Bondage and Emotional Attachments",
  author: { "@type": "Person", name: "Gabaiphiwe Andrew Mogale" },
  description:
    "Biblical insight and practical steps for breaking unhealthy emotional attachments and finding freedom.",
  genre: ["Spiritual growth", "Emotional healing"],
  image: "/soul-ties-cover.jpeg",
  url: AMAZON_URL,
};

const lessons = [
  ["01", "How soul ties are formed", "Recognise the emotional and spiritual bonds that can keep the past present."],
  ["02", "Signs of unhealthy bondage", "Name the patterns that quietly shape your thoughts, choices, and relationships."],
  ["03", "Rejection, obsession & identity", "Understand how these forces connect—and how to reclaim a grounded sense of self."],
  ["04", "Biblical principles for freedom", "Draw on scripture, reflection, and truth as foundations for lasting healing."],
  ["05", "Steps toward restoration", "Move from insight to action with practical guidance for emotional renewal."],
];

function AmazonLink({ className = "" }: { className?: string }) {
  return (
    <a
      className={`amazon-button ${className}`}
      href={AMAZON_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Find Soul Ties and The Hidden Chains on Amazon (opens in a new tab)"
    >
      <span>Buy on Amazon</span>
      <span className="button-arrow" aria-hidden="true">↗</span>
    </a>
  );
}

export default function Home() {
  return (
    <main>
      <ScrollEffects />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(bookJsonLd) }} />
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Soul Ties home">
          <span className="wordmark-mark" aria-hidden="true">ST</span>
          <span>Soul Ties</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#book">The book</a>
          <a href="#author">The author</a>
          <AmazonLink className="header-buy" />
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span /> A journey toward freedom</p>
          <h1>Soul Ties <em>&amp;</em><br />The Hidden<br />Chains</h1>
          <p className="hero-subtitle">Understanding Spiritual Bondage and Emotional Attachments</p>
          <div className="hero-actions">
            <AmazonLink />
            <a className="text-link" href="#book">Discover the message <span aria-hidden="true">↓</span></a>
          </div>
          <p className="author-line"><span>Written by</span> Gabaiphiwe Andrew Mogale</p>
        </div>

        <div className="hero-visual" aria-label="Book cover of Soul Ties and The Hidden Chains">
          <div className="light-field" aria-hidden="true"><span /><i /></div>
          <div className="book-shadow" aria-hidden="true" />
          <button className="book-cover" type="button" aria-pressed="false" aria-label="Flip the book to read the back cover">
            <span className="book-face book-front">
              <img src="/soul-ties-cover.jpeg" alt="Front cover of Soul Ties and The Hidden Chains" />
            </span>
            <span className="book-face book-back" aria-hidden="true">
              <img src="/soul-ties-cover.jpeg" alt="" />
            </span>
          </button>
          <p className="flip-hint" aria-hidden="true">Tap the book to flip it</p>
          <p className="cover-caption"><span>New release</span> Spiritual growth · Emotional healing</p>
        </div>
      </section>

      <section className="recognition" id="book">
        <p className="section-kicker" data-reveal>Does this feel familiar?</p>
        <div className="recognition-grid">
          <h2 data-reveal>Why do some relationships continue to affect us long after they have ended?</h2>
          <div data-reveal>
            <p>Many people walk away physically but remain emotionally and spiritually attached. Memories linger, thoughts repeat, and the pain of the past continues to influence present decisions.</p>
            <p>This book brings those hidden bonds into the light—with biblical insight, personal testimony, and practical reflection for the journey from attachment to freedom.</p>
          </div>
        </div>
      </section>

      <section className="inside-section">
        <div className="section-heading" data-reveal>
          <div>
            <p className="section-kicker">Inside the book</p>
            <h2>Understand the bond.<br />Begin to break it.</h2>
          </div>
          <p>Clear, compassionate guidance for anyone ready to understand their emotional patterns and pursue lasting restoration.</p>
        </div>
        <div className="lesson-grid">
          {lessons.map(([number, title, description]) => (
            <article className="lesson" key={number} data-reveal>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="statement">
        <div className="statement-glow" aria-hidden="true" />
        <p className="section-kicker" data-reveal>The heart of the message</p>
        <blockquote data-reveal>“Freedom begins when hidden chains are brought into the light.”</blockquote>
        <div data-reveal><AmazonLink /></div>
      </section>

      <section className="author-section" id="author">
        <div className="author-photo" data-reveal>
          <img src="/gabaiphiwe-andrew-mogale.jpg" alt="Author Gabaiphiwe Andrew Mogale" />
        </div>
        <div className="author-copy" data-reveal>
          <p className="section-kicker">Meet the author</p>
          <h2>Gabaiphiwe<br />Andrew Mogale</h2>
          <p className="author-role">Teacher of the Word · Motivational speaker · Counsellor · Author</p>
          <p>Gabaiphiwe Andrew Mogale writes at the meeting point of emotional healing, spiritual growth, personal development, and discipleship.</p>
          <p>Through his ministry and publications, he seeks to help readers find freedom, purpose, and stability through biblical truth and practical wisdom.</p>
        </div>
      </section>

      <section className="final-cta">
        <p className="section-kicker" data-reveal>Your next chapter can begin here</p>
        <h2 data-reveal>Bring the hidden chains<br />into the light.</h2>
        <p data-reveal>Start reading <em>Soul Ties &amp; The Hidden Chains</em> and take a practical, faith-rooted step toward emotional restoration.</p>
        <div data-reveal><AmazonLink /></div>
      </section>

      <footer>
        <a className="wordmark" href="#top"><span className="wordmark-mark" aria-hidden="true">ST</span><span>Soul Ties</span></a>
        <p>© 2026 Gabaiphiwe Andrew Mogale. All rights reserved.</p>
        <a href={AMAZON_URL} target="_blank" rel="noopener noreferrer">View on Amazon ↗</a>
      </footer>

      <div className="mobile-buy"><AmazonLink /></div>
    </main>
  );
}
