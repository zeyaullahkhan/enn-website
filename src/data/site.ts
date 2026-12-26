import type { ImageMetadata } from 'astro';
import { evPages } from './ev';

/* ---------- images ---------- */
const files = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/**/*.{jpg,jpeg,png,webp,svg}',
  { eager: true },
);

/** Look up an optimisable image by its path under src/assets, e.g. img('process/refining.png') */
export function img(path: string): ImageMetadata {
  const hit = files[`../assets/${path}`];
  if (!hit) throw new Error(`Missing asset: src/assets/${path}`);
  return hit.default;
}

export const gallery = Object.keys(files)
  .filter((k) => k.includes('/gallery/'))
  .sort()
  .map((k) => files[k].default);

/* ---------- company ---------- */
export const company = {
  name: 'ENN Engineers Pvt. Ltd.',
  short: 'ENN Engineers',
  email: 'info@ennengineers.com',
  phones: ['+91 9711963167', '+91 7982190116', '+91 9818819060'],
  founded: 2011,
  tagline: 'Process plants and EV & power infrastructure',
  description:
    'ENN Engineers builds customised, energy-efficient process plants for the edible oil and fats industry, and single-roof EV charging and power infrastructure, from design to commissioning.',
};

/* ---------- page content ---------- */
export type Kind = 'process' | 'service' | 'industry';

export interface Entry {
  slug: string;
  kind: Kind;
  title: string;
  short: string; // nav / card label
  summary: string; // one-line card text
  body: string[]; // paragraphs
  points?: string[];
  image?: string; // path under src/assets
  extraImage?: string;
  diagram?: boolean; // image is a white-background process diagram
  sections?: { title: string; lead: string; text: string }[];
}

