/* ==========================================================================
   CLUB ALPHA VOYAGE — CONTENT
   Tours, stays, destinations, guides and FAQs live here. Add, remove or
   edit entries and the website updates automatically.
   Photos are free-to-use images from Unsplash (unsplash.com/license).
   Replace any "img" value with your own photo id or a full image URL.
   ========================================================================== */

window.IMG = function (id, w) {
  if (/^(https?:)?\/\//.test(id) || id.indexOf("/") > -1) return id; // full URL or local file
  // Phones get smaller photos: faster pages and less mobile data
  if (window.innerWidth < 760) w = Math.min(w || 1200, 960);
  return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&q=78&w=" + (w || 1200);
};

window.DATA = {
  heroSlides: [
    { img: "1630386226447-af0a955c1009", caption: "Black Star Gate · Accra" },
    { img: "1562490654-131366a15276", caption: "Kakum canopy walkway · Central Region" },
    { img: "1589104602532-9cee07f8f62c", caption: "Palm-fringed coast · Western Region" },
    { img: "1787913585741-fc36987613b7", caption: "Golden hour on the water" }
  ],

  services: [
    { id: "tours", icon: "compass", title: "Tours in Ghana", text: "Guided day trips and multi-day journeys with local guides who know the history.", route: "#/tours" },
    { id: "stays", icon: "bed", title: "Hand-picked stays", text: "Beach resorts, boutique city hotels and eco-lodges we know personally.", route: "#/stays" },
    { id: "pickup", icon: "landing", title: "Airport pickup", text: "Walk out of arrivals to a driver holding your name. Accra, Kumasi and Tamale.", route: "#/airport-pickup" },
    { id: "car", icon: "car", title: "Car rental & transfers", text: "Saloons, SUVs and minibuses, with a professional driver or self-drive.", route: "#/car-rentals" },
    { id: "flights", icon: "plane", title: "Flights & holidays abroad", text: "Flights, hotels and holiday packages from Accra to the world.", route: "#/flights" },
    { id: "visa", icon: "passport", title: "Visa & travel documents", text: "Help with visa applications, study abroad, travel insurance and paperwork.", route: "#/visa" },
    { id: "groups", icon: "users", title: "Group & event travel", text: "Weddings, reunions, church and school trips, corporate retreats.", route: "#/groups" },
    { id: "events", icon: "calendar", title: "Festivals & events", text: "Time your trip for December in Accra, PANAFEST, Homowo and more.", route: "#/events" }
  ],

  tours: [
    {
      id: "cape-coast-elmina-kakum",
      title: "Cape Coast, Elmina & Kakum Day Trip",
      region: "Central Region", destination: "cape-coast",
      duration: "Full day · about 12 hours", days: 1, tags: ["History", "Nature"],
      img: "1562490654-131366a15276",
      summary: "Walk the canopy above the Kakum rainforest, then stand in the dungeons of Cape Coast and Elmina castles with a guide who tells their story with care.",
      highlights: ["Kakum canopy walkway, 30 m above the forest floor", "Guided tour of Cape Coast Castle and the Door of No Return", "Elmina Castle, the oldest European building in sub-Saharan Africa", "Lunch stop by the ocean"],
      itinerary: [["Early morning", "Pickup from your hotel in Accra"], ["Mid-morning", "Kakum National Park and canopy walkway"], ["Afternoon", "Lunch, then Cape Coast Castle guided tour"], ["Late afternoon", "Elmina Castle and fishing harbour"], ["Evening", "Return drive to Accra"]],
      includes: ["Air-conditioned private transport", "Professional driver and local guide", "Bottled water"],
      excludes: ["Entry fees (paid on site or added to your quote)", "Lunch and drinks", "Tips"]
    },
    {
      id: "accra-city-heritage",
      title: "Accra City & Heritage Tour",
      region: "Greater Accra", destination: "accra",
      duration: "Half day · about 5 hours", days: 0.5, tags: ["History", "Culture"],
      img: "1636865266989-58043bceaa71",
      summary: "The story of Ghana's independence in one morning: Kwame Nkrumah Memorial Park, Independence Square, Jamestown's lighthouse and the W.E.B. Du Bois Centre.",
      highlights: ["Kwame Nkrumah Memorial Park", "Independence Square and the Black Star Gate", "Jamestown lighthouse and fishing community", "Arts Centre for kente, beads and carvings"],
      itinerary: [["09:00", "Pickup from your hotel"], ["09:30", "Nkrumah Memorial Park"], ["11:00", "Independence Square and Black Star Gate"], ["12:00", "Jamestown walk"], ["13:30", "Arts Centre, then drop-off"]],
      includes: ["Private transport", "Local guide", "Bottled water"],
      excludes: ["Entry fees", "Meals", "Shopping"]
    },
    {
      id: "accra-street-food",
      title: "Accra Street Food & Markets Evening",
      region: "Greater Accra", destination: "accra",
      duration: "Evening · about 3–4 hours", days: 0.5, tags: ["Food", "Culture"],
      img: "1776153380872-108ba14dc63d",
      summary: "Kelewele, waakye, kenkey and fresh grilled tilapia: taste your way through Osu and the old city with a local food-lover as your host.",
      highlights: ["6+ tastings at trusted chop bars and stalls", "Osu Oxford Street after dark", "Learn the stories behind Ghana's classic dishes", "Vegetarian options on request"],
      itinerary: [["17:30", "Meet in Osu"], ["18:00", "Street-side tastings"], ["19:30", "Sit-down local dinner"], ["21:00", "Drop-off"]],
      includes: ["Food host", "All tastings listed", "Transport between stops"],
      excludes: ["Extra drinks", "Hotel pickup outside central Accra"]
    },
    {
      id: "volta-wli-afadjato",
      title: "Wli Falls, Afadjato & Tafi Atome",
      region: "Volta Region", destination: "volta",
      duration: "Full day · about 14 hours", days: 1, tags: ["Nature", "Hiking"],
      img: "1610571005499-7963c7544d54",
      summary: "Hike to West Africa's tallest waterfall, climb Ghana's highest peak and meet the sacred mona monkeys of Tafi Atome.",
      highlights: ["Wli Waterfalls lower falls hike", "Mount Afadjato summit views", "Tafi Atome monkey sanctuary", "Volta countryside drive"],
      itinerary: [["05:00", "Early departure from Accra"], ["09:30", "Tafi Atome monkey sanctuary"], ["11:30", "Afadjato climb"], ["14:00", "Wli Falls hike and swim"], ["17:00", "Return to Accra"]],
      includes: ["Private transport", "Driver-guide", "Bottled water"],
      excludes: ["Entry and community fees", "Meals"]
    },
    {
      id: "mole-safari",
      title: "Mole National Park Safari",
      region: "Savannah Region", destination: "north",
      duration: "3 days · 2 nights", days: 3, tags: ["Wildlife", "Nature"],
      img: "1543838215-403d7bf6e149",
      summary: "Walk with armed rangers among elephants at Ghana's largest wildlife park, then visit the Larabanga mosque, one of the oldest in West Africa.",
      highlights: ["Walking and jeep safaris with park rangers", "Elephants, antelope, warthogs and baboons", "Larabanga Mosque", "Sunset over the savannah"],
      itinerary: [["Day 1", "Fly or drive to Tamale, transfer to Mole"], ["Day 2", "Morning and afternoon safaris"], ["Day 3", "Larabanga, then return"]],
      includes: ["Transfers", "2 nights' lodge accommodation", "Ranger-led safaris"],
      excludes: ["Flights to Tamale", "Meals not listed in your quote", "Park fees"]
    },
    {
      id: "kumasi-ashanti",
      title: "Kumasi & Ashanti Culture",
      region: "Ashanti Region", destination: "kumasi",
      duration: "2 days · 1 night", days: 2, tags: ["Culture", "Crafts"],
      img: "1660675133902-acd1b057f75d",
      summary: "Enter the heart of the Ashanti kingdom: the Manhyia Palace, Kejetia market, and the craft villages where kente and adinkra are made by hand.",
      highlights: ["Manhyia Palace Museum", "Bonwire kente weaving village", "Ntonso adinkra printing", "Kejetia, one of West Africa's largest markets"],
      itinerary: [["Day 1", "Drive to Kumasi, Manhyia Palace, Kejetia market"], ["Day 2", "Bonwire and Ntonso craft villages, return"]],
      includes: ["Transport", "1 night hotel", "Local guide"],
      excludes: ["Entry fees", "Meals", "Craft purchases"]
    },
    {
      id: "western-coast-escape",
      title: "Busua & Western Coast Escape",
      region: "Western Region", destination: "western",
      duration: "3 days · 2 nights", days: 3, tags: ["Beach", "Relaxation"],
      img: "1624832040555-d9f92f7be672",
      summary: "Surf lessons in Busua, the forts of Dixcove and Axim, and long empty beaches lined with coconut palms.",
      highlights: ["Beginner surf lesson at Busua", "Fort Metal Cross, Dixcove", "Fort St. Anthony, Axim", "Fresh seafood by the sea"],
      itinerary: [["Day 1", "Drive west, check in by the beach"], ["Day 2", "Surf lesson, Dixcove fort, free afternoon"], ["Day 3", "Axim, then return to Accra"]],
      includes: ["Transport", "2 nights beach accommodation", "Surf lesson"],
      excludes: ["Meals", "Entry fees"]
    },
    {
      id: "roots-heritage",
      title: "Roots & Heritage Journey",
      region: "Central & Greater Accra", destination: "cape-coast",
      duration: "5 days · 4 nights", days: 5, tags: ["History", "Diaspora"],
      img: "1630386226447-af0a955c1009",
      summary: "A reflective journey for the diaspora: the castles, Assin Manso Slave River, a naming ceremony and time with traditional leaders.",
      highlights: ["Cape Coast and Elmina castles", "Assin Manso Slave River and Reverential Garden", "Optional traditional naming ceremony", "W.E.B. Du Bois Centre, Accra"],
      itinerary: [["Day 1", "Arrival and welcome dinner in Accra"], ["Day 2", "Accra heritage sites"], ["Day 3", "Assin Manso and Cape Coast"], ["Day 4", "Elmina and Kakum"], ["Day 5", "Free time and departure"]],
      includes: ["Airport pickup and drop-off", "4 nights accommodation", "Private transport and guide"],
      excludes: ["International flights", "Some meals", "Ceremony gifts and fees"]
    },
    {
      id: "ada-estuary",
      title: "Ada Foah Estuary & Island Day",
      region: "Greater Accra", destination: "accra",
      duration: "Full day · about 9 hours", days: 1, tags: ["Beach", "Nature"],
      img: "1787913585741-fc36987613b7",
      summary: "Where the Volta River meets the Atlantic: a boat ride through the estuary, island villages and a lazy afternoon on the sand.",
      highlights: ["Boat cruise on the Volta estuary", "Island village visit", "Beach time and swimming", "Sunset drive back"],
      itinerary: [["08:00", "Depart Accra"], ["10:00", "Boat cruise and island stop"], ["13:00", "Lunch by the water"], ["16:30", "Return to Accra"]],
      includes: ["Transport", "Boat cruise", "Guide"],
      excludes: ["Lunch", "Drinks"]
    }
  ],

  destinations: [
    { id: "accra", name: "Accra", tags: "Markets · Beaches · Nightlife", img: "1568025848823-86404cd04ad1",
      text: "Ghana's capital hums with energy: independence landmarks, Jamestown's old streets, Labadi beach, rooftop bars and the famous December social season." },
    { id: "cape-coast", name: "Cape Coast & Elmina", tags: "Castles · Beaches · Heritage", img: "1776153381006-043d50ab44eb",
      text: "Two UNESCO World Heritage castles, colourful fishing harbours and the rainforest canopy of Kakum, a short drive from the coast." },
    { id: "kumasi", name: "Kumasi", tags: "Culture · Crafts · Royal heritage", img: "1634074967416-dd24d702c93c",
      text: "The seat of the Ashanti kingdom, home to Manhyia Palace, the craft villages of kente and adinkra, and a market that never sleeps." },
    { id: "volta", name: "Volta Region", tags: "Waterfalls · Hiking · Mountains", img: "1774966291510-58d9653e91e8",
      text: "Green hills, Wli Falls, Mount Afadjato and the vast Lake Volta: Ghana's best region for nature lovers." },
    { id: "western", name: "Busua & the Western Coast", tags: "Surf · Beaches · Forts", img: "1589104602532-9cee07f8f62c",
      text: "Laid-back surf towns, coconut-lined beaches and centuries-old forts along Ghana's quietest coastline." },
    { id: "north", name: "Mole & the North", tags: "Safari · Savannah · Mosques", img: "1543838215-403d7bf6e149",
      text: "Elephants at Mole National Park, the mud-and-timber Larabanga mosque and the open savannah of Ghana's north." }
  ],

  stays: [
    { id: "beach-resort", title: "Beachfront resort", area: "Ada, Kokrobite & Western Coast", type: "Resort", img: "1549294413-26f195200c16", text: "Pools, palm trees and the Atlantic on your doorstep." },
    { id: "boutique-city", title: "Boutique city hotel", area: "Osu, Airport Residential & East Legon", type: "Hotel", img: "1520250497591-112f2f40a3f4", text: "Stylish, secure and close to Accra's restaurants and nightlife." },
    { id: "eco-lodge", title: "Eco-lodge by the water", area: "Volta Region & Akosombo", type: "Lodge", img: "1582719508461-905c673771fd", text: "Wake up to river views, birdsong and mountain air." },
    { id: "luxury-villa", title: "Private villa with pool", area: "Accra & the coast", type: "Villa", img: "1561501900-3701fa6a0864", text: "Space for families and groups, with staff on request." },
    { id: "heritage-guesthouse", title: "Coastal guesthouse", area: "Cape Coast & Elmina", type: "Guesthouse", img: "1610641818989-c2051b5e2cfd", text: "Comfortable, friendly and close to the castles." },
    { id: "serviced-apartment", title: "Serviced apartment", area: "Cantonments, Labone & Kumasi", type: "Apartment", img: "1623718649591-311775a30c43", text: "Ideal for longer stays and visiting family." }
  ],

  vehicles: [
    { id: "saloon", name: "Saloon car", seats: "Up to 3 passengers", bags: "3 bags", icon: "car" },
    { id: "suv", name: "SUV", seats: "Up to 5 passengers", bags: "6 bags", icon: "suv" },
    { id: "minibus", name: "Minibus / minivan", seats: "Up to 12 passengers", bags: "12 bags", icon: "bus" },
    { id: "coaster", name: "Coaster bus", seats: "Up to 30 passengers", bags: "Group luggage", icon: "bus" }
  ],

  airports: [
    { code: "ACC", name: "Kotoka International Airport", city: "Accra" },
    { code: "KMS", name: "Kumasi Airport", city: "Kumasi" },
    { code: "TML", name: "Tamale Airport", city: "Tamale" },
    { code: "TKD", name: "Takoradi Airport", city: "Takoradi" }
  ],

  outbound: [
    { id: "dubai", name: "Dubai", country: "United Arab Emirates", img: "1512453979798-5ea266f8880c", text: "Shopping, desert safaris and skyline dinners." },
    { id: "london", name: "London", country: "United Kingdom", img: "1513635269975-59663e0ac1ad", text: "Family visits, study and city breaks." },
    { id: "cape-town", name: "Cape Town", country: "South Africa", img: "1588455471455-4b28e9ab3cd5", text: "Table Mountain, winelands and ocean drives." },
    { id: "anywhere", name: "Anywhere you're dreaming of", country: "Tell us where", img: "1639616347414-b7904572cb49", text: "We'll find the routes, fares and hotels." }
  ],

  visaServices: [
    { icon: "passport", title: "Tourist & visit visas", text: "Checklists, form filling, appointment booking and document review for the UK, Schengen, US, Canada, UAE and more." },
    { icon: "grad", title: "Study abroad", text: "Admission guidance, student visa documents and pre-departure support." },
    { icon: "briefcase", title: "Business travel", text: "Invitation letters, business visas and itineraries for trade trips and conferences." },
    { icon: "shield", title: "Travel insurance", text: "Cover that meets embassy requirements, arranged with licensed insurers." },
    { icon: "doc", title: "Document support", text: "Hotel and flight reservations for applications, translations and certified copies." },
    { icon: "home", title: "Visiting Ghana?", text: "Guidance on Ghana visas, e-visas and visas on arrival for friends and family abroad." }
  ],

  groupTypes: [
    { icon: "rings", title: "Destination weddings", text: "Guest airport pickups, room blocks and coaches to the venue." },
    { icon: "users", title: "Family reunions & homecomings", text: "One plan for relatives flying in from different countries." },
    { icon: "church", title: "Church & school trips", text: "Safe, supervised travel and educational tours for groups of any size." },
    { icon: "briefcase", title: "Corporate retreats", text: "Venues, team activities and transport for staff and partners." },
    { icon: "flower", title: "Funerals & memorials", text: "Respectful logistics for families travelling home." },
    { icon: "music", title: "Festivals & concerts", text: "Tickets, transport and stays for December concerts, festivals and more." }
  ],

  events: [
    { month: "Jan", name: "Accra New Year & Detty December wrap-up", place: "Accra", text: "The festive season rolls into the new year with beach parties and concerts." },
    { month: "Mar", name: "Independence Day", place: "Nationwide", text: "6 March: parades and celebrations of Ghana's independence in 1957." },
    { month: "May", name: "Aboakyer Festival", place: "Winneba", text: "The famous deer-hunting festival of the Effutu people." },
    { month: "Jul–Aug", name: "PANAFEST & Emancipation Day", place: "Cape Coast & Assin Manso", text: "Heritage events, durbars and reflection around 1 August. PANAFEST runs in selected years." },
    { month: "Aug", name: "Homowo Festival", place: "Accra (Ga)", text: "The Ga harvest festival, 'hooting at hunger', with processions and kpokpoi." },
    { month: "Sep", name: "Odwira & Fetu Afahye", place: "Akropong & Cape Coast", text: "Colourful durbars of chiefs, drumming and dancing." },
    { month: "Nov", name: "Hogbetsotso Festival", place: "Anloga, Volta", text: "The Anlo Ewe celebrate their ancestors' escape from Notsie." },
    { month: "Dec", name: "December in Ghana", place: "Accra & beyond", text: "Peak season: concerts, weddings, family reunions and nonstop parties. Book months ahead." }
  ],

  guides: [
    { id: "arriving-accra", cat: "Before you fly", mins: 5, title: "Arriving at Kotoka International Airport: what to expect", img: "1527605158555-853f200063e9",
      intro: "From the plane to your hotel: documents, money, getting a SIM card and getting into the city.",
      body: [
        ["Documents", "Have your passport, visa (if you need one), yellow fever vaccination certificate and return ticket ready at immigration. Ghana requires proof of yellow fever vaccination for most arrivals, so pack your card in your hand luggage."],
        ["Money", "The currency is the Ghana cedi (GHS). You can change money at the airport or at forex bureaus in town, and ATMs are widely available. Mobile Money (MoMo) is everywhere, and many places take cards."],
        ["SIM cards", "MTN, Telecel and AirtelTigo sell SIM cards. You'll need your passport to register a SIM."],
        ["Getting to your hotel", "The easiest way is a pre-booked pickup: your driver's name and number are sent to you on WhatsApp before you land, and they meet you at arrivals holding a sign with your name."]
      ] },
    { id: "festivals-calendar", cat: "Festivals & events", mins: 7, title: "Ghana's festival and events calendar", img: "1634074967416-dd24d702c93c",
      intro: "When to catch Ghana's big festivals, from Aboakyer to Hogbetsotso and December in Accra.",
      body: [
        ["Plan around the calendar", "Many festivals follow traditional calendars, so dates can move from year to year. We confirm exact dates when we send your quote."],
        ["The big ones", "Independence Day (6 March), Aboakyer in Winneba (May), Emancipation Day and PANAFEST in Cape Coast (late July–August), Homowo in Accra (August), Fetu Afahye in Cape Coast (September) and Hogbetsotso in Anloga (November)."],
        ["December in Ghana", "Mid-December to early January is the busiest time of year. Hotels, cars and drivers book up months ahead, so plan early."]
      ] },
    { id: "best-beaches", cat: "Itineraries", mins: 6, title: "The best beaches in Ghana", img: "1624832040555-d9f92f7be672",
      intro: "From lively Labadi to the surf at Busua and the calm estuary at Ada Foah.",
      body: [
        ["Labadi & Kokrobite (Accra)", "Lively beaches close to the city, with music, horses and beach bars, especially at weekends."],
        ["Ada Foah", "Where the Volta River meets the sea: calm water, boat trips and island resorts."],
        ["Busua & Butre", "Ghana's surf capital, with beginner-friendly waves and a relaxed village feel."],
        ["Safety", "Atlantic currents can be strong. Swim where locals do, and ask your hotel about conditions."]
      ] },
    { id: "visa-tips", cat: "Visas & documents", mins: 6, title: "Applying for a visa from Ghana: 5 tips for a stronger application", img: "1581553673739-c4906b5d0de8",
      intro: "Common reasons applications are refused, and how to prepare a clear, complete file.",
      body: [
        ["Apply early", "Appointment slots can be booked out for weeks in busy seasons. Start at least 2–3 months before travel."],
        ["Show your ties to Ghana", "Employment letters, business registration, property or family ties help show that you plan to return."],
        ["Bank statements", "Provide consistent statements that match the trip you're planning. Sudden large deposits raise questions."],
        ["Be accurate", "Every detail on the form must match your documents. We review your file before you submit it."],
        ["No guarantees", "Only the embassy decides on a visa. Anyone who promises a guaranteed visa should be avoided."]
      ] }
  ],

  faqs: [
    ["Do I pay anything when I send a request?", "No. Sending a request is free. We check availability with our partners and send you a written, itemised quote. You only pay once you accept it."],
    ["How do I pay?", "Once you accept your quote we send payment details. You can pay by Mobile Money, bank transfer or card. International guests can pay in USD, GBP or EUR."],
    ["How do cancellations and refunds work?", "Every quote sets out its cancellation terms before you pay. Terms depend on the hotel, driver or tour, and on how close to the date you cancel."],
    ["What happens if my flight is delayed?", "Send us your flight number when you book a pickup. We track your flight, and your driver adjusts to your actual landing time."],
    ["Do I need a visa to visit Ghana?", "Most visitors need a visa, but citizens of ECOWAS and some other countries don't. Rules change, so check with the Ghana Immigration Service or your nearest Ghana embassy. We're happy to point you in the right direction."],
    ["Can you guarantee my visa will be approved?", "No one can. Only the embassy or consulate decides. We help you prepare a complete, accurate application, which gives you the best chance."],
    ["Can you plan a trip for a family or a large group?", "Yes. We send one quote covering pickups, rooms, transport and tours for everyone, whatever the size of the group."],
    ["Can you book flights for me?", "Yes. Tell us where and when, and we'll send fare options. We can add hotels, insurance and airport transfers too."]
  ],

  // Rough figures for the Trip Cost Estimator, in USD per person. Keep these in US dollars:
  // the estimator converts them into whichever currency the client picks (GHS, EUR, GBP…).
  // TODO: replace with your own typical rates. The estimator always tells visitors it is not a quote.
  estimator: {
    stayPerNight: { budget: 45, comfort: 110, luxury: 260 },
    transportPerDay: { none: 0, shared: 25, private: 90 },
    toursPerDay: { light: 20, moderate: 45, packed: 80 },
    foodPerDay: { budget: 15, comfort: 35, luxury: 70 },
    pickupPerTrip: 45
  }
};
