import { useEffect, useRef, useState } from 'react';
import CatalogLayout from './components/CatalogLayout';
import { catalogVolumes, contact, experiences, heroSlides, interests, profile } from './data/portfolio';

function playBookOpenSound(audioContextRef) {
  const AudioContext = window.AudioContext || window.webkitAudioContext;

  if (!AudioContext) {
    return;
  }

  if (!audioContextRef.current) {
    audioContextRef.current = new AudioContext();
  }

  const audioContext = audioContextRef.current;
  const now = audioContext.currentTime;
  const masterGain = audioContext.createGain();
  const paperGain = audioContext.createGain();
  const paperFilter = audioContext.createBiquadFilter();
  const thump = audioContext.createOscillator();
  const thumpGain = audioContext.createGain();
  const noiseBuffer = audioContext.createBuffer(1, audioContext.sampleRate * 0.22, audioContext.sampleRate);
  const noise = audioContext.createBufferSource();
  const noiseData = noiseBuffer.getChannelData(0);

  for (let index = 0; index < noiseData.length; index += 1) {
    noiseData[index] = (Math.random() * 2 - 1) * (1 - index / noiseData.length);
  }

  masterGain.gain.setValueAtTime(0.001, now);
  masterGain.gain.exponentialRampToValueAtTime(0.34, now + 0.025);
  masterGain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);

  paperFilter.type = 'bandpass';
  paperFilter.frequency.setValueAtTime(1150, now);
  paperFilter.Q.setValueAtTime(0.8, now);

  paperGain.gain.setValueAtTime(0.001, now);
  paperGain.gain.exponentialRampToValueAtTime(0.42, now + 0.018);
  paperGain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);

  thump.type = 'sine';
  thump.frequency.setValueAtTime(92, now);
  thump.frequency.exponentialRampToValueAtTime(46, now + 0.18);

  thumpGain.gain.setValueAtTime(0.001, now);
  thumpGain.gain.exponentialRampToValueAtTime(0.36, now + 0.014);
  thumpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

  noise.buffer = noiseBuffer;
  noise.connect(paperFilter);
  paperFilter.connect(paperGain);
  paperGain.connect(masterGain);
  thump.connect(thumpGain);
  thumpGain.connect(masterGain);
  masterGain.connect(audioContext.destination);

  audioContext.resume().catch(() => {});
  noise.start(now);
  noise.stop(now + 0.24);
  thump.start(now);
  thump.stop(now + 0.22);
}

function BirdField() {
  return (
    <div className="bird-field" aria-hidden="true">
      {Array.from({ length: 28 }, (_, index) => (
        <span key={index} />
      ))}
    </div>
  );
}

