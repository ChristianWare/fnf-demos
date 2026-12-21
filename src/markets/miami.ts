// Miami: Miami-Dade, Fort Lauderdale and up to Palm Beach.

import type { Market } from "./types";

export const MIAMI: Market = {
  id: "miami",
  city: "Miami",
  state: "Florida",
  stateCode: "FL",
  label: "Miami, FL",
  areaCode: "305",
  timeZone: "America/New_York",
  geo: { lat: 25.7617, lng: -80.1918 },
  region: "South Florida",
  center: "Brickell",

  // The home page hero video. Until Miami has its own city photos, the
  // photos below are ones that could be anywhere.
  video:
    "https://res.cloudinary.com/dkxlrhwjd/video/upload/v1797890673/15863841-hd_1280_720_60fps_1_bkoelz.mp4",

  images: {
    hero: {
      src: "/images/other/aboutHeroiii.png",
      alt: "Black SUV waiting at a hotel entrance",
    },
    city: {
      src: "/images/other/aboutHeroiii.png",
      alt: "Black SUV waiting at a hotel entrance",
    },
    airport: {
      src: "/img6.jpg",
      alt: "Chauffeur waiting beside a black car",
    },
    closing: {
      src: "/images/other/aboutHeroiii.png",
      alt: "Black SUV waiting at a hotel entrance",
    },
  },

  airports: [
    {
      code: "MIA",
      name: "Miami International Airport",
      shortName: "Miami International",
      kind: "commercial",
      meta: ["North, Central and South terminals", "About 15 min to Brickell"],
      copy: "Miami's main airport and our most-driven route. Flight tracking, a name sign in baggage claim and free wait after you land.",
      address: "2100 NW 42nd Ave, Miami, FL 33142",
      lat: 25.796,
      lng: -80.2898,
    },
    {
      code: "FLL",
      name: "Fort Lauderdale-Hollywood International Airport",
      shortName: "Fort Lauderdale",
      kind: "commercial",
      meta: ["Every terminal", "About 35 min to Brickell"],
      copy: "Broward's airport, close to Fort Lauderdale, Hollywood and the cruise port. We meet you at baggage claim.",
      address: "100 Terminal Dr, Fort Lauderdale, FL 33315",
      lat: 26.0726,
      lng: -80.1527,
    },
    {
      code: "OPF",
      name: "Miami-Opa Locka Executive Airport",
      shortName: "Opa-locka Executive",
      kind: "private",
      meta: ["Private aviation", "About 25 min to South Beach"],
      copy: "Private and charter flights north of the city, the quick way to Aventura, Bal Harbour and the beaches. We meet the aircraft at the FBO, not a curb.",
      address: "14201 NW 42nd Ave, Opa-locka, FL 33054",
      lat: 25.907,
      lng: -80.2784,
    },
    {
      code: "TMB",
      name: "Miami Executive Airport",
      shortName: "Miami Executive",
      kind: "private",
      meta: ["Private aviation", "About 30 min to Coral Gables"],
      copy: "Private flights in South Dade, close to Coral Gables, Pinecrest and the road to the Keys.",
      address: "12800 SW 145th Ave, Miami, FL 33186",
      lat: 25.6479,
      lng: -80.4328,
    },
  ],

  places: [
    {
      name: "Fontainebleau Miami Beach",
      address: "4441 Collins Ave, Miami Beach, FL 33140",
      lat: 25.8183,
      lng: -80.1225,
    },
    {
      name: "Four Seasons Hotel Miami",
      address: "1435 Brickell Ave, Miami, FL 33131",
      lat: 25.7591,
      lng: -80.1918,
    },
    {
      name: "Miami Beach Convention Center",
      address: "1901 Convention Center Dr, Miami Beach, FL 33139",
      lat: 25.7953,
      lng: -80.1342,
    },
  ],

  areas: [
    {
      name: "South Beach",
      copy: "Ocean Drive, Collins Avenue and the beach hotels.",
      fromAirport: "20 min",
      fromCenter: "20 min",
      tag: "Most booked",
    },
    {
      name: "Brickell",
      copy: "The towers, the banks and the restaurants.",
      fromAirport: "15 min",
      fromCenter: "Here",
    },
    {
      name: "Wynwood",
      copy: "The murals, the galleries and the Design District next door.",
      fromAirport: "15 min",
      fromCenter: "10 min",
    },
    {
      name: "Coral Gables",
      copy: "The Biltmore, Miracle Mile and the University of Miami.",
      fromAirport: "15 min",
      fromCenter: "15 min",
    },
    {
      name: "Bal Harbour",
      copy: "The shops and the oceanfront hotels.",
      fromAirport: "30 min",
      fromCenter: "30 min",
    },
    {
      name: "Fort Lauderdale",
      copy: "Las Olas, the beach and Port Everglades.",
      fromAirport: "35 min",
      fromCenter: "40 min",
    },
    {
      name: "Palm Beach",
      copy: "Worth Avenue and the island's resorts.",
      fromAirport: "1¼ hr",
      fromCenter: "1¼ hr",
    },
  ],

  // Wider than one city: Miami-Dade, Broward and Palm Beach.
  reach: {
    bounds: { south: 25.45, west: -80.55, north: 26.8, east: -80.0 },
    zoom: 9,
  },

  copy: {
    hero: {
      heading: ["Executive Black Car", "Service in Miami"],
      subhead:
        "Black car service in Miami, from MIA and Fort Lauderdale to South Beach, Brickell, Coral Gables and up to Palm Beach. Your price shows before you book, and your chauffeur tracks your flight.",
    },
    serving: "Serving South Florida",
    airportHeading: "Landing at MIA? Your chauffeur's already there.",
    terminals: {
      label: "North, Central and South terminals",
      meta: "Every terminal",
      value: "N · C · S",
    },
    privateAviation: "MIA, Opa-locka Executive and Miami Executive",
    airportCaption: "Miami International · MIA",
    servicesHeading: "One call for every ride in Miami",
    services: {
      airportPhrase: "MIA, FLL, OPF and TMB",
      airportDesc:
        "Miami International, Fort Lauderdale, Opa-locka and Miami Executive, with flight tracking and meet & greet.",
      airportList:
        "Miami International (MIA), Fort Lauderdale-Hollywood (FLL), Opa-locka Executive (OPF) and Miami Executive (TMB).",
      conventions:
        "Shuttles between hotels and the Miami Beach Convention Center.",
      conventionNote:
        "Art Basel week and the big race and game weekends sell out first. Reserve cars early.",
      weddingStops: "Vizcaya, the Biltmore or the beach at sunset.",
      weddingNote:
        "Getting married in Miami? We'll time the cars to the photos.",
      eventsDesc:
        "Kaseya Center, Hard Rock Stadium, loanDepot park and the Fillmore Miami Beach, dropped at the door and picked up after.",
      venues:
        "Kaseya Center, Hard Rock Stadium, loanDepot park and the Fillmore Miami Beach.",
      eventsNote:
        "Big game or concert night? Book as soon as you have tickets.",
    },
    chauffeursKnow:
      "the hotel entrances, the causeways and everywhere else",
    planAround: "Miami traffic, the causeway backups and event-night crowds",
    noSurgeAfter: "the game, the concert or the club",
    bookEarlyFor: "Art Basel, Miami Music Week and the Formula 1 weekend",
    aboutDrive: "South Florida, its airports and the road down to the Keys",
    licensed: "Licensed by Miami-Dade County",
    license: {
      tag: "Miami-Dade",
      line: "Holds a for-hire limousine license from Miami-Dade County, and every car passes a county inspection, with the insurance the county requires.",
      chauffeurs:
        "Registered with the county as for-hire chauffeurs, which means a criminal background and driving record check before their first ride.",
      intro:
        "In Miami-Dade County, a company that drives you for hire needs a for-hire limousine license from the county's Department of Transportation and Public Works, and its chauffeurs need a county chauffeur registration. Plenty of drivers on social media don't have one. We do, and here's what that means for you.",
      ask: "its Miami-Dade for-hire limousine license",
    },
    pages: {
      terminalsTag: "North, Central and South",
      freeways: "I-95 and the causeways",
      airportPickups:
        "Pickups at every MIA and Fort Lauderdale terminal, Opa-locka Executive and Miami Executive",
      hourlyStops: "three stops in the Design District",
      showAndDinner: "dinner and a show at the Arsht Center",
      corporateIntro:
        "Miami fills up for Art Basel, Miami Music Week and the big convention weeks, and those weeks are when cars run out first.",
      conventionCenter: "the Miami Beach Convention Center",
      bigWeek: "Art Basel week",
      weddingIntro:
        "From getting ready to the ceremony, the ceremony to the reception, and the photos on the way. Your car runs on your schedule, not the meter.",
      weddingSpots:
        "the venues and the photo spots, from Vizcaya to the Biltmore and the beach",
      weddingPhotoStops: "Vizcaya, the Biltmore or the beach",
      weddingWho:
        "Couples marrying in Miami, wedding planners and venues arranging transport for their couples.",
      weddingCardSub: "Ceremony to reception",
      eventVenues: [
        "Kaseya Center",
        "Hard Rock Stadium",
        "loanDepot park",
        "the Fillmore Miami Beach",
      ],
      eventsIntro:
        "Kaseya Center, Hard Rock Stadium, loanDepot park and the clubs in South Beach and Wynwood.",
      bigNight: "a game night at Hard Rock Stadium",
      eventsWho: "Art Basel parties and concert nights",
      eventsBestFor: "Concerts, games, the clubs",
      p2pExample: "Brickell to South Beach",
      p2pCardMore:
        "Hotel to restaurant, home to the airport, or up the coast to Fort Lauderdale or Palm Beach.",
      dayTripsIntro:
        "Key Largo, Islamorada, the Everglades, Palm Beach or Key West.",
      dayTripsBest:
        "The Keys and the Everglades are an hour or two from the city",
      dayTripsTimes:
        "The Everglades are about an hour away, Key Largo and Palm Beach about an hour and a quarter and Key West about three and a half hours each way.",
      dayTripsPick: "Key Largo, Palm Beach, the Everglades",
      dayTripsTitle: "The Keys, Palm Beach & More",
      dayTripsCardSub: "Key Largo to Key West",
      dayTripStat: { place: "Key Largo", time: "1¼ hrs" },
      scenery: "the Overseas Highway",
      hotelsWhere: "in South Beach or Brickell",
      photos: {
        airport: {
          src: "/img6.jpg",
          alt: "Chauffeur standing beside a black car",
        },
        events: {
          src: "/images/other/aboutHeroiii.png",
          alt: "Black SUV waiting at a hotel entrance",
        },
        eventsGallery: {
          src: "/vehicles/partyBus.jpg",
          alt: "Party bus cabin lit up for a night out",
        },
        p2p: {
          src: "/vehicles/heroiii.jpg",
          alt: "Black SUV on an open road",
        },
        weddings: [
          {
            src: "/images/other/aboutHero.jpg",
            alt: "Chauffeur stepping out of a black SUV",
          },
          {
            src: "/vehicles/limo.jpg",
            alt: "Black SUV parked under trees",
          },
        ],
      },
    },
    reviewTrip: "Night out in South Beach",
    fleet: {
      suvRide: "the drive down to the Keys",
      limo: "The classic South Beach arrival.",
      climate: "the Miami heat",
      heat: "the August heat",
      dayTripKind: "day trips to the Keys",
      dayTrips: "Key Largo and Palm Beach",
      dayTripsLong: "Key Largo, Islamorada and Palm Beach",
      nightOut: "A night in South Beach",
      nightDrive: "the slow drive down Ocean Drive after dark",
      limoDrive: "a drive down Ocean Drive",
      teamTrips: "down to the Keys",
    },
    roadAlt: "Black SUV on an open highway outside Miami",
    closingHeading: "Your go to ride in Miami",
    areas: {
      heading: "All of South Florida → and the road trips beyond it",
      intro:
        "South Beach, Brickell, Wynwood, Coral Gables, Bal Harbour, Fort Lauderdale and Palm Beach, plus day trips to the Keys and the Everglades.",
    },
    getaway: {
      eyebrow: "Beyond the city",
      heading: "The Keys start where the city ends",
      lead: "Islands, beaches and the Everglades, all within a drive of your hotel.",
      trips: [
        { name: "Everglades", time: "1 hr" },
        { name: "Key Largo", time: "1¼ hr" },
        { name: "Palm Beach", time: "1¼ hr" },
      ],
    },
    roadTrips: [
      { name: "Key Largo", copy: "About 1¼ hours each way" },
      { name: "Islamorada", copy: "About 1¾ hours each way" },
      { name: "Palm Beach", copy: "About 1¼ hours each way" },
      { name: "Key West", copy: "About 3½ hours each way" },
    ],
  },
};
