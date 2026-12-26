import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { ArrowDown, ArrowDownToLine, ArrowUpRight, ChevronDown, Mail, MapPin, Moon, Sun } from 'lucide-react';
import { featuredBadges, profileInfo, translations } from './data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [lang, setLang] = useState('en');
  const [theme, setTheme] = useState('light');
  const id = lang === 'id';
  const t = translations[lang];
  const education = t.education.eduCard;

  useEffect(() => {
    document.documentElement.lang = lang;
    ScrollTrigger.refresh();
  }, [lang]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    const motion = gsap.matchMedia();

    motion.add('(prefers-reduced-motion: no-preference)', (context) => {
      ScrollTrigger.batch('.project', {
        start: 'top 94%',
        interval: 0.12,
        batchMax: 3,
        once: true,
        onEnter: context.add(null, (projects) => {
          const visibleProjects = projects.filter((project) => !project.matches(':focus-within'));
          if (!visibleProjects.length) return;

          gsap.from(visibleProjects, {
            y: 22,
            opacity: 0.45,
            duration: 0.65,
            stagger: 0.09,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          });
        }),
      });

      gsap.utils.toArray('[data-reveal]').forEach((element) => {
        ScrollTrigger.create({
          trigger: element,
          start: 'top 92%',
          once: true,
          onEnter: context.add(null, () => {
            if (element.matches(':focus-within')) return;

            gsap.from(element, {
              y: 12,
              opacity: 0.7,
              duration: 0.5,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
            });
          }),
        });
      });
    });

    motion.add('(prefers-reduced-motion: no-preference) and (pointer: fine)', () => {
      const lenis = new Lenis({ lerp: 0.14 });
      const tick = (seconds) => lenis.raf(seconds * 1000);
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tick);

      return () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    });

    return () => motion.revert();
  }, []);

  return (
    <>
      <a className="skip-link" href="#top">{id ? 'Ke konten utama' : 'Skip to content'}</a>
      <header className="site-header">
        <div className="wrap header-inner">
          <a className="wordmark" href="#top">Reynard<span>.</span></a>
          <nav aria-label={id ? 'Navigasi utama' : 'Main navigation'}>
            <a href="#projects">{id ? 'Proyek' : 'Work'}</a>
            <a href="#about">{id ? 'Profil' : 'About'}</a>
            <a href="#credentials">{id ? 'Kredensial' : 'Credentials'}</a>
            <a href="#contact">{id ? 'Kontak' : 'Contact'}</a>
          </nav>
          <div className="preferences">
            <button type="button" onClick={() => setLang(id ? 'en' : 'id')} aria-label={id ? 'Switch to English' : 'Ganti ke Bahasa Indonesia'}>{id ? 'EN' : 'ID'}</button>
            <button type="button" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} aria-label={id ? 'Ganti tema' : 'Switch color theme'}>
              {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="wrap hero" aria-labelledby="name">
          <div className="intro">
            <p className="availability"><span />{id ? 'Terbuka untuk peluang kerja' : 'Open to work'}</p>
            <h1 id="name">{profileInfo.fullName}</h1>
            <p className="hero-role">
              {id ? 'Pengembang Full-Stack & Perangkat Lunak' : 'Full-Stack & Software Developer'}
            </p>
            <p className="hero-summary">{id
              ? 'Saya mengembangkan frontend dan backend aplikasi web. Proyek saya juga mencakup aplikasi Flutter dengan integrasi pembayaran, sistem kasir desktop, dan portal properti.'
              : 'I build web applications across the frontend and backend. My projects also include Flutter apps with integrated payments, desktop point-of-sale systems, and real estate portals.'}</p>
            <div className="actions">
              <a className="button primary" href="#projects">{id ? 'Lihat proyek' : 'Explore work'} <ArrowDown size={16} /></a>
              <a className="button" href={profileInfo.cvUrl} download>{id ? 'Unduh CV' : 'Download CV'} <ArrowDownToLine size={16} /></a>
            </div>
            <p className="location"><MapPin size={16} /> {id ? 'Surabaya, Indonesia' : profileInfo.location}</p>
          </div>
          <figure className="portrait">
            <img src={profileInfo.photoUrl} alt={profileInfo.fullName} width="460" height="560" fetchPriority="high" />
          </figure>
        </section>

        <section id="projects" className="band">
          <div className="wrap">
            <h2 data-reveal>{id ? 'Proyek pilihan' : 'Selected work'}</h2>
            <div className="projects-list">
              {t.projects.items.map((project) => (
                <article className="project" key={project.id}>
                  <div className="project-meta">
                    <span>{project.badge}</span>
                    <p>{project.role}</p>
                  </div>
                  <div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <details onToggle={() => ScrollTrigger.refresh()}>
                      <summary>{id ? 'Fitur dan teknologi' : 'Features and technology'} <ChevronDown size={16} /></summary>
                      <div className="project-details">
                        <ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                        <p className="tech-line">{project.techStack.join(' · ')}</p>
                      </div>
                    </details>
                    {project.liveUrl && (
                      <a className="text-link" href={project.liveUrl} target="_blank" rel="noreferrer">
                        {id ? 'Buka situs proyek' : 'Visit project website'} <ArrowUpRight size={16} />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="band wrap about">
          <div data-reveal>
            <h2>{id ? 'Tentang saya' : 'About me'}</h2>
            <p>{id
              ? 'Saya lulusan Informatika iSTTS di Surabaya. Pengalaman saya mencakup pengembangan aplikasi lintas platform, integrasi pembayaran, serta integrasi Gemini API untuk asisten di portal properti.'
              : 'I’m an Informatics graduate from iSTTS in Surabaya. My experience includes cross-platform development, payment integrations, and using the Gemini API to build an assistant for a real estate portal.'}</p>
            <h3>{id ? 'Pendidikan' : 'Education'}</h3>
            <p><strong>{education.degree}</strong><br />{education.institution}<br />{education.graduation}</p>
          </div>
          <div data-reveal>
            <h2>{id ? 'Keahlian' : 'Technical skills'}</h2>
            <div id="skills" className="skills-list">
              {t.skills.categories.map((category) => (
                <details key={category.code} onToggle={() => ScrollTrigger.refresh()}>
                  <summary>{category.name} <ChevronDown size={16} /></summary>
                  <p>{category.skills.join(' · ')}</p>
                </details>
              ))}
            </div>
            <details id="services" className="services" onToggle={() => ScrollTrigger.refresh()}>
              <summary>{id ? 'Cakupan layanan' : 'Services'} <ChevronDown size={16} /></summary>
              {t.services.items.map((service) => (
                <div key={service.id}>
                  <h3>{service.title}</h3>
                  <ul>{service.points.map((point) => <li key={point}>{point}</li>)}</ul>
                </div>
              ))}
            </details>
          </div>
        </section>

        <section id="credentials" className="band">
          <div className="wrap">
            <div className="section-heading" data-reveal>
              <h2>{id ? 'Kredensial' : 'Credentials'}</h2>
              <a className="text-link" href={profileInfo.credlyUrl} target="_blank" rel="noreferrer">
                {id ? 'Profil Credly' : 'Credly profile'} <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="credentials-list">
              {featuredBadges.map((badge) => (
                <article className="credential" key={badge.url} data-reveal>
                  <img
                    className="credential-image"
                    src={import.meta.env.BASE_URL + badge.image}
                    alt=""
                    width="72"
                    height="72"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="credential-info">
                    <p>{badge.issuer}</p>
                    <h3>{badge.title}</h3>
                    <a
                      className="text-link cert-verify"
                      href={badge.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${id ? 'Verifikasi di Credly' : 'Verify on Credly'}: ${badge.title}`}
                    >
                      {id ? 'Verifikasi di Credly' : 'Verify on Credly'} <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="band contact">
          <div className="wrap" data-reveal>
            <h2>{id ? 'Kontak' : 'Contact'}</h2>
            <div className="actions">
              <a className="button primary" href={'mailto:' + profileInfo.email}><Mail size={17} /> {profileInfo.email}</a>
              <a className="button" href={profileInfo.whatsappUrl} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </section>
      </main>
      <footer className="wrap footer">© 2026 {profileInfo.fullName}</footer>
    </>
  );
}
