import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { Helmet } from 'react-helmet';
import {
  ArrowRight,
  Building2,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Download,
  FileText,
  Hammer,
  LineChart,
  Mail,
  MapPin,
  Maximize2,
  Phone,
  Ruler,
  ShieldCheck,
  Sofa,
  Wrench,
  X,
} from 'lucide-react';

// Content below mirrors what is already published on the site (About, Services,
// Contact). Anything in [square brackets] is a placeholder for the team to fill
// in with verified figures before the deck is shared.

const LOGO = '/adhirachna-uploads/AdhirachnaVector.png';

const services = [
  { icon: Ruler, title: 'Engineering Designs & Drawings', text: 'Precise designs built for functionality and safety.' },
  { icon: ClipboardList, title: 'Planning & Project Management', text: 'Timely delivery within budget.' },
  { icon: FileText, title: 'Detailed Project Reports (DPR)', text: 'In-depth analysis and recommendations.' },
  { icon: ShieldCheck, title: 'Third Party Verification', text: 'Independent checks against standards.' },
  { icon: LineChart, title: 'Structural Health Monitoring', text: 'Assessing structural integrity over time.' },
  { icon: Wrench, title: 'Structural Maintenance', text: 'Extending the life and safety of structures.' },
  { icon: Building2, title: 'Infrastructure Development', text: 'Resilient, sustainable infrastructure.' },
  { icon: Hammer, title: 'Estimation & Valuation', text: 'Accurate budgeting and financial planning.' },
  { icon: Sofa, title: 'Interior Design', text: 'Functional spaces that look good.' },
];

const steps = [
  { n: '01', title: 'Consultation', text: 'Understand your requirements and project scope.' },
  { n: '02', title: 'Planning', text: 'Timelines, resources and deliverables, agreed up front.' },
  { n: '03', title: 'Execution', text: 'Delivery against the plan with regular progress updates.' },
  { n: '04', title: 'Delivery', text: 'Final handover with quality assurance and client sign-off.' },
];

const capabilities = [
  'Architectural Engineering',
  'Management Consulting',
  'Technical Services',
  'Building Maintenance',
  'Scientific Services',
  'Infrastructure Development',
];

const values = [
  { title: 'Excellence', text: 'The highest quality in every part of our work.' },
  { title: 'Innovation', text: 'Creative, modern solutions to complex engineering problems.' },
  { title: 'Integrity', text: 'Transparent, honest and ethical in every relationship.' },
];

// Selected work, taken from structural drawings published on Scribd under
// "Adhirachna Engineering Solutions" (scribd.com/search?query=adhirachna%20engineering%20solutions).
// Confirm names, clients and scope with the team before sharing the deck.
const projects = [
  {
    sector: 'Aviation & security',
    title: 'CISF infrastructure augmentation, Jodhpur Airport',
    text: 'Structural drawings for CISF barracks: footing layouts, column centre lines and beam layouts.',
  },
  {
    sector: 'Railways',
    title: 'Gangrar station building, Rajasthan',
    text: 'Structural design: column schedules, tie beams, and floor and roof slab details.',
  },
  {
    sector: 'Railways · Industrial',
    title: 'Pre-engineered wagon shed, Loco Workshop Ajmer',
    text: 'Foundations, surge beams, trusses and end-wall details for a broad gauge wagon facility shed.',
  },
  {
    sector: 'Irrigation',
    title: 'Canal rehabilitation',
    text: 'Design of protection walls along rehabilitated canal reaches.',
  },
  {
    sector: 'Water',
    title: 'Intake well',
    text: 'Structural and reinforcement design for a water intake well.',
  },
];

const Placeholder =({ children }: { children: ReactNode }) => (
  <span className="rounded bg-amber-100 px-1.5 text-amber-800 ring-1 ring-amber-300">{children}</span>
);

