/* Content for the EV & power infrastructure division (migrated from ennevinfra.com) */

export const evBase = '/ev-infrastructure/';

export const evPages = [
  { short: 'Overview', href: evBase },
  { short: 'Services', href: `${evBase}services/` },
  { short: 'Chargers', href: `${evBase}chargers/` },
  { short: 'Projects', href: `${evBase}projects/` },
  { short: 'About & Team', href: `${evBase}about/` },
];

export const evStats = [
  { n: '11,200+', l: 'Cumulative slow charge points installed' },
  { n: '2,173+', l: 'Cumulative fast charge points installed' },
  { n: '12+', l: 'States served, pan-India presence' },
  { n: 'A-Class', l: 'Certified contractor across three states' },
];

export const evPillars = [
  { t: 'A-Class contractor', d: 'Trusted across three states.' },
  { t: 'Scalable for tomorrow', d: 'Solutions that grow with your needs.' },
  { t: 'Reliable and efficient', d: 'Delivering safe, dependable infrastructure.' },
  { t: 'Sustainable solutions', d: 'Built for a cleaner future.' },
];

export interface Discipline {
  id: string;
  title: string;
  short: string;
  summary: string;
  headline: string;
  body: string;
  checks: string[];
  items: { k?: string; t: string }[];
  image: string;
}

const stdChecks = [
  'Tailor-made solutions for every project size',
  'Balance of functionality and aesthetics',
  'Compliance with national & international standards',
];

export const disciplines: Discipline[] = [
  {
    id: 'design-engineering',
    title: 'Design & Engineering',
    short: 'Design & Engineering',
    summary: 'Layout planning, load analysis and 3D drawings that make every EV site build-ready.',
    headline: 'Great infrastructure starts with great design',
    body: 'We provide innovative and practical design solutions that bring your vision to life while meeting all technical, safety and sustainability standards. We don’t just design projects — we design solutions that last.',
    checks: stdChecks,
    items: [
      { t: 'EV charging station design — layout planning, load analysis, future scalability.' },
      { t: 'Electrical system design — power distribution, panel boards, safety compliance, energy efficiency.' },
      { t: 'Civil work design — foundations, trenching, drainage, structural layouts.' },
      { t: 'Shed design — functional, durable, aesthetic structures for any use case.' },
      { t: '3D models & drawings — detailed architectural and engineering visuals.' },
    ],
    image: 'ev/design-render.png',
  },
  {
    id: 'electrical-ev-infrastructure',
    title: 'Electrical & EV Infrastructure',
    short: 'Electrical & EV Infra',
    summary: 'Complete installations, power upgrades, lighting and 24/7 maintenance.',
    headline: 'Complete electrical infrastructure solutions',
    body: 'We don’t just power EV charging — we deliver complete electrical infrastructure to support your energy needs. From small-scale setups to large commercial projects, our team ensures safe, reliable, future-ready electrical systems.',
    checks: stdChecks,
    items: [
      { t: 'Electrical installations — complete wiring, panel boards and distribution systems.' },
      { t: 'Power upgrades — boost capacity for high-demand equipment and EV charging.' },
      { t: 'Lighting solutions — energy-efficient indoor, outdoor and smart lighting.' },
      { t: 'Safety & compliance — adherence to all electrical codes and safety practices.' },
      { t: 'Maintenance & repairs — 24/7 service to keep systems running without downtime.' },
    ],
    image: 'ev/electrical-panel.jpg',
  },
  {
    id: 'civil-works',
    title: 'Civil Works',
    short: 'Civil Works',
    summary: 'Site prep, foundations, road and pavement, trenching and drainage.',
    headline: 'Strong infrastructure starts with solid civil work',
    body: 'Our experienced team delivers end-to-end civil construction solutions that support not only EV charging stations but also commercial, industrial and residential projects.',
    checks: stdChecks,
    items: [
      { t: 'Site preparation & earthwork — excavation, trenching, levelling and grading.' },
      { t: 'Foundation & structural works — concrete bases, steel structures, equipment foundations.' },
      { t: 'Road & pavement construction — durable pathways, driveways and access routes.' },
      { t: 'Cable trenching & ducting — seamless integration of electrical and comms networks.' },
      { t: 'Drainage & water management — long-lasting, weather-resilient sites.' },
    ],
    image: 'ev/civil-rebar.jpg',
  },
  {
    id: 'shed-construction',
    title: 'Shed Construction',
    short: 'Shed Construction',
    summary: 'Weatherproof, durable enclosures for charging bays and industrial use.',
    headline: 'Durable, functional, customised sheds',
    body: 'Whether for EV charging facilities, industrial use, commercial storage or residential needs, our sheds are designed to stand strong against time and weather — from a simple protective cover to a large-scale industrial shed.',
    checks: ['Strong steel & concrete structures', 'Weatherproof & low-maintenance', 'Fast construction, high-quality finishes'],
    items: [
      { t: 'EV charger sheds — protective enclosures for charging stations and electrical panels.' },
      { t: 'Industrial sheds — warehouses, workshops and factory structures built for heavy-duty use.' },
      { t: 'Commercial sheds — retail, parking and logistics-ready sheds for businesses.' },
      { t: 'Custom designs — tailor-made sheds to match your space, purpose and style.' },
    ],
    image: 'ev/shed-erection.jpg',
  },
  {
    id: 'ht-lt-compact-substation',
    title: 'HT, LT & Compact Substation',
    short: 'HT / LT / CSS',
    summary: 'Panels, switchgear and factory-built CSS units, with self-manufactured LT panels.',
    headline: 'End-to-end power distribution',
    body: 'Our expertise in HT, LT and Compact Substations (CSS) ensures safe, reliable, efficient energy management for industries, commercial facilities and EV charging infrastructure. LT panels are self-manufactured in-house.',
    checks: stdChecks,
    items: [
      { k: 'HT', t: 'High Tension — HT panels, switchgear and transformers; testing, commissioning and maintenance for uninterrupted supply.' },
      { k: 'LT', t: 'Low Tension — LT panels, cabling and distribution boards; power factor correction and load management.' },
      { k: 'CSS', t: 'Compact Substation — space-saving, factory-built modular units integrating HT panels, transformers and LT panels in one, with minimal civil work.' },
    ],
    image: 'ev/substation.jpg',
  },
  {
    id: 'liaisoning-approvals',
    title: 'Liaisoning & Approvals',
    short: 'Liaisoning & Approvals',
    summary: 'DISCOM, electrical inspectorate and municipal clearances, handled end to end.',
    headline: 'The bridge between your project and the authorities',
    body: 'Navigating government approvals and compliance can be complex — with ENN Engineers it is simple and stress-free. We handle all regulatory requirements and clearances so your project moves forward without delays.',
    checks: stdChecks,
    items: [
      { t: 'EV charging approvals — from electricity boards, DISCOMs and regulatory authorities.' },
      { t: 'HT & LT power connections — new connections, load enhancements and modifications.' },
      { t: 'Electrical safety clearances — compliance with local and national electrical inspectorates.' },
      { t: 'Government NOCs & permissions — coordination with municipal bodies and authorities.' },
      { t: 'Environmental & utility approvals — sustainable, legal, hassle-free projects.' },
      { t: 'Documentation & follow-ups — end-to-end paperwork, submission and approval tracking.' },
    ],
    image: 'ev/liaisoning.jpg',
  },
];

