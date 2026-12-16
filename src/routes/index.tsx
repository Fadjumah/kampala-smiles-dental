import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useRef, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { ArrowDown, ArrowRight, ArrowUpRight, CalendarDays, Check, Clock3, HeartHandshake, MapPin, Menu, MessageCircle, Phone, ShieldCheck, Sparkles, X } from 'lucide-react';
// Use repository-local images: Lovable's /__l5e asset proxy is not available on GitHub Pages.
const reception = { url: `${import.meta.env.BASE_URL}clinic-reception.png` };
const treatment = { url: `${import.meta.env.BASE_URL}clinic-treatment.png` };
const smile = { url: `${import.meta.env.BASE_URL}clinic-smile.png` };
const clinicPhotos = [
  `${import.meta.env.BASE_URL}1797453005791.jpg`,
  `${import.meta.env.BASE_URL}1797453208831.jpg`,
  `${import.meta.env.BASE_URL}1797453213933.jpg`,
  `${import.meta.env.BASE_URL}1797453218454.jpg`,
];

const clinicName = 'Turkish Esthetic Dental Clinic';
const mapUrl = 'https://www.google.com/maps/search/?api=1&query=Turkish+Esthetic+Dental+Clinic+Kansanga+Kampala';
const whatsapp = 'https://wa.me/256779535076?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20an%20appointment.';
const services = [
  { title: 'Dental Extraction', category: 'RESTORATIVE CARE', description: 'Thoughtful care when a tooth needs to be removed. Your comfort comes first.', image: clinicPhotos[0], position: '50% 55%', detail: 'An assessment helps determine whether a tooth can be preserved or needs to be removed. Your dentist will explain the procedure, local anaesthesia, and the aftercare you will need. Contact the clinic to discuss tooth pain or a recommended extraction.' },
  { title: 'Teeth Cleaning', category: 'PREVENTIVE CARE', description: 'A fresh start for your smile, with professional cleaning and personalised guidance.', image: clinicPhotos[1], position: '50% 50%', detail: 'Professional cleaning helps remove plaque and tartar that everyday brushing may miss. Ask the clinic about a check-up, gum health, and a suitable cleaning schedule for your needs.' },
  { title: 'Crowns & Veneers', category: 'COSMETIC DENTISTRY', description: 'Explore a natural-looking smile that feels beautifully, confidently you.', image: clinicPhotos[2], position: '50% 50%', detail: 'Crowns and veneers are different options for restoring or changing the appearance of teeth. A clinical assessment is needed to understand suitability, preparation, materials, and long-term care. Confirm available treatments with the clinic.' },
  { title: 'Dental Check-ups', category: 'EVERYDAY DENTISTRY', description: 'Understand your oral health and take the next step with confidence.', image: clinicPhotos[3], position: '50% 50%', detail: 'A dental check-up is an opportunity to discuss symptoms, assess your teeth and gums, and plan appropriate care. Ask the clinic what to expect at your first visit and whether imaging is needed.' },
];
const faqs = [
  ['Where is the clinic located?', 'You can find Turkish Esthetic Dental Clinic in Kansanga, along Ggaba Road near Kampala International University (KIU), Kampala. Use the directions link below to find the clinic on Google Maps.'],
  ['How do I arrange an appointment?', 'Call or send the clinic a WhatsApp message to ask about available appointments. The clinic will confirm your visit directly; using this website does not automatically reserve a time.'],
  ['Can I visit for a tooth extraction?', 'Yes, dental extraction is offered. Your dentist will assess the tooth, discuss appropriate options, and explain the procedure and aftercare before treatment.'],
  ['What will my treatment cost?', 'Costs depend on your assessment and the treatment you need. Please contact the clinic for current fees and ask for an explanation of your treatment plan before proceeding.'],
];

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Turkish Esthetic Dental Clinic | A New Smile in Kampala' },
    { name: 'description', content: 'Discover dental care at Turkish Esthetic Dental Clinic in Kansanga, Ggaba Road near KIU, Kampala. Enquire about dental extraction and your next appointment.' },
    { property: 'og:title', content: 'Turkish Esthetic Dental Clinic | Kampala' },
    { property: 'og:description', content: 'Your smile. Our passion. Dental care in Kansanga, Kampala.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Index,
});