const SlideFrame = ({
  index,
  total,
  dark = false,
  children,
}: {
  index: number;
  total: number;
  dark?: boolean;
  children: ReactNode;
}) => (
  <section
    className={`deck-slide relative flex w-full flex-col overflow-hidden rounded-2xl p-6 shadow-card sm:p-10 md:aspect-[16/9] md:p-14 ${
      dark ? 'bg-adhirachna-darkblue text-white' : 'bg-white text-adhirachna-dark'
    }`}
  >
    <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-adhirachna-green/10" />
    <div className="pointer-events-none absolute -bottom-32 -left-16 h-80 w-80 rounded-full bg-adhirachna-blue/10" />
    <div className="relative flex flex-1 flex-col">{children}</div>
    <div
      className={`relative mt-6 flex items-center justify-between text-xs ${
        dark ? 'text-white/60' : 'text-adhirachna-gray'
      }`}
    >
      <span className="font-display tracking-wide">Adhirachna Engineering Solutions</span>
      <span>
        {index + 1} / {total}
      </span>
    </div>
  </section>
);

const Eyebrow = ({ children, dark = false }: { children: ReactNode; dark?: boolean }) => (
  <p
    className={`mb-3 text-sm font-semibold uppercase tracking-[0.2em] ${
      dark ? 'text-adhirachna-green' : 'text-adhirachna-blue'
    }`}
  >
    {children}
  </p>
);