export const evSafety = [
  { t: 'Always protected', d: 'Built-in overcurrent & surge protection.' },
  { t: 'Fire-safe design', d: 'Heat monitoring & auto shut-off systems.' },
  { t: 'All-weather ready', d: 'IP-rated, tamper-proof enclosures.' },
  { t: 'Tested & certified', d: 'Compliant with global safety standards.' },
];

export const evTicker = [
  'Engineered for safety. Built for trust.',
  'Reliable EV infrastructure. Safety guaranteed.',
  'Powered by precision. Protected by design.',
  'Years of expertise. Future-ready solutions.',
  'Charge smarter. Charge safer.',
];

/* Units deployed per client, from the ENN EV infrastructure company profile */
export const evClients = [
  { name: 'BluSmart', logo: 'clients-ev/blusmart.png', units: 1814 },
  { name: 'Charge+Zone', logo: 'clients-ev/chargezone.png', units: 835 },
  { name: 'VE Commercial Vehicles', logo: 'clients-ev/ve-commercial.png', units: 240 },
  { name: 'Jindal Power', logo: 'clients-ev/jindal-power.png', units: 44 },
  { name: 'Magna Yuma', logo: 'clients-ev/yuma.png', units: 42 },
  { name: 'Jio-bp', logo: 'clients-ev/jio-bp.png', units: 38 },
  { name: 'Statiq', logo: 'clients-ev/statiq.png', units: 33 },
  { name: 'Indus Towers', logo: 'clients-ev/indus-towers.png', units: 32 },
  { name: 'Adani Power', logo: 'clients-ev/adani-power.png', units: 31 },
];