export const processes: Entry[] = [
  {
    slug: 'refining',
    kind: 'process',
    title: 'Refining',
    short: 'Refining',
    summary: 'Removing undesired constituents from crude oil before it is fit for consumption.',
    body: [
      'Refining removes the undesired constituents of crude oil — sediments, free fatty acids, gums, phosphatides, traces of pesticides, heavy metals, and odoriferous and colouring materials — before the oil goes for human consumption.',
      'A complete ENN refinery line combines the following stages, each engineered as a continuous section.',
    ],
    points: [
      'Degumming',
      'Neutralizing',
      'Washing',
      'Bleaching',
      'De-acidification & De-odorization',
      'Dewaxing',
      'Winterization',
    ],
    image: 'process/refining.svg',
    diagram: true,
  },
  {
    slug: 'continuous-degumming-neutralizing-washing',
    kind: 'process',
    title: 'Continuous Degumming, Neutralizing & Washing',
    short: 'Degumming, Neutralizing & Washing',
    summary: 'The pre-treatment section that takes gums, free fatty acids and soap out of crude oil.',
    body: [
      'The first section of the refinery. Gums and phosphatides are hydrated and separated from the crude oil, free fatty acids are neutralized and removed as soapstock, and the oil is then washed to take out residual soap before it moves on to bleaching.',
      'ENN builds this section as a continuous line under ENN PT3 technology, sized to the crude oil being processed.',
    ],
    image: 'process/neutralization.jpg',
    diagram: true,
  },
  {
    slug: 'continuous-bleaching',
    kind: 'process',
    title: 'Continuous Bleaching',
    short: 'Continuous Bleaching',
    summary: 'Wet bleaching with no mechanical agitation in the bleacher.',
    body: [
      'A unique bleaching design in which activated bleaching earth is added under atmospheric pressure, enhancing the bleachability of the earth.',
      'No mechanical agitation is carried out in the bleacher. Under ENN PT3 technology the section simulates wet bleaching to achieve consistent results, and the saving in power consumption lowers OPEX.',
    ],
    image: 'process/continuous-bleaching.jpg',
    diagram: true,
  },
  {
    slug: 'continuous-de-acidification-cum-de-odorization',
    kind: 'process',
    title: 'Continuous De-acidification Cum De-odorization',
    short: 'De-acidification & De-odorization',
    summary: 'Vacuum steam stripping to an AOCS-grade finished oil.',
    body: [
      'De-acidification cum de-odorization is a vacuum stripping process that removes volatile components and thermally destroys flavour precursors and heat-sensitive colour pigments.',
      'Under ENN PT3 technology a given amount of stripping agent (usually steam) is passed through hot oil at low pressure for a given period of time to achieve an AOCS-grade de-acidified and de-odorized oil.',
    ],
    image: 'process/deacidification-deodorization.jpg',
    diagram: true,
  },
  {
    slug: 'de-waxing',
    kind: 'process',
    title: 'De-waxing',
    short: 'De-waxing',
    summary: 'Controlled cooling to separate waxes from high-wax oils.',
    body: [
      'Dewaxing under ENN PT3 technology eliminates higher-melting-point constituents such as waxes and saturated triglycerides by gradually cooling the vegetable oil and separating the saturated glycerides.',
      'It is performed only for high-wax oils such as sunflower oil, rice bran oil and corn oil. The process normally runs at 18–20 °C to avoid crystallization of saturated triglycerides and the amalgamation of waxes with them.',
    ],
    image: 'process/de-waxing.jpg',
    diagram: true,
  },
  {
    slug: 'fractionation',
    kind: 'process',
    title: 'Fractionation',
    short: 'Fractionation',
    summary: 'Separating olein and stearin from palm oil in an ENN-designed crystallizer.',
    body: [
      'Fractionation separates the low- and high-melting olein and stearin present in palm oil. Under ENN PT3 technology, crystallization of saturated triglycerides takes place in an ENN-designed crystallizer.',
      'The process runs in several steps: oil heating, oil charging, crystallization, filtration, squeezing and cleaning of the filter.',
    ],
    points: ['Oil heating', 'Oil charging', 'Crystallization', 'Filtration', 'Squeezing', 'Filter cleaning'],
    image: 'process/fractionation.jpg',
    extraImage: 'process/fractionation-tree.svg',
    diagram: true,
  },
  {
    slug: 'hydrogenation',
    kind: 'process',
    title: 'Hydrogenation',
    short: 'Hydrogenation',
    summary: 'ENN-designed low-RPM autoclave for efficient hydrogenation.',
    body: [
      'Hydrogenation combines unsaturated fat with hydrogen, in the presence of a nickel catalyst, to partially or completely convert it into saturated fat, resulting in solid or semi-solid fats.',
      'With an ENN-designed low-RPM autoclave under ENN PT3 technology, efficient hydrogenation is achieved, giving a grainy, crystallised vanaspati.',
    ],
    image: 'process/hydrogenation.jpg',
    diagram: true,
  },
  {
    slug: 'inter-esterification',
    kind: 'process',
    title: 'Inter-Esterification',
    short: 'Inter-Esterification',
    summary: 'The fat-modification alternative to partial hydrogenation.',
    body: [
      'Inter-esterification (IE) is a process in which fatty acids move from one triglyceride molecule to another without the fatty acids themselves being altered. It addresses the problems of plastic fat products and creates oils better suited to deep frying or to margarine with good taste and a low content of saturated fatty acids.',
      'Nutritionally, IE helps eliminate or reduce trans fatty acids. Sodium ethoxide or methoxide is the most widely applied catalyst, and the process has become the alternative fat-modification technology to partial hydrogenation. The reactor is very similar to a hydrogenation autoclave.',
    ],
    image: 'process/inter-esterification.jpg',
    diagram: true,
  },
  {
    slug: 'esterification',
    kind: 'process',
    title: 'Esterification',
    short: 'Esterification',
    summary: 'Converting free fatty acids back to oil with glycerol.',
    body: [
      'Esterification converts free fatty acids into a low-grade oil by the addition of glycerol under high temperature and vacuum.',
    ],
    image: 'process/esterification.jpg',
    diagram: true,
  },
  {
    slug: 'bakery-shortening',
    kind: 'process',
    title: 'Bakery Shortening',
    short: 'Bakery Shortening',
    summary: 'Scraped-surface heat exchanger and pin rotor units for plastic fats.',
    body: [
      'Choosing the shortening for the right product is challenging: the functional properties of the fat influence shelf life, mouthfeel, appearance and ultimately consumer acceptance of the end product.',
      'Bakery shortening consists of low-melting-point liquid oils and higher-melting-point solid fats that form a soft, plastic material. It passes through an ENN PT3 technology surface heat exchanger and pin rotor unit to give the selected smoothness, spreadability, lubricity and crystalline structure.',
    ],
    image: 'process/bakery-shortening.jpg',
    diagram: true,
  },
  {
    slug: 'margarine',
    kind: 'process',
    title: 'Margarine',
    short: 'Margarine',
    summary: 'Stable water-in-oil emulsion lines for butter substitutes.',
    body: [
      'Margarine is a butter substitute made from vegetable oils: a stable water-in-oil emulsion of 40–80% vegetable oil, with the remainder being water with added salt, flavourings, colours and preservatives.',
      'The blend may contain buttermilk or other dairy ingredients such as milk powder and whey powder. Manufacturing processes vary with the product formula and the ingredients used.',
    ],
    image: 'process/margarine.jpg',
    diagram: true,
  },
];

