// Detroit: the city, Oakland County's suburbs and Ann Arbor.

import type { Market } from "./types";

export const DETROIT: Market = {
  id: "detroit",
  city: "Detroit",
  state: "Michigan",
  stateCode: "MI",
  label: "Detroit, MI",
  areaCode: "313",
  timeZone: "America/New_York",
  geo: { lat: 42.3314, lng: -83.0458 },
  region: "metro Detroit",
  center: "Downtown",

  // The home page hero video. Until Detroit has its own city photos, the
  // photos below are ones that could be anywhere.
  video:
    "https://res.cloudinary.com/dkxlrhwjd/video/upload/v1797890160/12881028_960_540_30fps_1_uo0bvo.mp4",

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
      code: "DTW",
      name: "Detroit Metropolitan Wayne County Airport",
      shortName: "Detroit Metro",
      kind: "commercial",
      meta: ["McNamara and Evans terminals", "About 25 min to Downtown"],
      copy: "Detroit's main airport and our most-driven route. Flight tracking, a name sign in baggage claim and free wait after you land.",
      address: "W G Rogell Dr, Detroit, MI 48242",
      lat: 42.2138,
      lng: -83.3538,
    },
    {
      code: "PTK",
      name: "Oakland County International Airport",
      shortName: "Oakland County",
      kind: "private",
      meta: ["Private aviation", "About 20 min to Birmingham"],
      copy: "Private and charter flights in Oakland County, close to Birmingham, Bloomfield Hills and West Bloomfield. We meet the aircraft at the FBO, not a curb.",
      address: "6500 Highland Rd, Waterford, MI 48327",
      lat: 42.6655,
      lng: -83.4201,
    },
    {
      code: "YIP",
      name: "Willow Run Airport",
      shortName: "Willow Run",
      kind: "private",
      meta: ["Private aviation", "About 20 min to Ann Arbor"],
      copy: "Private and charter flights west of Detroit Metro, the quick way to Ann Arbor and game days at Michigan Stadium.",
      address: "801 Willow Run Airport, Ypsilanti, MI 48198",
      lat: 42.2379,
      lng: -83.5304,
    },
  ],

  places: [
    {
      name: "The Townsend Hotel",
      address: "100 Townsend St, Birmingham, MI 48009",
      lat: 42.5466,
      lng: -83.2154,
    },
    {
      name: "Detroit Marriott at the Renaissance Center",
      address: "400 Renaissance Center, Detroit, MI 48243",
      lat: 42.3293,
      lng: -83.0398,
    },
    {
      name: "Huntington Place",
      address: "1 Washington Blvd, Detroit, MI 48226",
      lat: 42.3254,
      lng: -83.0505,
    },
  ],

  areas: [
    {
      name: "Downtown",
      copy: "Ford Field, Little Caesars Arena, Comerica Park and Huntington Place.",
      fromAirport: "25 min",
      fromCenter: "Here",
      tag: "Most booked",
    },
    {
      name: "Birmingham",
      copy: "The downtown shops, the restaurants and The Townsend.",
      fromAirport: "35 min",
      fromCenter: "25 min",
    },
    {
      name: "Bloomfield Hills",
      copy: "Cranbrook and the homes along Woodward.",
      fromAirport: "40 min",
      fromCenter: "30 min",
    },
    {
      name: "West Bloomfield",
      copy: "The lakes and the homes on Oakland County's west side.",
      fromAirport: "35 min",
      fromCenter: "35 min",
    },
    {
      name: "Troy",
      copy: "The Somerset Collection and the Big Beaver offices.",
      fromAirport: "35 min",
      fromCenter: "25 min",
    },
    {
      name: "Ann Arbor",
      copy: "The University of Michigan and Michigan Stadium.",
      fromAirport: "25 min",
      fromCenter: "45 min",
    },
    {
      name: "Grosse Pointe",
      copy: "The lakefront homes along Lake Shore Road.",
      fromAirport: "35 min",
      fromCenter: "20 min",
    },
  ],

  copy: {
    hero: {
      heading: ["Executive Black Car", "Service in Detroit"],
      subhead:
        "Black car service in Detroit, from Detroit Metro to Downtown, Birmingham, Troy, Ann Arbor and beyond. Your price shows before you book, and your chauffeur tracks your flight.",
    },
    serving: "Serving metro Detroit",
    airportHeading: "Landing at Detroit Metro? Your chauffeur's already there.",
    terminals: {
      label: "McNamara and Evans terminals",
      meta: "Both terminals",
      value: "MCN · EVANS",
    },
    privateAviation: "DTW, Oakland County and Willow Run",
    airportCaption: "Detroit Metropolitan Wayne County · DTW",
    servicesHeading: "One call for every ride in Detroit",
    services: {
      airportPhrase: "DTW, PTK and YIP",
      airportDesc:
        "Detroit Metro, Oakland County and Willow Run, with flight tracking and meet & greet.",
      airportList:
        "Detroit Metro (DTW), Oakland County International (PTK) and Willow Run (YIP).",
      conventions: "Shuttles between hotels and Huntington Place.",
      conventionNote:
        "Auto show week and the big game weekends sell out first. Reserve cars early.",
      weddingStops:
        "Belle Isle, the Riverwalk or the Guardian Building at golden hour.",
      weddingNote:
        "Getting married in Detroit? We'll time the cars to the photos.",
      eventsDesc:
        "Ford Field, Little Caesars Arena, Comerica Park and the Fox Theatre, dropped at the door and picked up after.",
      venues:
        "Ford Field, Little Caesars Arena, Comerica Park and the Fox Theatre.",
      eventsNote:
        "Big game or concert night? Book as soon as you have tickets.",
    },
    chauffeursKnow: "the hotel entrances, the stadium lots and everywhere else",
    planAround: "Detroit traffic, game-day crowds and the winter weather",
    noSurgeAfter: "the game, the concert or the show",
    bookEarlyFor: "auto show week, Lions game days and the holidays",
    aboutDrive: "the city, its suburbs and the roads up north",
    licensed: "Registered with the State of Michigan",
    license: {
      tag: "Michigan LARA",
      line: "Registered as a limousine company with the Michigan Department of Licensing and Regulatory Affairs, with the insurance the state requires.",
      chauffeurs:
        "Background-checked before their first ride, as Michigan's limousine law requires.",
      intro:
        "In Michigan, a company that drives you for hire in a car or SUV must register with the Department of Licensing and Regulatory Affairs, carry the insurance the state requires and background-check its chauffeurs. Plenty of drivers on social media haven't. We have, and here's what that means for you.",
      ask: "its Michigan LARA registration",
    },
    pages: {
      terminalsTag: "McNamara and Evans",
      freeways: "I-94 and I-75",
      airportPickups:
        "Pickups at both Detroit Metro terminals, Oakland County and Willow Run",
      hourlyStops: "three stops in Birmingham",
      showAndDinner: "dinner and a show at the Fox",
      corporateIntro:
        "Detroit fills up for the auto show and the big game weekends, and those weeks are when cars run out first.",
      conventionCenter: "Huntington Place",
      bigWeek: "auto show week",
      weddingIntro:
        "From getting ready to the ceremony, the ceremony to the reception, and the photos on the way. Your car runs on your schedule, not the meter.",
      weddingSpots:
        "the venues and the photo spots, from Belle Isle to the Riverwalk and the Guardian Building",
      weddingPhotoStops: "Belle Isle, the Riverwalk or the Guardian Building",
      weddingWho:
        "Couples marrying in metro Detroit, wedding planners and venues arranging transport for their couples.",
      weddingCardSub: "Ceremony to reception",
      eventVenues: [
        "Ford Field",
        "Little Caesars Arena",
        "Comerica Park",
        "the Fox Theatre",
      ],
      eventsIntro:
        "Ford Field, Little Caesars Arena, Comerica Park and the restaurants and bars Downtown.",
      bigNight: "a Lions game at Ford Field",
      eventsWho: "game days and concert nights",
      eventsBestFor: "Concerts, games, nights Downtown",
      p2pExample: "Birmingham to Downtown",
      p2pCardMore:
        "Hotel to restaurant, home to the airport, or across town to Troy or Ann Arbor.",
      dayTripsIntro:
        "Frankenmuth, Ann Arbor, Toledo, Grand Rapids or Traverse City.",
      dayTripsBest:
        "Small towns and college towns are an hour or two from the city",
      dayTripsTimes:
        "Ann Arbor is about 45 minutes away, Toledo about an hour, Frankenmuth about an hour and a quarter and Grand Rapids about two and a half hours each way.",
      dayTripsPick: "Frankenmuth, Ann Arbor, Grand Rapids",
      dayTripsTitle: "Frankenmuth, Ann Arbor & More",
      dayTripsCardSub: "Ann Arbor to Traverse City",
      dayTripStat: { place: "Frankenmuth", time: "1¼ hrs" },
      scenery: "Michigan's lake country",
      hotelsWhere: "Downtown or in Birmingham",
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
    reviewTrip: "Night out Downtown",
    fleet: {
      suvRide: "the long drives up north",
      limo: "The classic Birmingham arrival.",
      climate: "the Michigan winter",
      heat: "the July heat",
      dayTripKind: "weekends up north",
      dayTrips: "Frankenmuth and Ann Arbor",
      dayTripsLong: "Frankenmuth, Ann Arbor and Traverse City",
      nightOut: "A night Downtown",
      nightDrive: "the slow drive down Woodward Avenue after dark",
      limoDrive: "a drive down Woodward Avenue",
      teamTrips: "up to Frankenmuth",
    },
    roadAlt: "Black SUV on an open highway outside Detroit",
    closingHeading: "Your go to ride in Detroit",
    areas: {
      heading: "All of metro Detroit → and the road trips beyond it",
      intro:
        "Downtown, Birmingham, Bloomfield Hills, West Bloomfield, Troy, Ann Arbor and Grosse Pointe, plus day trips to Frankenmuth, Toledo and Grand Rapids.",
    },
    getaway: {
      eyebrow: "Beyond the city",
      heading: "Up north starts where the city ends",
      lead: "College towns, small towns and the lakes, all within a drive of your hotel.",
      trips: [
        { name: "Ann Arbor", time: "45 min" },
        { name: "Toledo", time: "1 hr" },
        { name: "Frankenmuth", time: "1¼ hr" },
      ],
    },
    roadTrips: [
      { name: "Frankenmuth", copy: "About 1¼ hours each way" },
      { name: "Toledo", copy: "About 1 hour each way" },
      { name: "Grand Rapids", copy: "About 2½ hours each way" },
      { name: "Traverse City", copy: "About 4 hours each way" },
    ],
  },
};