const slides: { dark?: boolean; body: ReactNode }[] = [
  {
    dark: true,
    body: (
      <div className="flex flex-1 flex-col justify-center">
        <img src={LOGO} alt="Adhirachna Engineering Solutions" className="mb-8 h-20 w-auto self-start rounded-lg bg-white p-2 md:h-24" />
        <h2 className="font-display text-4xl font-semibold leading-tight md:text-6xl">
          Building the Future <span className="text-adhirachna-green">Together</span>
        </h2>
        <p className="mt-6 max-w-2xl text-lg text-white/80 md:text-xl">
          Infrastructure development and engineering consultancy, based in Jaipur, Rajasthan.
        </p>
        <p className="mt-10 text-sm text-white/60">Company overview</p>
      </div>
    ),
  },
  {
    body: (
      <div className="grid flex-1 items-center gap-10 md:grid-cols-2">
        <div>
          <Eyebrow>Who we are</Eyebrow>
          <h2 className="font-display text-3xl font-semibold text-adhirachna-darkblue md:text-4xl">
            A growing engineering consultancy, founded in August 2023
          </h2>
          <p className="mt-5 text-adhirachna-gray md:text-lg">
            Co-founded by Anurag Pareek, Adhirachna brings engineers, designers and consultants together to take
            infrastructure projects from first idea to finished work, with a focus on sustainable development and
            long-term performance.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {capabilities.map((c) => (
            <div key={c} className="flex items-center rounded-xl bg-adhirachna-light p-4">
              <CheckCircle className="mr-3 h-5 w-5 flex-shrink-0 text-adhirachna-green" />
              <span className="font-medium text-adhirachna-darkblue">{c}</span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    body: (
      <div className="flex flex-1 flex-col">
        <Eyebrow>What we do</Eyebrow>
        <h2 className="font-display text-3xl font-semibold text-adhirachna-darkblue md:text-4xl">
          End-to-end engineering services
        </h2>
        <div className="mt-8 grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-start rounded-xl border border-adhirachna-lightgray p-4">
              <div className="mr-3 rounded-lg bg-adhirachna-blue/10 p-2">
                <Icon className="h-5 w-5 text-adhirachna-blue" />
              </div>
              <div>
                <h3 className="font-semibold text-adhirachna-darkblue">{title}</h3>
                <p className="text-sm text-adhirachna-gray">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    body: (
      <div className="flex flex-1 flex-col">
        <Eyebrow>How we work</Eyebrow>
        <h2 className="font-display text-3xl font-semibold text-adhirachna-darkblue md:text-4xl">
          A clear process, from brief to handover
        </h2>
        <div className="mt-10 grid flex-1 grid-cols-1 gap-6 md:grid-cols-4">
          {steps.map((s, i) => (
            <div key={s.n} className="relative rounded-xl bg-adhirachna-light p-6">
              <div className="font-display text-4xl font-semibold text-adhirachna-green">{s.n}</div>
              <h3 className="mt-3 text-lg font-semibold text-adhirachna-darkblue">{s.title}</h3>
              <p className="mt-2 text-sm text-adhirachna-gray">{s.text}</p>
              {i < steps.length - 1 && (
                <ArrowRight className="absolute -right-5 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-adhirachna-blue md:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    dark: true,
    body: (
      <div className="flex flex-1 flex-col">
        <Eyebrow dark>Why Adhirachna</Eyebrow>
        <h2 className="font-display text-3xl font-semibold md:text-4xl">What clients can count on</h2>
        <div className="mt-10 grid flex-1 grid-cols-1 gap-6 md:grid-cols-3">
          {values.map((v) => (
            <div key={v.title} className="rounded-xl border border-white/15 bg-white/5 p-6">
              <h3 className="font-display text-2xl font-semibold text-adhirachna-green">{v.title}</h3>
              <p className="mt-3 text-white/80">{v.text}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    body: (
      <div className="flex flex-1 flex-col">
        <Eyebrow>Track record</Eyebrow>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-3xl font-semibold text-adhirachna-darkblue md:text-4xl">
            Selected work
          </h2>
          <p className="text-sm text-adhirachna-gray">
            <Placeholder>[#]</Placeholder> projects delivered · <Placeholder>[#]</Placeholder> clients served
          </p>
        </div>
        <div className="mt-6 grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <div key={p.title} className="rounded-xl border border-adhirachna-lightgray p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-adhirachna-green">{p.sector}</p>
              <h3 className="mt-1 font-semibold leading-snug text-adhirachna-darkblue">{p.title}</h3>
              <p className="mt-1 text-sm text-adhirachna-gray">{p.text}</p>
            </div>
          ))}
          <div className="flex items-center rounded-xl bg-adhirachna-darkblue p-4 text-white">
            <p className="text-sm text-white/85">
              Structural design across aviation, railway, irrigation and water infrastructure.
            </p>
          </div>
        </div>
      </div>
    ),
  },
  {
    body: (
      <div className="grid flex-1 items-center gap-10 md:grid-cols-2">
        <div>
          <Eyebrow>Where we're going</Eyebrow>
          <h2 className="font-display text-3xl font-semibold text-adhirachna-darkblue md:text-4xl">
            Growth plan
          </h2>
          <ul className="mt-6 space-y-4">
            {[1, 2, 3].map((n) => (
              <li key={n} className="flex items-start">
                <CheckCircle className="mr-3 mt-0.5 h-5 w-5 flex-shrink-0 text-adhirachna-green" />
                <Placeholder>[Goal {n} for the next 12 to 24 months]</Placeholder>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl bg-adhirachna-darkblue p-8 text-white">
          <Eyebrow dark>The opportunity</Eyebrow>
          <p className="text-lg text-white/85">
            <Placeholder>[What you are looking for: partnerships, tenders, funding, hiring]</Placeholder>
          </p>
        </div>
      </div>
    ),
  },
  {
    dark: true,
    body: (
      <div className="grid flex-1 items-center gap-10 md:grid-cols-2">
        <div>
          <Eyebrow dark>Let's build together</Eyebrow>
          <h2 className="font-display text-4xl font-semibold md:text-5xl">Get in touch</h2>
          <p className="mt-5 text-white/80 md:text-lg">
            Tell us about your project and we'll set up a consultation.
          </p>
        </div>
        <ul className="space-y-5 text-white/90">
          <li className="flex items-start">
            <MapPin className="mr-4 mt-1 h-5 w-5 flex-shrink-0 text-adhirachna-green" />
            <span>
              Utsav Apartment, 28/E/303, Sector 28,
              <br />
              Pratap Nagar, Jaipur, Rajasthan 302033
            </span>
          </li>
          <li className="flex items-center">
            <Phone className="mr-4 h-5 w-5 flex-shrink-0 text-adhirachna-green" />
            <a href="tel:+919782812009" className="hover:text-adhirachna-green">+91 97828 12009</a>
          </li>
          <li className="flex items-center">
            <Mail className="mr-4 h-5 w-5 flex-shrink-0 text-adhirachna-green" />
            <a href="mailto:info@adhirachna.com" className="hover:text-adhirachna-green">info@adhirachna.com</a>
          </li>
        </ul>
      </div>
    ),
  },
];

const PitchDeck = () => {
  const [presenting, setPresenting] = useState(false);
  const [current, setCurrent] = useState(0);
  const presenterRef = useRef<HTMLDivElement>(null);
  const total = slides.length;

  const go = useCallback((delta: number) => {
    setCurrent((c) => Math.min(total - 1, Math.max(0, c + delta)));
  }, [total]);

  const startPresenting = (index = 0) => {
    setCurrent(index);
    setPresenting(true);
  };

  const stopPresenting = useCallback(() => {
    setPresenting(false);
    if (document.fullscreenElement) document.exitFullscreen().catch(() => undefined);
  }, []);

  useEffect(() => {
    if (!presenting) return;
    presenterRef.current?.requestFullscreen?.().catch(() => undefined);

    const onKey = (e: KeyboardEvent) => {
      if (['ArrowRight', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); go(1); }
      if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); go(-1); }
      if (e.key === 'Escape') stopPresenting();
    };
    const onFullscreenChange = () => { if (!document.fullscreenElement) setPresenting(false); };

    window.addEventListener('keydown', onKey);
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('fullscreenchange', onFullscreenChange);
    };
  }, [presenting, go, stopPresenting]);

  return (
    <>
      <Helmet>
        <title>Pitch Deck | Adhirachna Engineering Solutions</title>
        <meta
          name="description"
          content="Company overview of Adhirachna Engineering Solutions: who we are, what we do, how we work and how to reach us."
        />
      </Helmet>

      {/* Print: one slide per landscape page, nothing else. */}
      <style>{`
        @media print {
          @page { size: A4 landscape; margin: 0; }
          header, footer, .deck-chrome { display: none !important; }
          body { background: #fff !important; }
          .deck-list { padding: 0 !important; max-width: none !important; gap: 0 !important; }
          .deck-slide { aspect-ratio: auto !important; height: 100vh; border-radius: 0 !important;
                        box-shadow: none !important; break-after: page; page-break-after: always;
                        -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          .deck-slide:last-child { break-after: auto; page-break-after: auto; }
        }
      `}</style>

      <div className="bg-adhirachna-light pt-32">
        <div className="deck-chrome mx-auto max-w-6xl px-6 pb-8 pt-12 md:px-10">
          <h1 className="text-4xl font-bold text-adhirachna-darkblue md:text-5xl">Pitch Deck</h1>
          <p className="mt-4 max-w-2xl text-lg text-adhirachna-gray">
            A short overview of Adhirachna Engineering Solutions. Present it full screen or save it as a PDF.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" onClick={() => startPresenting(0)} className="btn-primary">
              <Maximize2 className="mr-2 h-5 w-5" /> Present
            </button>
            <button type="button" onClick={() => window.print()} className="btn-secondary">
              <Download className="mr-2 h-5 w-5" /> Download PDF
            </button>
          </div>
        </div>

        <div className="deck-list mx-auto flex max-w-6xl flex-col gap-10 px-6 pb-20 md:px-10">
          {slides.map((s, i) => (
            <div key={i} className="group relative">
              <SlideFrame index={i} total={total} dark={s.dark}>
                {s.body}
              </SlideFrame>
              <button
                type="button"
                onClick={() => startPresenting(i)}
                className="deck-chrome absolute right-4 top-4 hidden rounded-full bg-black/40 p-2 text-white opacity-0 transition-opacity group-hover:opacity-100 md:block"
                aria-label={`Present from slide ${i + 1}`}
              >
                <Maximize2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {presenting && (
        <div
          ref={presenterRef}
          className="fixed inset-0 z-50 flex items-center justify-center bg-adhirachna-dark p-4 md:p-10"
          role="dialog"
          aria-label="Pitch deck presentation"
        >
          <div className="w-full max-w-[calc((100vh-5rem)*16/9)]">
            <SlideFrame index={current} total={total} dark={slides[current].dark}>
              {slides[current].body}
            </SlideFrame>
          </div>
          <button type="button" onClick={stopPresenting} className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20" aria-label="Exit presentation">
            <X className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => go(-1)} disabled={current === 0} className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 disabled:opacity-30" aria-label="Previous slide">
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button type="button" onClick={() => go(1)} disabled={current === total - 1} className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 disabled:opacity-30" aria-label="Next slide">
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </>
  );
};

export default PitchDeck;