export const services: Entry[] = [
  {
    slug: 'engineering-design',
    kind: 'service',
    title: 'Engineering Design',
    short: 'Engineering Design',
    summary: 'From requirements and concepts to detailed, validated plant designs.',
    body: [
      'Engineering design is a systematic, iterative process for developing solutions to complex problems and creating functional products, systems and structures. It involves defining requirements, generating concepts and developing detailed plans that specify materials, components and configurations, drawing on mechanical, electrical, civil and software engineering so the final design meets performance, safety and cost criteria.',
      'The process starts with identifying the problem and understanding the needs of the end user. Concepts are then evaluated using computer-aided design (CAD) to create detailed models and simulations. Prototyping and testing validate the design, surface potential issues and drive the necessary adjustments.',
    ],
    image: 'services/engineering-design.jpg',
  },
  {
    slug: 'epc-pmc-edc',
    kind: 'service',
    title: 'EPC, PMC & EDC',
    short: 'EPC, PMC, EDC',
    summary: 'Three project delivery models, one accountable partner.',
    body: [
      'ENN delivers projects under whichever contract model suits the client, from full turnkey responsibility to acting as the owner’s project management consultant.',
    ],
    sections: [
      {
        title: 'EPC',
        lead: 'Engineering, Procurement and Construction',
        text: 'A single contractor is responsible for the entire project, from design and procurement of materials to construction and commissioning. The EPC contractor manages the engineering design, sources and purchases all materials and equipment, and constructs the project, giving a single point of responsibility and streamlined delivery.',
      },
      {
        title: 'PMC',
        lead: 'Project Management Consultancy',
        text: 'A consultancy oversees and manages the project on behalf of the client, acting as the client’s representative so the project is completed on time, within budget and to the required quality. Services include planning, scheduling, cost control, risk management and coordination among stakeholders.',
      },
      {
        title: 'EDC',
        lead: 'Engineering Design and Construction',
        text: 'The same contractor is responsible for both the engineering design and the construction phases, ensuring continuity and seamless integration between design and build. This reduces communication gaps and streamlines execution.',
      },
    ],
    image: 'gallery/fabrication-11.jpg',
  },
  {
    slug: 'plant-maintenance',
    kind: 'service',
    title: 'Plant Maintenance',
    short: 'Plant Maintenance',
    summary: 'Inspections, preventive maintenance, repairs and upgrades that keep plants running.',
    body: [
      'Plant maintenance ensures that machinery, equipment and infrastructure operate efficiently and reliably. It covers routine inspections, preventive maintenance, corrective repairs and upgrades that avoid unexpected breakdowns and extend the lifespan of equipment.',
      'Effective maintenance enhances operational efficiency, reduces downtime and minimises the risk of accidents. Preventive maintenance involves regularly scheduled tasks designed to prevent failures before they occur, such as lubricating moving parts, checking fluid levels and replacing worn components.',
    ],
    points: ['Routine inspections', 'Preventive maintenance', 'Corrective repairs', 'Equipment upgrades', 'Plant spares supply'],
    image: 'gallery/fabrication-20.jpg',
  },
  {
    slug: 'plant-operation',
    kind: 'service',
    title: 'Plant Operation',
    short: 'Plant Operation',
    summary: 'Skilled operators, automation and control for day-to-day production.',
    body: [
      'Plant operation is the day-to-day management of industrial facilities: controlling and monitoring machinery and equipment, ensuring adherence to safety and environmental regulations, and maintaining optimal production efficiency. Operators oversee the processes and make real-time adjustments to hold quality and output standards.',
      'It requires skilled personnel who understand both the equipment and the overall production process, who can troubleshoot issues, perform routine maintenance and take corrective action to prevent downtime. Automation and control systems provide the data and insight to optimise performance and reduce human error.',
    ],
    image: 'services/plant-operation.jpg',
  },
  {
    slug: 'auto-packaging',
    kind: 'service',
    title: 'Auto Packaging',
    short: 'Auto Packaging',
    summary: 'Conveyor-based packaging automation from filling to palletizing.',
    body: [
      'An auto packaging conveyor is the backbone of modern industrial automation, moving products through the packaging lifecycle — from filling and sealing to labeling and palletizing — with minimal human intervention.',
      'By integrating these systems, businesses move from manual handling to a streamlined, high-speed flow that ensures consistency and reduces operational bottlenecks.',
    ],
    points: ['Filling', 'Sealing', 'Labeling', 'Palletizing'],
    image: 'services/auto-packaging.jpg',
  },
];