export const evExpertise = [
  {
    title: 'Design & engineering',
    lead: 'Mr. Raj Tilak',
    photo: 'ev/team/raj-tilak.jpg',
    body: 'Comprehensive design and engineering: detailed layouts, load calculations, SLD preparation and system optimisation. Mr. Raj Tilak’s experience spans structural, civil, electrical and mechanical design.',
  },
  {
    title: 'Planning & execution',
    lead: 'Mr. Tomar',
    photo: 'ev/team/tomar.jpg',
    body: 'A structured approach from feasibility to commissioning. With 7 years of experience, Mr. Tomar brings the technical knowledge that keeps projects delivered on time.',
  },
  {
    title: 'Liaising & coordination',
    lead: 'Mr. Mukul Kumar',
    photo: 'ev/team/mukul-kumar.jpg',
    body: 'DISCOM documentation, applications, load calculations and follow-up handled by people who know the system. More than 10 MW of load sanctioned for EV projects for our clients.',
  },
  {
    title: 'Safety & compliance (HSE)',
    lead: 'Mr. Wali Saifi',
    photo: 'ev/team/wali-saifi.jpg',
    body: 'The highest standards of health, safety and compliance for employees, contractors, visitors and the surrounding community, with the aim of preventing accidents, injuries and occupational illness.',
  },
];

export const evSeven = [
  'Architectural engineering',
  'Structural engineering',
  'Electrical engineering',
  'Civil engineering',
  'CM & IS, safety & security',
  'EV chargers & solar energy',
  'Automation',
];

export const evStates = ['Delhi', 'Punjab', 'Haryana', 'Uttarakhand', 'Uttar Pradesh', 'Bihar', 'Rajasthan', 'Gujarat', 'West Bengal', 'Maharashtra', 'Telangana', 'Karnataka'];

export const evJourney = [
  { t: 'Supply', d: 'Sourcing and deploying proprietary ‘evnoa’ hardware and the associated structural materials.' },
  { t: 'Installation', d: 'On-site execution by specialised engineering teams, with precision and safety.' },
  { t: 'Testing', d: 'Rigorous diagnostic checks, earth-fault detection and grid synchronisation.' },
  { t: 'Commissioning', d: 'Final integration with CMS networks for a fully operational, customised EV hub.' },
];

export const evnoaRange = [
  {
    name: 'Single gun',
    code: 'CCS2-30SG-000',
    photo: 'ev/photos/evnoa-single.jpg',
    points: ['30 kW, 60 kW and 120 kW configurations', 'Compact wallbox design', 'Wall or pedestal mounting', '7-inch LCD display'],
  },
  {
    name: 'Dual gun',
    code: 'CCS2-60DG-000 & GB/T',
    photo: 'ev/photos/evnoa-dual.jpg',
    points: ['30 kW + 30 kW CCS2 options', '15 kW + 15 kW GB/T options', 'Robust floor-mounted enclosure', 'Designed for high-traffic depots'],
  },
];

export const evnoaSpecs = [
  { k: '95%', t: 'Performance & efficiency', d: 'Up to 95% power efficiency, for minimal energy loss and lower OPEX across fleet operations.' },
  { k: 'OCPP 1.6J', t: 'Network & connectivity', d: 'Tested communication with all major Central Management Systems (CMS), with integrated Wi-Fi and GSM options.' },
  { k: 'Protected', t: 'Diagnostic safety', d: 'Inbuilt metering, earth-fault detection, and over/under current and voltage protection isolating the hardware.' },
];

export const evHandover = [
  { t: 'The delivery standard', d: 'Comprehensive handover with all relevant CAD drawings, structural schematics and operational documents.' },
  { t: 'The aesthetic result', d: 'Engineering that respects environmental design, with the EV hub integrated visually into the surrounding architecture.' },
  { t: 'The business model', d: 'Smart, efficient execution for long-term reliability and much shorter maintenance cycles.' },
];

export const evEhs = {
  pledges: [
    { t: 'Health', d: 'Continual assessment to prevent occupational illness, with need-based training.' },
    { t: 'Safety', d: 'Strict statutory compliance and a performance reward system for safe practices.' },
    { t: 'Environment', d: 'Minimising pollution and responding sensitively to community concerns.' },
  ],
  kit: [
    { t: 'Personal protective equipment', d: 'Helmets, safety boots, insulated and rubber gloves, goggles, face shields, ear protection, reflective jackets, FR clothing, respirators.' },
    { t: 'Electrical safety', d: 'Voltage testers and multimeters, insulated mats, lockout-tagout (LOTO) kits, danger tags, electrical safety gloves.' },
    { t: 'Fire safety', d: 'CO₂, ABC and foam extinguishers, fire blankets.' },
    { t: 'Work at height', d: 'Full-body harnesses, lifelines, safety nets, insulated ladders.' },
    { t: 'First aid & emergency', d: 'First aid kits and eye wash stations.' },
    { t: 'Site safety', d: 'Safety and danger sign boards, barricades, emergency exit signs.' },
  ],
};

