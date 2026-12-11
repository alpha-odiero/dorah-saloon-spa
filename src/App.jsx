import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Facebook,
  Instagram,
  Leaf,
  MapPin,
  Menu,
  MessageCircle,
  Navigation,
  Phone,
  Sparkles,
  Star,
  X,
  Youtube,
} from 'lucide-react';
import {
  APPOINTMENT_MESSAGE,
  BUSINESS,
  FEATURED_REVIEWS,
  GALLERY,
  GALLERY_CATEGORIES,
  GENERAL_MESSAGE,
  GOOGLE_RATING,
  HERO_IMAGE,
  HERO_IMAGE_ALT,
  HERO_IMAGES,
  HERO_SLIDE_INTERVAL,
  HOURS,
  HOURS_NOTE,
  PAGE_META,
  PRICING_NOTE,
  REVIEWS,
  REVIEWS_NOTE,
  SERVICES,
  SOCIALS,
  WHY_CHOOSE,
  whatsappUrl,
} from './data.js';
import sImage from './assets/s.jpg';
import manicureImage from './assets/manicure.jpg';

const ROUTES = ['/', '/about', '/services', '/gallery', '/reviews', '/contact'];
const SITE_URL = (import.meta.env.VITE_SITE_URL || '').replace(/\/+$/, '');

function routeFrom(pathname) {
  return ROUTES.includes(pathname) ? pathname : '/not-found';
}

function RouteLink({ to, navigate, children, className = '', ...props }) {
  return <a href={to} onClick={(event) => navigate(event, to)} className={className} {...props}>{children}</a>;
}

function Meta({ page }) {
  useEffect(() => {
    const meta = PAGE_META[page] || PAGE_META['/'];
    document.title = meta.title;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = meta.description;
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogTitle) ogTitle.content = meta.title;
    if (ogDescription) ogDescription.content = meta.description;
    const ogImage = document.querySelector('meta[property="og:image"]') || document.head.appendChild(Object.assign(document.createElement('meta'), { property: 'og:image' }));
    ogImage.content = `${window.location.origin}${HERO_IMAGE}`;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (SITE_URL) {
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.rel = 'canonical';
        document.head.appendChild(canonical);
      }
      canonical.href = `${SITE_URL}${page === '/' ? '/' : page}`;
      const ogUrl = document.querySelector('meta[property="og:url"]') || document.head.appendChild(Object.assign(document.createElement('meta'), { property: 'og:url' }));
      ogUrl.content = canonical.href;
    } else {
      canonical?.remove();
      document.querySelector('meta[property="og:url"]')?.remove();
    }
  }, [page]);
  return null;
}

function useReveal(page) {
  useEffect(() => {
    const elements = [...document.querySelectorAll('[data-reveal]')];
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-revealed'));
      return undefined;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [page]);
}

function Eyebrow({ children, light = false }) {
  return <p className={`eyebrow${light ? ' eyebrow-light' : ''}`}>{children}</p>;
}

function TextArrow({ children, to, navigate, href, light = false }) {
  const className = `text-arrow${light ? ' text-arrow-light' : ''}`;
  const content = <>{children}<ArrowUpRight size={16} strokeWidth={1.7} aria-hidden="true" /></>;
  return to ? <RouteLink to={to} navigate={navigate} className={className}>{content}</RouteLink> : <a className={className} href={href} target="_blank" rel="noreferrer">{content}</a>;
}

function TikTokIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
  );
}

const SOCIAL_ICONS = { YouTube: Youtube, Instagram: Instagram, TikTok: TikTokIcon, Facebook: Facebook };

function SocialLinks({ className = '' }) {
  return (
    <div className={`social-links${className ? ` ${className}` : ''}`}>
      {SOCIALS.map(({ name, url }) => {
        const Icon = SOCIAL_ICONS[name];
        return <a key={name} className={`social-link social-link--${name.toLowerCase()}`} href={url} target="_blank" rel="noreferrer" aria-label={`Dorahs Salon & Spa on ${name}`} title={name}><Icon size={18} /></a>;
      })}
    </div>
  );
}


