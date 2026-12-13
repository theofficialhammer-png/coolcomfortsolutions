/**
 * Service page content. Copy is modernized from the business's own website
 * copy (coolcomfortsolutions.com) — no invented prices, stats, or claims.
 */

export type ServiceCategory = "Cooling" | "Heating" | "Home Comfort";

export interface Faq {
  q: string;
  a: string;
}

export interface Service {
  slug: string;
  name: string;
  category: ServiceCategory;
  short: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  body: string[];
  bulletsTitle: string;
  bullets: string[];
  faqs: Faq[];
  financing?: boolean;
  guarantee?: "heating" | "cooling";
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  "Cooling",
  "Heating",
  "Home Comfort",
];

export const SERVICES: Service[] = [
  {
    slug: "ac-repair",
    name: "AC Repair",
    category: "Cooling",
    short:
      "Fast, honest diagnostics from technicians who know most every brand of equipment.",
    metaTitle: "AC Repair in Baytown, TX",
    metaDescription:
      "AC not cooling? Fast, honest air conditioner repair in Baytown, TX from licensed technicians — familiar with most every brand. Emergency service available. Call (832) 779-2665.",
    h1: "AC Repair in Baytown, TX",
    lead:
      "Don't sweat the heat. Trust our expert technicians with your air conditioning repair in the Baytown area — we're familiar with most every brand of equipment made.",
    body: [
      "When your air conditioner quits in the middle of a Texas summer, you need a licensed cooling contractor who answers the phone, shows up on time, and finds the real problem the first time. Cool Comfort Solutions has been repairing ACs across the Baytown area since 2014 — and in that time our technicians have come to understand the quirks of almost every HVAC brand, so you get a quicker diagnosis without return visit after return visit.",
      "Our experienced, highly-trained HVAC technicians quickly discover why you need an AC repair and fix the problems plaguing your system. You'll always know the cost before work begins: we pledge to always tell you up front what your cost will be to complete the job correctly.",
      "And if trouble hits outside business hours, you'll be glad to know we are reachable after hours for emergency service.",
    ],
    bulletsTitle: "Common signs you need AC repair",
    bullets: [
      "Warm air coming from your vents",
      "The unit won't turn on — or runs constantly without cooling",
      "Strange noises like grinding, squealing, or banging",
      "Weak airflow from your registers",
      "Sudden spikes in your electric bill",
      "The system short-cycles on and off",
    ],
    faqs: [
      {
        q: "How do I know if I need AC repair or replacement?",
        a: "As a rule of thumb, if your AC is over 10 years old and facing a major repair, replacement can be the smarter investment. We take the time to educate you, present options, and answer your questions so you can decide what's best for your budget — it's your home, your money, and your choice.",
      },
      {
        q: "Are you reachable after hours for AC emergencies?",
        a: "Yes. Emergency service is available, and we're reachable after hours. Call (832) 779-2665 and we'll get a technician on the way.",
      },
      {
        q: "Do you repair every brand of air conditioner?",
        a: "Our technicians are familiar with most every brand of equipment made, and we service nearly every type and brand of heating and air conditioning equipment.",
      },
    ],
  },
  {
    slug: "ac-replacement",
    name: "AC Replacement & Installation",
    category: "Cooling",
    short:
      "Right-sized, high-efficiency cooling installed by licensed experts — financing available.",
    metaTitle: "AC Replacement & Installation in Baytown, TX",
    metaDescription:
      "Replacing an AC over 10 years old? Right-sized, high-efficiency air conditioner installation in Baytown, TX — backed by our No Lemon guarantee and hassle-free financing. Call (832) 779-2665.",
    h1: "AC Replacement & Installation",
    lead:
      "If your air conditioning system is over ten years old, it's time to consider replacing it. Our team takes the time to get things right — calculating proper load size and analyzing duct quality. We're licensed, insured, and back all our AC replacements with rigorous guarantees.",
    body: [
      "Since 2014, we've replaced hundreds of old air conditioners with new, more efficient ones, helping your friends and neighbors shave hundreds off their utility bills. One of the biggest causes of wasteful air conditioners is improper sizing and installation — so before you spend a dime, Cool Comfort takes the time to properly determine your home's specific needs.",
      "Your proposal lists the prices of everything — from the new condenser to updated drain lines and a new thermostat — and we'll discuss your budget and explore rebate, financing, and promotional options before we start. When the work is done, you get a system that's sized accurately for your home and protected by our Performance Guarantee and 'No Lemon' Cooling Guarantee.",
      "We get the job done right the first time, and it's not considered complete until you're five-star satisfied.",
    ],
    bulletsTitle: "Signs it's time for a new AC",
    bullets: [
      "Your system is 10–15 years old or approaching it",
      "Skyrocketing utility bills from an inefficient unit",
      "Old refrigerants (like R-22) that are no longer cost-effective to refill",
      "The unit never shuts off, even in mild weather",
      "More than one repair call in a season — components tend to fail in sequence",
    ],
    faqs: [
      {
        q: "How long does it take to replace an AC unit?",
        a: "A simple AC replacement in Baytown typically takes between four and six hours. The estimate may increase if the installation team has to flush the line or add brackets.",
      },
      {
        q: "Shouldn't I buy the biggest air conditioner possible?",
        a: "No. An oversized air conditioner will cool your house more quickly, but it will use more electricity to do so — and it will struggle to remove humidity from the air. Long cycles are better for your wallet and your home than short ones.",
      },
      {
        q: "Can I save money by replacing only my outdoor unit?",
        a: "Air conditioners have both interior and exterior components, and mismatched components can lead to frequent repairs, higher energy bills, and reduced efficiency. Replacing both sides of your cooling system ultimately saves you money.",
      },
      {
        q: "Is financing available for AC replacement?",
        a: "Yes — we offer hassle-free financing options for furnace and AC replacement through Synchrony, upon credit approval. Call (832) 779-2665 to learn more.",
      },
    ],
    financing: true,
    guarantee: "cooling",
  },
  {
    slug: "ac-maintenance",
    name: "AC Maintenance",
    category: "Cooling",
    short:
      "Precision tune-ups that keep your cooling efficient and prevent costly breakdowns.",
    metaTitle: "AC Maintenance & Tune-Ups in Baytown, TX",
    metaDescription:
      "Annual AC tune-ups in Baytown, TX keep your system efficient and prevent breakdowns. Maintenance plans with priority service available. Call (832) 779-2665.",
    h1: "AC Maintenance & Tune-Ups",
    lead:
      "Like your car, your home's mechanical systems work longest and best when they receive regular maintenance. Being proactive maintains efficiency, helps prevent unplanned surprises, and maximizes the life of your air conditioner.",
    body: [
      "An annual visit from a licensed HVAC contractor is the best way to ensure your cooling system is running as expected. There is nothing better for your air conditioning system than annual maintenance — it allows your system to work at peak efficiency year in and year out, and a system that is maintained annually experiences considerably fewer breakdowns.",
      "Our precision tune-up specialists thoroughly check your equipment for safety and operational efficiency, tune it up for maximum efficiency, and inspect it for potential faults. In many cases, the energy savings are enough to pay for the cost of the planned annual maintenance service.",
      "When you call, ask how our maintenance programs can help you save money — members enjoy priority service, discounted rates, and special savings.",
    ],
    bulletsTitle: "What your cooling tune-up includes",
    bullets: [
      "Check and clean the evaporator coil",
      "Clean the condenser coil",
      "Monitor refrigerant level and operating pressures",
      "Lubricate the fan motor and check fan blades for tightness",
      "Check start and run capacitors, delays, and safety controls",
      "Clean the blower wheel and evaporator drain",
      "Measure temperature difference and amperage draw",
      "Tighten electrical connections",
      "Clean or replace filters",
      "And more…",
    ],
    faqs: [
      {
        q: "What's the best time to service my air conditioner in Baytown?",
        a: "The ideal time for AC tune-ups is typically in spring, just before summer. This ensures your air conditioner is ready for whatever the Texas climate throws at it — and our maintenance visits are thorough and quick.",
      },
      {
        q: "My AC bills are high. Is there something I can do?",
        a: "Aside from replacing your air conditioner with a more efficient one, regular maintenance keeps your system at peak efficiency. Simple steps — blackout curtains, replacing old insulation, sealing windows, and adding a whole-house or ceiling fan — can also help. If you live in the Baytown area, we're happy to provide a home performance evaluation.",
      },
    ],
  },
  {
    slug: "furnace-repair",
    name: "Furnace Repair",
    category: "Heating",
    short:
      "Reachable after hours — from heat exchangers to simple sensor repairs, we fix it.",
    metaTitle: "Furnace Repair in Baytown, TX",
    metaDescription:
      "Furnace not heating? Fast furnace repair in Baytown, TX from licensed technicians. Emergency service available and reachable after hours. Call (832) 779-2665.",
    h1: "Furnace Repair in Baytown, TX",
    lead:
      "If you're looking for a licensed heating contractor to handle your furnace or heater repair in Baytown, you've found one — we're familiar with most every brand of equipment made.",
    body: [
      "If your furnace isn't heating as well as it used to, making strange noises, or refusing to turn on, it's time to call us. Our HVAC experts can quickly uncover what's wrong and recommend a solution — from heat exchanger replacement to simple sensor repairs, Cool Comfort has got you covered.",
      "Should your heater break down and need emergency service, you'll be glad to know we are reachable after hours. Our experienced, highly-trained HVAC technicians can quickly discover why you need a heater repair and fix the problems plaguing your heating system.",
      "We pledge to always tell you up front what your cost will be to complete the job correctly — you'll never be surprised by the bill.",
    ],
    bulletsTitle: "Common signs you need furnace repair",
    bullets: [
      "The furnace isn't heating as well as it used to",
      "Strange noises — banging, rattling, or squealing",
      "The burner refuses to turn on or stay lit",
      "A yellow or flickering pilot flame instead of blue",
      "The blower runs constantly or short-cycles",
      "Sudden increases in your heating bill",
    ],
    faqs: [
      {
        q: "When should I call for furnace repair?",
        a: "If your furnace isn't heating as well as it used to, making strange noises, or refusing to turn on, it's time to call. From heat exchanger replacement to simple sensor repairs, we can quickly uncover what's wrong and recommend a solution.",
      },
      {
        q: "How many types of furnaces are there?",
        a: "There are four main furnace types — natural gas, propane, oil, and electric — categorized by the system's fuel source. We offer comprehensive services for all of them, including expert installation, maintenance, and repairs.",
      },
      {
        q: "Are you available for emergency furnace repair?",
        a: "Yes — emergency service is available and we're reachable after hours. Call (832) 779-2665.",
      },
    ],
  },
  {
    slug: "furnace-replacement",
    name: "Furnace Replacement",
    category: "Heating",
    short:
      "Gas, propane, oil, or electric — installed right and backed by our No Lemon guarantee.",
    metaTitle: "Furnace Replacement in Baytown, TX | Financing Available",
    metaDescription:
      "New furnace installation in Baytown, TX. Gas, propane, oil & electric furnaces with hassle-free financing through Synchrony and our No Lemon guarantee. Call (832) 779-2665.",
    h1: "Furnace Replacement & Installation",
    lead:
      "Not sure if you should invest in a costly furnace repair or just replace your equipment? We take the time to educate you, present options, and answer your questions so you can decide what's best for your budget. It's your home, your money, and your choice.",
    body: [
      "There are four main furnace types — natural gas, propane, oil, and electric — each with unique benefits depending on fuel prices, climate, and house size. We offer comprehensive services for all of them: proper sizing, professional installation, maintenance, and repairs.",
      "Most people can't afford to install a new furnace out of pocket — that's why we offer hassle-free financing options through Synchrony, upon credit approval, to help take the sting out of that bill. Your investment is protected by our 'No Lemon' Heating Guarantee: if your furnace's heat exchanger cracks during the first 5 years of ownership (10 years on our premium systems), we'll replace the entire furnace with a new one within 48 hours of our diagnosis at absolutely no cost to you.",
      "Thinking about replacing your old heating or AC system? See how we ensure your satisfaction on our About page — and remember, quotes are free.",
    ],
    bulletsTitle: "Why Baytown homeowners replace their furnaces",
    bullets: [
      "The furnace is 15+ years old or facing a major repair",
      "A cracked heat exchanger or failing components",
      "Rising heating bills from an aging, inefficient unit",
      "Repairs that keep adding up, season after season",
      "A desire for right-sized comfort and modern efficiency",
    ],
    faqs: [
      {
        q: "How much does it cost to replace a furnace?",
        a: "The cost to replace a furnace in Baytown typically ranges between $2,000 and $4,500. This cost fluctuates based on the unit's brand, technology, and size — and a new, more efficient furnace can lead to significant savings on your energy bills over time.",
      },
      {
        q: "Is financing available for furnace replacement?",
        a: "Yes. Most people can't afford to install a new furnace out of pocket, so we offer hassle-free financing options through Synchrony upon credit approval. Call (832) 779-2665 to explore your options.",
      },
      {
        q: "What is the 'No Lemon' Heating Guarantee?",
        a: "If your new furnace's heat exchanger cracks (or boiler sections spring a leak) during the first 5 years of ownership — 10 years on our premium systems — we will replace the entire furnace or boiler with a new one within 48 hours of our diagnosis at absolutely no cost to you, when the system is operated per the manufacturer's manuals and maintained by us annually.",
      },
    ],
    financing: true,
    guarantee: "heating",
  },
  {
    slug: "furnace-maintenance",
    name: "Furnace Maintenance",
    category: "Heating",
    short:
      "Annual heating tune-ups that cut energy waste and catch faults before breakdowns.",
    metaTitle: "Furnace Maintenance in Baytown, TX | Annual Tune-Ups",
    metaDescription:
      "Annual furnace maintenance in Baytown, TX — precision tune-ups and safety checks that cut energy waste and prevent breakdowns. Maintenance plans available. Call (832) 779-2665.",
    h1: "Furnace Maintenance & Tune-Ups",
    lead:
      "Being proactive is smart — annual maintenance maintains fuel efficiency, helps prevent unplanned surprises, and maximizes the life of your heater.",
    body: [
      "Like your car, your home's mechanical systems work longest and best when they receive regular maintenance. There is nothing better for your heating system than annual maintenance — a system that is maintained annually experiences considerably fewer breakdowns, virtually eliminating the need for costly repairs.",
      "Our precision tune-up specialists check your heating equipment for safety and operational efficiency, tune it up for maximum fuel efficiency, and inspect it for potential faults. The result: lower fuel bills, fewer surprises, and a longer life for your equipment.",
      "When you call, ask how our maintenance programs can help you save money on your heating bills in the Baytown area — members enjoy priority service, discounted rates, and special savings.",
    ],
    bulletsTitle: "What your heating tune-up includes",
    bullets: [
      "Clean and adjust the burners",
      "Clean the heat exchanger and combustion chamber",
      "Set manifold pressure and burner adjustment",
      "Measure gas input and check combustion air",
      "Check the flue and evaluate the vent system",
      "Test the thermocouple and fan limit switch",
      "Inspect valves and the flame baffle",
      "Tighten electrical connections and measure amperage draw",
      "Adjust thermostat calibration",
      "And more…",
    ],
    faqs: [
      {
        q: "How often should my furnace be serviced?",
        a: "Once a year is ideal — ideally before the first cold snap. Annual maintenance keeps your system working at peak efficiency year in and year out, and catches small faults before they become mid-winter breakdowns.",
      },
      {
        q: "What does a maintenance plan include?",
        a: "Members receive a precision tune-up and safety check each year, plus priority service, discounted rates on repairs, and special savings. The agreement is even transferable — it adds value to your home.",
      },
    ],
  },
  {
    slug: "heat-pumps",
    name: "Heat Pumps",
    category: "Heating",
    short:
      "One efficient system that heats and cools — repair, replacement, installation & tune-ups.",
    metaTitle: "Heat Pump Service in Baytown, TX | Repair & Installation",
    metaDescription:
      "Heat pump repair, replacement, installation and maintenance in Baytown, TX. One efficient system for year-round comfort. Licensed & insured. Call (832) 779-2665.",
    h1: "Heat Pump Service in Baytown, TX",
    lead:
      "Unlike AC units, which need a furnace to provide year-round comfort, heat pumps can both heat and cool a home. That saves space and makes for a more efficient system overall.",
    body: [
      "In our 12 years of working on furnaces, ACs, and heat pumps across the Baytown area, we've come to understand the quirks of almost every HVAC brand — which means we can quickly diagnose and service heat pumps of nearly every make. Whether you need a repair, a replacement quote, or a brand-new installation, we take the time to size the system correctly and explain your options up front.",
      "A note for our Texas climate: heat pumps sometimes need to be paired with an electric heater in areas that see temperatures below freezing. Our experts will help you choose and configure the right setup for your home.",
      "There are both ducted and ductless heat pump systems — ducted systems use your existing ductwork, while ductless mini-splits mount on the wall and control rooms directly. We install and service both.",
    ],
    bulletsTitle: "Heat pump services we offer",
    bullets: [
      "Heat pump repair",
      "Heat pump replacement",
      "New heat pump installation",
      "Heat pump maintenance & tune-ups",
      "Guidance on pairing with electric backup heat",
      "Honest repair-versus-replace advice",
    ],
    faqs: [
      {
        q: "What's the difference between an air conditioner and a heat pump?",
        a: "There's one main difference: unlike AC units, which need a furnace to provide year-round comfort, heat pumps can both heat and cool a home. This saves space and makes for a more efficient system overall. Note that they sometimes need to be paired with an electric heater in areas that see temperatures below freezing.",
      },
      {
        q: "Can a heat pump work with my existing ductwork?",
        a: "There are both ductless heat pump systems and ducted ones. Ducted heat pumps use your existing ductwork; ductless mini-splits mount on the wall and control rooms directly. We'll help you choose the right configuration for your home.",
      },
      {
        q: "Do you offer emergency heat pump repair?",
        a: "Yes — emergency service is available and we're reachable after hours. Call (832) 779-2665.",
      },
    ],
  },
  {
    slug: "ductless-mini-splits",
    name: "Ductless Mini-Splits",
    category: "Home Comfort",
    short:
      "Room-by-room comfort without ductwork — ideal for additions and older homes.",
    metaTitle: "Ductless Mini-Splits in Baytown, TX | Install, Repair & Replace",
    metaDescription:
      "Ductless mini-split installation, repair, replacement & maintenance in Baytown, TX. Efficient room-by-room heating and cooling. Call (832) 779-2665.",
    h1: "Ductless Mini-Splits",
    lead:
      "Ductless mini-split systems provide efficient heating and cooling without ductwork, making them ideal for room additions and older homes. Since 2014, Cool Comfort has provided ductless mini-split services in Baytown and Mont Belvieu.",
    body: [
      "Ductless air conditioners and heat pumps combine one outdoor unit with several indoor ones. Unlike central AC, which uses ductwork to transport cooled or heated air, these systems mount on a wall and control the room's HVAC directly — individual mini-splits can be set independently for true room-by-room comfort.",
      "Whether your mini-split is struggling to cool, making strange noises, or it's simply time for a replacement, you can count on our experts. We handle everything from removing the old unit to installing and configuring the new one — and we clean up after ourselves and leave your home looking spotless.",
      "Running a little late? We'll call ahead. See a new problem that needs fixing? We'll outline the costs and consequences of leaving it undone rather than assume you're on board. That's how we've earned so many happy customers in the Baytown area.",
    ],
    bulletsTitle: "The benefits of going ductless",
    bullets: [
      "Lower cooling costs — turn off units in unoccupied rooms",
      "Room-by-room flexibility — 68° in one room, warmer in another",
      "Simpler installation than central systems — great for additions and older homes",
      "Quieter operation than traditional air conditioners or furnaces",
    ],
    faqs: [
      {
        q: "Is a mini-split the same thing as a heat pump?",
        a: "Not exactly. While there are ductless heat pump systems, there are also ducted ones. 'Mini-split' refers to the ductless configuration — and when it comes to installation costs and individual room comfort in Baytown, ductless mini-splits are a great choice.",
      },
      {
        q: "Can a ductless system replace central air?",
        a: "For homes that lack ductwork — or places with rooms out of reach of the main AC system — ductless HVAC can be the solution. Alternatives like ductless mini-splits, whole-house fans, and heat pumps may give you many of the same benefits at a lower upfront cost.",
      },
    ],
  },
  {
    slug: "thermostats",
    name: "Thermostats",
    category: "Home Comfort",
    short:
      "Smart and programmable thermostat service, installation & setup — Trane and Honeywell.",
    metaTitle: "Thermostat Service & Installation in Baytown, TX",
    metaDescription:
      "Thermostat service, repair, and installation in Baytown, TX — including smart models from the Trane and Honeywell product lines. Call (832) 779-2665.",
    h1: "Thermostat Service & Installation",
    lead:
      "Your thermostat is the command center of your home comfort system — and a properly installed, properly calibrated one is essential for efficient heating and cooling.",
    body: [
      "As part of our precision tune-ups, we check and adjust thermostat calibration — a thermostat that's out of whack can leave your home uncomfortable and your bills higher than they should be. If your thermostat is unresponsive, inaccurate, or simply outdated, upgrading is one of the easiest comfort improvements you can make.",
      "We carry and service thermostats from the full Honeywell product line and Trane's main product lines, including programmable and smart models. Many smart thermostats also include humidity readings, which help you keep your home in the 30–50% relative humidity 'Comfort Zone'.",
      "Ready for an upgrade? We'll help you choose the right model for your system and budget — and set it up correctly the first time.",
    ],
    bulletsTitle: "Thermostat services we offer",
    bullets: [
      "Thermostat repair & calibration",
      "Smart thermostat installation & setup",
      "Programmable thermostat upgrades",
      "Wi-Fi connectivity help & walkthrough",
      "Controls for residential zoning systems",
    ],
    faqs: [
      {
        q: "Can a smart thermostat help with allergies and air quality?",
        a: "Many smart thermostats include humidity readings, which help you keep your home's humidity between 30 and 50 percent — the 'Comfort Zone' where you're most comfortable and where mold, dust mites, and mildew are least likely to thrive.",
      },
      {
        q: "Which thermostat brands do you work with?",
        a: "We carry the full Honeywell product line and Trane's main product lines, including compatible programmable and smart thermostats.",
      },
    ],
  },
  {
    slug: "indoor-air-quality",
    name: "Indoor Air Quality",
    category: "Home Comfort",
    short:
      "Testing, purifiers, humidifiers, dehumidifiers & fresh-air solutions for cleaner air.",
    metaTitle: "Indoor Air Quality Services in Baytown, TX",
    metaDescription:
      "Air quality testing, purifiers, humidifiers, dehumidifiers, air exchangers & duct services in Baytown, TX. Breathe easier — call (832) 779-2665.",
    h1: "Indoor Air Quality Solutions",
    lead:
      "According to the EPA, the air inside the average home can be more polluted than the air outside. When you picture 'air pollution' you probably imagine a smokestack — but the bigger risk is usually inside your living room.",
    body: [
      "Each time your HVAC system turns on, it can circulate dust, dust mites, animal dander, pollen, and bacteria throughout the air inside your home. Dust mites, mold, viruses, pet dander, and mildew all play a part in indoor air pollution — and as homes become more energy-efficient and better sealed, the importance of clean air only increases.",
      "Cool Comfort Solutions has been helping homeowners with IAQ problems since 2014. We always take the time to explain possible solutions and outline the costs ahead of time — and quotes on humidifier and air purifier installation are complimentary.",
      "Our solutions include comprehensive air quality testing, high-efficiency filters, air sterilization, humidifiers, dehumidifiers, air exchangers, and duct repair and sealing.",
    ],
    bulletsTitle: "Signs of an air quality problem",
    bullets: [
      "Frequent runny noses or allergy symptoms",
      "Visible signs of mold or mildew",
      "Dust clinging to vents and registers",
      "Stale or stuffy air",
      "Stubborn odors that don't go away",
      "Headaches, nausea, or chronic fatigue",
    ],
    faqs: [
      {
        q: "Do humidity levels really affect my indoor air quality?",
        a: "Yes. Homes with exceedingly high humidity end up with mold, dust mites, and mildew — while houses with humidity that's too low experience dust and recurring sinus issues. Maintaining your home's humidity between 30 and 50 percent keeps you in the 'Comfort Zone'.",
      },
      {
        q: "Why should I care about my home's air quality?",
        a: "Studies show the air in your home is likely more polluted than the air outside. No matter how tidy your house is, your air will still contain pollen, viruses, dust, and pet dander. Our experts can install air sanitizers or UV germicidal lights, recommend improved filters, clean your ducts, and install humidification systems.",
      },
      {
        q: "Are quotes on air purifiers and humidifiers really free?",
        a: "Yes — quotes on humidifier and air purifier installation are complimentary. Reach out at (832) 779-2665.",
      },
    ],
  },
  {
    slug: "maintenance-plans",
    name: "Maintenance Plans",
    category: "Home Comfort",
    short:
      "Priority service, discounted rates, and an annual precision tune-up — the best way to protect your investment.",
    metaTitle: "HVAC Maintenance Plans in Baytown, TX | Priority Service",
    metaDescription:
      "Join the Cool Comfort maintenance program in Baytown, TX: annual precision tune-ups, priority service, discounted repairs & special savings. Call (832) 779-2665.",
    h1: "Annual Maintenance Plans",
    lead:
      "The best way to protect your investment. A system that is maintained annually experiences considerably fewer breakdowns — and in some instances, the energy savings are enough to pay the cost of the planned annual maintenance service.",
    body: [
      "There is nothing better for your heating and/or air conditioning system than annual maintenance. It allows your system to work at peak efficiency year in and year out, saving you money on your utility bills every time it comes on — and virtually eliminating the need to pay for costly repairs.",
      "For a low annual rate, members receive Priority Service, Discounted Rates, and Special Savings, plus a precision tune-up and safety check. The agreement is even transferable, which adds value to your home — and a special low monthly payment option is available.",
      "We service nearly every type and brand of heating and air conditioning equipment. Let us take over your equipment's required maintenance.",
    ],
    bulletsTitle: "Member benefits",
    bullets: [
      "Add years to equipment life — peace of mind",
      "Priority Customer — priority scheduling when you need service",
      "Discount on repair service — save on all necessary repairs",
      "Reduced cooling and heating costs",
      "Improved dependability — comfort available when you want it",
      "Protects your home — assures proper and safe operation",
      "Transferable agreement — adds value to your home",
      "Precision tune-up and safety check included",
    ],
    faqs: [
      {
        q: "Is the maintenance agreement transferable if I sell my home?",
        a: "Yes — the agreement is transferable and adds value to your home.",
      },
      {
        q: "What's included in a precision tune-up?",
        a: "Every tune-up includes checks like evaporator and condenser coil cleaning, refrigerant level monitoring, blower wheel cleaning, burner adjustment, heat exchanger cleaning, electrical connection tightening, thermostat calibration, and much more.",
      },
      {
        q: "Do members get emergency service?",
        a: "Yes — we offer emergency service, and you can reach us after hours at (832) 779-2665.",
      },
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function relatedServices(slug: string, count = 3): Service[] {
  const current = getService(slug);
  if (!current) return [];
  return SERVICES.filter(
    (s) => s.slug !== slug && s.category === current.category
  ).slice(0, count);
}
