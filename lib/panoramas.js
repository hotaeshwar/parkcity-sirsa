/**
 * Central project, masterplan, and visual data for Parkcity Mall & Anantam Homes, Sirsa.
 * Includes verified assets and details extracted from:
 * - flyer.pdf (HRERA PKL-SRS-377-2022, DTCP Licence No. 151 of 2022)
 * - park-city-new-map.pdf (Township Plot Layout & Schedule, Plots 1–348)
 * - sirsa-mall-proposed-views.pdf (Proposed Mall at Park City, Delhi Pull, Hisar Road, Sirsa)
 */

export const SITE_META = {
  brandTitle: "PARK CITY SIRSA",
  headline: "Spaces That Inspire. Experiences That Last.",
  supportingHeadline:
    "Discover thoughtfully envisioned destinations where modern architecture meets exceptional experiences.",
  hrera: "HRERA - PKL-SRS-377-2022",
  dtcp: "DTCP LICENCE NO. 151 OF 2022",
  disclaimer:
    "Architectural visualisations and layout plans are sourced from project proposal documents (HRERA - PKL-SRS-377-2022, DTCP Licence No. 151 of 2022). Final dimensions and specifications are subject to sanctioned plans.",
};

export const TOWNSHIP_MAPS = [
  {
    id: "aerial-flyer",
    title: "Aerial Masterplan & Plot Overview",
    subtitle: "HRERA - PKL-SRS-377-2022 · DTCP Licence No. 151 of 2022",
    image: "/images/extracted/flyer/page-01.jpg",
    pdf: "/docs/flyer.pdf",
    description:
      "Complete aerial view showing Entrance, Security Room, Commercial Zone, Nursing Home, Kids Play Area, Open Gym, 45 DDJAY Residential Plots (7,856.166 Sq. Yd.), and 60 Industrial Plots (36,476.70 Sq. Yd.).",
    amenities: [
      "Entrance & Security Room",
      "Commercial Zone",
      "Nursing Home",
      "Kids Play Area",
      "Open Gym",
      "Black Top Roads",
    ],
  },
  {
    id: "plot-layout-map",
    title: "Detailed Township Plot Layout Map",
    subtitle: "Plots 1–348 · 24M, 15M, 13M, 11M & 10M Wide Roads",
    image: "/images/extracted/park-city-map/page-01.jpg",
    pdf: "/docs/park-city-new-map.pdf",
    description:
      "Detailed engineering layout featuring 348 numbered plots, Community Facility (9,353.151 Sqm), Primary School, Commercial-1 (2,010.225 Sqm), Commercial-2 (875.216 Sqm), and 13 Green Parks.",
    amenities: [
      "24M Wide Proposed Internal Road",
      "Community Facility (9,353.151 Sqm)",
      "Primary School",
      "Commercial-1 (2,010.225 Sqm)",
      "Commercial-2 (875.216 Sqm)",
      "13 Landscaped Green Belts",
    ],
  },
];

export const PLOT_SCHEDULE = [
  { sr: 1, plots: "1", width: "28.593", length: "56.430", area: "179.278", count: 1 },
  { sr: 2, plots: "2 - 11", width: "28.596", length: "56.430", area: "179.299", count: 10 },
  { sr: 3, plots: "12 - 13", width: "28.593", length: "56.430", area: "179.278", count: 2 },
  { sr: 4, plots: "14 - 23", width: "28.596", length: "56.430", area: "179.299", count: 10 },
  { sr: 5, plots: "24 - 25", width: "28.593", length: "56.430", area: "179.278", count: 2 },
  { sr: 6, plots: "26 - 35", width: "28.596", length: "56.430", area: "179.299", count: 10 },
  { sr: 7, plots: "36 - 37", width: "28.593", length: "56.430", area: "179.278", count: 2 },
  { sr: 8, plots: "38 - 42", width: "28.596", length: "56.430", area: "179.299", count: 5 },
  { sr: 9, plots: "43 - 80", width: "26.575", length: "56.142", area: "165.774", count: 38 },
  { sr: 10, plots: "81 - 160", width: "27.887", length: "56.430", area: "174.855", count: 80 },
  { sr: 11, plots: "161 - 184", width: "27.559", length: "56.430", area: "172.798", count: 24 },
  { sr: 12, plots: "185 - 202", width: "28.215", length: "57.218", area: "179.381", count: 18 },
  { sr: 13, plots: "203 - 303", width: "28.215", length: "56.430", area: "176.912", count: 101 },
  { sr: 14, plots: "304", width: "27.703", length: "56.142", area: "172.814", count: 1 },
  { sr: 15, plots: "305 - 332", width: "24.016", length: "56.142", area: "149.811", count: 28 },
  { sr: 16, plots: "333 - 348", width: "25.197", length: "59.055", area: "165.335", count: 16 },
];

