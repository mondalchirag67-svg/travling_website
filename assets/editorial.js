(() => {
  'use strict';

  const STORAGE_KEY = 'vistara_shortlist_v1';

  const PACKAGES = {
    'kashmir-unhurried': {
      tag: 'Home Favourite',
      tagTone: 'amber',
      title: 'Kashmir, Unhurried',
      image: 'assets/images/kashmir.jpg',
      alt: 'Wooden shikara boats on Dal Lake with snow-capped Himalayan peaks',
      duration: '7 Nights / 8 Days',
      season: 'April – June & Sept – Oct',
      style: 'Small Group (max 12) or Private',
      price: '₹42,500',
      originalPrice: '₹49,900',
      overview:
        'Skip the rush of one-night stops. Spend unhurried mornings on Dal Lake, stay in family-run walnut-wood houseboats, drive gently through Pahalgam apple orchards, and walk cedar trails around Sonamarg with a Kashmiri mountain guide.',
      highlights: [
        'Two nights in a cedar houseboat on the quiet Nigeen side of Dal Lake',
        'Guided dawn shikara ride through the floating vegetable market',
        'Day walks with a resident naturalist in Pahalgam and Aru Valley',
        'Home-cooked Wazwan lunch with a host family outside Srinagar'
      ],
      excluded: [
        'Domestic flights to and from Srinagar (SXR)',
        'Personal shopping, pony rides, or Gondola tickets',
        'Travel insurance and meals not listed'
      ],
      link: 'contact.html?package=Kashmir%2C%20Unhurried#inquiry'
    },
    'slow-kerala': {
      tag: '-13% Early',
      tagTone: 'coral',
      title: 'Slow Kerala',
      image: 'assets/images/kerala-specialist.jpg',
      alt: 'Wooden houseboat drifting along palm-lined Kerala backwaters',
      duration: '6 Nights / 7 Days',
      season: 'October – March',
      style: 'Private Departure',
      price: '₹29,900',
      originalPrice: '₹34,500',
      overview:
        'From Fort Kochi’s old spice lanes to a private wooden kettuvallam along quiet Vembanad canals, this route trades busy highways for water, coconut shade, and small heritage homes.',
      highlights: [
        'Evening heritage walk in Fort Kochi with a local historian',
        'Private overnight traditional houseboat with fresh onboard meals',
        'Two nights at a family-run spice plantation bungalow in Thekkady',
        'Dedicated chauffeur in an AC Innova across the entire route'
      ],
      excluded: [
        'Flights or trains to Kochi (COK)',
        'Ayurveda treatments booked directly on-site',
        'Alcoholic beverages and personal expenses'
      ],
      link: 'contact.html?package=Slow%20Kerala#inquiry'
    },
    'rajasthan-after-dark': {
      tag: 'Popular',
      tagTone: 'emerald',
      title: 'Rajasthan After Dark',
      image: 'assets/images/jaipur-specialist.jpg',
      alt: 'Hawa Mahal sandstone facade in Jaipur during golden light',
      duration: '8 Nights / 9 Days',
      season: 'October – March',
      style: 'Private Journey',
      price: '₹36,750',
      originalPrice: '₹42,000',
      overview:
        'See Jaipur, Jodhpur, and Udaipur after the day-tour coaches clear out. Restored family havelis, rooftop folk evenings, stepwell walks at dusk, and morning chai with block printers.',
      highlights: [
        'Handpicked heritage havelis in all three historic cities',
        'Evening stepwell and bazaar food walk with a Jaipur resident',
        'Late-afternoon boat ride on Lake Pichola overlooking the ghats',
        'Private studio visit with traditional Dabu textile artisans'
      ],
      excluded: [
        'Flights or rail tickets into Jaipur / out of Udaipur',
        'Camera fees at state monuments',
        'Lunches and optional hot-air balloon flights'
      ],
      link: 'contact.html?package=Rajasthan%20After%20Dark#inquiry'
    },
    'himachal-mountain-pace': {
      tag: 'Small Group',
      tagTone: 'pine',
      title: 'Himachal Mountain Pace',
      image: 'assets/images/service-smallgroup.jpg',
      alt: 'Small group of travellers walking a stone Himalayan village trail',
      duration: '6 Nights / 7 Days',
      season: 'March – June & Sept – Nov',
      style: 'Small Group (max 12)',
      price: '₹31,500',
      originalPrice: '₹36,000',
      overview:
        'Leave the highway traffic behind for pine villages in Tirthan Valley and Jibhi. Built around short ridge walks, trout-stream homestays, cedar temples, and evenings beside a wood stove.',
      highlights: [
        'Scenic narrow-gauge hill train stretch from Kalka to Shimla',
        'Three nights in riverside wooden cottages in Tirthan Valley',
        'Guided village trail walks with Great Himalayan Park trackers',
        'Shared campfire dinners featuring Himachali Dham recipes'
      ],
      excluded: [
        'Transport to Chandigarh / Kalka starting point',
        'Personal trekking gear and jackets',
        'Optional angling permits'
      ],
      link: 'contact.html?package=Himachal%20Mountain%20Pace#inquiry'
    },
    'nilgiri-tea-escape': {
      tag: 'Easy-Paced',
      tagTone: 'emerald',
      title: 'Nilgiri Tea Escape',
      image: 'assets/images/nilgiri-tea.jpg',
      alt: 'Rolling terraced tea plantations in the Nilgiri Hills under morning mist',
      duration: '5 Nights / 6 Days',
      season: 'October – May',
      style: 'Private Journey',
      price: '₹24,900',
      originalPrice: '₹28,500',
      overview:
        'An airy, restorative week in misty tea country—estate bungalows from the 1920s, early morning walks with tea pluckers, small-batch factory tastings, and crisp hill air.',
      highlights: [
        'Three nights in a working tea-estate planter’s bungalow',
        'Morning walk through terraced tea gardens with an estate manager',
        'Nilgiri Mountain Railway heritage ride through forest viaducts',
        'Unrushed picnic lunch overlooking the Western Ghats'
      ],
      excluded: [
        'Flights to Coimbatore or Kochi',
        'Evening drinks and laundry at estate stays',
        'Optional wildlife safari tickets'
      ],
      link: 'contact.html?package=Nilgiri%20Tea%20Escape#inquiry'
    },
    'ladakh-high-passes': {
      tag: 'High Altitude',
      tagTone: 'coral',
      title: 'Ladakh High Passes',
      image: 'assets/images/ladakh.jpg',
      alt: 'Travellers hiking a high snowy Himalayan mountain ridge in Ladakh',
      duration: '7 Nights / 8 Days',
      season: 'May – September',
      style: 'Small Group (max 10)',
      price: '₹46,800',
      originalPrice: '₹54,000',
      overview:
        'Acclimatisation comes first on our Ladakh loop. Two calm days in Leh before crossing into Nubra Valley and remote Pangong shores, backed by oxygen-equipped support vehicles and Ladakhi hosts.',
      highlights: [
        'Thoughtful two-day acclimatisation schedule in Old Leh',
        'Inner-line permits and high-altitude safety kit arranged ahead',
        'Visits to Thiksey and Diskit monasteries during morning chants',
        'Two nights in warm family-run guesthouses in Nubra Valley'
      ],
      excluded: [
        'Flights to and from Leh (IXL)',
        'High-altitude travel insurance (mandatory)',
        'Personal gear and monastery donations'
      ],
      link: 'contact.html?package=Ladakh%20High%20Passes#inquiry'
    },
    'sikkim-stargazing': {
      tag: 'New Route',
      tagTone: 'pine',
      title: 'Sikkim Monasteries & Skies',
      image: 'assets/images/sikkim.jpg',
      alt: 'Milky Way night sky glowing over snow-capped Himalayan peaks in Sikkim',
      duration: '6 Nights / 7 Days',
      season: 'October – May',
      style: 'Private or Small Group',
      price: '₹34,200',
      originalPrice: '₹39,500',
      overview:
        'A calm Eastern Himalayan loop pairing old hilltop monasteries around Gangtok with crisp valley nights in Lachung, protected-area permits handled ahead, and warm family homestays.',
      highlights: [
        'All Sikkim restricted-area and North Sikkim permits arranged ahead',
        'Early morning visits to Rumtek and Enchey monasteries',
        'Two unhurried nights in mountain-view homestays near Lachung',
        'Clear-sky evening walks and local Lepcha home-cooked dinners'
      ],
      excluded: [
        'Flights or rail to Bagdogra (IXB) / New Jalpaiguri (NJP)',
        'Personal warm clothing and travel insurance',
        'Lunches and optional monastery donations'
      ],
      link: 'contact.html?package=Sikkim%20Monasteries%20%26%20Skies#inquiry'
    },
    'golden-triangle-unhurried': {
      tag: 'Classic Loop',
      tagTone: 'amber',
      title: 'Golden Triangle, Unhurried',
      image: 'assets/images/heritage-india.jpg',
      alt: 'Taj Mahal reflected in morning light across its garden pool in Agra',
      duration: '6 Nights / 7 Days',
      season: 'October – March',
      style: 'Private Departure',
      price: '₹27,500',
      originalPrice: '₹32,000',
      overview:
        'India’s classic Delhi–Agra–Jaipur triangle, slowed down properly. Sunrise at the Taj Mahal before the midday heat, quiet courtyard stays away from busy highways, and real neighborhood food walks.',
      highlights: [
        'First-entry sunrise visit to the Taj Mahal with a local historian',
        'Old Delhi morning heritage walk and spice market chai stop',
        'Two nights each in characterful boutique stays across Agra and Jaipur',
        'Dedicated AC car and experienced chauffeur throughout the loop'
      ],
      excluded: [
        'Domestic or international flights into Delhi (DEL)',
        'Monument entry tickets and camera fees',
        'Meals not specified in the itinerary'
      ],
      link: 'contact.html?package=Golden%20Triangle%2C%20Unhurried#inquiry'
    },
    'udaipur-mewar-lakes': {
      tag: 'Lakeside',
      tagTone: 'amber',
      title: 'Udaipur & Mewar Lakes',
      image: 'assets/images/hero-rajasthan-sunset.jpg',
      alt: 'Warm sunset view from a sandstone terrace overlooking Lake Pichola and Udaipur palace',
      duration: '5 Nights / 6 Days',
      season: 'October – March',
      style: 'Private Journey',
      price: '₹33,800',
      originalPrice: '₹38,500',
      overview:
        'Trade tight fort checklists for lake breezes and slow courtyard mornings. Stay beside Lake Pichola, take an unhurried drive out to Kumbhalgarh’s hill ramparts, and dine on quiet sandstone terraces at dusk.',
      highlights: [
        'Three nights in a restored lakefront haveli suite in Old Udaipur',
        'Private wooden boat crossing at late afternoon golden hour',
        'Day excursion to Kumbhalgarh Fort and Ranakpur marble temples',
        'Miniature painting studio visit with a fourth-generation artist'
      ],
      excluded: [
        'Flights to Udaipur (UDR)',
        'Personal drinks, shopping, and camera fees',
        'Lunches not mentioned in the itinerary'
      ],
      link: 'contact.html?package=Udaipur%20%26%20Mewar%20Lakes#inquiry'
    },
    'darjeeling-heritage-rail': {
      tag: 'Scenic Rail',
      tagTone: 'pine',
      title: 'Darjeeling & Heritage Rail',
      image: 'assets/images/service-rail.jpg',
      alt: 'Blue narrow-gauge heritage mountain train crossing a stone viaduct through misty tea hills',
      duration: '5 Nights / 6 Days',
      season: 'October – December & March – May',
      style: 'Small Group (max 12)',
      price: '₹26,400',
      originalPrice: '₹30,500',
      overview:
        'A nostalgic Eastern Himalayan escape built around cool morning mist, single-estate first-flush tea tastings, and the historic narrow-gauge Darjeeling Himalayan Railway winding through hillside towns.',
      highlights: [
        'Reserved window seats on the heritage Darjeeling mountain train',
        'Two nights in a working tea-estate bungalow above the valley',
        'Sunrise viewpoint morning with fresh local tea and bakery stops',
        'Guided walk through Tibetan monasteries and old hill markets'
      ],
      excluded: [
        'Flights or rail to Bagdogra (IXB) / New Jalpaiguri (NJP)',
        'Personal warm layers and gratuities',
        'Meals not listed on the route sheet'
      ],
      link: 'contact.html?package=Darjeeling%20%26%20Heritage%20Rail#inquiry'
    },
    'shekhawati-havelis': {
      tag: 'Hidden Gem',
      tagTone: 'emerald',
      title: 'Shekhawati Painted Havelis',
      image: 'assets/images/service-haveli.jpg',
      alt: 'Restored sandstone heritage haveli courtyard in Shekhawati catching morning sunlight',
      duration: '4 Nights / 5 Days',
      season: 'October – March',
      style: 'Private Departure',
      price: '₹22,900',
      originalPrice: '₹26,800',
      overview:
        'Step off the main tourist loop into Mandawa and Nawalgarh—quiet merchant towns known as India’s open-air fresco gallery, with empty sandstone courtyards, caretakers’ stories, and uncrowded twilight bazaars.',
      highlights: [
        'Boutique stays inside restored 19th-century painted havelis',
        'Private architectural walk exploring hidden frescoed courtyards',
        'Tea and conversation with local conservationists and artisans',
        'Easy road transfers from Jaipur or Delhi with private chauffeur'
      ],
      excluded: [
        'Airfare or trains into Jaipur / Delhi',
        'Haveli caretaker camera tips where requested',
        'Personal lunches and snacks'
      ],
      link: 'contact.html?package=Shekhawati%20Painted%20Havelis#inquiry'
    },
    'spiti-kinnaur-valleys': {
      tag: '-12% Seasonal',
      tagTone: 'coral',
      title: 'Spiti & Kinnaur Valleys',
      image: 'assets/images/himalaya-specialist.jpg',
      alt: 'Layered misty Himalayan mountain valleys glowing softly at sunrise',
      duration: '8 Nights / 9 Days',
      season: 'May – September',
      style: 'Small Group (max 10)',
      price: '₹39,900',
      originalPrice: '₹45,500',
      overview:
        'Follow the Sutlej River up through apple orchards in Kinnaur into the quiet stone monasteries and crisp high-altitude desert villages of Spiti—paced carefully for real acclimatisation and unhurried valley views.',
      highlights: [
        'Gradual ascent via Sangla and Kalpa before entering Spiti Valley',
        'All inner-line permits and sturdy regional 4×4/SUV transport',
        'Visits to Tabo, Dhankar, and Key monasteries with local guides',
        'Warm family-run homestays serving homemade momos and thukpa'
      ],
      excluded: [
        'Transport to and from Shimla / Chandigarh',
        'Mandatory mountain travel insurance',
        'Personal trekking gear and cold-weather rentals'
      ],
      link: 'contact.html?package=Spiti%20%26%20Kinnaur%20Valleys#inquiry'
    }
  };

  const CORE_SERVICES = {
    'tailor-made': {
      tag: 'Core Service',
      title: 'Tailor-Made Routes',
      image: 'assets/images/hero-about-studio.jpg',
      alt: 'Sunlit Vistara Trails travel planning desk with maps and notebooks',
      duration: 'Flexible Duration',
      season: 'Year-round planning',
      style: 'Dedicated 1-on-1 Planner',
      price: 'Free first draft',
      originalPrice: '',
      overview:
        'Start with a twenty-minute call or email telling us your dates, pace, and interests. One Kolkata planner drafts your full route—complete with realistic drive times, handpicked stays, and an itemized rupee quote.',
      highlights: [
        'First directional route shared within 2–3 working days',
        'Unlimited thoughtful edits until the pacing feels right',
        'Clear day-by-day driving times—no exhausting 8-hour hops',
        'Itemized INR pricing before you confirm a single booking'
      ],
      excluded: [
        'No obligation on the initial planning call',
        'Transparent specialist fee disclosed upfront for 3+ week expeditions'
      ],
      link: 'contact.html?service=Tailor-Made%20Route#inquiry'
    },
    'stays': {
      tag: 'Core Service',
      title: 'Havelis & Eco Lodges',
      image: 'assets/images/service-haveli.jpg',
      alt: 'Restored heritage haveli courtyard in Rajasthan catching warm morning sun',
      duration: 'Per-Night or Bundled',
      season: 'Across 18 Indian states',
      style: 'Direct Partner Rates',
      price: 'Direct INR rates',
      originalPrice: '',
      overview:
        'We inspect every property ourselves—prioritising restored family havelis, tea-estate bungalows, village homestays, and small wilderness lodges over anonymous concrete hotels.',
      highlights: [
        'Direct agreements with 90+ independent Indian stays',
        'Quiet rooms away from main-road traffic requested upfront',
        'Dietary preferences and early breakfasts coordinated ahead',
        'Honest trade-off notes—we tell you if a road is bumpy'
      ],
      excluded: [
        'Peak-date deposits follow each independent property’s policy'
      ],
      link: 'contact.html?service=Characterful%20Stays#inquiry'
    },
    'transfers': {
      tag: 'Core Service',
      title: 'Chauffeurs & Hill Rail',
      image: 'assets/images/service-rail.jpg',
      alt: 'Scenic narrow-gauge Indian mountain train curving across misty hills',
      duration: 'Point-to-Point or Full Trip',
      season: 'All seasons',
      style: 'Private AC Vehicles & Rail',
      price: 'Fuel & tolls included',
      originalPrice: '',
      overview:
        'Comfortable vehicles driven by experienced regional chauffeurs who know mountain curves, clean roadside chai stops, and safe daylight schedules—plus heritage rail reservations handled without queue headaches.',
      highlights: [
        'Vetted English- and Hindi-speaking drivers with hill experience',
        'Kalka–Shimla, Darjeeling, and Nilgiri mountain rail bookings',
        'Fixed all-inclusive road pricing (fuel, tolls, parking & driver stay)',
        'Flight and train delay tracking by our Kolkata desk'
      ],
      excluded: [
        'Airfare billed separately at actual airline cost if requested'
      ],
      link: 'contact.html?service=Scenic%20Transfers#inquiry'
    },
    'guides': {
      tag: 'Core Service',
      title: 'Naturalists & Guides',
      image: 'assets/images/service-guide.jpg',
      alt: 'Local Indian heritage guide walking travellers through carved sandstone arches',
      duration: 'Half-Day to Multi-Day',
      season: 'Available in 18 states',
      style: 'Resident Specialists',
      price: 'Paid fairly & directly',
      originalPrice: '',
      overview:
        'The difference between looking at a fort and understanding who lived there comes down to the person walking beside you. We pair you with local historians, birders, textile experts, and mountain guides.',
      highlights: [
        'Licensed resident guides who grew up in the region',
        'Early-morning monument entries to skip midday heat & crowds',
        'Artisan studio visits, spice farm walks, and village kitchens',
        'Zero forced commission shopping stops—ever'
      ],
      excluded: [
        'Monument entry tickets where payable directly by visitors'
      ],
      link: 'contact.html?service=Local%20Specialists#inquiry'
    },
    'small-groups': {
      tag: 'Core Service',
      title: 'Max 12 Travellers',
      image: 'assets/images/service-smallgroup.jpg',
      alt: 'Small group of hikers walking together along a stone mountain trail',
      duration: '6 to 10 Nights',
      season: 'Scheduled seasonal dates',
      style: 'Solo-Friendly Departures',
      price: 'From ₹31,500',
      originalPrice: '',
      overview:
        'Travel with a small handful of curious people—never a 40-seat coach. Ideal for solo travellers or pairs who enjoy shared meals and deeper local access without single-supplement penalties.',
      highlights: [
        'Hard cap of 12 travellers (10 on high-altitude Ladakh routes)',
        'Same-gender room-share option available for solo travellers',
        'Led by one of Vistara’s full-time trip hosts',
        'Balanced mornings together with relaxed free afternoons'
      ],
      excluded: [
        'Domestic flights to the meeting city'
      ],
      link: 'contact.html?service=Small%20Group%20Departure#inquiry'
    },
    'support': {
      tag: 'Included With Every Trip',
      title: '24/7 Local Desk',
      image: 'assets/images/sikkim.jpg',
      alt: 'Clear starry night sky glowing above snow-capped Himalayan peaks in Sikkim',
      duration: 'Departure to Return',
      season: 'Round-the-clock phone & WhatsApp',
      style: 'Real Kolkata Coordinators',
      price: 'Always included',
      originalPrice: '',
      overview:
        'Mountains shift weather and airlines change schedules. Our 24/7 support line connects directly to the Vistara coordinator holding your folder—never a call centre or automated chatbot.',
      highlights: [
        'Direct WhatsApp line to your planner and regional desk',
        'Immediate rerouting support for fog, landslides, or flight delays',
        'Printed & offline-ready itinerary pack sent before departure',
        'Trusted medical clinic contacts mapped across every stop'
      ],
      excluded: [
        'Third-party airline cancellation differences or emergency evacuation cover'
      ],
      link: 'contact.html#assistance'
    },
    'permits': {
      tag: 'Specialist Service',
      title: 'Visa & Inner-Line Permits',
      image: 'assets/images/ladakh.jpg',
      alt: 'High mountain pass trail in Ladakh requiring inner-line permits',
      duration: '3 to 10 Working Days',
      season: 'Year-round processing',
      style: 'Document Preparation & Filing',
      price: 'From ₹1,500',
      originalPrice: '',
      overview:
        'Skip confusing government portals and last-minute office queues. We prepare and coordinate Inner-Line and Protected Area Permits across restricted Himalayan and Northeast valleys, plus e-visa guidance for visiting friends.',
      highlights: [
        'Ladakh (Nubra, Pangong, Hanle), Sikkim, Spiti, and Arunachal permits',
        'Pre-verified document checklist shared before you travel',
        'Printed permit copies waiting with your driver on arrival',
        'Practical e-visa and arrival-card walkthrough for international guests'
      ],
      excluded: [
        'Official government/environment fee paid at actual receipt value',
        'Embassy consular visa stamps where in-person biometrics apply'
      ],
      link: 'contact.html?service=Visa%20%26%20Inner-Line%20Permits#inquiry'
    },
    'culinary': {
      tag: 'Specialist Service',
      title: 'Culinary Walks & Home Kitchens',
      image: 'assets/images/kerala-specialist.jpg',
      alt: 'Palm-lined Kerala canals where spice-market and home-kitchen walks are hosted',
      duration: '3 to 5 Hours',
      season: 'Available in 12 cities',
      style: 'Private Host-Led Experience',
      price: 'From ₹2,800',
      originalPrice: '',
      overview:
        'Taste India beyond hotel buffets. Walk morning spice lanes with chefs, sample generations-old street stalls vetted for hygiene, and sit down for relaxed family-style meals inside local homes.',
      highlights: [
        'Private walks in Old Delhi, Jaipur, Lucknow, Amritsar, and Fort Kochi',
        'Regional home-cooked lunches (Wazwan, Sadya, Rajasthani thali)',
        'Vegetarian, vegan, Jain, and gluten-free adaptations arranged upfront',
        'Recipe notes card emailed after your trip'
      ],
      excluded: [
        'Alcoholic pairings and hotel transfers outside city center'
      ],
      link: 'contact.html?service=Culinary%20Walks%20%26%20Home%20Kitchens#inquiry'
    },
    'wildlife': {
      tag: 'Specialist Service',
      title: 'Wildlife & Park Safaris',
      image: 'assets/images/himalaya-specialist.jpg',
      alt: 'Misty forested mountain ridges evoking Indian wildlife reserves at dawn',
      duration: '2 to 5 Nights',
      season: 'October – June',
      style: 'Private Jeep & Naturalist',
      price: 'From ₹18,500',
      originalPrice: '',
      overview:
        'Indian national park permits open months in advance and vanish quickly. We lock in preferred core-zone safari slots, pair you with seasoned field naturalists, and book quiet eco-lodges near the gates.',
      highlights: [
        'Ranthambore, Jim Corbett, Kanha, Bandhavgarh, Pench, and Kaziranga',
        'Private open-top Gypsy drives timed for first morning light',
        'Small eco-conscious lodges run by conservation-minded hosts',
        'Birding add-ons and binocular rental available on request'
      ],
      excluded: [
        'Monsoon park closures (July–September for most tiger reserves)',
        'Professional telephoto lens camera fees'
      ],
      link: 'contact.html?service=Wildlife%20%26%20Park%20Safaris#inquiry'
    },
    'honeymoon': {
      tag: 'Specialist Service',
      title: 'Honeymoons & Milestones',
      image: 'assets/images/hero-rajasthan-sunset.jpg',
      alt: 'Romantic sunset view from a sandstone terrace overlooking Lake Pichola in Udaipur',
      duration: '6 to 12 Nights',
      season: 'Year-round custom dates',
      style: 'Private Boutique Escape',
      price: 'From ₹52,000',
      originalPrice: '',
      overview:
        'Designed for couples who want character and calm rather than swan towels and crowded resorts. Think lakeside courtyard suites, slow mornings, private boats at dusk, and understated personal touches.',
      highlights: [
        'Handpicked heritage suites, houseboats, and mountain hideaways',
        'One private candlelit dinner or sunset boat evening included',
        'Relaxed late starts with zero back-to-back sightseeing marathons',
        'Optional surprise notes, local flowers, or film-photo walk'
      ],
      excluded: [
        'International/domestic flights and spa treatments not pre-booked'
      ],
      link: 'contact.html?service=Honeymoons%20%26%20Milestones#inquiry'
    },
    'family': {
      tag: 'Specialist Service',
      title: 'Family & Multi-Generation',
      image: 'assets/images/service-haveli.jpg',
      alt: 'Spacious restored Rajasthan heritage haveli courtyard suitable for families',
      duration: '5 to 14 Nights',
      season: 'School holidays & winter breaks',
      style: 'Flexible Private Pace',
      price: 'From ₹28,000',
      originalPrice: '',
      overview:
        'Keeping grandparents, parents, and children equally happy takes thoughtful logistics. We pick ground-floor or accessible heritage rooms, cap driving legs sensibly, and blend iconic sights with hands-on fun.',
      highlights: [
        'Interconnected rooms and spacious heritage courtyards',
        'Larger comfortable vehicles (Innova Crysta or Tempo Traveller)',
        'Pottery, block-printing, and gentle nature walks kids actually love',
        'Midday rest breaks and vetted hospital contacts mapped along the route'
      ],
      excluded: [
        'Private babysitting or specialized medical equipment rental'
      ],
      link: 'contact.html?service=Family%20%26%20Multi-Generation%20Trip#inquiry'
    },
    'photography': {
      tag: 'Specialist Service',
      title: 'Photography & Craft Trails',
      image: 'assets/images/jaipur-specialist.jpg',
      alt: 'Colorful Hawa Mahal street scene in Jaipur during crisp daylight',
      duration: '5 to 10 Nights',
      season: 'October – March',
      style: 'Small Group or 1-on-1 Mentor',
      price: 'From ₹34,000',
      originalPrice: '',
      overview:
        'Built around light, texture, and genuine human access. Arrive at stepwells and river ghats at dawn, visit working weavers and block-printers with respectful introductions, and leave plenty of time to linger.',
      highlights: [
        'Early-morning access schedules synced cleanly to golden hour',
        'Respectful studio introductions in Jaipur, Sanganer, Kutch, and Varanasi',
        'Optional accompaniment by a published Indian documentary photographer',
        'Unrushed stops—never hurried off a terrace just as the light turns'
      ],
      excluded: [
        'Camera bodies, drones, and commercial filming permissions'
      ],
      link: 'contact.html?service=Photography%20%26%20Craft%20Trails#inquiry'
    }
  };

  /* -------------------------------------------------------
     Helpers
     ------------------------------------------------------- */
  const toastEl = document.getElementById('ed-toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2600);
  }

  function loadShortlist() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveShortlist(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      // Ignore storage quota errors
    }
  }

  /* -------------------------------------------------------
     Sticky Header Shadow + Mobile Drawer
     ------------------------------------------------------- */
  const header = document.querySelector('.ed-header');
  if (header) {
    let progressBar = header.querySelector('.ed-scroll-progress');
    if (!progressBar) {
      progressBar = document.createElement('div');
      progressBar.className = 'ed-scroll-progress';
      progressBar.setAttribute('aria-hidden', 'true');
      header.appendChild(progressBar);
    }
    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progressBar.style.width = max > 0 ? `${Math.min(100, (window.scrollY / max) * 100)}%` : '0%';
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* Subtle Creative Scroll Reveal across Services & About */
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const revealTargets = document.querySelectorAll(
      '.bento-card, .specialist-card, .milestone-card, .team-card, .process-card, .note-card, .promise-card, .ed-faq-item, .newsletter-bar'
    );
    if (revealTargets.length) {
      revealTargets.forEach((el, idx) => {
        el.classList.add('ed-reveal');
        el.style.transitionDelay = `${Math.min((idx % 4) * 65, 195)}ms`;
      });
      const io = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.06, rootMargin: '0px 0px -24px 0px' });
      revealTargets.forEach((el) => io.observe(el));
    }
  }

  const menuBtn = document.querySelector('.ed-menu-btn');
  const drawer = document.querySelector('.ed-mobile-drawer');
  if (menuBtn && drawer) {
    const closeDrawer = () => {
      drawer.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    };
    menuBtn.addEventListener('click', () => {
      const willOpen = !drawer.classList.contains('open');
      drawer.classList.toggle('open', willOpen);
      menuBtn.setAttribute('aria-expanded', String(willOpen));
    });
    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('open')) {
        closeDrawer();
      }
    });
  }

  /* -------------------------------------------------------
     Wishlist / Shortlist Heart Toggles
     ------------------------------------------------------- */
  let shortlist = loadShortlist();

  function syncWishButtons() {
    document.querySelectorAll('.wish-btn[data-wish-id]').forEach((btn) => {
      const id = btn.dataset.wishId;
      const saved = shortlist.includes(id);
      btn.classList.toggle('is-saved', saved);
      btn.setAttribute('aria-pressed', String(saved));
      btn.setAttribute('aria-label', saved ? 'Remove from shortlist' : 'Save to shortlist');
    });
  }

  function toggleWish(id, label) {
    if (!id) return;
    if (shortlist.includes(id)) {
      shortlist = shortlist.filter((item) => item !== id);
      showToast(`Removed "${label}" from shortlist`);
    } else {
      shortlist.push(id);
      showToast(`Saved "${label}" to shortlist`);
    }
    saveShortlist(shortlist);
    syncWishButtons();
  }

  document.querySelectorAll('.wish-btn[data-wish-id]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.dataset.wishId;
      const title = btn.dataset.wishTitle || (PACKAGES[id] && PACKAGES[id].title) || 'package';
      toggleWish(id, title);
    });
  });

  syncWishButtons();

  /* -------------------------------------------------------
     Package Carousel Arrows
     ------------------------------------------------------- */
  const track = document.getElementById('packages-track');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');

  const arrowsWrap = document.querySelector('.carousel-arrows');

  function updateCarouselArrows() {
    if (!track || !prevBtn || !nextBtn) return;
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth - 4);
    if (arrowsWrap) {
      arrowsWrap.hidden = maxScroll <= 4;
    }
    prevBtn.disabled = track.scrollLeft <= 4;
    nextBtn.disabled = track.scrollLeft >= maxScroll;
  }

  if (track && prevBtn && nextBtn) {
    const getStep = () => {
      const visibleCard = Array.from(track.querySelectorAll('.deal-card')).find((el) => !el.hidden);
      return visibleCard ? visibleCard.getBoundingClientRect().width + 18 : 300;
    };

    prevBtn.addEventListener('click', () => {
      track.scrollBy({ left: -getStep(), behavior: 'smooth' });
    });

    nextBtn.addEventListener('click', () => {
      track.scrollBy({ left: getStep(), behavior: 'smooth' });
    });

    track.addEventListener('scroll', updateCarouselArrows, { passive: true });
    window.addEventListener('resize', updateCarouselArrows, { passive: true });
    updateCarouselArrows();
  }

  /* -------------------------------------------------------
     Service Finder & Category Chip Filtering (Services Page)
     ------------------------------------------------------- */
  const finderForm = document.getElementById('service-finder');
  const regionSelect = document.getElementById('filter-region');
  const typeSelect = document.getElementById('filter-type');
  const seasonSelect = document.getElementById('filter-season');
  const travellersSelect = document.getElementById('filter-travellers');
  const chips = document.querySelectorAll('.filter-chip[data-chip]');
  const cards = Array.from(document.querySelectorAll('.deal-card'));
  const statusWrap = document.getElementById('filter-status');
  const statusText = document.getElementById('filter-status-text');
  const resetBtn = document.getElementById('filter-reset');
  const emptyResetBtn = document.getElementById('empty-reset');
  const emptyState = document.getElementById('packages-empty');

  let activeChip = 'all';

  const TRAVELLER_LABELS = {
    '2': '2 Travellers',
    solo: 'Solo Traveller',
    family: 'Family (3–6)',
    group: 'Small Group (7–12)'
  };

  function applyFilters({ scrollToResults = false } = {}) {
    if (!cards.length) return;
    const region = regionSelect ? regionSelect.value || 'all' : 'all';
    const serviceType = typeSelect ? typeSelect.value || 'all' : 'all';
    const season = seasonSelect ? seasonSelect.value || 'flexible' : 'flexible';
    const travellers = travellersSelect ? travellersSelect.value || '2' : '2';
    const isFiltered =
      region !== 'all' ||
      serviceType !== 'all' ||
      (season !== 'all' && season !== 'flexible') ||
      travellers !== '2' ||
      activeChip !== 'all';

    let visibleCount = 0;

    cards.forEach((card) => {
      const cardRegion = card.dataset.region || '';
      const cardTypes = (card.dataset.types || '').split(',');
      const cardSeasons = (card.dataset.seasons || '').split(',');
      const cardTravellers = (card.dataset.travellers || '2,solo,family,group').split(',');
      const cardCategories = (card.dataset.categories || '').split(',');

      const matchRegion = region === 'all' || cardRegion === region;
      const matchType = serviceType === 'all' || cardTypes.includes(serviceType);
      const matchSeason = season === 'all' || season === 'flexible' || cardSeasons.includes(season);
      const matchTravellers = travellers === '2' || cardTravellers.includes(travellers);
      const matchChip = activeChip === 'all' || cardCategories.includes(activeChip);

      const show = matchRegion && matchType && matchSeason && matchTravellers && matchChip;
      card.hidden = !show;
      if (show) visibleCount += 1;
    });

    if (statusWrap && statusText) {
      statusWrap.classList.toggle('is-visible', isFiltered);
      if (isFiltered) {
        const base =
          visibleCount === 1
            ? 'Showing 1 matching package'
            : `Showing ${visibleCount} matching packages`;
        const suffix = travellers !== '2' ? ` · ${TRAVELLER_LABELS[travellers] || travellers}` : '';
        statusText.textContent = `${base}${suffix}`;
      }
    }

    if (emptyState) {
      emptyState.classList.toggle('is-visible', visibleCount === 0);
    }

    if (track) {
      track.hidden = visibleCount === 0;
      track.classList.toggle('is-sparse', visibleCount > 0 && visibleCount <= 2);
      track.scrollTo({ left: 0, behavior: 'auto' });
      requestAnimationFrame(updateCarouselArrows);
    }

    if (scrollToResults) {
      const target = document.getElementById('packages');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }

  function resetAllFilters() {
    if (regionSelect) regionSelect.value = 'all';
    if (typeSelect) typeSelect.value = 'all';
    if (seasonSelect) seasonSelect.value = 'flexible';
    if (travellersSelect) travellersSelect.value = '2';
    activeChip = 'all';
    chips.forEach((c) => {
      const active = c.dataset.chip === 'all';
      c.classList.toggle('is-active', active);
      c.setAttribute('aria-pressed', String(active));
    });
    applyFilters();
  }

  if (finderForm) {
    finderForm.addEventListener('submit', (e) => {
      e.preventDefault();
      applyFilters({ scrollToResults: true });
    });
  }

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      activeChip = chip.dataset.chip || 'all';
      chips.forEach((c) => {
        const isActive = c === chip;
        c.classList.toggle('is-active', isActive);
        c.setAttribute('aria-pressed', String(isActive));
      });
      applyFilters();
    });
  });

  if (resetBtn) resetBtn.addEventListener('click', resetAllFilters);
  if (emptyResetBtn) emptyResetBtn.addEventListener('click', resetAllFilters);

  /* -------------------------------------------------------
     Accessible Package / Service Detail Modal
     ------------------------------------------------------- */
  const modal = document.getElementById('detail-modal');
  const modalCloseBtn = document.getElementById('modal-close');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalSaveBtn = document.getElementById('modal-save-btn');
  let lastTriggerEl = null;
  let activeModalPkgId = null;

  const CHECK_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
  const MINUS_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 12h8"/></svg>';

  function openDetailModal(key, kind, triggerEl) {
    if (!modal) return;
    const item = kind === 'service' ? CORE_SERVICES[key] : PACKAGES[key];
    if (!item) return;

    lastTriggerEl = triggerEl || document.activeElement;
    activeModalPkgId = kind === 'package' ? key : null;

    const img = document.getElementById('modal-img');
    const tag = document.getElementById('modal-tag');
    const title = document.getElementById('modal-title');
    const duration = document.getElementById('modal-duration');
    const season = document.getElementById('modal-season');
    const style = document.getElementById('modal-style');
    const overview = document.getElementById('modal-overview');
    const highlights = document.getElementById('modal-highlights');
    const excluded = document.getElementById('modal-excluded');
    const excludedHeading = document.getElementById('modal-excluded-heading');
    const priceLabel = document.getElementById('modal-price-label');
    const price = document.getElementById('modal-price');
    const originalPrice = document.getElementById('modal-original-price');
    const cta = document.getElementById('modal-cta');

    if (img) {
      img.src = item.image;
      img.alt = item.alt;
    }
    if (tag) {
      tag.textContent = item.tag;
      tag.className = 'ed-modal-tag';
      if (item.tagTone === 'coral') tag.classList.add('ed-modal-tag--coral');
      else if (item.tagTone === 'emerald') tag.classList.add('ed-modal-tag--emerald');
      else if (item.tagTone === 'pine') tag.classList.add('ed-modal-tag--pine');
    }
    if (title) title.textContent = item.title;
    if (duration) duration.textContent = item.duration;
    if (season) season.textContent = item.season;
    if (style) style.textContent = item.style;
    if (overview) overview.textContent = item.overview;

    if (highlights) {
      highlights.innerHTML = item.highlights
        .map((line) => `<li>${CHECK_SVG}<span>${line}</span></li>`)
        .join('');
    }
    if (excluded) {
      excluded.innerHTML = item.excluded
        .map((line) => `<li>${MINUS_SVG}<span>${line}</span></li>`)
        .join('');
    }
    if (excludedHeading) {
      excludedHeading.textContent = kind === 'service' ? 'Good to know' : 'Not included';
    }

    if (priceLabel) {
      priceLabel.textContent = kind === 'service' ? 'How we quote' : 'Starting from (per person)';
    }
    if (price) price.textContent = item.price;
    if (originalPrice) {
      originalPrice.textContent = item.originalPrice || '';
      originalPrice.style.display = item.originalPrice ? 'inline' : 'none';
    }

    if (cta) {
      const selectedTravellers = travellersSelect ? travellersSelect.value : '2';
      let targetUrl = item.link;
      if (selectedTravellers && selectedTravellers !== '2' && targetUrl.includes('#inquiry')) {
        const [path, hash] = targetUrl.split('#');
        const joiner = path.includes('?') ? '&' : '?';
        targetUrl = `${path}${joiner}travellers=${encodeURIComponent(selectedTravellers)}#${hash}`;
      }
      cta.href = targetUrl;
      cta.querySelector('.cta-label').textContent =
        kind === 'service' ? 'Ask About This Service' : 'Request This Route';
    }

    if (modalSaveBtn) {
      if (activeModalPkgId) {
        modalSaveBtn.hidden = false;
        const saved = shortlist.includes(activeModalPkgId);
        modalSaveBtn.textContent = saved ? 'Saved in Shortlist' : 'Save Route';
      } else {
        modalSaveBtn.hidden = true;
      }
    }

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeDetailModal() {
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  document.querySelectorAll('[data-open-package]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openDetailModal(btn.dataset.openPackage, 'package', btn);
    });
  });

  document.querySelectorAll('[data-open-service]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openDetailModal(btn.dataset.openService, 'service', btn);
    });
  });

  if (modalSaveBtn) {
    modalSaveBtn.addEventListener('click', () => {
      if (!activeModalPkgId || !PACKAGES[activeModalPkgId]) return;
      toggleWish(activeModalPkgId, PACKAGES[activeModalPkgId].title);
      const saved = shortlist.includes(activeModalPkgId);
      modalSaveBtn.textContent = saved ? 'Saved in Shortlist' : 'Save Route';
    });
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeDetailModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeDetailModal);

  window.addEventListener('keydown', (e) => {
    if (!modal || !modal.classList.contains('is-open')) return;
    if (e.key === 'Escape') {
      closeDetailModal();
      return;
    }
    if (e.key === 'Tab') {
      const focusable = Array.from(
        modal.querySelectorAll(
          'button:not([hidden]):not([disabled]), a[href]:not([hidden]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => el.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  /* -------------------------------------------------------
     Newsletter Subscription Validation & Feedback
     ------------------------------------------------------- */
  document.querySelectorAll('.newsletter-pill-form').forEach((form) => {
    const input = form.querySelector('input[type="email"]');
    const feedback = form.parentElement
      ? form.parentElement.querySelector('.newsletter-feedback')
      : null;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!input) return;
      const value = input.value.trim();
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

      if (!emailOk) {
        if (feedback) {
          feedback.textContent = 'Please enter a valid email address so we can send seasonal dispatches.';
          feedback.classList.add('is-error');
        }
        input.focus();
        return;
      }

      if (feedback) {
        feedback.textContent = `Thanks — ${value} is on our seasonal road-notes list. No spam, ever.`;
        feedback.classList.remove('is-error');
      }
      input.value = '';
      showToast('Subscribed to Vistara road notes');
    });
  });
})();
