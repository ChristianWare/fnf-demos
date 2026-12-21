// New York: Manhattan, Brooklyn and Queens, Westchester and the Jersey side.

import type { Market } from "./types";

export const NEW_YORK: Market = {
  id: "new-york",
  city: "New York",
  state: "New York",
  stateCode: "NY",
  label: "New York, NY",
  areaCode: "212",
  timeZone: "America/New_York",
  geo: { lat: 40.758, lng: -73.9855 },
  region: "New York City",
  center: "Midtown",

  // The home page hero video. Until New York has its own city photos, the
  // photos below are ones that could be anywhere.
  video:
    "https://res.cloudinary.com/dkxlrhwjd/video/upload/v1797891271/14468443_1280_720_30fps_1_lyryrn.mp4",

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
      code: "JFK",
      name: "John F. Kennedy International Airport",
      shortName: "JFK",
      kind: "commercial",
      meta: ["Every terminal", "About 35 min to Midtown"],
      copy: "New York's biggest airport and our most-driven route. Flight tracking, a name sign in arrivals and free wait after you land.",
      address: "Van Wyck Expy, Jamaica, NY 11430",
      lat: 40.6394,
      lng: -73.7793,
    },
    {
      code: "LGA",
      name: "LaGuardia Airport",
      shortName: "LaGuardia",
      kind: "commercial",
      meta: ["Every terminal", "About 25 min to Midtown"],
      copy: "The closest airport to Manhattan, and the quick way in for domestic flights. We meet you at baggage claim.",
      address: "LaGuardia Rd, East Elmhurst, NY 11371",
      lat: 40.7772,
      lng: -73.8726,
    },
    {
      code: "EWR",
      name: "Newark Liberty International Airport",
      shortName: "Newark",
      kind: "commercial",
      meta: ["Every terminal", "About 30 min to Midtown"],
      copy: "Across the Hudson in New Jersey, and often the easier way to Downtown and the West Side.",
      address: "3 Brewster Rd, Newark, NJ 07114",
      lat: 40.6894,
      lng: -74.1705,
    },
    {
      code: "TEB",
      name: "Teterboro Airport",
      shortName: "Teterboro",
      kind: "private",
      meta: ["Private aviation", "About 25 min to Midtown"],
      copy: "The New York area's busiest private jet airport, just across the George Washington Bridge. We meet the aircraft at the FBO, not a curb.",
      address: "90 Moonachie Ave, Teterboro, NJ 07608",
      lat: 40.8501,
      lng: -74.0608,
    },
  ],

  places: [
    {
      name: "The Plaza",
      address: "768 5th Ave, New York, NY 10019",
      lat: 40.7645,
      lng: -73.9744,
    },
    {
      name: "The St. Regis New York",
      address: "2 E 55th St, New York, NY 10022",
      lat: 40.7613,
      lng: -73.9745,
    },
    {
      name: "Javits Center",
      address: "429 11th Ave, New York, NY 10001",
      lat: 40.7578,
      lng: -74.0021,
    },
  ],

  areas: [
    {
      name: "Midtown",
      copy: "Times Square, Fifth Avenue and the grand hotels.",
      fromAirport: "35 min",
      fromCenter: "Here",
      tag: "Most booked",
    },
    {
      name: "Upper East Side",
      copy: "The Met, Madison Avenue and the townhouses.",
      fromAirport: "35 min",
      fromCenter: "10 min",
    },
    {
      name: "Downtown Manhattan",
      copy: "Wall Street, Tribeca and the World Trade Center.",
      fromAirport: "35 min",
      fromCenter: "15 min",
    },
    {
      name: "Brooklyn",
      copy: "DUMBO, Williamsburg and Barclays Center.",
      fromAirport: "30 min",
      fromCenter: "25 min",
    },
    {
      name: "Queens",
      copy: "Forest Hills, Astoria and the airports next door.",
      fromAirport: "15 min",
      fromCenter: "25 min",
    },
    {
      name: "Westchester",
      copy: "White Plains, Scarsdale and Rye.",
      fromAirport: "40 min",
      fromCenter: "40 min",
    },
    {
      name: "Jersey City & Hoboken",
      copy: "The waterfront towers across the Hudson.",
      fromAirport: "45 min",
      fromCenter: "20 min",
    },
  ],

  copy: {
    hero: {
      heading: ["Executive Black Car", "Service in New York"],
      subhead:
        "Black car service in New York, from JFK and LaGuardia to Midtown, Brooklyn, Westchester and beyond. Your price shows before you book, and your chauffeur tracks your flight.",
    },
    serving: "Serving New York City",
    airportHeading: "Landing at JFK? Your chauffeur's already there.",
    terminals: {
      label: "Every terminal at JFK, LaGuardia and Newark",
      meta: "Three airports",
      value: "JFK · LGA · EWR",
    },
    privateAviation: "JFK and Teterboro",
    airportCaption: "John F. Kennedy International · JFK",
    servicesHeading: "One call for every ride in New York",
    services: {
      airportPhrase: "JFK, LGA, EWR and TEB",
      airportDesc:
        "JFK, LaGuardia, Newark and Teterboro, with flight tracking and meet & greet.",
      airportList:
        "John F. Kennedy (JFK), LaGuardia (LGA), Newark Liberty (EWR) and Teterboro (TEB).",
      conventions: "Shuttles between hotels and the Javits Center.",
      conventionNote:
        "UN week, Fashion Week and the big Javits shows sell out first. Reserve cars early.",
      weddingStops:
        "Central Park, the Brooklyn Bridge or DUMBO at golden hour.",
      weddingNote:
        "Getting married in New York? We'll time the cars to the photos.",
      eventsDesc:
        "Madison Square Garden, Barclays Center, Yankee Stadium and the Broadway theaters, dropped at the door and picked up after.",
      venues:
        "Madison Square Garden, Barclays Center, Yankee Stadium and Broadway.",
      eventsNote:
        "Big game or concert night? Book as soon as you have tickets.",
    },
    chauffeursKnow:
      "the hotel entrances, the bridges and tunnels, and everywhere else",
    planAround: "New York traffic, bridge and tunnel backups and street closures",
    noSurgeAfter: "the game, the concert or the show",
    bookEarlyFor: "UN week, Fashion Week and the holidays",
    aboutDrive:
      "the five boroughs, their airports and the roads out to the Hamptons",
    licensed: "Licensed by the NYC Taxi & Limousine Commission",
    license: {
      tag: "NYC TLC",
      line: "Holds a base license from the NYC Taxi & Limousine Commission, and every car carries a TLC vehicle license and the insurance the city requires.",
      chauffeurs:
        "TLC-licensed, which means a fingerprint background check and a drug test before their first ride.",
      intro:
        "In New York City, a company that drives you for hire needs a base license from the Taxi & Limousine Commission, and its cars and chauffeurs need TLC licenses too. Plenty of drivers on social media don't have one. We do, and here's what that means for you.",
      ask: "its TLC base license",
    },
    pages: {
      terminalsTag: "JFK, LaGuardia and Newark",
      freeways: "the Van Wyck and the BQE",
      airportPickups:
        "Pickups at every JFK, LaGuardia and Newark terminal, plus Teterboro",
      hourlyStops: "three stops on Fifth Avenue",
      showAndDinner: "dinner and a Broadway show",
      corporateIntro:
        "New York fills up for UN week, Fashion Week and the big Javits shows, and those weeks are when cars run out first.",
      conventionCenter: "the Javits Center",
      bigWeek: "UN week",
      weddingIntro:
        "From getting ready to the ceremony, the ceremony to the reception, and the photos on the way. Your car runs on your schedule, not the meter.",
      weddingSpots:
        "the venues and the photo spots, from Central Park to the Brooklyn Bridge and DUMBO",
      weddingPhotoStops: "Central Park, the Brooklyn Bridge or DUMBO",
      weddingWho:
        "Couples marrying in New York, wedding planners and venues arranging transport for their couples.",
      weddingCardSub: "Ceremony to reception",
      eventVenues: [
        "Madison Square Garden",
        "Barclays Center",
        "Yankee Stadium",
        "the Broadway theaters",
      ],
      eventsIntro:
        "Madison Square Garden, Barclays Center, Yankee Stadium, Broadway and the clubs in the Meatpacking District.",
      bigNight: "a concert night at Madison Square Garden",
      eventsWho: "concert nights and Broadway openings",
      eventsBestFor: "Concerts, games, Broadway",
      p2pExample: "Midtown to Downtown",
      p2pCardMore:
        "Hotel to restaurant, home to the airport, or across the river to Brooklyn or Jersey City.",
      dayTripsIntro:
        "The Hamptons, the Hudson Valley, the North Fork wineries or Philadelphia.",
      dayTripsBest:
        "Beaches, wineries and the Hudson Valley are a couple of hours from the city",
      dayTripsTimes:
        "The Hudson Valley is about an hour and a half away, the North Fork wineries and Philadelphia about two hours and the Hamptons about two and a half each way.",
      dayTripsPick: "The Hamptons, the Hudson Valley, the North Fork",
      dayTripsTitle: "The Hamptons, Hudson Valley & More",
      dayTripsCardSub: "The Hamptons to the Hudson Valley",
      dayTripStat: { place: "Hudson Valley", time: "1½ hrs" },
      scenery: "the Hudson Valley",
      hotelsWhere: "in Midtown or Downtown",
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
    reviewTrip: "Broadway night in Midtown",
    fleet: {
      suvRide: "the long drive out to the Hamptons",
      limo: "The classic Fifth Avenue arrival.",
      climate: "the New York summer",
      heat: "the August humidity",
      dayTripKind: "weekends in the Hamptons",
      dayTrips: "the Hamptons and the Hudson Valley",
      dayTripsLong: "the Hamptons, the Hudson Valley and the North Fork",
      nightOut: "A night in the Meatpacking District",
      nightDrive: "the slow drive down Fifth Avenue after dark",
      limoDrive: "a drive past Times Square",
      teamTrips: "out to the Hamptons",
    },
    roadAlt: "Black SUV on an open highway outside New York",
    closingHeading: "Your go to ride in New York",
    areas: {
      heading: "All of New York City → and the road trips beyond it",
      intro:
        "Midtown, the Upper East Side, Downtown, Brooklyn, Queens, Westchester and Jersey City, plus day trips to the Hamptons, the Hudson Valley and the North Fork.",
    },
    getaway: {
      eyebrow: "Beyond the city",
      heading: "The beaches and the Hudson Valley are a drive away",
      lead: "Beaches, wineries and river towns, all within a drive of your hotel.",
      trips: [
        { name: "Hudson Valley", time: "1½ hr" },
        { name: "North Fork", time: "2 hr" },
        { name: "The Hamptons", time: "2½ hr" },
      ],
    },
    roadTrips: [
      { name: "The Hamptons", copy: "About 2½ hours each way" },
      { name: "Hudson Valley", copy: "About 1½ hours each way" },
      { name: "North Fork wineries", copy: "About 2 hours each way" },
      { name: "Philadelphia", copy: "About 2 hours each way" },
    ],
  },
};
