// Chicago: the Loop, the Magnificent Mile, the North Shore and the western
// suburbs.

import type { Market } from "./types";

export const CHICAGO: Market = {
  id: "chicago",
  city: "Chicago",
  state: "Illinois",
  stateCode: "IL",
  label: "Chicago, IL",
  areaCode: "312",
  timeZone: "America/Chicago",
  geo: { lat: 41.8781, lng: -87.6298 },
  region: "Chicagoland",
  center: "the Loop",

  // The home page hero video. Until Chicago has its own city photos, the
  // photos below are ones that could be anywhere.
  video:
    "https://res.cloudinary.com/dkxlrhwjd/video/upload/v1797890562/13141923_3240_2160_30fps_1_ght20k.mp4",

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
      code: "ORD",
      name: "Chicago O'Hare International Airport",
      shortName: "O'Hare",
      kind: "commercial",
      meta: ["Terminals 1, 2, 3 and 5", "About 30 min to the Loop"],
      copy: "Chicago's main airport and our most-driven route. Flight tracking, a name sign in baggage claim and free wait after you land.",
      address: "10000 W O'Hare Ave, Chicago, IL 60666",
      lat: 41.9786,
      lng: -87.9048,
    },
    {
      code: "MDW",
      name: "Chicago Midway International Airport",
      shortName: "Midway",
      kind: "commercial",
      meta: ["Southwest Side", "About 20 min to the Loop"],
      copy: "The smaller, closer airport on the Southwest Side, and the quick way to the Loop and McCormick Place.",
      address: "5700 S Cicero Ave, Chicago, IL 60638",
      lat: 41.786,
      lng: -87.7524,
    },
    {
      code: "PWK",
      name: "Chicago Executive Airport",
      shortName: "Chicago Executive",
      kind: "private",
      meta: ["Private aviation", "About 30 min to Evanston"],
      copy: "Private and charter flights in the northern suburbs, close to the North Shore. We meet the aircraft at the FBO, not a curb.",
      address: "1020 S Plant Rd, Wheeling, IL 60090",
      lat: 42.1142,
      lng: -87.9015,
    },
  ],

  places: [
    {
      name: "The Peninsula Chicago",
      address: "108 E Superior St, Chicago, IL 60611",
      lat: 41.8963,
      lng: -87.6245,
    },
    {
      name: "Four Seasons Hotel Chicago",
      address: "120 E Delaware Pl, Chicago, IL 60611",
      lat: 41.8994,
      lng: -87.6253,
    },
    {
      name: "McCormick Place",
      address: "2301 S King Dr, Chicago, IL 60616",
      lat: 41.8517,
      lng: -87.6153,
    },
  ],

  areas: [
    {
      name: "Magnificent Mile",
      copy: "Michigan Avenue's shops and the grand hotels.",
      fromAirport: "30 min",
      fromCenter: "5 min",
      tag: "Most booked",
    },
    {
      name: "The Loop",
      copy: "Millennium Park, the Art Institute and the trading floors.",
      fromAirport: "30 min",
      fromCenter: "Here",
    },
    {
      name: "Gold Coast",
      copy: "Oak Street, the lakefront and the historic mansions.",
      fromAirport: "30 min",
      fromCenter: "10 min",
    },
    {
      name: "West Loop",
      copy: "Fulton Market's restaurants and the United Center.",
      fromAirport: "25 min",
      fromCenter: "5 min",
    },
    {
      name: "Lincoln Park",
      copy: "The zoo, the park and DePaul.",
      fromAirport: "25 min",
      fromCenter: "15 min",
    },
    {
      name: "Evanston",
      copy: "Northwestern and the North Shore lakefront.",
      fromAirport: "25 min",
      fromCenter: "30 min",
    },
    {
      name: "Oak Brook",
      copy: "Oakbrook Center and the western suburbs' offices.",
      fromAirport: "20 min",
      fromCenter: "30 min",
    },
  ],

  copy: {
    hero: {
      heading: ["Executive Black Car", "Service in Chicago"],
      subhead:
        "Black car service in Chicago, from O'Hare and Midway to the Loop, the Magnificent Mile, the North Shore and beyond. Your price shows before you book, and your chauffeur tracks your flight.",
    },
    serving: "Serving Chicagoland",
    airportHeading: "Landing at O'Hare? Your chauffeur's already there.",
    terminals: {
      label: "Terminals 1, 2, 3 and 5",
      meta: "Every terminal",
      value: "T1 · T2 · T3 · T5",
    },
    privateAviation: "O'Hare and Chicago Executive",
    airportCaption: "Chicago O'Hare International · ORD",
    servicesHeading: "One call for every ride in Chicago",
    services: {
      airportPhrase: "ORD, MDW and PWK",
      airportDesc:
        "O'Hare, Midway and Chicago Executive, with flight tracking and meet & greet.",
      airportList:
        "O'Hare (ORD), Midway (MDW) and Chicago Executive (PWK).",
      conventions: "Shuttles between hotels and McCormick Place.",
      conventionNote:
        "Big McCormick Place shows and Lollapalooza weekend sell out first. Reserve cars early.",
      weddingStops:
        "Millennium Park, the Riverwalk or the lakefront at golden hour.",
      weddingNote:
        "Getting married in Chicago? We'll time the cars to the photos.",
      eventsDesc:
        "United Center, Soldier Field, Wrigley Field and the Chicago Theatre, dropped at the door and picked up after.",
      venues:
        "United Center, Soldier Field, Wrigley Field and the Chicago Theatre.",
      eventsNote:
        "Big game or concert night? Book as soon as you have tickets.",
    },
    chauffeursKnow: "the hotel entrances, the stadium lots and everywhere else",
    planAround: "Chicago traffic, game-day crowds and the winter weather",
    noSurgeAfter: "the game, the concert or the show",
    bookEarlyFor:
      "Lollapalooza weekend, the big McCormick Place shows and the holidays",
    aboutDrive: "the city, its airports and the suburbs around them",
    licensed: "Licensed by the City of Chicago",
    license: {
      tag: "Chicago BACP",
      line: "Every car holds a City of Chicago livery license from the Department of Business Affairs and Consumer Protection, with the insurance the city requires.",
      chauffeurs:
        "Licensed by the city as livery chauffeurs, which means a city training course and exam before their first ride.",
      intro:
        "In Chicago, every car that drives you for hire needs a livery license from the city's Department of Business Affairs and Consumer Protection, and every chauffeur needs a city public chauffeur license. Plenty of drivers on social media don't have one. We do, and here's what that means for you.",
      ask: "its City of Chicago livery license",
    },
    pages: {
      terminalsTag: "Terminals 1, 2, 3 and 5",
      freeways: "the Kennedy and the Dan Ryan",
      airportPickups:
        "Pickups at every O'Hare terminal, Midway and Chicago Executive",
      hourlyStops: "three stops on the Magnificent Mile",
      showAndDinner: "dinner and a show in the Loop",
      corporateIntro:
        "Chicago fills up for the big McCormick Place shows and Lollapalooza weekend, and those weeks are when cars run out first.",
      conventionCenter: "McCormick Place",
      bigWeek: "a big McCormick Place show",
      weddingIntro:
        "From getting ready to the ceremony, the ceremony to the reception, and the photos on the way. Your car runs on your schedule, not the meter.",
      weddingSpots:
        "the venues and the photo spots, from Millennium Park to the Riverwalk and the lakefront",
      weddingPhotoStops: "Millennium Park, the Riverwalk or the lakefront",
      weddingWho:
        "Couples marrying in Chicago, wedding planners and venues arranging transport for their couples.",
      weddingCardSub: "Ceremony to reception",
      eventVenues: [
        "United Center",
        "Soldier Field",
        "Wrigley Field",
        "the Chicago Theatre",
      ],
      eventsIntro:
        "United Center, Soldier Field, Wrigley Field and the clubs in River North and the West Loop.",
      bigNight: "a game night at Wrigley Field",
      eventsWho: "game nights and Lollapalooza weekend",
      eventsBestFor: "Concerts, games, the clubs",
      p2pExample: "the Gold Coast to the West Loop",
      p2pCardMore:
        "Hotel to restaurant, home to the airport, or up to Evanston and the North Shore.",
      dayTripsIntro:
        "Lake Geneva, Milwaukee, the Indiana Dunes or Galena.",
      dayTripsBest:
        "Lake towns and the dunes are an hour or two from the city",
      dayTripsTimes:
        "The Indiana Dunes are about an hour away, Lake Geneva and Milwaukee about an hour and a half and Galena about three hours each way.",
      dayTripsPick: "Lake Geneva, Milwaukee, the Indiana Dunes",
      dayTripsTitle: "Lake Geneva, Milwaukee & More",
      dayTripsCardSub: "Lake Geneva to Galena",
      dayTripStat: { place: "Lake Geneva", time: "1½ hrs" },
      scenery: "the Lake Michigan shore",
      hotelsWhere: "on the Magnificent Mile or in the Loop",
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
    reviewTrip: "Night out in River North",
    fleet: {
      suvRide: "the drive up to Lake Geneva",
      limo: "The classic Gold Coast arrival.",
      climate: "the Chicago winter",
      heat: "the July humidity",
      dayTripKind: "day trips to Lake Geneva",
      dayTrips: "Lake Geneva and Milwaukee",
      dayTripsLong: "Lake Geneva, Milwaukee and Galena",
      nightOut: "A night in River North",
      nightDrive: "the slow drive down Lake Shore Drive after dark",
      limoDrive: "a drive down Lake Shore Drive",
      teamTrips: "up to Lake Geneva",
    },
    roadAlt: "Black SUV on an open highway outside Chicago",
    closingHeading: "Your go to ride in Chicago",
    areas: {
      heading: "All of Chicagoland → and the road trips beyond it",
      intro:
        "The Magnificent Mile, the Loop, the Gold Coast, the West Loop, Lincoln Park, Evanston and Oak Brook, plus day trips to Lake Geneva, Milwaukee and the Indiana Dunes.",
    },
    getaway: {
      eyebrow: "Beyond the city",
      heading: "The lake towns are a drive away",
      lead: "Lakes, dunes and small towns, all within a drive of your hotel.",
      trips: [
        { name: "Indiana Dunes", time: "1 hr" },
        { name: "Lake Geneva", time: "1½ hr" },
        { name: "Milwaukee", time: "1½ hr" },
      ],
    },
    roadTrips: [
      { name: "Lake Geneva", copy: "About 1½ hours each way" },
      { name: "Milwaukee", copy: "About 1½ hours each way" },
      { name: "Indiana Dunes", copy: "About 1 hour each way" },
      { name: "Galena", copy: "About 3 hours each way" },
    ],
  },
};