export const MALL_PROPOSED_VIEWS = [
  {
    id: "mv-facade-1",
    title: "Monsoon Mall — Main Façade",
    category: "Façade & Lobby",
    src: "/images/extracted/sirsa-mall-views/img-p02-01.jpeg",
    description: "Proposed exterior architectural elevation at Park City, Delhi Pull, Hisar Road, Sirsa.",
  },
  {
    id: "mv-facade-2",
    title: "Evening Façade & Retail Frontage",
    category: "Façade & Lobby",
    src: "/images/extracted/sirsa-mall-views/img-p03-01.jpeg",
    description: "Illuminated retail frontage with glass display bays and landscaped promenade.",
  },
  {
    id: "mv-entrance",
    title: "Grand Entrance Canopy",
    category: "Façade & Lobby",
    src: "/images/extracted/sirsa-mall-views/img-p07-01.jpeg",
    description: "Double-height sculptural entrance portal welcoming visitors into the mall.",
  },
  {
    id: "mv-lobby",
    title: "Common Atrium & Lobby",
    category: "Façade & Lobby",
    src: "/images/extracted/sirsa-mall-views/img-p08-01.jpeg",
    description: "Spacious interior circulation lobby with contemporary finishes and ambient lighting.",
  },
  {
    id: "mv-sagar-ratna",
    title: "Sagar Ratna — Dining Experience",
    category: "Sagar Ratna",
    src: "/images/extracted/sirsa-mall-views/img-p19-01.jpeg",
    description: "Iconic pure vegetarian South Indian restaurant chain planned within the retail mix.",
  },
  {
    id: "mv-sagar-ratna-2",
    title: "Sagar Ratna — Interior Seating",
    category: "Sagar Ratna",
    src: "/images/extracted/sirsa-mall-views/img-p21-01.jpeg",
    description: "Warm family dining layout with bespoke lighting and refined materials.",
  },
  {
    id: "mv-moviemax-lobby",
    title: "MovieMax — Box Office & Lobby",
    category: "MovieMax",
    src: "/images/extracted/sirsa-mall-views/img-p24-01.jpeg",
    description: "Multiplex cinema by Cineline India Limited featuring Laser projection and 7.1 Dolby surround.",
  },
  {
    id: "mv-moviemax-foyer",
    title: "MovieMax — Entry Foyer & Waiting",
    category: "MovieMax",
    src: "/images/extracted/sirsa-mall-views/img-p25-01.jpeg",
    description: "Upscale cinema waiting lounge and concession promenade.",
  },
  {
    id: "mv-moviemax-audi",
    title: "MovieMax — Auditorium Concept",
    category: "MovieMax",
    src: "/images/extracted/sirsa-mall-views/img-p34-01.jpeg",
    description: "Modern auditorium interior with plush recliners and acoustic wall treatments.",
  },
  {
    id: "mv-hb-foyer",
    title: "Hops & Brew — Entrance Foyer",
    category: "Hops & Brew",
    src: "/images/extracted/sirsa-mall-views/img-p58-01.jpeg",
    description: "Open-air terrace lounge and brewery destination for elevated evening experiences.",
  },
  {
    id: "mv-hb-bar",
    title: "Hops & Brew — Bar Counter",
    category: "Hops & Brew",
    src: "/images/extracted/sirsa-mall-views/img-p59-01.jpeg",
    description: "Refined bar counter with curated lighting and social seating.",
  },
  {
    id: "mv-hb-terrace",
    title: "Hops & Brew — Terrace Seating",
    category: "Hops & Brew",
    src: "/images/extracted/sirsa-mall-views/img-p61-01.jpeg",
    description: "Intimate lounge seating, DJ platform, dance floor, and large entertainment screen.",
  },
];