function Tooth({ size = 24, strokeWidth = 1.5, className }: { size?: number; strokeWidth?: number; className?: string }) {
  return <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth={strokeWidth * 2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><path d="M32 16c-6-4-16-3-17 6-1 7 4 12 5 20 1 9 4 11 6 3l3-10c1-4 5-4 6 0l3 10c2 8 5 6 6-3 1-8 6-13 5-20-1-9-11-10-17-6Z" /><path d="m27 14 9 6" /></svg>;
}

function Brand({ footer = false }: { footer?: boolean }) {
  return <a href={import.meta.env.BASE_URL} aria-label="Turkish Esthetic Dental Clinic home" className={`brand ${footer ? 'footer-brand' : ''}`}><Tooth strokeWidth={1.3} /><span>turkish esthetic<small>D E N T A L  C L I N I C</small></span></a>;
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showPhones, setShowPhones] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [activeTreatment, setActiveTreatment] = useState<number | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [treatmentsInView, setTreatmentsInView] = useState(false);
  const treatmentSectionRef = useRef<HTMLElement | null>(null);
  useEffect(() => setHydrated(true), []);
  useEffect(() => {
    const section = treatmentSectionRef.current;
    if (!section || treatmentsInView) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setTreatmentsInView(true);
        observer.disconnect();
      }
    }, { threshold: 0.12 });
    observer.observe(section);
    return () => observer.disconnect();
  }, [treatmentsInView]);
  const selected = activeTreatment === null ? undefined : services[activeTreatment];
  return <div id="home" data-testid={hydrated ? 'clinic-ready' : 'clinic-loading'}>
    <div className="topbar"><div className="container topbar-inner"><span><strong>Dental care in Kampala</strong><i />Kansanga, Ggaba Road</span><a href={mapUrl} target="_blank" rel="noreferrer"><MapPin size={12} /> Get directions <ArrowUpRight size={12} /></a><span className="topbar-right"><HeartHandshake size={13} /> Your smile. Our passion.</span></div></div>
    <div className="hero-shell">
      <img className="hero-image" src={reception.url} alt="Architectural concept of a welcoming contemporary dental clinic reception" width={1792} height={1008} fetchPriority="high" />
      <div className="hero-shade" />
      <header className="site-header"><div className="container header-inner"><Brand /><nav aria-label="Main navigation" className="desktop-nav"><a className="nav-active" href={import.meta.env.BASE_URL}>Home</a><a href={`${import.meta.env.BASE_URL}treatments/`}>Treatments</a><a href={`${import.meta.env.BASE_URL}clinic/`}>Our Clinic</a><a href={`${import.meta.env.BASE_URL}patient-care/`}>Patient Care</a><a href={`${import.meta.env.BASE_URL}contact/`}>Contact</a></nav><button className="header-book pill outline-light" onClick={() => setBookingOpen(true)}>Book a visit <ArrowUpRight size={15} /></button><button className="menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button></div>
        {menuOpen && <nav className="mobile-nav" aria-label="Mobile navigation">{[['Home', import.meta.env.BASE_URL], ['Treatments', `${import.meta.env.BASE_URL}treatments/`], ['Our Clinic', `${import.meta.env.BASE_URL}clinic/`], ['Patient Care', `${import.meta.env.BASE_URL}patient-care/`], ['Contact', `${import.meta.env.BASE_URL}contact/`]].map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}<ArrowUpRight size={16} /></a>)}</nav>}
      </header>
      <main className="hero container"><div className="hero-copy"><span className="eyebrow hero-eyebrow"><span /> DENTAL CLINIC IN KAMPALA</span><h1>A New <em>Smile,</em><br />A New <em>Confidence.</em></h1><p>Thoughtful dental care. Beautiful, healthy smiles.<br className="desktop-break" /> Right here in the heart of Kansanga.</p><div className="hero-actions"><button className="pill solid-light" onClick={() => setBookingOpen(true)}><CalendarDays size={17} /> Book an Appointment <ArrowUpRight size={16} /></button><a className="pill glass" href={`${import.meta.env.BASE_URL}treatments/`}>Explore Treatments <ArrowUpRight size={17} /></a></div></div><div className="hero-bottom"><span>KANSANGA, KAMPALA <i /> DENTAL CARE <i /> HEALTHY SMILES</span><a href={`${import.meta.env.BASE_URL}treatments/`}>SCROLL TO DISCOVER <ArrowDown size={15} /></a><span className="hero-bottom-note">Care that puts you first.</span></div></main>
    </div>
    <section className="care-strip"><div className="container care-strip-inner"><div><ShieldCheck /><span>Comfort-focused care<small>A reassuring approach at every step</small></span></div><div><Sparkles /><span>A smile that feels like you<small>Personalised to your dental needs</small></span></div><div><MapPin /><span>Right here in Kansanga<small>Ggaba Road, near KIU</small></span></div></div></section>
    <section id="treatments" ref={treatmentSectionRef} className="section treatments-section"><div className="container"><div className="section-heading"><div><span className="eyebrow">CARE FOR EVERY SMILE</span><h2>Modern Care,<br /><em>Healthy Smiles.</em></h2></div><div className="heading-aside"><p>From everyday dental care to a more confident smile.<br />Your journey starts with a conversation.</p><a className="text-link" href={`${import.meta.env.BASE_URL}treatments/`}>Explore our treatments <ArrowUpRight size={17} /></a></div></div><div id="treatment-cards" className={`treatment-carousel-viewport ${treatmentsInView ? 'is-animating' : ''}`} aria-label="Featured dental treatments">
      <div className="treatment-grid">
        {[...services, ...services].map((service, slideIndex) => {
          const index = slideIndex % services.length;
          const duplicate = slideIndex >= services.length;
          return <button key={`${service.title}-${slideIndex}`} className="treatment-card" onClick={() => setActiveTreatment(index)} aria-label={`Learn about ${service.title}`} tabIndex={duplicate ? -1 : 0} aria-hidden={duplicate}>
            <div className="treatment-image"><img src={service.image} alt={duplicate ? '' : `Dental clinic photograph for ${service.title}`} width={1472} height={1104} loading={slideIndex < services.length ? 'eager' : 'lazy'} style={{ objectPosition: service.position }} /><span className="card-arrow"><ArrowUpRight size={21} /></span><span className="image-index">0{index + 1}</span></div>
            <div className="treatment-copy"><span className="eyebrow">{service.category}</span><h3>{service.title}</h3><p>{service.description}</p></div>
          </button>;
        })}
      </div>
    </div><div className="treatment-foot"><span>Treatment suitability is determined after a dental assessment.</span><button className="text-link" onClick={() => setBookingOpen(true)}>Not sure where to start? Let’s talk <ArrowRight size={16} /></button></div></div></section>
    <section id="our-clinic" className="section clinic-section"><div className="container clinic-grid"><div className="clinic-picture"><img src={reception.url} width={1792} height={1008} loading="lazy" alt="Concept interior showing the calm atmosphere envisioned for the clinic" /><div className="picture-caption"><MapPin size={17} /><span>Kansanga, Kampala<small>Close to you. Focused on you.</small></span></div><span className="image-label">A VISION OF BETTER DENTAL CARE</span></div><div className="clinic-copy"><span className="eyebrow">WELCOME TO TURKISH ESTHETIC</span><h2>More Than Dentistry.<br /><em>A Personal Experience.</em></h2><p>A healthy smile begins with feeling understood. At Turkish Esthetic Dental Clinic, your visit is an opportunity to talk about your concerns and explore the right care for you.</p><p>Located along Ggaba Road near Kampala International University, the clinic brings dental care closer to the Kansanga community.</p><div className="clinic-checks"><span><Check size={16} /> Care tailored to your needs</span><span><Check size={16} /> Clear conversations about treatment</span><span><Check size={16} /> Convenient Kansanga location</span></div><a className="pill solid-navy" href={`${import.meta.env.BASE_URL}contact/`}>Discover your next step <ArrowUpRight size={17} /></a></div></div></section>
    <section id="patient-care" className="section journey-section"><div className="container"><div className="section-heading"><div><span className="eyebrow">YOUR COMFORT, AT EVERY STEP</span><h2>A Better Dental Experience.<br /><em>From the First Hello.</em></h2></div><p className="heading-aside">Simple steps. Clear guidance.<br />A little more confidence along the way.</p></div><div className="journey-grid">{[['01', 'Let’s get acquainted', 'Tell the clinic what’s on your mind. Ask questions and arrange a time to visit.', MessageCircle], ['02', 'Understand your smile', 'Meet your dentist, discuss your concerns, and explore your treatment options.', Tooth], ['03', 'Take the next step', 'Make an informed decision about your care, with guidance on what comes next.', HeartHandshake]].map(([number, title, text, Icon]) => { const StepIcon = Icon as typeof Tooth; return <div className="journey-card" key={String(number)}><div className="journey-top"><span>{String(number)}</span><StepIcon size={25} strokeWidth={1.3} /></div><h3>{String(title)}</h3><p>{String(text)}</p></div>; })}</div></div></section>
    <section className="smile-banner"><img src={smile.url} alt="Illustrative portrait celebrating a confident, healthy smile" width={1472} height={1104} loading="lazy" /><div className="smile-shade" /><div className="container smile-content"><span className="eyebrow">SMALL STEPS. LIFE-CHANGING CONFIDENCE.</span><h2>Your Smile Is Personal.<br /><em>Your Care Should Be, Too.</em></h2><button className="pill solid-light" onClick={() => setBookingOpen(true)}>Let’s talk about your smile <ArrowUpRight size={17} /></button></div></section>
    <section className="section faq-section"><div className="container faq-grid"><div><span className="eyebrow">A LITTLE CLARITY BEFORE YOUR VISIT</span><h2>Good Questions.<br /><em>Helpful Answers.</em></h2><p>Something else on your mind?<br />The clinic is just a conversation away.</p><a href={whatsapp} className="text-link" target="_blank" rel="noreferrer">Ask us on WhatsApp <ArrowUpRight size={17} /></a></div><div className="faq-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}<span className="faq-plus">+</span></summary><p>{answer}</p></details>)}</div></div></section>
    <section id="contact" className="contact-section"><div className="container contact-grid"><div><span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span><h2>Let’s Make Room<br />for Your <em>Smile.</em></h2><p>Visit Turkish Esthetic Dental Clinic in Kansanga.<br />We look forward to hearing from you.</p><div className="contact-actions"><a className="pill solid-light" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={18} /> Enquire on WhatsApp <ArrowUpRight size={17} /></a><a className="pill outline-light" href="tel:+256779535076"><Phone size={16} /> Call the clinic</a></div></div><div className="contact-details"><div><MapPin size={22} /><span><small>FIND US</small>Kansanga, Ggaba Road<br />Near Kampala International University<br />Kampala, Uganda<a href={mapUrl} target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={14} /></a></span></div><div><Phone size={21} /><span><small>LET’S TALK</small><a href="tel:+256779535076">+256 779 535 076</a></span></div><div><Clock3 size={22} /><span><small>PLAN YOUR VISIT</small>Contact the clinic for current opening hours<br />and appointment availability.</span></div></div></div></section>
    <footer><div className="container"><div className="footer-main"><div><Brand footer /><p>Thoughtful care. Confident smiles.<br />Kansanga, Kampala.</p></div><div className="footer-links"><span>EXPLORE</span><a href={`${import.meta.env.BASE_URL}treatments/`}>Our treatments</a><a href={`${import.meta.env.BASE_URL}clinic/`}>Our clinic</a><a href={`${import.meta.env.BASE_URL}patient-care/`}>Your experience</a></div><div className="footer-links"><span>LET’S CONNECT</span><a href={whatsapp} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={13} /></a><a href={mapUrl} target="_blank" rel="noreferrer">Google Maps <ArrowUpRight size={13} /></a><a href={`${import.meta.env.BASE_URL}contact/`}>Contact & location</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Turkish Esthetic Dental Clinic</span><span>Designed around your smile.</span></div><p className="concept-note">Website design concept. Images are illustrative, not photographs of this clinic or its patients. Services, contact details and content require clinic approval before launch.</p></div></footer>
    <div className="floating-contact-wrap">
      {showPhones && <div className="floating-phone-menu"><p>Call the clinic:</p><a href="tel:+256779535076"><Phone size={16} /> +256 779 535 076</a></div>}
      <button className="floating-phone" type="button" onClick={() => setShowPhones(!showPhones)} aria-label={showPhones ? "Close phone menu" : "Show clinic phone number"} aria-expanded={showPhones}>{showPhones ? <X size={27} /> : <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="27" height="27" aria-hidden="true"><path fillRule="evenodd" d="M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 006.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 011.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 01-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5z" clipRule="evenodd"/></svg>}</button>
    </div>
    <a className="floating-whatsapp" href={whatsapp} aria-label="Chat with the clinic on WhatsApp" target="_blank" rel="noreferrer"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="27" height="27" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg></a>
    <Dialog.Root open={bookingOpen} onOpenChange={setBookingOpen}><Dialog.Portal><Dialog.Overlay className="modal-overlay" /><Dialog.Content className="clinic-modal"><Dialog.Close className="modal-close" aria-label="Close appointment details"><X size={20} /></Dialog.Close><CalendarDays className="modal-icon" size={32} /><span className="eyebrow">YOUR SMILE STARTS HERE</span><Dialog.Title>Let’s arrange your visit.</Dialog.Title><Dialog.Description>Contact Turkish Esthetic Dental Clinic directly to discuss your needs and confirm an available appointment.</Dialog.Description><a className="pill solid-navy" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={17} /> Enquire on WhatsApp <ArrowUpRight size={17} /></a><a className="pill outline-navy" href="tel:+256779535076"><Phone size={17} /> Call +256 779 535 076</a><div className="modal-location"><MapPin size={16} /><span>Kansanga, Ggaba Road · Near KIU, Kampala</span></div><a className="text-link" href={mapUrl} target="_blank" rel="noreferrer">Find the clinic on Google Maps <ArrowUpRight size={15} /></a><small className="modal-note">An enquiry is not a confirmed booking. The clinic will confirm your appointment directly.</small></Dialog.Content></Dialog.Portal></Dialog.Root>
    <Dialog.Root open={selected !== undefined} onOpenChange={(open) => !open && setActiveTreatment(null)}><Dialog.Portal><Dialog.Overlay className="modal-overlay" /><Dialog.Content className="clinic-modal treatment-modal"><Dialog.Close className="modal-close" aria-label="Close treatment details"><X size={20} /></Dialog.Close><Tooth className="modal-icon" size={32} /><span className="eyebrow">{selected?.category}</span><Dialog.Title>{selected?.title}</Dialog.Title><Dialog.Description>{selected?.detail}</Dialog.Description><button className="pill solid-navy" onClick={() => { setActiveTreatment(null); setBookingOpen(true); }}>Discuss this treatment <ArrowUpRight size={17} /></button><small className="modal-note">Information is general and does not replace advice from your dentist.</small></Dialog.Content></Dialog.Portal></Dialog.Root>
  </div>;
}
