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
  Droplets,
  Factory,
  FileText,
  GraduationCap,
  Hammer,
  Hospital,
  LineChart,
  Mail,
  MapPin,
  Maximize2,
  Phone,
  Plane,
  Ruler,
  ShieldCheck,
  Sofa,
  TrainFront,
  Waves,
  Wrench,
  X,
  type LucideIcon,
} from 'lucide-react';

// Sources for the content below (confirm with the team before sharing the deck):
// - Company, services, process and values: the existing About and Services pages.
// - Projects, clients and roles: src/data/projects.ts on the feat/real-company-content
//   branch, plus structural drawings published on Scribd under
//   "Adhirachna Engineering Solutions".
// - Growth plan and "the opportunity": a draft built from the projects above.
//   The team should confirm or rewrite these in their own words.

const LOGO = '/adhirachna-uploads/AdhirachnaVector.png';

// Design size of a slide in presenter mode; it is scaled up or down to fit the screen.
const SLIDE_W = 960;
const SLIDE_H = 540;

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

const projects: { icon: LucideIcon; sector: string; title: string; text: string }[] = [
  {
    icon: TrainFront,
    sector: 'Railways',
    title: 'Gangrar Railway Station Building',
    text: 'Ajmer Division. Structural design consultant to VPRPL-SBEL JV.',
  },
  {
    icon: Hospital,
    sector: 'Railways',
    title: 'Railway Health Unit, Barmer',
    text: 'North Western Railway. Architectural and structural drawings for Jangid Engineering Works.',
  },
  {
    icon: Plane,
    sector: 'Aviation & security',
    title: 'CISF facilities, Jodhpur Airport',
    text: 'Structural drawings for CISF barracks: footings, columns and beams.',
  },
  {
    icon: Factory,
    sector: 'Railways · Industrial',
    title: 'Wagon shed, Loco Workshop Ajmer',
    text: 'Pre-engineered shed: foundations, surge beams, trusses and end walls.',
  },
  {
    icon: GraduationCap,
    sector: 'Research',
    title: 'Consultancy with SVNIT Surat',
    text: 'Technical consultancy and applied civil engineering research, FY 2023-24.',
  },
  {
    icon: Waves,
    sector: 'Irrigation',
    title: 'Canal rehabilitation',
    text: 'Design of protection walls along rehabilitated canal reaches.',
  },
  {
    icon: Droplets,
    sector: 'Water',
    title: 'Intake well',
    text: 'Structural and reinforcement design for a water intake well.',
  },
];