export const industries: Entry[] = [
  {
    slug: 'architecture',
    kind: 'industry',
    title: 'Architecture',
    short: 'Architecture',
    summary: 'Designing buildings and structures that balance aesthetics, function and sustainability.',
    body: [
      'Architecture is the art and science of designing and constructing buildings and other physical structures. It is a creative and technical field that combines aesthetics, functionality and sustainability. Architects create spaces that are visually appealing and practical, ensuring buildings serve their intended purpose while being safe and comfortable for occupants.',
      'Architecture has evolved with the cultural, technological and environmental changes of society, from ancient monuments to modern skyscrapers and sustainable, eco-friendly buildings.',
    ],
    image: 'industries/architecture.jpg',
  },
  {
    slug: 'power',
    kind: 'industry',
    title: 'Power',
    short: 'Power',
    summary: 'Reliable energy to drive machinery, processes and operations.',
    body: [
      'Power, in the context of industry, is the capacity to drive the machinery, processes and operations essential for production and services, derived from energy sources such as electricity, fossil fuels and renewables.',
      'Industries rely on power for manufacturing, transportation, communication and much more. Its availability and reliability are crucial to maintaining efficiency, productivity and competitiveness.',
    ],
    image: 'industries/power.webp',
  },
  {
    slug: 'process-automation',
    kind: 'industry',
    title: 'Automation of Process Industry',
    short: 'Automation of Process Industry',
    summary: 'Instrumentation and control that keep a process plant running steadily and safely.',
    body: [
      'Automation of a process plant brings its field instruments, control valves, drives and motors under one control system, so that flows, temperatures, pressures and levels are held at their set points without constant manual adjustment.',
      'With PLC and SCADA based control, operators run the plant from a single screen, with interlocks, alarms and recorded process data. The result is consistent product quality, lower utility and manpower consumption, and safer day-to-day operation.',
    ],
    image: 'industries/automation.jpg',
  },
];

/* ---------- videos (files in public/videos, .mp4 + .jpg poster) ---------- */
export interface Video {
  file: string;
  title: string;
  text: string;
  kind: string;
  length: string;
  tall?: boolean; // filmed in portrait
  on: string[]; // page slugs that show this video
}