function Header({ page, navigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const items = [
    ['Home', '/'], ['About', '/about'], ['Services', '/services'], ['Gallery', '/gallery'], ['Reviews', '/reviews'], ['Contact', '/contact'],
  ];
  const link = (event, target) => {
    setMenuOpen(false);
    navigate(event, target);
  };
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="topline"><span>{BUSINESS.address.city}, {BUSINESS.address.country}</span><span>{BUSINESS.tagline}</span></div>
      <header className="site-header">
        <RouteLink to="/" navigate={link} className="brand" aria-label="Dorahs Salon & Spa home">
          <img className="brand-logo" src="/images/dorahs-logo.png" alt="" width="512" height="341" />
        </RouteLink>
        <nav id="main-menu" className={`main-nav${menuOpen ? ' nav-open' : ''}`} aria-label="Main navigation">
          {items.map(([label, target]) => <RouteLink key={target} to={target} navigate={link} className={page === target ? 'nav-link active' : 'nav-link'} aria-current={page === target ? 'page' : undefined}>{label}</RouteLink>)}
          <RouteLink to="/contact#booking" navigate={link} className="nav-book-mobile">Book an appointment <ArrowUpRight size={16} /></RouteLink>
        </nav>
        <div className="header-actions">
          <RouteLink to="/contact#booking" navigate={link} className="button button-dark header-book">Book appointment <ArrowUpRight size={16} /></RouteLink>
          <a className="header-whatsapp" href={whatsappUrl(GENERAL_MESSAGE)} target="_blank" rel="noreferrer" aria-label="Contact Dorahs Salon & Spa on WhatsApp"><MessageCircle size={18} /></a>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="main-menu" onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>
    </>
  );
}

function Footer({ navigate }) {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand-block">
          <RouteLink to="/" navigate={navigate} className="brand brand-footer">
            <img className="brand-logo brand-logo--footer" src="/images/dorahs-logo.png" alt="Dorahs Salon & Spa" width="512" height="341" />
          </RouteLink>
          <p>{BUSINESS.tagline}<br />Hair, nails and beauty in Nakuru.</p>
          <SocialLinks className="social-links--footer" />
        </div>
        <div className="footer-col"><h2>Explore</h2><RouteLink to="/about" navigate={navigate}>About us</RouteLink><RouteLink to="/services" navigate={navigate}>Services</RouteLink><RouteLink to="/gallery" navigate={navigate}>Gallery</RouteLink><RouteLink to="/reviews" navigate={navigate}>Reviews</RouteLink></div>
        <div className="footer-col">
          <h2>Visit</h2>
          <p>{BUSINESS.address.building}<br />{BUSINESS.address.street}, {BUSINESS.address.city}</p>
          <a href={`tel:${BUSINESS.phone}`}>{BUSINESS.phoneDisplay}</a>
          <a href={BUSINESS.directionsUrl} target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={13} /></a>
        </div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Dorahs Salon &amp; Spa</span><span>Individual results may vary. Imagery is for inspiration.</span></div>
    </footer>
  );
}

function WhatsAppFloat() {
  return <a className="whatsapp-float" href={whatsappUrl(APPOINTMENT_MESSAGE)} target="_blank" rel="noreferrer" aria-label="Chat with Dorahs Salon & Spa on WhatsApp"><MessageCircle size={19} /><span>WhatsApp</span></a>;
}

function TrustStrip() {
  return (
    <section className="trust-strip" aria-label="Why choose Dorahs Salon & Spa">
      <div className="trust-inner">
        {GOOGLE_RATING.verified ? (
          <div className="trust-rating">
            <span className="trust-score">{GOOGLE_RATING.score.toFixed(1)}</span>
            <span className="trust-stars" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={14} fill="currentColor" strokeWidth={0} />)}
            </span>
            <span className="trust-count">Google rating · {GOOGLE_RATING.count} reviews</span>
          </div>
        ) : (
          <span className="trust-label"><Star size={15} aria-hidden="true" /> Loved for hair, nails &amp; beauty in Nakuru</span>
        )}
        <ul className="trust-points">
          <li><Check size={15} aria-hidden="true" /> Multiple beauty services under one roof</li>
          <li><Check size={15} aria-hidden="true" /> Customer-focused experience</li>
          <li><Check size={15} aria-hidden="true" /> Convenient Nakuru location</li>
        </ul>
      </div>
    </section>
  );
}