export const PROJECTS = {
  "parkcity-mall": {
    id: "parkcity-mall",
    slug: "parkcity-mall",
    number: "01",
    name: "PARKCITY MALL",
    shortName: "Parkcity Mall",
    category: "Commercial / Retail Destination",
    demoStatus: "Ongoing",
    location: "Park City, Delhi Pull, Hisar Road, Sirsa, Haryana",
    isDemoLocation: false,
    heroImage: "/images/extracted/sirsa-mall-views/img-p02-01.jpeg",
    pdfUrl: "/docs/sirsa-mall-proposed-views.pdf",
    tagline:
      "Proposed commercial landmark at Park City, Delhi Pull, Hisar Road, Sirsa featuring retail, Sagar Ratna, MovieMax Multiplex, and Hops & Brew Terrace.",
    editorialIntro:
      "Proposed Mall at Park City (Monsoon Mall), located at Delhi Pull, Hisar Road, Sirsa, brings together contemporary commercial architecture, curated retail storefronts, family dining by Sagar Ratna, a state-of-the-art MovieMax multiplex, and the open-air Hops & Brew Terrace.",
    storyParagraphs: [
      "Designed with a striking sculpted façade, double-height entrance portal, and spacious common lobbies across multiple levels, the development is planned as Sirsa's premier retail, dining, and entertainment hub.",
      "Anchor destinations include Sagar Ratna (authentic South Indian pure vegetarian dining), MovieMax (Laser projection and 7.1 Dolby surround multiplex), and Hops & Brew Terrace (open-air lounge, bar, DJ platform, and entertainment screen).",
    ],
    highlights: [
      {
        label: "Location",
        value: "Delhi Pull, Hisar Road, Sirsa",
        detail: "Positioned at Park City Township, Sant Nagar, Opp. Amritsari Haveli, Sirsa (Pin 125055).",
      },
      {
        label: "Anchor Dining & Leisure",
        value: "Sagar Ratna · MovieMax · Hops & Brew",
        detail: "Proposed retail stores, iconic dining, Laser/Dolby multiplex, and open-air terrace lounge.",
      },
      {
        label: "Approvals & Masterplan",
        value: "HRERA - PKL-SRS-377-2022",
        detail: "DTCP Licence No. 151 of 2022 · Integrated within Park City Township.",
      },
      {
        label: "Proposed Architectural Views",
        value: "69-Page Visual Proposal",
        detail: "Covering Façade, Entrance, Lobbies, Sagar Ratna, MovieMax, and Hops & Brew Terrace.",
      },
    ],
    panoramas: [
      {
        id: "pm-facade",
        projectId: "parkcity-mall",
        projectName: "Parkcity Mall",
        title: "Monsoon Mall — Main Façade",
        subtitle: "Delhi Pull, Hisar Road, Sirsa",
        category: "Exterior",
        src: "/images/extracted/sirsa-mall-views/img-p02-01.jpeg",
        isEquirectangular: false,
        description:
          "Sculpted commercial façade with warm architectural lighting and retail frontage.",
      },
      {
        id: "pm-entrance",
        projectId: "parkcity-mall",
        projectName: "Parkcity Mall",
        title: "Grand Entrance Portal",
        subtitle: "Arrival & Drop-Off",
        category: "Exterior",
        src: "/images/extracted/sirsa-mall-views/img-p07-01.jpeg",
        isEquirectangular: false,
        description:
          "Double-height entrance canopy opening into the main retail atrium.",
      },
      {
        id: "pm-lobby",
        projectId: "parkcity-mall",
        projectName: "Parkcity Mall",
        title: "Common Lobby & Circulation",
        subtitle: "Multi-Level Interior",
        category: "Interior",
        src: "/images/extracted/sirsa-mall-views/img-p08-01.jpeg",
        isEquirectangular: false,
        description:
          "Refined interior lobby connecting retail floors and entertainment zones.",
      },
      {
        id: "pm-sagar-ratna",
        projectId: "parkcity-mall",
        projectName: "Parkcity Mall",
        title: "Sagar Ratna Dining",
        subtitle: "Authentic South Indian Cuisine",
        category: "Dining",
        src: "/images/extracted/sirsa-mall-views/img-p19-01.jpeg",
        isEquirectangular: false,
        description:
          "Proposed flagship dining space for India's renowned pure vegetarian restaurant chain.",
      },
      {
        id: "pm-moviemax",
        projectId: "parkcity-mall",
        projectName: "Parkcity Mall",
        title: "MovieMax Multiplex",
        subtitle: "Box Office, Foyer & Auditoriums",
        category: "Leisure",
        src: "/images/extracted/sirsa-mall-views/img-p24-01.jpeg",
        isEquirectangular: false,
        description:
          "Modern cinema experience with Laser projection, 7.1 Dolby surround, and plush recliners.",
      },
      {
        id: "pm-hops-brew",
        projectId: "parkcity-mall",
        projectName: "Parkcity Mall",
        title: "Hops & Brew Terrace",
        subtitle: "Open-Air Evening Lounge",
        category: "Leisure",
        src: "/images/extracted/sirsa-mall-views/img-p61-01.jpeg",
        isEquirectangular: false,
        description:
          "Elevated open-air terrace featuring lounge seating, bar counter, DJ platform, and screen.",
      },
    ],
  },
  "anantam-homes-sirsa": {
    id: "anantam-homes-sirsa",
    slug: "anantam-homes-sirsa",
    number: "02",
    name: "ANANTAM HOMES",
    shortName: "Anantam Homes, Sirsa",
    category: "Residential Development & Township Plots",
    demoStatus: "Ongoing",
    location: "Parkcity Township, Near Delhi Pull, Hisar Road, Sirsa, Haryana",
    isDemoLocation: false,
    heroImage: "/images/hero-home.png",
    pdfUrl: "/docs/park-city-new-map.pdf",
    tagline:
      "Residential enclave & planned township plots in Sirsa with HRERA PKL-SRS-377-2022 & DTCP Licence No. 151 of 2022.",
    editorialIntro:
      "Anantam Homes at Park City Township, Sirsa is planned around wide black-top internal roads (up to 24M), landscaped green belts, community facilities, and well-proportioned residential and DDJAY plots.",
    storyParagraphs: [
      "The masterplan integrates 45 DDJAY residential plots (7,856.166 Sq. Yd.) alongside a dedicated township plot layout spanning 348 numbered plots (149.811 to 179.381 Sq. Yd.), a 9,353.151 Sqm Community Facility, Primary School, Kids Play Area, Open Gym, and Nursing Home.",
      "Approved under HRERA - PKL-SRS-377-2022 and DTCP Licence No. 151 of 2022, the township combines tranquil residential living with direct access to commercial retail at Parkcity Mall.",
    ],
    highlights: [
      {
        label: "Registration & Licence",
        value: "HRERA - PKL-SRS-377-2022",
        detail: "DTCP Licence No. 151 of 2022 · Park City Township, Sirsa, Haryana.",
      },
      {
        label: "Township Plot Schedule",
        value: "348 Plots (149.81 – 179.38 Sq. Yd.)",
        detail: "Plus 45 DDJAY Residential Plots (7,856.166 Sq. Yd.) & 60 Industrial Plots (36,476.70 Sq. Yd.).",
      },
      {
        label: "Road Network & Greens",
        value: "24M, 15M, 13M, 11M & 10M Roads",
        detail: "13 Landscaped Green Areas, Kids Play Area, Open Gym, and Black Top Roads.",
      },
      {
        label: "Community Infrastructure",
        value: "9,353 Sqm Community Facility",
        detail: "Includes Primary School, Nursing Home, Security Room, and Commercial zones.",
      },
    ],
    panoramas: [
      {
        id: "ah-gate",
        projectId: "anantam-homes-sirsa",
        projectName: "Anantam Homes, Sirsa",
        title: "Anantam Homes — Grand Entrance",
        subtitle: "Park City Township, Sirsa",
        category: "Exterior",
        src: "/images/hero-home.png",
        isEquirectangular: false,
        description:
          "Sculpted timber-and-stone residential entrance gate with water feature and landscaped avenues.",
      },
      {
        id: "ah-flyer",
        projectId: "anantam-homes-sirsa",
        projectName: "Anantam Homes, Sirsa",
        title: "Aerial Township Masterplan",
        subtitle: "HRERA - PKL-SRS-377-2022",
        category: "Arrival",
        src: "/images/extracted/flyer/page-01.jpg",
        isEquirectangular: false,
        description:
          "Complete aerial masterplan detailing DDJAY residential plots, industrial plots, and township amenities.",
      },
      {
        id: "ah-map",
        projectId: "anantam-homes-sirsa",
        projectName: "Anantam Homes, Sirsa",
        title: "Detailed Plot Layout Map",
        subtitle: "Plots 1–348 Engineering Plan",
        category: "Landscape",
        src: "/images/extracted/park-city-map/page-01.jpg",
        isEquirectangular: false,
        description:
          "Complete numbered plot plan with road widths, green belts, school, and community facility.",
      },
      {
        id: "ah-living",
        projectId: "anantam-homes-sirsa",
        projectName: "Anantam Homes, Sirsa",
        title: "Residential Living Space",
        subtitle: "Contemporary Home Interior",
        category: "Interior",
        src: "/images/panoramas/anantam-homes/living-room-360.jpg",
        isEquirectangular: true,
        initialYaw: 0.3,
        initialPitch: 0,
        description:
          "Sunlit open-plan living room concept with floor-to-ceiling greenery views.",
      },
      {
        id: "ah-bedroom",
        projectId: "anantam-homes-sirsa",
        projectName: "Anantam Homes, Sirsa",
        title: "Master Bedroom Suite",
        subtitle: "Warm Ambient Interior",
        category: "Interior",
        src: "/images/panoramas/anantam-homes/bedroom-360.jpg",
        isEquirectangular: true,
        initialYaw: -0.25,
        initialPitch: 0,
        description:
          "Modern master bedroom with fluted wood paneling and natural daylight.",
      },
      {
        id: "ah-landscape",
        projectId: "anantam-homes-sirsa",
        projectName: "Anantam Homes, Sirsa",
        title: "Community Gardens & Walks",
        subtitle: "13 Landscaped Green Zones",
        category: "Landscape",
        src: "/images/panoramas/anantam-homes/landscape-360.jpg",
        isEquirectangular: true,
        initialYaw: 0.4,
        initialPitch: 0.02,
        description:
          "Shaded stone walkways, manicured lawns, and peaceful community parks.",
      },
    ],
  },
};

export const PROJECT_LIST = [
  PROJECTS["parkcity-mall"],
  PROJECTS["anantam-homes-sirsa"],
];

export const ALL_PANORAMAS = [
  ...PROJECTS["parkcity-mall"].panoramas,
  ...PROJECTS["anantam-homes-sirsa"].panoramas,
];

export const DEMO_CONTACT = {
  email: "enquiries@parkcity-anantam.demo",
  phone: "+91 9542970000",
  office:
    "Parkcity Township, Sant Nagar, Opp. Amritsari Haveli, Near Delhi Pull, Hisar Road, Sirsa, Pin 125055",
  hours: "Monday – Sunday, 10:00 AM – 7:00 PM",
};