export const videos: Video[] = [
  { file: 'tin-conveyor-line', kind: 'Auto packaging', title: 'Tin conveyor line', text: 'Filled tins moving along a powered roller conveyor with a 90° transfer.', length: '0:46', on: ['auto-packaging', 'home'] },
  { file: 'carton-erector', kind: 'Auto packaging', title: 'Automatic carton erector', text: 'Flat cartons picked, opened and bottom-sealed, with touch-panel control.', length: '1:01', on: ['auto-packaging', 'home'] },
  { file: 'carton-forming', kind: 'Auto packaging', title: 'Carton forming, close up', text: 'The erector head squaring and folding each carton.', length: '1:22', on: ['auto-packaging'] },
  { file: 'carton-sealing-line', kind: 'Auto packaging', title: 'Carton sealing line', text: 'Packed cartons taped and discharged at a food-plant packing station.', length: '0:37', on: ['auto-packaging', 'home'] },
  { file: 'vessel-fabrication', kind: 'Fabrication', title: 'Process vessel in fabrication', text: 'A stainless steel vessel on rotators in the ENN workshop.', length: '1:35', on: ['epc-pmc-edc', 'home'] },
  { file: 'bakery-shortening-plant', kind: 'Plant in operation', title: 'Bakery shortening plant', text: 'Product filling, the control panel and the chilling unit of an ENN-built plant.', length: '1:35', tall: true, on: ['bakery-shortening', 'plant-operation'] },
  { file: 'filter-press', kind: 'Plant in operation', title: 'Membrane filter press', text: 'Filter plates opening for cake discharge.', length: '0:25', tall: true, on: ['fractionation'] },
  { file: 'control-room-scada', kind: 'Plant in operation', title: 'Control room screens', text: 'Plant control screens for a vegetable oil refinery designed by ENN: bleaching, pretreatment, neutralizing and drying sections.', length: '0:44', on: ['plant-operation', 'process-automation', 'home'] },
  { file: 'scada-sections', kind: 'Automation', title: 'Plant sections on the control screens', text: 'Neutralisation, drying, pretreatment and trend screens of the plant control system.', length: '1:26', on: ['process-automation'] },
  { file: 'power-panel-busbars', kind: 'Automation', title: 'Power panel, inside view', text: 'Colour-coded busbars and control wiring inside a panel before despatch.', length: '1:15', tall: true, on: ['process-automation'] },
  { file: 'heating-coil', kind: 'Fabrication', title: 'Heating coil inside a vessel', text: 'Concentric stainless coils fitted and clamped inside a process vessel.', length: '1:14', tall: true, on: ['epc-pmc-edc'] },
  { file: 'pin-rotor-shaft', kind: 'Fabrication', title: 'Pin rotor shaft', text: 'Looking into the barrel of a pin rotor unit, with the pinned shaft turning.', length: '0:10', tall: true, on: ['bakery-shortening', 'margarine'] },
  { file: 'ev-bus-charger', kind: 'EV infrastructure', title: '120 kW charger at an electric bus depot', text: 'A fast charger installed and opened up beside an electric bus.', length: '0:58', tall: true, on: ['ev-projects'] },
  { file: 'ev-charger-installation', kind: 'EV infrastructure', title: 'Charger installation', text: 'The site team positioning and fixing a charger cabinet.', length: '0:57', tall: true, on: ['ev-projects'] },
  { file: 'ev-depot-canopy', kind: 'EV infrastructure', title: 'Charging canopy under construction', text: 'Canopy steelwork and charger positions taking shape at a depot.', length: '1:50', on: ['ev-projects', 'home'] },
  { file: 'expeller-plant', kind: 'Plant in operation', title: 'Oil expeller section', text: 'Walk through an expeller section supplied by ENN in 2022.', length: '2:24', tall: true, on: ['plant-operation'] },
  { file: 'refinery-walkthrough', kind: 'Plant walkthrough', title: 'Refinery walkthrough', text: 'Process floor, centrifugal separator and the plant from outside.', length: '2:51', tall: true, on: ['plant-operation'] },
];

