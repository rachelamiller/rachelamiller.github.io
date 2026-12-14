/* ==========================================================================
   Olympic Lax Report — SPMC 391 Campaign Data
   Powers interactive campaign showcase, format explainer, timeline, and team.
   ========================================================================== */

window.OLYMPIC_LAX_DATA = {
  teamMembers: [
    {
      name: "Rachel Miller",
      initials: "RM",
      color: "#0081C8",
      role: "Mega-Event Strategy & Editorial Lead",
      bio: "Focuses on Olympic bid governance, IOC selection criteria, press release messaging, and overarching editorial direction for Olympic Lax Report.",
      targetSection: "#press-release"
    },
    {
      name: "Lola Germany",
      initials: "LG",
      color: "#FCB131",
      role: "Venue Operations & Event Logistics",
      bio: "Examines Exposition Park Stadium readiness, athlete flow, fan transport, and tournament scheduling for Sixes competition.",
      targetSection: "#la28-hub"
    },
    {
      name: "Abril Montoya-Castro",
      initials: "AM",
      color: "#EE334E",
      role: "Marketing, Media & Brand Storytelling",
      bio: "Leads visual communications, LA28 cultural alignment, social campaign concepts, and digital fan engagement deliverables.",
      targetSection: "#social-campaign"
    },
    {
      name: "Logan Suhr",
      initials: "LS",
      color: "#00A651",
      role: "Broadcast, Sponsorship & Legacy Analysis",
      bio: "Analyzes commercial partnerships like Coca-Cola's LA28 activation, global broadcast packaging, and long-term grassroots growth.",
      targetSection: "#social-campaign"
    }
  ],

  campaignMedia: [
    {
      id: "meet-the-team-social",
      category: "Social Media Posts",
      platform: "Instagram Carousel (4 Slides)",
      handle: "@olympiclaxreport",
      kickerColor: "blue",
      title: "Meet the Team: Team USA 2028 Olympic Hopefuls",
      imageUrl: "assets/materials/meet-the-team-social.png",
      imageAlt:
        "Meet the team social media graphic featuring Team USA lacrosse hopefuls Ally Kennedy, CJ Kirst, Michael Sowers, and Marie McCool",
      wide: false,
      summary:
        "A four-slide Instagram carousel spotlighting two women's and two men's Team USA hopefuls — Ally Kennedy (Midfield), Marie McCool (Midfield), CJ Kirst (Attack), and Michael Sowers (Attack).",
      caption: "",
      slideCaptions: [
        {
          label: "1. Ally Kennedy",
          imageUrl: "assets/materials/meet-team-1-ally-kennedy.png",
          imageAlt: "Team USA Lacrosse 2028 Olympic Hopeful card for midfielder Ally Kennedy",
          text: "Meet Ally Kennedy! 🇺🇸🥍 A talented midfielder representing Team USA and chasing the dream of competing on the biggest stage. Keep an eye out for Ally as we look ahead to LA 2028! ❤️🤍💙"
        },
        {
          label: "2. Marie McCool",
          imageUrl: "assets/materials/meet-team-2-marie-mccool.png",
          imageAlt: "Team USA Lacrosse 2028 Olympic Hopeful card for midfielder Marie McCool",
          text: "Introducing Marie McCool! 🇺🇸🥍 Bringing talent, hard work, and dedication to Team USA. The road to LA 2028 is on, and Marie is ready to make her mark! ❤️🤍💙"
        },
        {
          label: "3. CJ Kirst",
          imageUrl: "assets/materials/meet-team-3-cj-kirst.png",
          imageAlt: "Team USA Lacrosse 2028 Olympic Hopeful card for attackman CJ Kirst",
          text: "Meet CJ Kirst! 🇺🇸🥍 A rising star at attack with his sights set on the 2028 Olympics. The journey to LA is just getting started! Let’s go, Team USA! ❤️🤍💙"
        },
        {
          label: "4. Michael Sowers",
          imageUrl: "assets/materials/meet-team-4-michael-sowers.png",
          imageAlt: "Team USA Lacrosse 2028 Olympic Hopeful card for attackman Michael Sowers",
          text: "Introducing Michael Sowers! 🇺🇸🥍 Representing Team USA with his eyes on LA 2028. The excitement is building as the countdown to the Olympics continues! ❤️🤍💙"
        }
      ],
      hashtags: "#LA28 #OlympicLacrosse #TeamUSA #LacrosseSixes #MeetTheTeam",
      details: [
        "Players featured: Ally Kennedy (Midfield), Marie McCool (Midfield), CJ Kirst (Attack), and Michael Sowers (Attack).",
        "Designed as a four-slide Instagram carousel to build early domestic hype and introduce key American stars ahead of official Olympic roster selection."
      ]
    },
    {
      id: "road-to-la28-quali",
      category: "Social Media Posts",
      platform: "Social Media Infographic",
      handle: "@olympiclaxreport",
      kickerColor: "gold",
      title: "Road to LA28: Olympic Qualification Roadmap",
      imageUrl: "assets/materials/road-to-la28-qualification.png",
      imageAlt:
        "Road to LA28 qualification flowchart showing Regional Sixes Tournament, World Lacrosse Sixes Championship, and Final LA 28 Qualification",
      wide: false,
      summary:
        "Step-by-step visual roadmap explaining how national teams advance from Regional Sixes Tournaments through the 16-team World Lacrosse Sixes Championship to the final six-team LA28 Olympic field.",
      caption:
        "120 years in the making, 6 Olympic spots per gender. Follow the pathway from Regional Sixes Tournaments to the 2027 World Lacrosse Sixes Championship and Final LA28 Qualification.",
      hashtags: "#RoadToLA28 #WorldLacrosse #Sixes #OlympicQualifiers",
      details: [
        "Stage 1: Regional Sixes Tournament — Top 5 teams advance to the World Lacrosse championship (1 from Africa).",
        "Stage 2: World Lacrosse Sixes Championship — 16 teams compete; top 12 eligible, 5 qualify directly (min 1, max 3 per federation).",
        "Stage 3: Final LA28 Qualification — 6 teams compete in a round-robin format with a championship game for the final berth."
      ]
    },
    {
      id: "venue-digital-poster",
      category: "Venue Poster",
      platform: "Digital Event Poster",
      handle: "Exposition Park Stadium • LA28",
      kickerColor: "green",
      title: "Host City & Venue Experience Poster",
      imageUrl: "assets/materials/la28-venue-poster.png",
      imageAlt:
        "Digital poster featuring the Olympic rings, Team USA lacrosse players, the LA28 emblem, and a packed Exposition Park Stadium",
      wide: false,
      summary:
        "Promotional digital poster pairing the Olympic rings and LA28 emblem with Team USA hopeful athletes rising above a packed 22,000-seat Exposition Park Stadium.",
      caption:
        "Steep sightlines, Southern California lights, and a packed house in Downtown Los Angeles. Experience Olympic Lacrosse Sixes live at Exposition Park Stadium, July 24–29, 2028.",
      hashtags: "#ExpositionPark #LA2028 #OlympicVenue #LacrosseReturns",
      details: [
        "Highlights the live in-stadium atmosphere at Exposition Park Stadium (BMO Stadium) in Los Angeles.",
        "Centers American lacrosse stars while inviting domestic and international visitors to experience Sixes in person."
      ]
    },
    {
      id: "coca-cola-billboard",
      category: "Brand Activation",
      platform: "Out-of-Home (OOH) Billboard",
      handle: "Coca-Cola × LA28 TOP Partner Concept",
      kickerColor: "red",
      title: "Coca-Cola × LA28 Los Angeles Billboard Activation",
      imageUrl: "assets/materials/coca-cola-billboard.jpg",
      imageAlt:
        "Coca-Cola out-of-home billboard concept featuring Brennan O'Neill, Charlotte North, Los Angeles skyline silhouette, Coca-Cola script logo, and LA28 emblem",
      wide: true,
      summary:
        "Out-of-home advertising concept partnering with longstanding IOC TOP sponsor Coca-Cola, featuring Team USA stars Brennan O'Neill (#24) and Charlotte North (#10) against the Los Angeles skyline and LA28 emblem.",
      caption:
        "An iconic Olympic partner meets lacrosse's historic Los Angeles homecoming. Brennan O'Neill and Charlotte North headline our Coca-Cola × LA28 out-of-home campaign across Southern California.",
      hashtags: "#CocaCola #LA28 #TeamUSA #OOHAdvertising #OlympicPartner",
      details: [
        "Features men's standout Brennan O'Neill (#24) and women's star Charlotte North (#10) in Team USA uniforms.",
        "Unites the Coca-Cola script mark, LA skyline silhouette, and official LA28 emblem for high-impact Los Angeles visibility."
      ]
    }
  ],

  formats: {
    sixes: [
      {
        label: "ON-FIELD PLAYERS",
        value: "6 vs. 6",
        desc: "5 runners and 1 goalkeeper per side with a compact 12-player Olympic roster."
      },
      {
        label: "GAME LENGTH",
        value: "4 x 8 Min",
        desc: "Four 8-minute running-clock quarters built for brisk, high-tempo tournament windows."
      },
      {
        label: "SHOT CLOCK",
        value: "30 Seconds",
        desc: "Continuous transition play with everyone playing both offense and defense."
      },
      {
        label: "FIELD SIZE",
        value: "70 x 36 m",
        desc: "Fits inside Exposition Park Stadium with crisp sightlines for broadcast cameras."
      }
    ],
    field: [
      {
        label: "ON-FIELD PLAYERS",
        value: "10 vs. 10",
        desc: "Specialized attack, midfield, defense, and goalie units (23+ player rosters)."
      },
      {
        label: "GAME LENGTH",
        value: "4 x 15 Min",
        desc: "Longer traditional field contests requiring larger multi-day venue windows."
      },
      {
        label: "SHOT CLOCK",
        value: "80 Seconds",
        desc: "Deliberate clearing and settled offensive sets across a full-length pitch."
      },
      {
        label: "FIELD SIZE",
        value: "100 x 55 m",
        desc: "Standard full-size field footprint requiring larger stadium clearances."
      }
    ]
  },

  timeline: [
    {
      year: "1904",
      city: "St. Louis, USA",
      desc: "Lacrosse debuts as an official Olympic medal sport with three North American teams; Canada's Winnipeg Shamrocks capture gold."
    },
    {
      year: "1908",
      city: "London, Great Britain",
      desc: "Second and final early-era medal tournament, where Great Britain defeats Canada in a single-match final."
    },
    {
      year: "1928–1948",
      city: "Amsterdam • LA • London",
      desc: "Lacrosse appears as an Olympic demonstration sport across three Summer Games, including Los Angeles 1932."
    },
    {
      year: "2028",
      city: "Los Angeles, USA",
      desc: "After a 120-year wait, Lacrosse returns for full Olympic medals in the dynamic Sixes format at Exposition Park Stadium."
    }
  ]
};
