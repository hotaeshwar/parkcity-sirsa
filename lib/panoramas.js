/**
 * Central panorama & project data for Parkcity Mall and Anantam Homes, Sirsa.
 *
 * IMPORTANT:
 * - All 360° scenes are conceptual AI architectural visualisations, not verified
 *   photographs of existing properties.
 * - Unconfirmed project specifications, locations (for Parkcity Mall), RERA
 *   details, and highlights are explicitly marked as Demo Content until official
 *   details are released.
 */

export const SITE_META = {
  brandTitle: "PARKCITY & ANANTAM",
  headline: "Spaces That Inspire. Experiences That Last.",
  supportingHeadline:
    "Discover thoughtfully envisioned destinations where modern architecture meets exceptional experiences.",
  disclaimer:
    "Conceptual AI architectural visualisations for exploratory preview only. Official specifications, RERA registrations, and final architectural details are subject to formal release.",
};

export const PROJECTS = {
  "parkcity-mall": {
    id: "parkcity-mall",
    slug: "parkcity-mall",
    number: "01",
    name: "PARKCITY MALL",
    shortName: "Parkcity Mall",
    category: "Commercial / Retail Destination",
    demoStatus: "Ongoing",
    location: "Demo Location — Official Site Coordinates Pending Release",
    isDemoLocation: true,
    heroImage: "/images/panoramas/parkcity-mall/exterior-360.jpg",
    tagline: "A contemporary commercial landmark envisioned for curated retail, dining, and leisure.",
    editorialIntro:
      "Conceived as a luminous civic destination, Parkcity Mall brings together sculpted glass facades, multi-level sunlit atriums, and fluid pedestrian boulevards. Every volume is designed to balance commercial vitality with architectural calm.",
    storyParagraphs: [
      "From its grand arrival plaza to the sky-lit central atrium, the spatial sequence invites visitors into an effortless rhythm of discovery—where natural daylight, refined stone, and warm timber accents elevate everyday retail.",
      "Note: The architectural scenes and highlight cards below represent conceptual AI visualisations and demo content prepared for preview purposes until official commercial specifications are published.",
    ],
    highlights: [
      {
        label: "Architectural Concept",
        value: "Multi-Level Glass & Stone Atrium (Demo Content)",
        detail: "Conceptual design featuring expansive skylights and fluid vertical circulation.",
      },
      {
        label: "Retail & Dining Mix",
        value: "Curated Retail, Culinary & Leisure Zones (Demo Content)",
        detail: "Dedicated retail walkways, contemporary food court, and family entertainment zones.",
      },
      {
        label: "Location Status",
        value: "Demo Location — Pending Official Announcement",
        detail: "Exact site address, connectivity map, and RERA/commercial filings to be updated.",
      },
      {
        label: "Visual Experience",
        value: "5 Interactive 360° Conceptual Scenes",
        detail: "Explore exterior plaza, grand atrium, retail corridor, food court, and leisure zone.",
      },
    ],
    panoramas: [
      {
        id: "pm-exterior",
        projectId: "parkcity-mall",
        projectName: "Parkcity Mall",
        title: "Exterior Mall Panorama",
        subtitle: "Arrival Plaza & Facade",
        category: "Exterior",
        src: "/images/panoramas/parkcity-mall/exterior-360.jpg",
        isEquirectangular: true,
        isConceptual: true,
        initialYaw: 0.2,
        initialPitch: 0.02,
        description:
          "Contemporary commercial facade with expansive glazing, landscaped forecourt, and grand architectural entrance.",
      },
      {
        id: "pm-atrium",
        projectId: "parkcity-mall",
        projectName: "Parkcity Mall",
        title: "Grand Atrium Panorama",
        subtitle: "Multi-Level Skylight Court",
        category: "Interior",
        src: "/images/panoramas/parkcity-mall/atrium-360.jpg",
        isEquirectangular: true,
        isConceptual: true,
        initialYaw: 0,
        initialPitch: 0.08,
        description:
          "Sunlit multi-level central atrium featuring glass-balustrade escalators, polished stone floors, and warm ambient lighting.",
      },
      {
        id: "pm-retail",
        projectId: "parkcity-mall",
        projectName: "Parkcity Mall",
        title: "Retail Walkway Panorama",
        subtitle: "Luxury Shopping Corridor",
        category: "Interior",
        src: "/images/panoramas/parkcity-mall/retail-walkway-360.jpg",
        isEquirectangular: true,
        isConceptual: true,
        initialYaw: -0.4,
        initialPitch: 0,
        description:
          "Refined boutique promenade with warm recessed lighting, travertine finishes, and deep architectural sightlines.",
      },
      {
        id: "pm-food-court",
        projectId: "parkcity-mall",
        projectName: "Parkcity Mall",
        title: "Food Court Panorama",
        subtitle: "Culinary & Social Terrace",
        category: "Dining",
        src: "/images/panoramas/parkcity-mall/food-court-360.jpg",
        isEquirectangular: true,
        isConceptual: true,
        initialYaw: 0.5,
        initialPitch: 0.02,
        description:
          "Sculptural timber ceiling, bespoke dining clusters, and biophilic planters creating an inviting culinary atmosphere.",
      },
      {
        id: "pm-entertainment",
        projectId: "parkcity-mall",
        projectName: "Parkcity Mall",
        title: "Entertainment Zone Panorama",
        subtitle: "Family Leisure & Lounge",
        category: "Leisure",
        src: "/images/panoramas/parkcity-mall/entertainment-360.jpg",
        isEquirectangular: true,
        isConceptual: true,
        initialYaw: -0.2,
        initialPitch: 0,
        description:
          "Vibrant modern leisure destination balancing warm amber architectural accents with contemporary social lounges.",
      },
    ],
  },
  "anantam-homes-sirsa": {
    id: "anantam-homes-sirsa",
    slug: "anantam-homes-sirsa",
    number: "02",
    name: "ANANTAM HOMES",
    shortName: "Anantam Homes, Sirsa",
    category: "Residential Development",
    demoStatus: "Ongoing",
    location: "Sirsa, Haryana",
    isDemoLocation: false,
    heroImage: "/images/panoramas/anantam-homes/exterior-360.jpg",
    tagline: "Thoughtfully envisioned modern residences in Sirsa, Haryana.",
    editorialIntro:
      "Anantam Homes, Sirsa is envisioned as a tranquil residential sanctuary where contemporary architectural proportion meets warm, livable materiality. Landscaped courtyards, sunlit interiors, and serene common spaces define a calmer pace of living.",
    storyParagraphs: [
      "Designed around natural daylight, cross-ventilation, and tactile finishes—limestone, warm timber, and organic textiles—each space transitions gracefully between private sanctuary and community greenery.",
      "Note: All panoramic scenes and residential highlights are conceptual AI visualisations and demo preview content. Official unit plans, RERA registration details, and construction timelines will be shared upon formal release.",
    ],
    highlights: [
      {
        label: "Location",
        value: "Sirsa, Haryana",
        detail: "Positioned as a contemporary residential address in Sirsa (exact sector/site demo pending).",
      },
      {
        label: "Residential Typology",
        value: "Modern Residences & Landscaped Enclave (Demo Content)",
        detail: "Conceptualised with sunlit living rooms, serene bedrooms, and landscaped pathways.",
      },
      {
        label: "Community & Landscape",
        value: "Green Courtyards & Lifestyle Pavilion (Demo Content)",
        detail: "Pedestrian-friendly greenery, shaded walking paths, and shared lounge environments.",
      },
      {
        label: "Visual Experience",
        value: "6 Interactive 360° Conceptual Scenes",
        detail: "Explore residential exterior, main entrance, living room, bedroom, landscape, and lifestyle.",
      },
    ],
    panoramas: [
      {
        id: "ah-exterior",
        projectId: "anantam-homes-sirsa",
        projectName: "Anantam Homes, Sirsa",
        title: "Residential Exterior Panorama",
        subtitle: "Contemporary Facade & Greenery",
        category: "Exterior",
        src: "/images/panoramas/anantam-homes/exterior-360.jpg",
        isEquirectangular: true,
        isConceptual: true,
        initialYaw: 0.1,
        initialPitch: 0.03,
        description:
          "Modern residential architecture framed by warm stone, timber louvers, glass balconies, and mature landscaping.",
      },
      {
        id: "ah-entrance",
        projectId: "anantam-homes-sirsa",
        projectName: "Anantam Homes, Sirsa",
        title: "Main Entrance Panorama",
        subtitle: "Arrival Pavilion & Pathways",
        category: "Arrival",
        src: "/images/panoramas/anantam-homes/entrance-360.jpg",
        isEquirectangular: true,
        isConceptual: true,
        initialYaw: 0,
        initialPitch: 0.02,
        description:
          "Sophisticated residential arrival court with architectural stone pavilion, reflecting water, and manicured pathways.",
      },
      {
        id: "ah-living",
        projectId: "anantam-homes-sirsa",
        projectName: "Anantam Homes, Sirsa",
        title: "Residential Living Room Panorama",
        subtitle: "Sunlit Contemporary Interior",
        category: "Interior",
        src: "/images/panoramas/anantam-homes/living-room-360.jpg",
        isEquirectangular: true,
        isConceptual: true,
        initialYaw: 0.3,
        initialPitch: 0,
        description:
          "Spacious contemporary Indian home interior with floor-to-ceiling windows, bespoke furniture, and natural daylight.",
      },
      {
        id: "ah-bedroom",
        projectId: "anantam-homes-sirsa",
        projectName: "Anantam Homes, Sirsa",
        title: "Bedroom Panorama",
        subtitle: "Serene Private Suite",
        category: "Interior",
        src: "/images/panoramas/anantam-homes/bedroom-360.jpg",
        isEquirectangular: true,
        isConceptual: true,
        initialYaw: -0.25,
        initialPitch: 0,
        description:
          "Warm ambient cove lighting, fluted oak headboard paneling, and soft organic textiles for restorative comfort.",
      },
      {
        id: "ah-landscape",
        projectId: "anantam-homes-sirsa",
        projectName: "Anantam Homes, Sirsa",
        title: "Landscape Panorama",
        subtitle: "Garden Walks & Courtyards",
        category: "Landscape",
        src: "/images/panoramas/anantam-homes/landscape-360.jpg",
        isEquirectangular: true,
        isConceptual: true,
        initialYaw: 0.4,
        initialPitch: 0.02,
        description:
          "Peaceful community gardens with shaded stone walking paths, manicured lawns, and quiet seating alcoves.",
      },
      {
        id: "ah-lifestyle",
        projectId: "anantam-homes-sirsa",
        projectName: "Anantam Homes, Sirsa",
        title: "Lifestyle Panorama (Fallback Preview)",
        subtitle: "Community Lounge & Pavilion — Pending 360° Generation",
        category: "Lifestyle",
        src: "/images/panoramas/anantam-homes/landscape-360.jpg",
        isEquirectangular: false,
        isConceptual: true,
        initialYaw: -0.15,
        initialPitch: 0.03,
        description:
          "Fallback preview while the dedicated Lifestyle Pavilion 360° panorama awaits image generation quota reset.",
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

export const FEATURED_EXPERIENCES = [
  PROJECTS["parkcity-mall"].panoramas[0],
  PROJECTS["parkcity-mall"].panoramas[1],
  PROJECTS["anantam-homes-sirsa"].panoramas[0],
  PROJECTS["anantam-homes-sirsa"].panoramas[2],
  PROJECTS["anantam-homes-sirsa"].panoramas[4],
];

export const DEMO_CONTACT = {
  email: "enquiries@parkcity-anantam.demo",
  phone: "+91 98000 00000 (Demo)",
  office: "Demo Experience Lounge — Official Address Pending Release",
  hours: "Monday – Sunday, 10:00 AM – 7:00 PM (Demo)",
};
