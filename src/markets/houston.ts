// Houston: Downtown, the Galleria, the Medical Center and the suburbs.

import type { Market } from "./types";

export const HOUSTON: Market = {
  id: "houston",
  city: "Houston",
  state: "Texas",
  stateCode: "TX",
  label: "Houston, TX",
  areaCode: "713",
  timeZone: "America/Chicago",
  geo: { lat: 29.7604, lng: -95.3698 },
  region: "greater Houston",
  center: "Downtown",

  // The home page hero video. Until Houston has its own city photos, the
  // photos below are ones that could be anywhere.
  video:
    "https://res.cloudinary.com/dkxlrhwjd/video/upload/v1797890790/13941207_1280_720_30fps_1_tr8cu4.mp4",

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
      code: "IAH",
      name: "George Bush Intercontinental Airport",
      shortName: "Bush Intercontinental",
      kind: "commercial",
      meta: ["Terminals A to E", "About 25 min to Downtown"],
      copy: "Houston's main airport and our most-driven route. Flight tracking, a name sign in baggage claim and free wait after you land.",
      address: "2800 N Terminal Rd, Houston, TX 77032",
      lat: 29.9844,
      lng: -95.3414,
    },
    {
      code: "HOU",
      name: "William P. Hobby Airport",
      shortName: "Hobby",
      kind: "commercial",
      meta: ["South of Downtown", "About 20 min to Downtown"],
      copy: "The closer airport, south of the city, and the quick way to Downtown, the Medical Center and NASA.",
      address: "7800 Airport Blvd, Houston, TX 77061",
      lat: 29.6453,
      lng: -95.2768,
    },
    {
      code: "SGR",
      name: "Sugar Land Regional Airport",
      shortName: "Sugar Land",
      kind: "private",
      meta: ["Private aviation", "About 30 min to the Galleria"],
      copy: "Private and charter flights on the southwest side, close to Sugar Land and the Galleria. We meet the aircraft at the FBO, not a curb.",
      address: "12888 Hwy 90A, Sugar Land, TX 77478",
      lat: 29.6223,
      lng: -95.6565,
    },
  ],

  places: [
    {
      name: "The Post Oak Hotel at Uptown Houston",
      address: "1600 W Loop S, Houston, TX 77027",
      lat: 29.7497,
      lng: -95.4598,
    },
    {
      name: "Hotel ZaZa Museum District",
      address: "5701 Main St, Houston, TX 77005",
      lat: 29.725,
      lng: -95.3903,
    },
    {
      name: "George R. Brown Convention Center",
      address: "1001 Avenida De Las Americas, Houston, TX 77010",
      lat: 29.7522,
      lng: -95.3586,
    },
  ],

  areas: [
    {
      name: "The Galleria",
      copy: "The Galleria, Post Oak and the Uptown towers.",
      fromAirport: "35 min",
      fromCenter: "15 min",
      tag: "Most booked",
    },
    {
      name: "Downtown",
      copy: "Toyota Center, Daikin Park and the George R. Brown Convention Center.",
      fromAirport: "25 min",
      fromCenter: "Here",
    },
    {
      name: "River Oaks",
      copy: "River Oaks District and the homes along River Oaks Boulevard.",
      fromAirport: "30 min",
      fromCenter: "10 min",
    },
    {
      name: "Texas Medical Center",
      copy: "The hospitals, Rice University and the Museum District.",
      fromAirport: "35 min",
      fromCenter: "15 min",
    },
    {
      name: "The Woodlands",
      copy: "The Waterway, Market Street and the Pavilion.",
      fromAirport: "25 min",
      fromCenter: "35 min",
    },
    {
      name: "Sugar Land",
      copy: "Sugar Land Town Square and the Smart Financial Centre.",
      fromAirport: "45 min",
      fromCenter: "25 min",
    },
    {
      name: "Katy",
      copy: "LaCenterra, Katy Mills and the Energy Corridor on the way in.",
      fromAirport: "45 min",
      fromCenter: "30 min",
    },
  ],

  copy: {
    hero: {
      heading: ["Executive Black Car", "Service in Houston"],
      subhead:
        "Black car service in Houston, from Bush Intercontinental and Hobby to the Galleria, Downtown, The Woodlands and beyond. Your price shows before you book, and your chauffeur tracks your flight.",
    },
    serving: "Serving greater Houston",
    airportHeading:
      "Landing at Bush Intercontinental? Your chauffeur's already there.",
    terminals: {
      label: "Terminals A to E",
      meta: "Every terminal",
      value: "A · B · C · D · E",
    },
    privateAviation: "IAH and Sugar Land",
    airportCaption: "George Bush Intercontinental · IAH",
    servicesHeading: "One call for every ride in Houston",
    services: {
      airportPhrase: "IAH, HOU and SGR",
      airportDesc:
        "Bush Intercontinental, Hobby and Sugar Land, with flight tracking and meet & greet.",
      airportList:
        "Bush Intercontinental (IAH), Hobby (HOU) and Sugar Land (SGR).",
      conventions:
        "Shuttles between hotels and the George R. Brown Convention Center.",
      conventionNote:
        "Rodeo season, OTC week and the big game weekends sell out first. Reserve cars early.",
      weddingStops:
        "Hermann Park, the Museum District or the Downtown skyline at golden hour.",
      weddingNote:
        "Getting married in Houston? We'll time the cars to the photos.",
      eventsDesc:
        "Toyota Center, NRG Stadium, Daikin Park and the Theater District, dropped at the door and picked up after.",
      venues:
        "Toyota Center, NRG Stadium, Daikin Park and the Theater District.",
      eventsNote:
        "Big game or concert night? Book as soon as you have tickets.",
    },
    chauffeursKnow: "the hotel entrances, the stadium lots and everywhere else",
    planAround: "Houston traffic, game-day crowds and the summer storms",
    noSurgeAfter: "the game, the concert or the show",
    bookEarlyFor: "Rodeo season, OTC week and the holidays",
    aboutDrive: "the city, its airports and the roads down to the coast",
    licensed: "Licensed by the City of Houston",
    license: {
      tag: "City of Houston",
      line: "Holds a City of Houston limousine license, and every car passes a city inspection and carries a city permit, with the insurance the city requires.",
      chauffeurs:
        "Every chauffeur carries a City of Houston limousine driver's license.",
      intro:
        "In Houston, a company that drives you for hire needs a limousine license from the city's Administration & Regulatory Affairs Department, each car needs a city permit, and each chauffeur needs a city limousine driver's license. Plenty of drivers on social media don't have one. We do, and here's what that means for you.",
      ask: "its City of Houston limousine permits",
    },
    pages: {
      terminalsTag: "Terminals A to E",
      freeways: "I-45 and the 610 Loop",
      airportPickups:
        "Pickups at every Bush Intercontinental terminal, Hobby and Sugar Land",
      hourlyStops: "three stops around the Galleria",
      showAndDinner: "dinner and a show in the Theater District",
      corporateIntro:
        "Houston fills up for Rodeo season, OTC week and the big George R. Brown conventions, and those weeks are when cars run out first.",
      conventionCenter: "the George R. Brown Convention Center",
      bigWeek: "OTC week",
      weddingIntro:
        "From getting ready to the ceremony, the ceremony to the reception, and the photos on the way. Your car runs on your schedule, not the meter.",
      weddingSpots:
        "the venues and the photo spots, from Hermann Park to the Museum District and the Downtown skyline",
      weddingPhotoStops:
        "Hermann Park, the Museum District or the Downtown skyline",
      weddingWho:
        "Couples marrying in Houston, wedding planners and venues arranging transport for their couples.",
      weddingCardSub: "Ceremony to reception",
      eventVenues: [
        "Toyota Center",
        "NRG Stadium",
        "Daikin Park",
        "the Theater District",
      ],
      eventsIntro:
        "Toyota Center, NRG Stadium, Daikin Park and the bars in Midtown and Montrose.",
      bigNight: "a game night at NRG Stadium",
      eventsWho: "Rodeo nights and game days",
      eventsBestFor: "Concerts, games, the Rodeo",
      p2pExample: "the Galleria to Downtown",
      p2pCardMore:
        "Hotel to restaurant, home to the airport, or out to The Woodlands or Sugar Land.",
      dayTripsIntro: "Galveston, Kemah, Austin or San Antonio.",
      dayTripsBest:
        "The beach is an hour from the city and Austin a few more",
      dayTripsTimes:
        "Kemah is about 45 minutes away, Galveston about an hour, Austin about two and a half hours and San Antonio about three each way.",
      dayTripsPick: "Galveston, Kemah, Austin",
      dayTripsTitle: "Galveston, Kemah & More",
      dayTripsCardSub: "Galveston to San Antonio",
      dayTripStat: { place: "Galveston", time: "1 hr" },
      scenery: "the Gulf Coast",
      hotelsWhere: "near the Galleria or Downtown",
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
    reviewTrip: "Night out in Montrose",
    fleet: {
      suvRide: "the drive down to Galveston",
      limo: "The classic River Oaks arrival.",
      climate: "the Houston summer",
      heat: "the August humidity",
      dayTripKind: "day trips to the coast",
      dayTrips: "Galveston and Kemah",
      dayTripsLong: "Galveston, Kemah and Austin",
      nightOut: "A night in Midtown or Montrose",
      nightDrive: "the slow drive down Westheimer after dark",
      limoDrive: "a drive past the Downtown skyline",
      teamTrips: "down to Galveston",
    },
    roadAlt: "Black SUV on an open highway outside Houston",
    closingHeading: "Your go to ride in Houston",
    areas: {
      heading: "All of greater Houston → and the road trips beyond it",
      intro:
        "The Galleria, Downtown, River Oaks, the Medical Center, The Woodlands, Sugar Land and Katy, plus day trips to Galveston, Kemah and Austin.",
    },
    getaway: {
      eyebrow: "Beyond the city",
      heading: "The Gulf Coast starts an hour from the city",
      lead: "Beaches, the boardwalk and the Hill Country, all within a drive of your hotel.",
      trips: [
        { name: "Kemah", time: "45 min" },
        { name: "Galveston", time: "1 hr" },
        { name: "Austin", time: "2½ hr" },
      ],
    },
    roadTrips: [
      { name: "Galveston", copy: "About 1 hour each way" },
      { name: "Kemah Boardwalk", copy: "About 45 minutes each way" },
      { name: "Austin", copy: "About 2½ hours each way" },
      { name: "San Antonio", copy: "About 3 hours each way" },
    ],
  },
};