const quickFacts = [
  { value: 'Aug 2023', label: 'Founded' },
  { value: 'Jaipur', label: 'Headquarters' },
  { value: `${projects.length}`, label: 'Documented projects' },
  { value: '5', label: 'Sectors served' },
];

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
    className={`deck-slide relative flex w-full flex-col overflow-hidden rounded-2xl p-6 shadow-card sm:p-10 md:aspect-[16/9] md:p-12 ${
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

const Title = ({ children, dark = false }: { children: ReactNode; dark?: boolean }) => (
  <h2
    className={`font-display text-3xl font-semibold md:text-4xl ${dark ? 'text-white' : 'text-adhirachna-darkblue'}`}
  >
    {children}
  </h2>
);

const slides: { dark?: boolean; body: ReactNode }[] = [
  // 1. Cover
  {
    dark: true,
    body: (
      <div className="flex flex-1 flex-col justify-center">
        <img src={LOGO} alt="Adhirachna Engineering Solutions" className="mb-8 h-20 w-auto self-start rounded-lg bg-white p-2 md:h-24" />
        <h2 className="font-display text-4xl font-semibold leading-tight md:text-6xl">
          Building the Future <span className="text-adhirachna-green">Together</span>
        </h2>
        <p className="mt-6 max-w-2xl text-lg text-white/80 md:text-xl">
          Structural design and engineering consultancy for railway, defence, irrigation and public infrastructure.
          Based in Jaipur, Rajasthan.
        </p>
        <p className="mt-10 text-sm text-white/60">Company overview</p>
      </div>
    ),
  },
  // 2. Who we are
  {
    body: (
      <div className="flex flex-1 flex-col">
        <div className="grid flex-1 items-center gap-10 md:grid-cols-2">
          <div>
            <Eyebrow>Who we are</Eyebrow>
            <Title>A young, hands-on engineering consultancy</Title>
            <p className="mt-5 text-adhirachna-gray md:text-lg">
              Co-founded in August 2023 by Anurag Pareek, Adhirachna works alongside contractors, joint ventures and
              institutions to turn infrastructure projects into buildable designs: drawings, schedules and details a
              site team can work from.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {capabilities.map((c) => (
              <div key={c} className="flex items-center rounded-xl bg-adhirachna-light p-3">
                <CheckCircle className="mr-3 h-5 w-5 flex-shrink-0 text-adhirachna-green" />
                <span className="text-sm font-medium text-adhirachna-darkblue">{c}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          {quickFacts.map((f) => (
            <div key={f.label} className="rounded-xl border border-adhirachna-lightgray px-4 py-3">
              <div className="font-display text-2xl font-semibold text-adhirachna-blue">{f.value}</div>
              <div className="text-xs text-adhirachna-gray">{f.label}</div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  // 3. What we do
  {
    body: (
      <div className="flex flex-1 flex-col">
        <Eyebrow>What we do</Eyebrow>
        <Title>End-to-end engineering services</Title>
        <div className="mt-5 grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-start rounded-xl border border-adhirachna-lightgray p-3">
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
  // 4. How we work
  {
    body: (
      <div className="flex flex-1 flex-col">
        <Eyebrow>How we work</Eyebrow>
        <Title>A clear process, from brief to handover</Title>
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
  // 5. Selected work
  {
    body: (
      <div className="flex flex-1 flex-col">
        <Eyebrow>Track record</Eyebrow>
        <Title>Selected work</Title>
        <div className="mt-6 grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map(({ icon: Icon, sector, title, text }) => (
            <div key={title} className="rounded-xl border border-adhirachna-lightgray p-4">
              <div className="flex items-center gap-2">
                <Icon className="h-4 w-4 text-adhirachna-green" />
                <p className="text-[11px] font-semibold uppercase tracking-wider text-adhirachna-green">{sector}</p>
              </div>
              <h3 className="mt-1.5 text-sm font-semibold leading-snug text-adhirachna-darkblue">{title}</h3>
              <p className="mt-1 text-xs text-adhirachna-gray">{text}</p>
            </div>
          ))}
          <div className="flex items-center rounded-xl bg-adhirachna-darkblue p-4 text-white">
            <p className="text-sm text-white/85">
              Railways, aviation and security, irrigation, water and research, since 2023.
            </p>
          </div>
        </div>
      </div>
    ),
  },
  // 6. Featured project
  {
    body: (
      <div className="grid flex-1 gap-8 md:grid-cols-5">
        <div className="flex flex-col justify-center rounded-2xl bg-adhirachna-darkblue p-8 text-white md:col-span-2">
          <TrainFront className="h-12 w-12 text-adhirachna-green" strokeWidth={1.5} />
          <Eyebrow dark>Featured project</Eyebrow>
          <h2 className="font-display text-2xl font-semibold md:text-3xl">Gangrar Railway Station Building</h2>
          <dl className="mt-6 space-y-3 text-sm">
            <div>
              <dt className="text-white/60">Client</dt>
              <dd>M/s VPRPL-SBEL JV, Jodhpur</dd>
            </div>
            <div>
              <dt className="text-white/60">Location</dt>
              <dd>Gangrar, Ajmer Division (Bhilwara section)</dd>
            </div>
            <div>
              <dt className="text-white/60">Our role</dt>
              <dd>Structural design consultant</dd>
            </div>
          </dl>
        </div>
        <div className="flex flex-col justify-center md:col-span-3">
          <Title>Complete structural framing for a new station building</Title>
          <ul className="mt-6 space-y-3">
            {[
              'Footing and column schedules',
              'Tie beam layouts',
              'First floor roof beam and mumty beam layouts',
              'Floor and roof slab details',
              'Beam schedules and detailed cross sections',
            ].map((item) => (
              <li key={item} className="flex items-start">
                <CheckCircle className="mr-3 mt-0.5 h-5 w-5 flex-shrink-0 text-adhirachna-green" />
                <span className="text-adhirachna-darkblue">{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-adhirachna-gray">
            A full drawing set the contractor could build from, delivered as design consultant to the joint venture.
          </p>
        </div>
      </div>
    ),
  },
  // 7. Clients and collaborators
  {
    body: (
      <div className="flex flex-1 flex-col">
        <Eyebrow>Clients &amp; collaborators</Eyebrow>
        <Title>Trusted by contractors and institutions</Title>
        <div className="mt-6 grid flex-1 grid-cols-1 gap-4 md:grid-cols-3">
          {[
            { icon: TrainFront, name: 'VPRPL-SBEL JV', place: 'Jodhpur', work: 'Gangrar Railway Station Building' },
            { icon: Hospital, name: 'Jangid Engineering Works', place: 'Jaipur', work: 'Railway Health Unit, Barmer' },
            { icon: GraduationCap, name: 'SVNIT Surat', place: 'Gujarat', work: 'Technical consultancy and research, FY 2023-24' },
          ].map(({ icon: Icon, ...c }) => (
            <div key={c.name} className="flex flex-col rounded-xl bg-adhirachna-light p-6">
              <Icon className="h-8 w-8 text-adhirachna-green" strokeWidth={1.5} />
              <h3 className="mt-4 font-display text-xl font-semibold text-adhirachna-darkblue">{c.name}</h3>
              <p className="text-sm text-adhirachna-gray">{c.place}</p>
              <p className="mt-auto pt-4 text-adhirachna-darkblue">{c.work}</p>
            </div>
          ))}
        </div>
        <div className="mt-4">
          <div className="w-full rounded-xl border border-adhirachna-lightgray p-4">
            <p className="text-sm font-semibold uppercase tracking-wider text-adhirachna-blue">Projects delivered for</p>
            <p className="mt-2 text-adhirachna-darkblue">
              North Western Railway (Jodhpur and Ajmer divisions) · CISF facilities at Jodhpur Airport
            </p>
          </div>
        </div>
      </div>
    ),
  },
  // 8. Why Adhirachna
  {
    dark: true,
    body: (
      <div className="flex flex-1 flex-col">
        <Eyebrow dark>Why Adhirachna</Eyebrow>
        <Title dark>What clients can count on</Title>
        <div className="mt-8 grid flex-1 grid-cols-1 gap-5 md:grid-cols-3">
          {[
            {
              title: 'Construction-ready drawings',
              text: 'Layouts, schedules and sections that site teams can build from, not just concept designs.',
            },
            {
              title: 'Built for contractors',
              text: 'We work as the design partner to contractors and JVs delivering government projects.',
            },
            {
              title: 'Academic depth',
              text: 'Applied research and consultancy with SVNIT Surat keeps our methods current.',
            },
          ].map((v) => (
            <div key={v.title} className="rounded-xl border border-white/15 bg-white/5 p-6">
              <h3 className="font-display text-xl font-semibold text-adhirachna-green">{v.title}</h3>
              <p className="mt-3 text-white/80">{v.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-white/70">
          Guided by three values: <span className="text-white">Excellence</span>,{' '}
          <span className="text-white">Innovation</span> and <span className="text-white">Integrity</span>.
        </p>
      </div>
    ),
  },
  // 9. Growth plan (draft for the team to confirm)
  {
    body: (
      <div className="grid flex-1 items-center gap-10 md:grid-cols-2">
        <div>
          <Eyebrow>Where we're going</Eyebrow>
          <Title>Growth plan</Title>
          <ul className="mt-6 space-y-4">
            {[
              'Deepen railway work across North Western Railway divisions: station buildings, health units, workshops and sheds.',
              'Grow defence, security and government building work, building on the CISF project at Jodhpur Airport.',
              'Win earlier and later stages of projects through DPRs, third party verification and structural health monitoring.',
            ].map((goal) => (
              <li key={goal} className="flex items-start">
                <CheckCircle className="mr-3 mt-0.5 h-5 w-5 flex-shrink-0 text-adhirachna-green" />
                <span className="text-adhirachna-darkblue">{goal}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl bg-adhirachna-darkblue p-8 text-white">
          <Eyebrow dark>The opportunity</Eyebrow>
          <p className="text-lg text-white/90">
            We're looking to partner with EPC contractors, joint ventures and government bodies that need a responsive
            structural design consultant in Rajasthan and beyond.
          </p>
          <p className="mt-4 text-white/70">
            If you're bidding on or delivering a project, bring us in early. We'll help you get to a buildable design
            faster.
          </p>
        </div>
      </div>
    ),
  },
  // 10. Contact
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
  const [scale, setScale] = useState(1);
  const presenterRef = useRef<HTMLDivElement>(null);
  const total = slides.length;

  // Fit the fixed-size slide to the screen (also re-runs when fullscreen kicks in).
  useEffect(() => {
    if (!presenting) return;
    const fit = () =>
      setScale(Math.min(window.innerWidth / SLIDE_W, window.innerHeight / SLIDE_H) * 0.94);
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, [presenting]);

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
          content="Company overview of Adhirachna Engineering Solutions: services, selected railway, aviation and irrigation projects, clients, and how to reach us."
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
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-adhirachna-dark"
          role="dialog"
          aria-label="Pitch deck presentation"
        >
          {/* Lay the slide out at a fixed 1280x720 and scale the whole thing to
              the screen, so text grows with the slide instead of leaving it empty. */}
          <div
            className="flex-shrink-0"
            style={{
              width: SLIDE_W,
              height: SLIDE_H,
              transform: `scale(${scale})`,
              transformOrigin: 'center center',
            }}
          >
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