function HeaderSlideshow() {
  const [activeIndex, setActiveIndex] = useState(0);
  const slide = heroSlides[activeIndex];
  const total = heroSlides.length;

  function goTo(direction) {
    setActiveIndex((current) => (current + direction + total) % total);
  }

  return (
    <div className="header-slideshow">
      <div className="header-slideshow__frame">
        <button
          type="button"
          className="header-slideshow__arrow header-slideshow__arrow--prev"
          onClick={() => goTo(-1)}
          aria-label="Previous photo"
        >
          ‹
        </button>
        <img src={slide.src} alt={slide.alt} />
        <button
          type="button"
          className="header-slideshow__arrow header-slideshow__arrow--next"
          onClick={() => goTo(1)}
          aria-label="Next photo"
        >
          ›
        </button>
        <p className="header-slideshow__counter" aria-live="polite">
          {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </p>
      </div>
      <p className="header-slideshow__caption">{slide.caption}</p>
    </div>
  );
}

function HeroCatalog() {
  return (
    <section className="catalog-hero" aria-labelledby="hero-title">
      <div
        className="catalog-hero__backdrop"
        style={{ backgroundImage: `url("${profile.headerImage}")` }}
        aria-hidden="true"
      />
      <BirdField />
      <div className="panel-ghost panel-ghost--one" aria-hidden="true" />
      <div className="panel-ghost panel-ghost--two" aria-hidden="true" />

      <div className="hero-copy">
        <p className="section-kicker">{profile.eyebrow}</p>
        <h1 id="hero-title">{profile.title}</h1>
        <p>{profile.summary}</p>
        <div className="hero-links" aria-label="Catalog sections">
          {profile.links.map((link) => (
            <a key={link.label} href={link.href}>
              <span aria-hidden="true">{link.icon}</span>
              {link.label}
            </a>
          ))}
        </div>
      </div>

      <aside className="featured-panel" aria-label="Header portrait slideshow">
        <HeaderSlideshow />
      </aside>
    </section>
  );
}

function AboutMe() {
  return (
    <section id="about" className="about-section" aria-labelledby="about-title">
      <div className="about-panel">
        <div className="about-panel__intro">
          <h2 id="about-title">About Me</h2>
          <p>
            I am {profile.name}, a software developer focused on building practical systems across web apps, AI tooling,
            robotics workflows, and infrastructure.
          </p>
        </div>

        <div className="about-panel__interests">
          <h3>Interests</h3>
          <ul>
            {interests.map((interest) => (
              <li key={interest}>{interest}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function EmploymentGlossary() {
  return (
    <section id="employment" className="employment-section" aria-labelledby="employment-title">
      <div className="section-heading">
        <p className="section-kicker">Volume 02 / Employment Glossary</p>
        <h2 id="employment-title">Employment Chapters</h2>
      </div>

      <ol className="glossary-list">
        {experiences.map((experience) => (
          <li className="glossary-entry" key={`${experience.role}-${experience.institution}`}>
            <header className="glossary-entry__header">
              <div>
                <h3>{experience.role}</h3>
                <p className="glossary-entry__institution">{experience.institution}</p>
              </div>
              <p className="glossary-entry__date">{experience.date}</p>
            </header>
            <ul>
              {experience.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}

function ProjectImage({ volume }) {
  const [hasImageError, setHasImageError] = useState(false);

  if (!volume.image || hasImageError) {
    return <p className="book-reader__image-note">Project image unavailable.</p>;
  }

  return <img src={volume.image} alt={volume.imageAlt || `${volume.title} project preview`} onError={() => setHasImageError(true)} />;
}

function ProjectShelf({ activeIndex, onOpen, children }) {
  return (
    <section id="shelf" className="shelf-section" aria-labelledby="shelf-title">
      <header className="project-shelf-heading">
        <h2 id="shelf-title">Project Volumes</h2>
        <p>Select a spine to view the project.</p>
      </header>

      <div className="project-shelf">
        <div className="project-shelf__scroll">
          <div className="project-shelf__row" role="group" aria-label="Project books">
            {catalogVolumes.map((volume, index) => (
              <button
                key={volume.title}
                className="project-spine"
                type="button"
                aria-expanded={activeIndex === index}
                aria-controls={activeIndex !== null ? 'project-book' : undefined}
                onClick={(event) => onOpen(index, event.currentTarget)}
              >
                <span className="project-spine__title">{volume.title}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      {children}
    </section>
  );
}

function ProjectBook({ activeIndex, bookRef, onSelect, onClose }) {
  const activeVolume = catalogVolumes[activeIndex];

  return (
    <section id="project-book" ref={bookRef} className="book-reader" aria-labelledby="book-title" tabIndex={-1}>
      <header className="book-reader__header">
        <div>
          <h2 id="book-title">{activeVolume.title}</h2>
          <p>{activeVolume.creator}</p>
        </div>
        <button type="button" onClick={onClose}>Close</button>
      </header>

      <div className="book-reader__body">
        <div className="book-reader__copy">
          <p>{activeVolume.description}</p>
          <ul className="book-reader__highlights">
            {activeVolume.chapters.map((chapter) => (
              <li key={chapter}>{chapter}</li>
            ))}
          </ul>
          <p className="book-reader__tech"><strong>Tools</strong> {activeVolume.tech.join(', ')}</p>
          {activeVolume.link && activeVolume.link !== '#' ? (
            <a href={activeVolume.link} target="_blank" rel="noopener noreferrer">
              View source code
            </a>
          ) : null}
        </div>

        <div className="book-reader__image">
          <ProjectImage key={activeVolume.title} volume={activeVolume} />
        </div>
      </div>

      <div className="book-reader__projects" role="group" aria-label="Browse projects">
        {catalogVolumes.map((volume, index) => (
          <button
            key={volume.title}
            type="button"
            aria-current={activeIndex === index ? 'true' : undefined}
            onClick={() => onSelect(index)}
          >
            {volume.title}
          </button>
        ))}
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-title">
      <div className="section-heading">
        <p className="section-kicker">Contact</p>
        <h2 id="contact-title">Get In Touch</h2>
      </div>

      <div className="contact-panel">
        <p>{contact.intro}</p>
        <p>{contact.details}</p>
        <ul className="contact-links">
          {contact.links.map((link) => (
            <li key={link.href}>
              <a href={link.href} target={link.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                <span className="contact-links__icon" aria-hidden="true">
                  {link.icon}
                </span>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function App() {
  const [openProjectIndex, setOpenProjectIndex] = useState(null);
  const [scrollRequest, setScrollRequest] = useState(0);
  const bookRef = useRef(null);
  const openSpineRef = useRef(null);
  const audioContextRef = useRef(null);

  function handleOpenProject(index, spine) {
    openSpineRef.current = spine;
    playBookOpenSound(audioContextRef);
    handleSelectProject(index);
  }

  function handleSelectProject(index) {
    setOpenProjectIndex(index);
    setScrollRequest((request) => request + 1);
  }

  function handleCloseProject() {
    setOpenProjectIndex(null);
    openSpineRef.current?.focus({ preventScroll: true });
    openSpineRef.current?.scrollIntoView({ behavior: 'instant', block: 'center', inline: 'nearest' });
  }

  useEffect(() => {
    if (scrollRequest === 0) {
      return undefined;
    }

    const frame = window.requestAnimationFrame(() => {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      bookRef.current?.focus({ preventScroll: true });
      bookRef.current?.scrollIntoView({ behavior: reduceMotion ? 'instant' : 'smooth', block: 'start' });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [scrollRequest]);

  return (
    <CatalogLayout>
      <HeroCatalog />
      <AboutMe />
      <EmploymentGlossary />
      <ProjectShelf activeIndex={openProjectIndex} onOpen={handleOpenProject}>
        {openProjectIndex !== null ? (
          <ProjectBook
            activeIndex={openProjectIndex}
            bookRef={bookRef}
            onSelect={handleSelectProject}
            onClose={handleCloseProject}
          />
        ) : null}
      </ProjectShelf>
      <ContactSection />
    </CatalogLayout>
  );
}

export default App;