export const evOrg = [
  { t: 'Design & Technical', n: 'Rajtilak, Arvind, Gaurav, Prince Mittal' },
  { t: 'Finance & Accounts', n: 'Rahul (CA), Sanjeev, Nandkishore, Mukul Kumar (CS)' },
  { t: 'Sales & Marketing', n: 'Mashahir, Vinod Kumar, Ameen Khan, Taha' },
  { t: 'HR & Admin', n: 'Reema' },
  { t: 'Execution', n: 'Asif Tomar, Firdos, Danish, Muneer, Imran, Arbaz, Mayank, Abhishek' },
];

export const evPhases = [
  { t: 'Site survey & feasibility study', d: 'Assess the site, load requirements and access before a single drawing is finalised.' },
  { t: 'Design finalisation & approvals', d: 'Lock the electrical, civil and shed design, then clear it with the relevant authorities.' },
  { t: 'Procurement & material mobilisation', d: 'Source panels, cabling, structural material and shed components ahead of build.' },
  { t: 'Installation & commissioning', d: 'Execute electrical, civil and structural works, then commission the system.' },
  { t: 'Testing, training & handover', d: 'Verify performance, train the client’s team, and hand over a ready-to-run site.' },
];

export const evCases = [
  {
    name: 'Patna Bus Depot',
    place: 'Bihar',
    image: 'ev/patna.jpg',
    specs: [
      { k: 'Site capacity', v: '45 heavy-duty transit vehicles' },
      { k: 'Timeline to commissioning', v: '90 days' },
      { k: 'Power integration', v: '1.2 MW centralised grid' },
      { k: 'Engineering focus', v: 'High-stress structural canopies for continuous commercial workflow' },
    ],
  },
  {
    name: 'Chandigarh Bus Depot',
    place: 'Chandigarh',
    image: 'ev/chandigarh.jpg',
    specs: [
      { k: 'Site capacity', v: '60 interstate electric buses' },
      { k: 'Hardware mix', v: '120 kW dual-gun DC fast chargers' },
      { k: 'Power integration', v: '2.0 MW high-tension substation' },
      { k: 'Engineering focus', v: 'Ultra-efficient footprint maximising turning radius for heavy fleets' },
    ],
  },
];

export const evOutcomes = [
  { t: 'Scalable infrastructure', d: 'A safe, reliable EV charging site built to scale.' },
  { t: 'Cleaner energy', d: 'Contribution to clean energy adoption and carbon reduction.' },
  { t: 'Client growth', d: 'Enhanced client growth through sustainable solutions.' },
  { t: 'Future-ready', d: 'Infrastructure capable of supporting next-gen EV technology.' },
];

export const evObjectives = [
  { t: 'Safe by design', d: 'Deliver safe, efficient and user-friendly EV charging stations.' },
  { t: 'Standards-compliant', d: 'Meet national & international electrical standards on every job.' },
  { t: 'Smart infrastructure', d: 'Integrate advanced technology for monitoring and load management.' },
  { t: 'Green mobility', d: 'Contribute to sustainability and green mobility initiatives.' },
];

export const evCertification = [
  'Licensed & certified electricians — HT/LT work executed to code, every time.',
  'End-to-end project management — one team from survey to handover.',
  'Scalable solutions — residential, commercial and industrial capacity.',
  'Efficiency, safety, sustainability — the three checks every design passes through.',
];

export const evTeams = [
  { tag: 'Engineering & technical experts', t: 'From electrical engineers to civil specialists', d: 'Our experts design and execute solutions that are robust, reliable and future-ready. Their precision ensures every installation meets industry standards and client expectations.' },
  { tag: 'Design & planning team', t: 'Ideas into practical blueprints', d: 'Our design professionals focus on efficiency, scalability and aesthetics. They turn ideas into practical, workable blueprints that shape the foundation of our projects.' },
  { tag: 'On-site execution team', t: 'The backbone of every project', d: 'Skilled technicians and site supervisors who ensure quality workmanship, timely delivery and strict safety practices.' },
  { tag: 'Liaisoning & compliance team', t: 'Clearances, handled', d: 'Specialists who handle approvals, documentation and government clearances, ensuring your projects move forward without delays.' },
];