function Hero({ navigate }) {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    if (HERO_IMAGES.length < 2) return undefined;
    const id = setInterval(() => setSlide((current) => (current + 1) % HERO_IMAGES.length), HERO_SLIDE_INTERVAL);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="hero section-wrap">
      <div className="hero-copy" data-reveal>
        <Eyebrow><span className="eyebrow-rule" /> Hair · Nails · Makeup · Spa in Nakuru</Eyebrow>
        <h1>Where Beauty<br />Meets <em>Artists.</em></h1>
        <p className="hero-summary">Discover professional hairstyling, beautiful nail artistry and personalised beauty treatments at Dorahs Salon &amp; Spa in Nakuru.</p>
        <div className="hero-actions">
          <RouteLink to="/contact#booking" navigate={navigate} className="button button-dark">Book an Appointment <ArrowUpRight size={16} /></RouteLink>
          <RouteLink to="/services" navigate={navigate} className="text-arrow">Explore Our Services <ArrowRight size={16} /></RouteLink>
        </div>
        <div className="hero-note"><span className="note-mark"><MapPin size={17} /></span><span>{BUSINESS.address.building}<br /><small>{BUSINESS.address.street}, {BUSINESS.address.city} · Appointments by request</small></span></div>
      </div>
      <div className="hero-visual" data-reveal>
        <div className="hero-image-wrap">
          {HERO_IMAGES.map((src, index) => (
            <img
              key={src}
              src={src}
              alt={HERO_IMAGE_ALT}
              fetchPriority={index === 0 ? 'high' : 'low'}
              className={`hero-slide${index === slide ? ' is-active' : ''}`}
              aria-hidden={index === slide ? undefined : 'true'}
            />
          ))}
          <div className="image-caption"><span>Beauty inspiration</span><span>Dorahs Salon &amp; Spa</span></div>
        </div>
        <span className="hero-image-index">{String(slide + 1).padStart(2, '0')} <span>/</span> NAKURU</span>
      </div>
    </section>
  );
}

function Intro({ navigate }) {
  return (
    <section className="intro-section section-wrap" data-reveal>
      <div className="intro-content">
        <div className="intro-aside"><Eyebrow>A considered approach</Eyebrow><span className="section-index">01 / 06</span></div>
        <div className="intro-copy"><h2>Beauty care,<br /><em>made personal.</em></h2><p>Dorahs Salon &amp; Spa is a multi-service beauty destination in Nakuru, bringing hairstyling, braiding, nail artistry, makeup and spa treatments together under one roof. Every appointment begins with a conversation about what you want.</p><TextArrow to="/about" navigate={navigate}>Get to know us</TextArrow></div>
      </div>
      <div className="intro-image">
        <img src={sImage} alt="Illustrative salon interior" loading="lazy" />
      </div>
    </section>
  );
}