export const entries: Entry[] = [...processes, ...services, ...industries];

export const kindMeta: Record<Kind, { label: string; hub: string; hubTitle: string }> = {
  process: { label: 'Edible oil process', hub: '/edible-oil-process/', hubTitle: 'Edible Oil Process' },
  service: { label: 'Service', hub: '/services/', hubTitle: 'Services' },
  industry: { label: 'Industry', hub: '/industries/', hubTitle: 'Industries' },
};

export const clients = [
  { name: 'Patanjali', logo: 'clients/patanjali.jpg' },
  { name: 'Adani', logo: 'clients/adani.jpg' },
  { name: 'Annapurna', logo: 'clients/annapurna.jpg' },
  { name: 'Data Group', logo: 'clients/data-group.jpg' },
  { name: 'Apple & Pears', logo: 'clients/apple-and-pears.jpg' },
  { name: 'Shree Hari Agro Industries', logo: 'clients/shree-hari-agro.jpg' },
  { name: 'Ilera Agro Processing Nigeria', logo: 'clients/ilera-agro.jpg' },
  { name: 'Budge Budge Refinery', logo: 'clients/bbrl.png' },
  { name: 'Paras', logo: 'clients/paras.png' },
];

export const testimonials = [
  {
    quote:
      'We are pleased with the service support provided during the plant automation upgradation work. The execution was carried out efficiently, meeting the required technical standards and timelines. The team demonstrated strong technical expertise and ensured smooth integration with existing systems.',
    who: 'Patanjali',
    tag: 'Plant automation upgrade',
  },
  {
    quote:
      'We have done three projects with ENN Engineers. Their process design and final product are acceptable to our supplier as per the market demand.',
    who: 'Shree Hari Agro',
    tag: 'General Manager',
  },
  {
    quote:
      'The ENN Engineers fabrication unit has demonstrated good workmanship and technical capability. The fabrication quality is satisfactory, with proper finishing and dimensional accuracy. The team maintained good coordination and ensured timely completion of assigned work.',
    who: 'Data Group',
    tag: 'Fabrication',
  },
  {
    quote:
      'We are satisfied with the performance of the automatic packaging system. The system is operating efficiently, ensuring consistent output, accuracy and reduced manual intervention.',
    who: 'Paras',
    tag: 'Auto packaging',
  },
  {
    quote:
      'The supply of plant spares has been satisfactory. All items were delivered within the agreed timeline, and the quality was found to be as per specifications. The documentation and communication throughout the process were well managed.',
    who: 'Apple and Pears',
    tag: 'Plant spares',
  },
  {
    quote:
      'We appreciate the efforts of the service team in successfully completing the plant automation upgradation work. The work was executed professionally, with attention to detail and adherence to safety and quality standards.',
    who: 'Budge Budge Refinery',
    tag: 'Plant automation upgrade',
  },
  {
    quote: 'ENN Bakery Plant — operations, hygiene and product quality highly appreciated.',
    who: 'Annapurna',
    tag: 'General Manager',
  },
  {
    quote:
      'We took a bakery shortening plant from ENN Engineers and it is performing well. I wish them future success.',
    who: 'Narayani Oil Refinery Udyog Pvt. Ltd.',
    tag: 'Bakery shortening plant',
  },
];

const link = (e: Entry) => ({ short: e.short, href: `/${e.slug}/` });

export const nav = [
  { label: 'About', href: '/about/' },
  { label: 'Process', href: '/edible-oil-process/', children: processes.map(link) },
  { label: 'Services', href: '/services/', children: services.map(link) },
  { label: 'EV Infrastructure', href: '/ev-infrastructure/', children: evPages, ev: true },
  { label: 'Industries', href: '/industries/', children: industries.map(link) },
  { label: 'Gallery', href: '/gallery/' },
];
