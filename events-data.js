// Winnipeg events calendar data, read by events.html.
//
// Every entry is a dated event that has its own blog post on this site; `url`
// MUST be the path of an existing blog-*.html file, because clicking the event
// on the calendar opens that post. Keep the array sorted by `start`.
//
// Fields:
//   title   - short event name as it appears on the calendar
//   url     - "/blog-<slug>.html" (the post that covers the event)
//   start   - first day, YYYY-MM-DD (local Winnipeg date)
//   end     - last day, YYYY-MM-DD (same as start for a one-day event)
//   time    - optional display string ("5 p.m.", "7 p.m. puck drop"); omit when all day
//   venue   - optional venue or area ("The Forks", "Whittier Park, St. Boniface")
//   status  - "confirmed" when the organiser has published these dates,
//             "typical" when they are the usual window and the organiser has not
//             yet announced them (the calendar labels these as typical dates)
//
// Maintained by the daily blog-freshness run; see "Events calendar" in
// blog-maintenance/AGENT-INSTRUCTIONS.md. After editing, run
//   python3 blog-maintenance/update-events.py
// to validate the entries and regenerate the static list and JSON-LD in events.html.
const EVENTS_DATA = [
    {
      "title": "Thomas Dambo's TROLLS: Save the Humans",
      "url": "/blog-assiniboine-park-trolls-winnipeg.html",
      "start": "2026-11-14",
      "end": "2027-02-13",
      "venue": "Assiniboine Park Zoo, 2595 Roblin Blvd",
      "status": "confirmed"
    },
    {
      "title": "Zoo Lights at Assiniboine Park Zoo",
      "url": "/blog-assiniboine-park-trolls-winnipeg.html",
      "start": "2026-11-20",
      "end": "2027-01-03",
      "time": "5 p.m. to 10 p.m., final entry 9 p.m.",
      "venue": "Assiniboine Park Zoo, 2595 Roblin Blvd",
      "status": "confirmed"
    },
    {
      "title": "Canad Inns Winter Wonderland drive-through lights",
      "url": "/blog-canad-inns-winter-wonderland.html",
      "start": "2026-11-27",
      "end": "2027-01-02",
      "time": "6 p.m. to 10 p.m. nightly, closed December 25",
      "venue": "Red River Exhibition Park",
      "status": "confirmed"
    },
    {
      "title": "WSO: Handel's Messiah",
      "url": "/blog-wso-christmas-concerts-winnipeg.html",
      "start": "2026-12-03",
      "end": "2026-12-03",
      "time": "7:30 p.m.",
      "venue": "Centennial Concert Hall, 555 Main St",
      "status": "confirmed"
    },
    {
      "title": "Amero Little Christmas",
      "url": "/blog-don-amero-little-christmas-winnipeg.html",
      "start": "2026-12-04",
      "end": "2026-12-04",
      "time": "7 p.m.",
      "venue": "Burton Cummings Theatre, 364 Smith St",
      "status": "confirmed"
    },
    {
      "title": "Sesame Street Live: Elmo's Got the Moves",
      "url": "/blog-elmo-got-the-moves-winnipeg.html",
      "start": "2026-12-05",
      "end": "2026-12-05",
      "time": "2 p.m. and 6 p.m.",
      "venue": "Burton Cummings Theatre, 364 Smith St",
      "status": "confirmed"
    },
    {
      "title": "WSO Christmas Pops",
      "url": "/blog-wso-christmas-concerts-winnipeg.html",
      "start": "2026-12-05",
      "end": "2026-12-06",
      "time": "7:30 p.m. Saturday, 2 p.m. Sunday",
      "venue": "Centennial Concert Hall, 555 Main St",
      "status": "confirmed"
    },
    {
      "title": "Jann Arden and Her Holiday Orchestra",
      "url": "/blog-jann-arden-holiday-orchestra-winnipeg.html",
      "start": "2026-12-08",
      "end": "2026-12-08",
      "time": "7:30 p.m.",
      "venue": "Centennial Concert Hall, 555 Main St",
      "status": "confirmed"
    },
    {
      "title": "Winnipeg Jets vs Philadelphia",
      "url": "/blog-winnipeg-jets.html",
      "start": "2026-12-08",
      "end": "2026-12-08",
      "time": "7 p.m.",
      "venue": "Canada Life Centre, 300 Portage Ave",
      "status": "confirmed"
    },
    {
      "title": "Gene Simmons Band",
      "url": "/blog-gene-simmons-band-winnipeg.html",
      "start": "2026-12-09",
      "end": "2026-12-09",
      "time": "8 p.m.",
      "venue": "Centennial Concert Hall, 555 Main St",
      "status": "confirmed"
    },
    {
      "title": "Leaf After Dark",
      "url": "/blog-leaf-after-dark-winnipeg.html",
      "start": "2026-12-09",
      "end": "2026-12-09",
      "time": "7 p.m. to 9 p.m.",
      "venue": "The Leaf, 145 The Leaf Way, Assiniboine Park",
      "status": "confirmed"
    },
    {
      "title": "Winnipeg Jets vs Chicago",
      "url": "/blog-winnipeg-jets.html",
      "start": "2026-12-10",
      "end": "2026-12-10",
      "time": "7 p.m.",
      "venue": "Canada Life Centre, 300 Portage Ave",
      "status": "confirmed"
    },
    {
      "title": "JP Hoe Hoe Hoe Holiday Show",
      "url": "/blog-jp-hoe-holiday-show-winnipeg.html",
      "start": "2026-12-11",
      "end": "2026-12-12",
      "time": "8 p.m. both nights",
      "venue": "Burton Cummings Theatre, 364 Smith St",
      "status": "confirmed"
    },
    {
      "title": "Manitoba Moose vs Iowa",
      "url": "/blog-manitoba-moose-hockey.html",
      "start": "2026-12-12",
      "end": "2026-12-12",
      "venue": "Canada Life Centre",
      "status": "confirmed"
    },
    {
      "title": "WSO: How the Grinch Stole Christmas in Concert",
      "url": "/blog-wso-christmas-concerts-winnipeg.html",
      "start": "2026-12-12",
      "end": "2026-12-13",
      "time": "7:30 p.m. Saturday, 2 p.m. Sunday",
      "venue": "Centennial Concert Hall, 555 Main St",
      "status": "confirmed"
    },
    {
      "title": "Manitoba Moose vs Iowa",
      "url": "/blog-manitoba-moose-hockey.html",
      "start": "2026-12-13",
      "end": "2026-12-13",
      "time": "2 p.m. puck drop",
      "venue": "Canada Life Centre",
      "status": "confirmed"
    },
    {
      "title": "Choir! Choir! Choir!: Un-Silent Night",
      "url": "/blog-choir-choir-choir-winnipeg.html",
      "start": "2026-12-15",
      "end": "2026-12-15",
      "time": "8 p.m.",
      "venue": "Burton Cummings Theatre, 364 Smith St",
      "status": "confirmed"
    },
    {
      "title": "Christmas Lights Sightseeing Tour (sold out)",
      "url": "/blog-winnipeg-christmas-lights-tour.html",
      "start": "2026-12-16",
      "end": "2026-12-16",
      "time": "6:30 p.m. to 9 p.m.",
      "venue": "Departs Travel Manitoba Information Centre, The Forks Market",
      "status": "confirmed"
    },
    {
      "title": "Manitoba Moose vs Rockford",
      "url": "/blog-manitoba-moose-hockey.html",
      "start": "2026-12-16",
      "end": "2026-12-16",
      "time": "10:30 a.m. puck drop",
      "venue": "Canada Life Centre",
      "status": "confirmed"
    },
    {
      "title": "Astronomy Night: Winter Constellations",
      "url": "/blog-northern-lights-near-winnipeg.html",
      "start": "2026-12-17",
      "end": "2026-12-17",
      "time": "7 p.m. to 9 p.m.",
      "venue": "Oak Hammock Marsh Interpretive Centre, 1 Snow Goose Bay",
      "status": "confirmed"
    },
    {
      "title": "Candlelight: Christmas Classics",
      "url": "/blog-candlelight-concerts-winnipeg.html",
      "start": "2026-12-17",
      "end": "2026-12-17",
      "time": "6:30 p.m. and 8:45 p.m.",
      "venue": "Crescent Arts Centre, 525 Wardlaw Ave",
      "status": "confirmed"
    },
    {
      "title": "Christmas Lights Sightseeing Tour (sold out)",
      "url": "/blog-winnipeg-christmas-lights-tour.html",
      "start": "2026-12-18",
      "end": "2026-12-18",
      "time": "6:30 p.m. to 9 p.m.",
      "venue": "Departs Travel Manitoba Information Centre, The Forks Market",
      "status": "confirmed"
    },
    {
      "title": "Manitoba Moose vs Rockford",
      "url": "/blog-manitoba-moose-hockey.html",
      "start": "2026-12-18",
      "end": "2026-12-18",
      "time": "7 p.m. puck drop",
      "venue": "Canada Life Centre",
      "status": "confirmed"
    },
    {
      "title": "Vinterfest craft market at IKEA Winnipeg",
      "url": "/blog-vinterfest-market-winnipeg.html",
      "start": "2026-12-18",
      "end": "2026-12-20",
      "time": "10 a.m., closing 8 p.m. Friday",
      "venue": "IKEA Winnipeg, 500 Sterling Lyon Parkway",
      "status": "confirmed"
    },
    {
      "title": "Royal Winnipeg Ballet: Nutcracker",
      "url": "/blog-rwb-nutcracker-winnipeg.html",
      "start": "2026-12-18",
      "end": "2026-12-27",
      "venue": "Centennial Concert Hall",
      "status": "confirmed"
    },
    {
      "title": "Munschbusters! at Prairie Theatre Exchange",
      "url": "/blog-munschbusters-prairie-theatre-exchange.html",
      "start": "2026-12-18",
      "end": "2027-01-03",
      "venue": "Prairie Theatre Exchange, 393 Portage Ave",
      "status": "confirmed"
    },
    {
      "title": "Winnipeg school winter break",
      "url": "/blog-christmas-winnipeg.html",
      "start": "2026-12-18",
      "end": "2027-01-04",
      "status": "confirmed"
    },
    {
      "title": "Candlelight: Christmas Classics and Carols on Strings",
      "url": "/blog-candlelight-concerts-winnipeg.html",
      "start": "2026-12-19",
      "end": "2026-12-19",
      "time": "4:30, 6:30 and 8:45 p.m.",
      "venue": "Crescent Arts Centre, 525 Wardlaw Ave",
      "status": "confirmed"
    },
    {
      "title": "Winnipeg Jets vs Dallas, back-to-back",
      "url": "/blog-winnipeg-jets.html",
      "start": "2026-12-19",
      "end": "2026-12-20",
      "time": "7 p.m. Saturday, 5 p.m. Sunday",
      "venue": "Canada Life Centre",
      "status": "confirmed"
    },
    {
      "title": "Arctic Glacier Winter Park opens for the season",
      "url": "/blog-arctic-glacier-winter-park-forks.html",
      "start": "2026-12-19",
      "end": "2027-03-07",
      "venue": "The Forks",
      "status": "typical"
    },
    {
      "title": "Winnipeg Jets vs San Jose",
      "url": "/blog-winnipeg-jets.html",
      "start": "2026-12-28",
      "end": "2026-12-28",
      "venue": "Canada Life Centre, 300 Portage Ave",
      "status": "confirmed"
    },
    {
      "title": "Manitoba Moose vs Abbotsford",
      "url": "/blog-manitoba-moose-hockey.html",
      "start": "2026-12-29",
      "end": "2026-12-29",
      "time": "7 p.m. puck drop",
      "venue": "Canada Life Centre",
      "status": "confirmed"
    },
    {
      "title": "Trooper at the Burton Cummings Theatre",
      "url": "/blog-trooper-burton-cummings-winnipeg.html",
      "start": "2026-12-30",
      "end": "2026-12-30",
      "time": "8 p.m.",
      "venue": "Burton Cummings Theatre, 364 Smith St",
      "status": "confirmed"
    },
    {
      "title": "Manitoba Moose vs Abbotsford, New Year's Eve",
      "url": "/blog-manitoba-moose-hockey.html",
      "start": "2026-12-31",
      "end": "2026-12-31",
      "time": "4 p.m. puck drop",
      "venue": "Canada Life Centre",
      "status": "confirmed"
    },
    {
      "title": "Streetheart at Club Regent",
      "url": "/blog-streetheart-new-years-eve-winnipeg.html",
      "start": "2026-12-31",
      "end": "2026-12-31",
      "time": "8 p.m., doors 7 p.m.",
      "venue": "Club Regent Event Centre, 1425 Regent Ave W",
      "status": "confirmed"
    },
    {
      "title": "New Year's Eve at The Forks",
      "url": "/blog-new-years-eve-the-forks.html",
      "start": "2026-12-31",
      "end": "2026-12-31",
      "venue": "The Forks",
      "status": "confirmed"
    },
    {
      "title": "New Year's Day at The Forks",
      "url": "/blog-new-years-eve-the-forks.html",
      "start": "2027-01-01",
      "end": "2027-01-01",
      "time": "11 a.m. to 10 p.m.",
      "venue": "The Forks Market",
      "status": "confirmed"
    },
    {
      "title": "Manitoba Moose vs Calgary",
      "url": "/blog-manitoba-moose-hockey.html",
      "start": "2027-01-01",
      "end": "2027-01-01",
      "time": "7 p.m. puck drop",
      "venue": "Canada Life Centre",
      "status": "confirmed"
    },
    {
      "title": "Toque at Club Regent",
      "url": "/blog-club-regent-toque-winnipeg.html",
      "start": "2027-01-02",
      "end": "2027-01-02",
      "time": "8 p.m., doors 7 p.m.",
      "venue": "Club Regent Event Centre, 1425 Regent Ave W",
      "status": "confirmed"
    },
    {
      "title": "Candlelight: Queen and the Beatles, then Drake",
      "url": "/blog-candlelight-concerts-winnipeg.html",
      "start": "2027-01-02",
      "end": "2027-01-02",
      "time": "6:30 p.m. and 8:45 p.m.",
      "venue": "Crescent Arts Centre, 525 Wardlaw Ave",
      "status": "confirmed"
    },
    {
      "title": "Winnipeg Jets vs Calgary",
      "url": "/blog-winnipeg-jets.html",
      "start": "2027-01-02",
      "end": "2027-01-02",
      "time": "7 p.m.",
      "venue": "Canada Life Centre, 300 Portage Ave",
      "status": "confirmed"
    },
    {
      "title": "Manitoba Moose vs Calgary",
      "url": "/blog-manitoba-moose-hockey.html",
      "start": "2027-01-03",
      "end": "2027-01-03",
      "time": "2 p.m. puck drop",
      "venue": "Canada Life Centre",
      "status": "confirmed"
    },
    {
      "title": "Harlem Globetrotters Rivalry Tour",
      "url": "/blog-harlem-globetrotters-winnipeg.html",
      "start": "2027-01-05",
      "end": "2027-01-05",
      "time": "7 p.m.",
      "venue": "Canada Life Centre, 300 Portage Ave",
      "status": "confirmed"
    },
    {
      "title": "Winnipeg Jets vs Nashville",
      "url": "/blog-winnipeg-jets.html",
      "start": "2027-01-07",
      "end": "2027-01-07",
      "time": "7 p.m.",
      "venue": "Canada Life Centre, 300 Portage Ave",
      "status": "confirmed"
    },
    {
      "title": "Candlelight: Vivaldi, then Ed Sheeran Meets Coldplay",
      "url": "/blog-candlelight-concerts-winnipeg.html",
      "start": "2027-01-08",
      "end": "2027-01-08",
      "time": "6:30 p.m. and 8:45 p.m.",
      "venue": "Crescent Arts Centre, 525 Wardlaw Ave",
      "status": "confirmed"
    },
    {
      "title": "Manitoba Moose vs Texas",
      "url": "/blog-manitoba-moose-hockey.html",
      "start": "2027-01-08",
      "end": "2027-01-08",
      "time": "7 p.m. puck drop",
      "venue": "Canada Life Centre",
      "status": "confirmed"
    },
    {
      "title": "WSO M is for Music",
      "url": "/blog-wso-m-is-for-music-winnipeg.html",
      "start": "2027-01-09",
      "end": "2027-01-09",
      "time": "2 p.m.",
      "venue": "Centennial Concert Hall, 555 Main St",
      "status": "confirmed"
    },
    {
      "title": "Winnipeg Jets vs Utah",
      "url": "/blog-winnipeg-jets.html",
      "start": "2027-01-09",
      "end": "2027-01-09",
      "time": "7 p.m.",
      "venue": "Canada Life Centre, 300 Portage Ave",
      "status": "confirmed"
    },
    {
      "title": "Nestaweya River Trail skating season",
      "url": "/blog-nestaweya-river-trail.html",
      "start": "2027-01-09",
      "end": "2027-03-07",
      "venue": "Red and Assiniboine rivers at The Forks",
      "status": "typical"
    },
    {
      "title": "Manitoba Moose vs Texas",
      "url": "/blog-manitoba-moose-hockey.html",
      "start": "2027-01-10",
      "end": "2027-01-10",
      "time": "2 p.m. puck drop",
      "venue": "Canada Life Centre",
      "status": "confirmed"
    },
    {
      "title": "Intrepid at Royal MTC",
      "url": "/blog-royal-mtc-intrepid-winnipeg.html",
      "start": "2027-01-13",
      "end": "2027-02-06",
      "venue": "John Hirsch Mainstage, 174 Market Ave",
      "status": "confirmed"
    },
    {
      "title": "Leaf After Dark: Fleurs de Villes WILD",
      "url": "/blog-leaf-after-dark-winnipeg.html",
      "start": "2027-01-14",
      "end": "2027-01-14",
      "time": "7 p.m. to 9 p.m.",
      "venue": "The Leaf, 145 The Leaf Way, Assiniboine Park",
      "status": "confirmed"
    },
    {
      "title": "WSO: From the Inside Out",
      "url": "/blog-wso-from-the-inside-out-winnipeg.html",
      "start": "2027-01-14",
      "end": "2027-01-16",
      "time": "7:30 p.m.",
      "venue": "Centennial Concert Hall, 555 Main St",
      "status": "confirmed"
    },
    {
      "title": "Winnipeg Renovation Show",
      "url": "/blog-winnipeg-renovation-show.html",
      "start": "2027-01-15",
      "end": "2027-01-17",
      "time": "Fri noon to 8 p.m., Sat 10 a.m. to 8 p.m., Sun 10 a.m. to 6 p.m.",
      "venue": "RBC Convention Centre, 375 York Ave",
      "status": "confirmed"
    },
    {
      "title": "JD Fortune Rocks INXS",
      "url": "/blog-club-regent-jd-fortune-inxs-winnipeg.html",
      "start": "2027-01-15",
      "end": "2027-01-15",
      "time": "8 p.m., doors 7 p.m.",
      "venue": "Club Regent Event Centre, 1425 Regent Ave W",
      "status": "confirmed"
    },
    {
      "title": "Snow maze at A Maze in Corn",
      "url": "/blog-snow-maze-st-adolphe.html",
      "start": "2027-01-15",
      "end": "2027-03-14",
      "venue": "St. Adolphe",
      "status": "typical"
    },
    {
      "title": "The Incredibly Hip and The Stoneheads",
      "url": "/blog-club-regent-incredibly-hip-stoneheads-winnipeg.html",
      "start": "2027-01-16",
      "end": "2027-01-16",
      "time": "7 p.m., doors 6 p.m.",
      "venue": "Club Regent Event Centre, 1425 Regent Ave W",
      "status": "confirmed"
    },
    {
      "title": "Candlelight: Hans Zimmer, then ABBA",
      "url": "/blog-candlelight-concerts-winnipeg.html",
      "start": "2027-01-16",
      "end": "2027-01-16",
      "time": "6:30 p.m. and 8:45 p.m.",
      "venue": "Crescent Arts Centre, 525 Wardlaw Ave",
      "status": "confirmed"
    },
    {
      "title": "Winnipeg Jets vs Anaheim",
      "url": "/blog-winnipeg-jets.html",
      "start": "2027-01-16",
      "end": "2027-01-16",
      "time": "7 p.m.",
      "venue": "Canada Life Centre, 300 Portage Ave",
      "status": "confirmed"
    },
    {
      "title": "Warming Huts on the river trail",
      "url": "/blog-warming-huts-red-river-trail.html",
      "start": "2027-01-18",
      "end": "2027-02-28",
      "venue": "Nestaweya River Trail, The Forks",
      "status": "typical"
    },
    {
      "title": "Leaf After Dark: Fleurs de Villes WILD",
      "url": "/blog-leaf-after-dark-winnipeg.html",
      "start": "2027-01-19",
      "end": "2027-01-19",
      "time": "7 p.m. to 9 p.m.",
      "venue": "The Leaf, 145 The Leaf Way, Assiniboine Park",
      "status": "confirmed"
    },
    {
      "title": "Winnipeg Jets vs Minnesota",
      "url": "/blog-winnipeg-jets.html",
      "start": "2027-01-19",
      "end": "2027-01-19",
      "time": "7 p.m.",
      "venue": "Canada Life Centre, 300 Portage Ave",
      "status": "confirmed"
    },
    {
      "title": "Gaslight at Prairie Theatre Exchange",
      "url": "/blog-pte-gaslight-winnipeg.html",
      "start": "2027-01-19",
      "end": "2027-01-31",
      "time": "7:30 p.m. Tuesday to Saturday, 2 p.m. Saturday and Sunday, dark January 25",
      "venue": "Prairie Theatre Exchange, 3rd Floor, Portage Place, Unit Y300-393 Portage Ave",
      "status": "confirmed"
    },
    {
      "title": "Winterruption WPG",
      "url": "/blog-winterruption-winnipeg.html",
      "start": "2027-01-20",
      "end": "2027-01-24",
      "venue": "Seven venues across Winnipeg",
      "status": "confirmed"
    },
    {
      "title": "Astronomy Night: The Year at a Glance",
      "url": "/blog-northern-lights-near-winnipeg.html",
      "start": "2027-01-21",
      "end": "2027-01-21",
      "time": "7 p.m. to 9 p.m.",
      "venue": "Oak Hammock Marsh Interpretive Centre, 1 Snow Goose Bay",
      "status": "confirmed"
    },
    {
      "title": "Leaf After Dark: Fleurs de Villes WILD",
      "url": "/blog-leaf-after-dark-winnipeg.html",
      "start": "2027-01-21",
      "end": "2027-01-21",
      "time": "7 p.m. to 9 p.m.",
      "venue": "The Leaf, 145 The Leaf Way, Assiniboine Park",
      "status": "confirmed"
    },
    {
      "title": "Winnipeg Jets vs New York Rangers",
      "url": "/blog-winnipeg-jets.html",
      "start": "2027-01-21",
      "end": "2027-01-21",
      "time": "7 p.m.",
      "venue": "Canada Life Centre, 300 Portage Ave",
      "status": "confirmed"
    },
    {
      "title": "Kim Mitchell, with The Pumps and Orphan",
      "url": "/blog-club-regent-kim-mitchell-winnipeg.html",
      "start": "2027-01-23",
      "end": "2027-01-23",
      "time": "7 p.m., doors 6 p.m.",
      "venue": "Club Regent Event Centre, 1425 Regent Ave W",
      "status": "confirmed"
    },
    {
      "title": "WSO: Beethoven's Violin Concerto and Sibelius' Symphony No. 1",
      "url": "/blog-wso-beethoven-sibelius-winnipeg.html",
      "start": "2027-01-23",
      "end": "2027-01-23",
      "time": "7:30 p.m.",
      "venue": "Centennial Concert Hall, 555 Main St",
      "status": "confirmed"
    },
    {
      "title": "Nurse John",
      "url": "/blog-nurse-john-winnipeg.html",
      "start": "2027-01-24",
      "end": "2027-01-24",
      "time": "7 p.m., also 9:30 p.m.",
      "venue": "Burton Cummings Theatre, 364 Smith St",
      "status": "confirmed"
    },
    {
      "title": "WSO: Beethoven's Violin Concerto and Sibelius' Symphony No. 1",
      "url": "/blog-wso-beethoven-sibelius-winnipeg.html",
      "start": "2027-01-24",
      "end": "2027-01-24",
      "time": "2 p.m.",
      "venue": "Centennial Concert Hall, 555 Main St",
      "status": "confirmed"
    },
    {
      "title": "Winnipeg Jets vs Buffalo",
      "url": "/blog-winnipeg-jets.html",
      "start": "2027-01-24",
      "end": "2027-01-24",
      "time": "3 p.m.",
      "venue": "Canada Life Centre, 300 Portage Ave",
      "status": "confirmed"
    },
    {
      "title": "Misery at Royal MTC",
      "url": "/blog-royal-mtc-misery-winnipeg.html",
      "start": "2027-01-27",
      "end": "2027-02-13",
      "venue": "Tom Hendry Warehouse, 140 Rupert Ave",
      "status": "confirmed"
    },
    {
      "title": "Winnipeg New Music Festival",
      "url": "/blog-winnipeg-new-music-festival.html",
      "start": "2027-01-28",
      "end": "2027-02-05",
      "venue": "Centennial Concert Hall",
      "status": "confirmed"
    },
    {
      "title": "Beetlejuice the Musical",
      "url": "/blog-beetlejuice-musical-winnipeg.html",
      "start": "2027-01-29",
      "end": "2027-01-31",
      "time": "7:30 p.m., with 2 p.m. matinees on January 30 and 31",
      "venue": "Centennial Concert Hall, 555 Main St",
      "status": "confirmed"
    },
    {
      "title": "Hilary Duff: the lucky me tour",
      "url": "/blog-hilary-duff-winnipeg.html",
      "start": "2027-01-30",
      "end": "2027-01-30",
      "time": "7:30 p.m.",
      "venue": "Canada Life Centre, 300 Portage Ave",
      "status": "confirmed"
    },
    {
      "title": "Simple Plan: Bigger Than You Think!",
      "url": "/blog-simple-plan-winnipeg.html",
      "start": "2027-02-02",
      "end": "2027-02-02",
      "time": "7 p.m.",
      "venue": "Canada Life Centre, 300 Portage Ave",
      "status": "confirmed"
    },
    {
      "title": "Mid Canada RV and Marine Sale",
      "url": "/blog-mid-canada-rv-marine-sale-winnipeg.html",
      "start": "2027-02-04",
      "end": "2027-02-07",
      "time": "3 p.m. Thursday and Friday, 10 a.m. Saturday and Sunday",
      "venue": "RBC Convention Centre, 375 York Ave",
      "status": "confirmed"
    },
    {
      "title": "Ram Motorsports Spectacular",
      "url": "/blog-ram-motorsports-spectacular-winnipeg.html",
      "start": "2027-02-06",
      "end": "2027-02-06",
      "time": "2 p.m.",
      "venue": "Canada Life Centre, 300 Portage Ave",
      "status": "confirmed"
    },
    {
      "title": "Banff Centre Mountain Film Festival World Tour",
      "url": "/blog-banff-mountain-film-festival-winnipeg.html",
      "start": "2027-02-06",
      "end": "2027-02-06",
      "time": "7 p.m.",
      "venue": "Centennial Concert Hall, 555 Main St",
      "status": "confirmed"
    },
    {
      "title": "Ram Motorsports Spectacular",
      "url": "/blog-ram-motorsports-spectacular-winnipeg.html",
      "start": "2027-02-07",
      "end": "2027-02-07",
      "time": "2 p.m.",
      "venue": "Canada Life Centre, 300 Portage Ave",
      "status": "confirmed"
    },
    {
      "title": "The Simon and Garfunkel Story",
      "url": "/blog-simon-garfunkel-story-winnipeg.html",
      "start": "2027-02-09",
      "end": "2027-02-09",
      "time": "7:30 p.m.",
      "venue": "Centennial Concert Hall, 555 Main St",
      "status": "confirmed"
    },
    {
      "title": "Canadian Pride Curling Championship and Bison Cup",
      "url": "/blog-canadian-pride-curling-championship-winnipeg.html",
      "start": "2027-02-10",
      "end": "2027-02-14",
      "time": "Curling from Thursday, February 11",
      "venue": "Granite Curling Club, 1 Granite Way",
      "status": "confirmed"
    },
    {
      "title": "Barbie The Movie: In Concert",
      "url": "/blog-wso-barbie-in-concert-winnipeg.html",
      "start": "2027-02-12",
      "end": "2027-02-12",
      "time": "7:30 p.m.",
      "venue": "Centennial Concert Hall, 555 Main St",
      "status": "confirmed"
    },
    {
      "title": "Guns N' Hoses Charity Hockey Challenge",
      "url": "/blog-guns-n-hoses-winnipeg.html",
      "start": "2027-02-12",
      "end": "2027-02-12",
      "time": "6:30 p.m.",
      "venue": "Canada Life Centre, 300 Portage Ave",
      "status": "confirmed"
    },
    {
      "title": "Candlelight: Vivaldi, then Valentine's Classical Romance",
      "url": "/blog-candlelight-concerts-winnipeg.html",
      "start": "2027-02-12",
      "end": "2027-02-12",
      "time": "6:30 p.m. and 8:45 p.m.",
      "venue": "Crescent Arts Centre, 525 Wardlaw Ave",
      "status": "confirmed"
    },
    {
      "title": "Festival du Voyageur",
      "url": "/blog-festival-du-voyageur.html",
      "start": "2027-02-12",
      "end": "2027-02-21",
      "venue": "Whittier Park, St. Boniface",
      "status": "confirmed"
    },
    {
      "title": "Barbie The Movie: In Concert",
      "url": "/blog-wso-barbie-in-concert-winnipeg.html",
      "start": "2027-02-13",
      "end": "2027-02-13",
      "time": "7:30 p.m.",
      "venue": "Centennial Concert Hall, 555 Main St",
      "status": "confirmed"
    },
    {
      "title": "Dexter and the Moonrocks",
      "url": "/blog-dexter-and-the-moonrocks-winnipeg.html",
      "start": "2027-02-13",
      "end": "2027-02-13",
      "time": "8 p.m.",
      "venue": "Burton Cummings Theatre, 364 Smith St",
      "status": "confirmed"
    },
    {
      "title": "Winnipeg Real to Reel Film Festival",
      "url": "/blog-winnipeg-real-to-reel-film-festival.html",
      "start": "2027-02-16",
      "end": "2027-02-21",
      "status": "confirmed"
    },
    {
      "title": "Video Game Music + Speedrun Live",
      "url": "/blog-wso-symphonic-speedrun-winnipeg.html",
      "start": "2027-02-17",
      "end": "2027-02-17",
      "time": "7:30 p.m.",
      "venue": "Centennial Concert Hall, 555 Main St",
      "status": "confirmed"
    },
    {
      "title": "Dropkick Murphys",
      "url": "/blog-dropkick-murphys-winnipeg.html",
      "start": "2027-02-18",
      "end": "2027-02-18",
      "time": "8 p.m.",
      "venue": "Burton Cummings Theatre, 364 Smith St",
      "status": "confirmed"
    },
    {
      "title": "Dropkick Murphys",
      "url": "/blog-dropkick-murphys-winnipeg.html",
      "start": "2027-02-19",
      "end": "2027-02-19",
      "time": "8 p.m.",
      "venue": "Burton Cummings Theatre, 364 Smith St",
      "status": "confirmed"
    },
    {
      "title": "Symphonic Floyd",
      "url": "/blog-wso-symphonic-floyd-winnipeg.html",
      "start": "2027-02-19",
      "end": "2027-02-19",
      "time": "7:30 p.m.",
      "venue": "Centennial Concert Hall, 555 Main St",
      "status": "confirmed"
    },
    {
      "title": "Symphonic Floyd",
      "url": "/blog-wso-symphonic-floyd-winnipeg.html",
      "start": "2027-02-20",
      "end": "2027-02-20",
      "time": "7:30 p.m.",
      "venue": "Centennial Concert Hall, 555 Main St",
      "status": "confirmed"
    },
    {
      "title": "Classic Albums Live: Van Halen 1984",
      "url": "/blog-classic-albums-live-van-halen-winnipeg.html",
      "start": "2027-02-22",
      "end": "2027-02-22",
      "time": "7:30 p.m.",
      "venue": "Centennial Concert Hall, 555 Main St",
      "status": "confirmed"
    },
    {
      "title": "WAR on the Catwalk",
      "url": "/blog-war-on-the-catwalk-winnipeg.html",
      "start": "2027-02-22",
      "end": "2027-02-22",
      "time": "8 p.m.",
      "venue": "Burton Cummings Theatre, 364 Smith St",
      "status": "confirmed"
    },
    {
      "title": "Phoebe Bridgers: The Lost Tour",
      "url": "/blog-phoebe-bridgers-winnipeg.html",
      "start": "2027-02-23",
      "end": "2027-02-23",
      "time": "7:30 p.m.",
      "venue": "Canada Life Centre, 300 Portage Ave",
      "status": "confirmed"
    },
    {
      "title": "Broadway Sings with Rainbow Stage",
      "url": "/blog-rainbow-stage.html",
      "start": "2027-02-27",
      "end": "2027-02-27",
      "time": "2 p.m.",
      "venue": "Centennial Concert Hall, 555 Main St",
      "status": "confirmed"
    },
    {
      "title": "Gerry Dee",
      "url": "/blog-gerry-dee-winnipeg.html",
      "start": "2027-02-27",
      "end": "2027-02-27",
      "time": "8 p.m.",
      "venue": "Burton Cummings Theatre, 364 Smith St",
      "status": "confirmed"
    },
    {
      "title": "Air Supply",
      "url": "/blog-air-supply-winnipeg.html",
      "start": "2027-02-28",
      "end": "2027-02-28",
      "time": "7:30 p.m.",
      "venue": "Canada Life Centre, 300 Portage Ave",
      "status": "confirmed"
    },
    {
      "title": "Winnipeg Jets six-game homestand",
      "url": "/blog-winnipeg-jets.html",
      "start": "2027-03-01",
      "end": "2027-03-13",
      "venue": "Canada Life Centre",
      "status": "confirmed"
    },
    {
      "title": "Candlelight: Hans Zimmer, then ABBA",
      "url": "/blog-candlelight-concerts-winnipeg.html",
      "start": "2027-03-05",
      "end": "2027-03-05",
      "time": "6:30 p.m. and 8:45 p.m.",
      "venue": "Crescent Arts Centre, 525 Wardlaw Ave",
      "status": "confirmed"
    },
    {
      "title": "Freeze Frame kids' film festival",
      "url": "/blog-freeze-frame-film-festival.html",
      "start": "2027-03-07",
      "end": "2027-03-13",
      "venue": "Centre culturel franco-manitobain",
      "status": "confirmed"
    },
    {
      "title": "Winnipeg Jets vs Toronto",
      "url": "/blog-winnipeg-jets.html",
      "start": "2027-03-11",
      "end": "2027-03-11",
      "venue": "Canada Life Centre",
      "status": "confirmed"
    },
    {
      "title": "Manitoba spring break",
      "url": "/blog-winnipeg-spring-break-guide.html",
      "start": "2027-03-29",
      "end": "2027-04-02",
      "status": "confirmed"
    },
    {
      "title": "Dear Evan Hansen (Rainbow Stage)",
      "url": "/blog-rainbow-stage.html",
      "start": "2027-03-30",
      "end": "2027-04-18",
      "venue": "Berney Theatre, 123 Doncaster St",
      "status": "confirmed"
    },
    {
      "title": "JUNO Week",
      "url": "/blog-juno-awards-winnipeg-2027.html",
      "start": "2027-04-01",
      "end": "2027-04-04",
      "venue": "Downtown and Exchange District venues",
      "status": "confirmed"
    },
    {
      "title": "JUNO Awards broadcast",
      "url": "/blog-juno-awards-winnipeg-2027.html",
      "start": "2027-04-02",
      "end": "2027-04-02",
      "venue": "Canada Life Centre",
      "status": "confirmed"
    },
    {
      "title": "Winnipeg Jets vs Edmonton",
      "url": "/blog-winnipeg-jets.html",
      "start": "2027-04-07",
      "end": "2027-04-07",
      "venue": "Canada Life Centre",
      "status": "confirmed"
    },
    {
      "title": "Winnipeg Comedy Festival",
      "url": "/blog-winnipeg-comedy-festival.html",
      "start": "2027-04-26",
      "end": "2027-05-02",
      "venue": "Gas Station Arts Centre and Burton Cummings Theatre",
      "status": "confirmed"
    },
    {
      "title": "Winnipeg Goldeyes home opener vs Sioux City",
      "url": "/blog-winnipeg-goldeyes.html",
      "start": "2027-05-14",
      "end": "2027-05-14",
      "time": "7 p.m.",
      "venue": "Blue Cross Park",
      "status": "confirmed"
    },
    {
      "title": "Pride Winnipeg season (40th year)",
      "url": "/blog-winnipeg-pride.html",
      "start": "2027-05-28",
      "end": "2027-06-06",
      "venue": "Downtown and The Forks",
      "status": "confirmed"
    },
    {
      "title": "Table for 1200",
      "url": "/blog-table-for-1200-winnipeg.html",
      "start": "2027-05-29",
      "end": "2027-05-29",
      "venue": "Secret location, announced at noon",
      "status": "confirmed"
    },
    {
      "title": "Doors Open Winnipeg",
      "url": "/blog-doors-open-winnipeg.html",
      "start": "2027-05-29",
      "end": "2027-05-30",
      "venue": "Buildings across the city",
      "status": "confirmed"
    },
    {
      "title": "Pride Winnipeg Festival at The Forks",
      "url": "/blog-winnipeg-pride.html",
      "start": "2027-06-04",
      "end": "2027-06-06",
      "venue": "The Forks",
      "status": "confirmed"
    },
    {
      "title": "Kidsfest (Winnipeg International Children's Festival)",
      "url": "/blog-kidsfest-winnipeg.html",
      "start": "2027-06-10",
      "end": "2027-06-13",
      "venue": "The Forks",
      "status": "typical"
    },
    {
      "title": "MEME: Manitoba Electronic Music Exhibition",
      "url": "/blog-manitoba-electronic-music-exhibition.html",
      "start": "2027-06-11",
      "end": "2027-06-12",
      "venue": "Old Market Square, Exchange District",
      "status": "confirmed"
    },
    {
      "title": "Red River Ex",
      "url": "/blog-red-river-exhibition.html",
      "start": "2027-06-11",
      "end": "2027-06-20",
      "venue": "Red River Exhibition Park",
      "status": "typical"
    },
    {
      "title": "TD Winnipeg International Jazz Festival",
      "url": "/blog-winnipeg-jazz-festival.html",
      "start": "2027-06-15",
      "end": "2027-06-20",
      "venue": "Old Market Square and Exchange District venues",
      "status": "typical"
    },
    {
      "title": "Winnipeg Goldeyes Father's Day home game",
      "url": "/blog-winnipeg-goldeyes.html",
      "start": "2027-06-20",
      "end": "2027-06-20",
      "venue": "Blue Cross Park",
      "status": "confirmed"
    },
    {
      "title": "Canada Day at The Forks",
      "url": "/blog-canada-day-winnipeg.html",
      "start": "2027-07-01",
      "end": "2027-07-01",
      "venue": "The Forks",
      "status": "confirmed"
    },
    {
      "title": "Winnipeg Goldeyes Canada Day home game",
      "url": "/blog-winnipeg-goldeyes.html",
      "start": "2027-07-01",
      "end": "2027-07-01",
      "venue": "Blue Cross Park",
      "status": "confirmed"
    },
    {
      "title": "Come From Away at Rainbow Stage",
      "url": "/blog-rainbow-stage.html",
      "start": "2027-07-02",
      "end": "2027-07-18",
      "time": "2 p.m. and 7:30 p.m.",
      "venue": "Rainbow Stage, Kildonan Park",
      "status": "confirmed"
    },
    {
      "title": "Winnipeg Folk Festival",
      "url": "/blog-winnipeg-folk-festival.html",
      "start": "2027-07-08",
      "end": "2027-07-11",
      "venue": "Birds Hill Provincial Park",
      "status": "confirmed"
    },
    {
      "title": "Winnipeg Fringe Theatre Festival",
      "url": "/blog-winnipeg-fringe-festival-guide.html",
      "start": "2027-07-14",
      "end": "2027-07-25",
      "venue": "Exchange District",
      "status": "confirmed"
    },
    {
      "title": "Great Outdoors Comedy Festival",
      "url": "/blog-great-outdoors-comedy-festival-winnipeg.html",
      "start": "2027-07-16",
      "end": "2027-07-18",
      "venue": "Lyric Theatre field, Assiniboine Park",
      "status": "confirmed"
    },
    {
      "title": "Icelandic Festival of Manitoba (Islendingadagurinn)",
      "url": "/blog-icelandic-festival-gimli.html",
      "start": "2027-07-30",
      "end": "2027-08-02",
      "venue": "Gimli",
      "status": "typical"
    },
    {
      "title": "Folklorama",
      "url": "/blog-folklorama-2027.html",
      "start": "2027-08-01",
      "end": "2027-08-14",
      "venue": "Pavilions across Winnipeg",
      "status": "confirmed"
    },
    {
      "title": "StrEAT Feast food truck festival",
      "url": "/blog-winnipeg-summer-food-festivals.html",
      "start": "2027-08-12",
      "end": "2027-08-15",
      "venue": "The Forks",
      "status": "typical"
    },
    {
      "title": "Shrek The Musical at Rainbow Stage",
      "url": "/blog-rainbow-stage.html",
      "start": "2027-08-13",
      "end": "2027-09-02",
      "time": "2 p.m. and 7:30 p.m.",
      "venue": "Rainbow Stage, Kildonan Park",
      "status": "confirmed"
    },
    {
      "title": "Tacos and Tequila Festival",
      "url": "/blog-winnipeg-summer-food-festivals.html",
      "start": "2027-08-21",
      "end": "2027-08-21",
      "venue": "Blue Cross Park",
      "status": "typical"
    },
    {
      "title": "Winnipeg Beer Festival",
      "url": "/blog-winnipeg-summer-food-festivals.html",
      "start": "2027-08-21",
      "end": "2027-08-21",
      "venue": "St. Boniface",
      "status": "typical"
    },
    {
      "title": "Winnipeg Goldeyes final homestand vs Lincoln",
      "url": "/blog-winnipeg-goldeyes.html",
      "start": "2027-08-31",
      "end": "2027-09-05",
      "venue": "Blue Cross Park",
      "status": "confirmed"
    },
    {
      "title": "The Weekender on Graham Avenue",
      "url": "/blog-manyfest-winnipeg-the-weekender.html",
      "start": "2027-09-10",
      "end": "2027-09-12",
      "venue": "Graham Avenue, downtown",
      "status": "typical"
    },
    {
      "title": "Reel Pride Film Festival",
      "url": "/blog-reel-pride-film-festival-winnipeg.html",
      "start": "2027-09-15",
      "end": "2027-09-19",
      "venue": "Gas Station Arts Centre and Canadian Museum for Human Rights",
      "status": "typical"
    },
    {
      "title": "Culture Days",
      "url": "/blog-culture-days-winnipeg.html",
      "start": "2027-09-17",
      "end": "2027-10-03",
      "venue": "Venues across Winnipeg and Manitoba",
      "status": "typical"
    },
    {
      "title": "Nuit Blanche Winnipeg",
      "url": "/blog-nuit-blanche-winnipeg.html",
      "start": "2027-09-25",
      "end": "2027-09-25",
      "venue": "Downtown, Exchange District, The Forks and St. Boniface",
      "status": "confirmed"
    },
    {
      "title": "Scattered Seeds Craft Market, first weekend",
      "url": "/blog-winnipeg-holiday-markets.html",
      "start": "2027-10-15",
      "end": "2027-10-17",
      "status": "typical"
    },
    {
      "title": "Scattered Seeds Craft Market, second weekend",
      "url": "/blog-winnipeg-holiday-markets.html",
      "start": "2027-10-22",
      "end": "2027-10-24",
      "status": "typical"
    },
    {
      "title": "Crafted Show and Sale",
      "url": "/blog-winnipeg-holiday-markets.html",
      "start": "2027-11-05",
      "end": "2027-11-07",
      "venue": "Winnipeg Art Gallery",
      "status": "typical"
    },
    {
      "title": "Manito Ahbee Festival",
      "url": "/blog-manito-ahbee-festival.html",
      "start": "2027-11-05",
      "end": "2027-11-07",
      "venue": "Canada Life Centre",
      "status": "typical"
    },
    {
      "title": "Manitoba Hydro Santa Parade",
      "url": "/blog-santa-claus-parade-winnipeg.html",
      "start": "2027-11-13",
      "end": "2027-11-13",
      "venue": "Portage Avenue, downtown",
      "status": "confirmed"
    },
    {
      "title": "Third + Bird Christmas Market",
      "url": "/blog-winnipeg-holiday-markets.html",
      "start": "2027-11-19",
      "end": "2027-11-21",
      "status": "typical"
    },
    {
      "title": "Rise Above Handmade Holiday Market",
      "url": "/blog-winnipeg-holiday-markets.html",
      "start": "2027-11-22",
      "end": "2027-11-22",
      "status": "typical"
    },
    {
      "title": "Winnipeg Christmas Market",
      "url": "/blog-winnipeg-holiday-markets.html",
      "start": "2027-11-25",
      "end": "2027-11-28",
      "venue": "RBC Convention Centre",
      "status": "typical"
    }
  ];