function ServicePreview({ navigate }) {
  return (
    <section className="service-preview section-wrap">
      <div className="section-heading" data-reveal>
        <div><Eyebrow>What we do</Eyebrow><h2>Beauty for<br /><em>every occasion.</em></h2></div>
        <RouteLink to="/services" navigate={navigate} className="text-arrow">View all services <ArrowRight size={16} /></RouteLink>
      </div>
      <div className="svc-card-grid">
        {SERVICES.map((group, i) => (
          <article className="svc-card" key={group.category} data-reveal>
            <div className="svc-card-media">
              <img src={group.image} alt={group.imageAlt} loading="lazy" />
            </div>
            <div className="svc-card-body">
              <span className="service-number">0{i + 1}</span>
              <h3>{group.category}</h3>
              <p>{group.intro}</p>
              <a className="svc-enquire" href={whatsappUrl(`Hello Dorahs Salon & Spa! I would like to enquire about ${group.category}. Please share availability and pricing.`)} target="_blank" rel="noreferrer">Enquire on WhatsApp <ArrowUpRight size={15} /></a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function WhyChoose({ navigate }) {
  return (
    <section className="philosophy-section">
      <div className="philosophy-bg" style={{ backgroundImage: `url(${manicureImage})` }} aria-hidden="true" />
      <div className="philosophy-copy" data-reveal>
        <Eyebrow light>Why choose us</Eyebrow>
        <h2>A welcoming<br /><em>beauty destination.</em></h2>
        <p>From the chair to the manicure table, Dorahs Salon &amp; Spa is set up to make your visit feel considered, personal and relaxed.</p>
        <RouteLink to="/contact#booking" className="text-arrow text-arrow-light" navigate={navigate}>Book your visit <ArrowUpRight size={16} /></RouteLink>
      </div>
      <div className="philosophy-points" data-reveal>
        {WHY_CHOOSE.map((item, i) => (
          <div className="philosophy-point" key={item.title}>
            <span>{String(i + 1).padStart(2, '0')}</span>
            <div><h3>{item.title}</h3><p>{item.body}</p></div>
            {i % 2 === 0 ? <Leaf size={18} /> : <Sparkles size={18} />}
          </div>
        ))}
      </div>
    </section>
  );
}

function GalleryPreview({ navigate }) {
  return (
    <section className="gallery-preview section-wrap" data-reveal>
      <div className="section-heading"><div><Eyebrow>Our gallery</Eyebrow><h2>A little<br /><em>inspiration.</em></h2></div><RouteLink to="/gallery" navigate={navigate} className="text-arrow">View Our Gallery <ArrowRight size={16} /></RouteLink></div>
      <p className="editorial-note"><span className="note-dot" /> A look at the styles we love. Individual results may vary.</p>
      <div className="preview-gallery">
        {GALLERY.slice(0, 3).map((image, i) => <RouteLink key={image.src} to="/gallery" navigate={navigate} className={`preview-tile tile-${i + 1}`} aria-label={`View gallery: ${image.title}`}>
          <img src={image.src} alt={image.alt} loading="lazy" />
          <span className="tile-overlay"><span>{image.title}</span><ArrowUpRight size={18} /></span>
        </RouteLink>)}
      </div>
    </section>
  );
}

function ReviewStars({ rating = 5, size = 15 }) {
  return (
    <span className="review-stars" role="img" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={size} fill="currentColor" strokeWidth={0} aria-hidden="true" />)}
    </span>
  );
}

function Testimonials({ navigate }) {
  return (
    <section className="testimonial-section section-wrap" data-reveal>
      <div className="testimonial-heading"><Eyebrow>From our clients</Eyebrow><h2>Real words,<br /><em>from our clients.</em></h2></div>
      <div className="review-grid home-review-grid">
        {FEATURED_REVIEWS.map((review, i) => (
          <figure className="review-card" key={i}>
            <span className="review-cat">{review.category}</span>
            <ReviewStars rating={review.rating} />
            <blockquote>“{review.quote}”</blockquote>
            <figcaption><span className="review-author">{review.name}</span><span className="review-source">{REVIEWS_NOTE}</span></figcaption>
          </figure>
        ))}
      </div>
      <div className="testimonial-actions"><TextArrow to="/reviews" navigate={navigate}>Read all reviews</TextArrow></div>
    </section>
  );
}

function BookingBand({ navigate }) {
  return (
    <section className="booking-band" data-reveal>
      <div className="booking-band-inner"><Eyebrow light>Your next step</Eyebrow><h2>Let’s talk about<br /><em>your look.</em></h2><p>Send an appointment request on WhatsApp. The salon will confirm availability and pricing with you.</p><RouteLink to="/contact#booking" navigate={navigate} className="button button-light">Request an appointment <ArrowUpRight size={16} /></RouteLink></div>
      <div className="booking-band-side"><span>Nakuru, Kenya<br />Appointments by request</span></div>
    </section>
  );
}

function HomePage({ navigate }) {
  return <><Hero navigate={navigate} /><TrustStrip /><Intro navigate={navigate} /><ServicePreview navigate={navigate} /><WhyChoose navigate={navigate} /><GalleryPreview navigate={navigate} /><Testimonials navigate={navigate} /><BookingBand navigate={navigate} /></>;
}

function PageIntro({ eyebrow, title, italic, body, number }) {
  return <section className="page-intro section-wrap" data-reveal><div><Eyebrow>{eyebrow}</Eyebrow><h1>{title}<br /><em>{italic}</em></h1></div><div className="page-intro-side"><span className="section-index">{number}</span><p>{body}</p></div></section>;
}

function AboutPage({ navigate }) {
  return (
    <>
      <PageIntro eyebrow="About the salon" title="Beauty care," italic="with intention." body="Dorahs Salon & Spa brings hairstyling, braiding, nail artistry and beauty treatments together in Nakuru, Kenya. The salon’s approach begins with understanding what each client is looking for." number="02 / 06" />
      <section className="about-feature section-wrap">
          <div className="about-image" data-reveal><img src="/images/dorah.jpg" alt="Dorahs Salon & Spa" loading="lazy" /></div>
        <div className="about-story" data-reveal><Eyebrow>Our approach</Eyebrow><h2>Care for the look<br /><em>you want.</em></h2><p>Your style is personal, and so is the way you want to care for it. We focus on hair, nails, makeup and beauty services, with space to talk through your goals before requesting an appointment.</p><p>From a new braided style to a fresh manicure or a soft-glam look, the conversation starts with you. Contact the salon to discuss the service that fits your needs.</p><RouteLink to="/services" navigate={navigate} className="text-arrow">Explore services <ArrowRight size={16} /></RouteLink></div>
      </section>
      <section className="about-values">
        <div className="values-heading" data-reveal><Eyebrow>What to expect</Eyebrow><h2>A welcoming<br /><em>conversation.</em></h2></div>
        <div className="values-list" data-reveal>
          <article><span>01</span><div><h3>Quality through care</h3><p>We value a considered approach to hair, nails and beauty treatments.</p></div></article>
          <article><span>02</span><div><h3>Clear communication</h3><p>Ask about a service, share your needs and get the details you need before you visit.</p></div></article>
          <article><span>03</span><div><h3>Comfort comes first</h3><p>Your appointment request is a chance to discuss the service and what to expect.</p></div></article>
        </div>
      </section>
      <BookingBand navigate={navigate} />
    </>
  );
}

function ServiceRow({ service, index }) {
  const message = `Hello Dorahs Salon & Spa! I would like to enquire about ${service.name}. Please share your available slots and prices.`;
  return <article className="service-row" data-reveal><span className="service-row-number">{String(index + 1).padStart(2, '0')}</span><div className="service-row-copy"><h3>{service.name}</h3><p>{service.description}</p></div><a className="service-row-action" href={whatsappUrl(message)} target="_blank" rel="noreferrer">Enquire on WhatsApp <ArrowUpRight size={16} /></a></article>;
}

function ServicesPage() {
  let index = 0;
  return (
    <>
      <PageIntro eyebrow="Services" title="Beauty for your" italic="every day." body="Explore hair, nail, makeup and spa appointment requests. The service list is provisional and pricing is not listed — contact us for pricing." number="03 / 06" />
      <div className="service-catalogue">
        {SERVICES.map((group, groupIndex) => <section className="service-group" key={group.category}>
          <div className="service-group-heading" data-reveal>
            <div className="service-group-media"><img src={group.image} alt={group.imageAlt} loading="lazy" /></div>
            <Eyebrow>0{groupIndex + 1} / Services</Eyebrow>
            <h2>{group.category}</h2>
            <p>{group.intro}</p>
          </div>
          <div className="service-list">{group.items.map((service) => <ServiceRow key={service.name} service={service} index={index++} />)}</div>
        </section>)}
      </div>
      <div className="catalogue-note section-wrap"><p>Have a question about which service to request? Send a message and describe your hair, nails or treatment needs. {PRICING_NOTE}</p><a href={whatsappUrl(GENERAL_MESSAGE)} className="text-arrow" target="_blank" rel="noreferrer">Ask the salon <ArrowUpRight size={16} /></a></div>
    </>
  );
}

function GalleryLightbox({ image, images, onClose, onMove }) {
  const dialogRef = useRef(null);
  useEffect(() => {
    dialogRef.current?.focus();
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onMove(1);
      if (event.key === 'ArrowLeft') onMove(-1);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose, onMove]);
  return <div className="lightbox" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="lightbox-panel" role="dialog" aria-modal="true" aria-labelledby="lightbox-title" tabIndex={-1} ref={dialogRef}>
      <button className="lightbox-close" type="button" aria-label="Close image preview" onClick={onClose}><X size={22} /></button>
      <button className="lightbox-nav lightbox-prev" type="button" aria-label="Previous image" onClick={() => onMove(-1)}><ChevronLeft size={23} /></button>
      <figure><img src={image.src} alt={image.alt} /><figcaption><span id="lightbox-title">{image.title}</span><small>Dorahs Salon &amp; Spa · individual results may vary{image.credit ? <> · <a href={image.source} target="_blank" rel="noreferrer">Photo by {image.credit}</a></> : null}</small></figcaption></figure>
      <button className="lightbox-nav lightbox-next" type="button" aria-label="Next image" onClick={() => onMove(1)}><ChevronRight size={23} /></button>
      <span className="lightbox-count">{images.indexOf(image) + 1} / {images.length}</span>
    </section>
  </div>;
}

function GalleryPage() {
  const [category, setCategory] = useState('All');
  const [activeImage, setActiveImage] = useState(null);
  const filteredImages = useMemo(() => category === 'All' ? GALLERY : GALLERY.filter((image) => image.categories.includes(category)), [category]);
  const moveImage = useCallback((direction) => {
    if (!activeImage || filteredImages.length < 2) return;
    const current = filteredImages.findIndex((image) => image.src === activeImage.src);
    const next = (current + direction + filteredImages.length) % filteredImages.length;
    setActiveImage(filteredImages[next]);
  }, [activeImage, filteredImages]);
  return (
    <>
      <PageIntro eyebrow="Our gallery" title="A little room" italic="to imagine." body="A look at the hairstyles, nails and beauty looks we love. Images are for inspiration and individual results may vary." number="04 / 06" />
      <section className="gallery-page section-wrap">
        <div className="gallery-disclaimer"><span className="disclaimer-icon"><Sparkles size={17} /></span><p><strong>Style inspiration.</strong> Browse a selection of hair, nail and beauty looks. Want a similar finish? Message the salon to discuss your appointment.</p></div>
        <div className="gallery-filters" role="group" aria-label="Filter gallery images">
          {GALLERY_CATEGORIES.map((item) => <button key={item} className={category === item ? 'filter-chip active' : 'filter-chip'} type="button" onClick={() => setCategory(item)} aria-pressed={category === item}>{item}</button>)}
        </div>
        <div className="gallery-grid">
          {filteredImages.map((image, index) => <button className={`gallery-card gallery-card-${(index % 3) + 1}`} type="button" key={image.src} onClick={() => setActiveImage(image)} data-reveal aria-label={`Open image: ${image.title}`}>
            <span className="gallery-photo-wrap"><img src={image.src} alt={image.alt} loading="lazy" /><span className="photo-label">Gallery</span><span className="gallery-open"><ArrowUpRight size={18} /></span></span>
            <span className="gallery-caption"><span><strong>{image.title}</strong><small>Salon inspiration</small></span><span className="gallery-caption-mark">{String(index + 1).padStart(2, '0')}</span></span>
          </button>)}
        </div>
      </section>
      {activeImage && <GalleryLightbox image={activeImage} images={filteredImages} onClose={() => setActiveImage(null)} onMove={moveImage} />}
    </>
  );
}

function ReviewsPage({ navigate }) {
  const reviewCount = REVIEWS.reduce((total, group) => total + group.items.length, 0);
  return (
    <>
      <PageIntro eyebrow="Reviews" title="Kind words," italic="shared with care." body="A selection of customer feedback shared publicly about Dorahs Salon & Spa, shown as written." number="05 / 06" />
      <section className="reviews-page section-wrap">
        <div className="reviews-banner" data-reveal>
          <div className="reviews-banner-lead">
            <ReviewStars size={20} />
            <strong className="reviews-banner-count">{reviewCount}</strong>
            <span className="reviews-banner-label">review excerpts<br />shared by clients</span>
          </div>
          <p>Kind words about hair, nails, braiding and beauty at Dorahs Salon &amp; Spa — shown as written.</p>
        </div>
        {GOOGLE_RATING.verified && (
          <div className="reviews-rating" data-reveal>
            <span className="reviews-score">{GOOGLE_RATING.score.toFixed(1)}</span>
            <span className="trust-stars" aria-hidden="true">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={16} fill="currentColor" strokeWidth={0} />)}</span>
            <span className="reviews-count">Google rating · {GOOGLE_RATING.count} reviews</span>
          </div>
        )}
        <div className="review-groups">
          {REVIEWS.map((group, gi) => (
            <div className="review-group" key={group.category} data-reveal>
              <div className="review-group-head">
                <span className="review-group-index">{String(gi + 1).padStart(2, '0')}</span>
                <h2 className="review-group-title">{group.category}</h2>
                <span className="review-group-line" aria-hidden="true" />
              </div>
              <div className="review-grid">
                {group.items.map((review, i) => (
                  <figure className="review-card" key={i}>
                    <span className="review-card-mark" aria-hidden="true">“</span>
                    <ReviewStars rating={review.rating} />
                    <blockquote>{review.quote}</blockquote>
                    <figcaption><span className="review-author">{review.name}</span><span className="review-source">{REVIEWS_NOTE}</span></figcaption>
                  </figure>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="reviews-actions" data-reveal>
          <a className="button button-dark" href={whatsappUrl('Hello Dorahs Salon & Spa! I would like to share feedback about my visit.')} target="_blank" rel="noreferrer">Share your experience <ArrowUpRight size={16} /></a>
          <a className="button button-outline" href={BUSINESS.directionsUrl} target="_blank" rel="noreferrer">Find us on Google Maps <Navigation size={16} /></a>
        </div>
        <p className="reviews-note" data-reveal>Prefer to talk to us first? Call <a href={`tel:${BUSINESS.phone}`}>{BUSINESS.phoneDisplay}</a> or message us on WhatsApp.</p>
      </section>
      <BookingBand navigate={navigate} />
    </>
  );
}

function formatBookingMessage(booking) {
  return `Hello Dorahs Salon & Spa!\n\nI would like to request an appointment.\n\nName: ${booking.name}\nPhone: ${booking.phone}\nService: ${booking.service}\nPreferred Date: ${booking.date}\nPreferred Time: ${booking.time}\nAdditional Notes: ${booking.message || 'None'}\n\nPlease confirm availability and pricing.\n\nThank you!`;
}

function BookingForm() {
  const [booking, setBooking] = useState({ name: '', phone: '', service: '', date: '', time: '', message: '' });
  const [review, setReview] = useState(null);
  const [phoneError, setPhoneError] = useState('');
  const localDate = (() => { const date = new Date(); date.setMinutes(date.getMinutes() - date.getTimezoneOffset()); return date.toISOString().slice(0, 10); })();
  const update = (event) => {
    setBooking((current) => ({ ...current, [event.target.name]: event.target.value }));
    if (event.target.name === 'phone') setPhoneError('');
  };
  const submit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    if (!/^\+?[0-9][0-9\s()\-]{6,19}$/.test(booking.phone.trim())) {
      setPhoneError('Enter a valid phone number, including country code if available.');
      return;
    }
    setReview({ ...booking, phone: booking.phone.trim() });
  };
  const message = review ? formatBookingMessage(review) : '';
  return (
    <>
      <form className="booking-form" id="booking" onSubmit={submit}>
        <div className="form-heading"><Eyebrow>Appointment request</Eyebrow><h2>Let’s start<br /><em>with a message.</em></h2><p>Share a few details and we’ll prepare a WhatsApp message for the salon.</p></div>
        <div className="form-grid">
          <label>Full name<input name="name" type="text" autoComplete="name" value={booking.name} onChange={update} placeholder="Your name" required maxLength={90} /></label>
          <label>Phone number<input name="phone" type="tel" autoComplete="tel" inputMode="tel" value={booking.phone} onChange={update} placeholder="+254 742 664750" required minLength={7} maxLength={20} pattern="[+0-9() -]{7,20}" aria-describedby={phoneError ? 'phone-error' : 'phone-help'} /><small id={phoneError ? 'phone-error' : 'phone-help'} className={phoneError ? 'field-error' : 'field-help'}>{phoneError || 'Include your country code if you can.'}</small></label>
          <label>Preferred service<select name="service" value={booking.service} onChange={update} required><option value="">Choose a service</option>{SERVICES.map((group) => <optgroup label={group.category} key={group.category}>{group.items.map((service) => <option key={service.name} value={service.name}>{service.name}</option>)}</optgroup>)}</select></label>
          <label>Preferred date<input name="date" type="date" value={booking.date} onChange={update} min={localDate} required /></label>
          <label>Preferred time<input name="time" type="time" value={booking.time} onChange={update} required /></label>
          <label className="form-wide">Additional message<textarea name="message" value={booking.message} onChange={update} rows="4" maxLength={500} placeholder="Anything you would like us to know?" /></label>
        </div>
        <button type="submit" className="button button-dark form-submit">Review WhatsApp message <ArrowUpRight size={16} /></button>
        <p className="form-note"><span><Check size={14} /></span> This is an appointment request, not a confirmed booking. The salon will confirm availability and pricing.</p>
        <p className="privacy-note">Your details are placed in a message you choose to send. This website does not store or submit them.</p>
      </form>
      {review && <div className="lightbox booking-review" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setReview(null); }}>
        <section className="review-panel" role="dialog" aria-modal="true" aria-labelledby="review-title" tabIndex={-1}>
          <button className="lightbox-close" type="button" aria-label="Close message review" onClick={() => setReview(null)}><X size={21} /></button>
          <Eyebrow>Before you send</Eyebrow><h2 id="review-title">Review your<br /><em>appointment request.</em></h2>
          <p className="review-caveat">This message asks about availability. Your appointment is not confirmed until the salon replies.</p>
          <pre className="message-preview">{message}</pre>
          <div className="review-actions"><button type="button" className="button button-outline" onClick={() => setReview(null)}>Edit details</button><a className="button button-dark" href={whatsappUrl(message)} target="_blank" rel="noreferrer" onClick={() => setReview(null)}>Continue to WhatsApp <ArrowUpRight size={16} /></a></div>
        </section>
      </div>}
    </>
  );
}

function ContactPage() {
  return (
    <>
      <PageIntro eyebrow="Contact & bookings" title="Say hello," italic="we’re listening." body="Send an appointment request to the salon on WhatsApp, or get in touch directly. A request is not confirmed until the salon replies." number="06 / 06" />
      <section className="contact-layout section-wrap">
        <aside className="contact-details" data-reveal>
          <Eyebrow>Visit or get in touch</Eyebrow>
          <h2>Find us in<br /><em>Nakuru.</em></h2>
          <p className="contact-locality"><MapPin size={17} /> {BUSINESS.address.building}</p>
          <p className="contact-location-note">{BUSINESS.address.street}, {BUSINESS.address.city}, {BUSINESS.address.country}. Ask the salon for any additional directions when arranging your visit.</p>
          <div className="contact-cta-row">
            <a className="button button-dark" href={`tel:${BUSINESS.phone}`}><Phone size={15} /> Call Now</a>
            <a className="button button-outline" href={whatsappUrl(GENERAL_MESSAGE)} target="_blank" rel="noreferrer"><MessageCircle size={15} /> WhatsApp Us</a>
            <a className="button button-outline" href={BUSINESS.directionsUrl} target="_blank" rel="noreferrer"><Navigation size={15} /> Directions</a>
          </div>
          <div className="contact-detail-list">
            <a href={`tel:${BUSINESS.phone}`}><span><Phone size={17} /></span><span><small>Call the salon</small><strong>{BUSINESS.phoneDisplay}</strong></span><ArrowUpRight size={15} /></a>
            <a href={whatsappUrl(GENERAL_MESSAGE)} target="_blank" rel="noreferrer"><span><MessageCircle size={17} /></span><span><small>WhatsApp</small><strong>{BUSINESS.phoneDisplay}</strong></span><ArrowUpRight size={15} /></a>
            <a href={BUSINESS.directionsUrl} target="_blank" rel="noreferrer"><span><MapPin size={17} /></span><span><small>Location</small><strong>{BUSINESS.address.building}</strong></span><ArrowUpRight size={15} /></a>
          </div>
          <div className="contact-social">
            <h3>Follow the salon</h3>
            <SocialLinks />
          </div>
          <div className="hours-block">
            <h3><Clock3 size={17} /> Opening hours</h3>
            <ul className="hours-table">
              {HOURS.map((entry) => <li key={entry.day} className={entry.hours === 'Closed' ? 'is-closed' : ''}><span>{entry.day}</span><span>{entry.hours}</span></li>)}
            </ul>
            <p className="hours-note">{HOURS_NOTE}</p>
          </div>
        </aside>
        <div className="booking-form-wrap" data-reveal><BookingForm /></div>
      </section>
    </>
  );
}

function NotFound({ navigate }) {
  return <section className="not-found section-wrap"><Eyebrow>Page not found</Eyebrow><h1>We couldn’t find<br /><em>that page.</em></h1><RouteLink to="/" navigate={navigate} className="button button-dark">Back to home <ArrowRight size={16} /></RouteLink></section>;
}

export default function App() {
  const [route, setRoute] = useState(() => `${window.location.pathname}${window.location.hash}`);
  const page = routeFrom(route.split('#')[0]);
  const navigate = useCallback((event, to) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const destination = new URL(to, window.location.origin);
    const nextRoute = `${destination.pathname}${destination.hash}`;
    if (nextRoute === route) {
      if (destination.hash) document.querySelector(destination.hash)?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    window.history.pushState({}, '', nextRoute);
    setRoute(nextRoute);
  }, [route]);
  useEffect(() => {
    const onPopState = () => setRoute(`${window.location.pathname}${window.location.hash}`);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);
  useEffect(() => {
    const hash = route.split('#')[1];
    if (hash) window.setTimeout(() => document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [route]);
  useReveal(page);
  return (
    <div className="site-shell">
      <Meta page={page} />
      <Header page={page} navigate={navigate} />
      <main id="main-content">
        {page === '/' && <HomePage navigate={navigate} />}
        {page === '/about' && <AboutPage navigate={navigate} />}
        {page === '/services' && <ServicesPage />}
        {page === '/gallery' && <GalleryPage />}
        {page === '/reviews' && <ReviewsPage navigate={navigate} />}
        {page === '/contact' && <ContactPage />}
        {page === '/not-found' && <NotFound navigate={navigate} />}
      </main>
      <Footer navigate={navigate} />
      <WhatsAppFloat />
    </div>
  );
}
