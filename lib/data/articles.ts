import type { Article } from '@/lib/types'

export const articles: Article[] = [
  {
    slug: 'nations-back-fund-to-shield-coastal-cities',
    title: 'The Woman Outside the Window',
    subtitle:
      'Delegates from 140 countries agreed a financing framework for sea walls, wetlands and early-warning systems, but the hardest questions about who pays remain open.',
    excerpt: `At midnight, a man was walking past an abandoned mansion when he noticed a woman standing behind an upstairs window.

She was staring directly at him.

He waved, but she didn't move.

Suddenly, his phone rang. It was an unknown number.

A frightened voice whispered, "Don't look at the window... I'm standing behind you."

His blood ran cold.

He slowly turned around.

Nobody was there.

Then he looked back at the mansion.

The woman was gone.

But something was now standing inside his house, watching him through his bedroom window.

And he lived on the third floor... click the link to read the full story above Heading.`,
    category: 'world',
    authorId: 'elena-marquez',
    publishedAt: '2026-04-11T08:30:00Z',
    image: '/images/horrorc_1.png',
    imageAlt: 'Delegates seated around a long conference table at an international climate summit',
    imageCaption: 'Delegates during the final plenary session of the coastal adaptation talks.',
    tags: ['Climate', 'Diplomacy', 'Cities', 'Sea level'],
    featured: true,
    breaking: true,
    trendingRank: 1,
    intro:
      'After nine days of negotiations that ran deep into the night, delegates agreed a framework that would, for the first time, ring-fence international finance specifically for coastal adaptation. Supporters called it overdue. Critics called it a promise without a price tag.',
    sections: [
      {
        id: 'what-was-agreed',
        heading: 'What was agreed',
        paragraphs: [
          'The framework creates a dedicated window within existing climate finance institutions for projects that protect coastlines, from engineered sea walls to the restoration of mangroves and salt marshes that absorb storm surges naturally.',
          'Cities would be able to apply directly rather than through national governments, a change that municipal leaders had lobbied for over several years. Negotiators said this could cut the time between approval and construction by as much as half.',
        ],
      },
      {
        id: 'the-money-question',
        heading: 'The money question',
        paragraphs: [
          'The text does not set a binding total. Instead it asks wealthier nations to publish contribution pledges within twelve months, and invites development banks to blend public money with private investment.',
          'Several small island states said they had accepted the compromise reluctantly. “Our coastline is not waiting for the next round of talks,” one negotiator said, speaking on condition of anonymity because discussions were ongoing.',
        ],
      },
      {
        id: 'what-happens-next',
        heading: 'What happens next',
        paragraphs: [
          'Technical teams will now draft criteria for which projects qualify, including how to measure the number of people protected per dollar spent. A first round of grants could be announced within eighteen months.',
          'Researchers note that adaptation spending remains a small fraction of total climate finance, most of which still goes towards cutting emissions. The new framework is designed to begin closing that gap.',
        ],
      },
    ],
  },
  {
    slug: 'record-monsoon-flooded-cities-rethink-building',
    title: 'After a record monsoon, flooded cities rethink how they build',
    subtitle:
      'Planners are turning to “sponge city” design, raised infrastructure and open drainage corridors as rainfall patterns become harder to predict.',
    excerpt:
      'This season’s rains overwhelmed drainage systems built for a different climate. Engineers say the fix starts with letting water in, not keeping it out.',
    category: 'world',
    authorId: 'elena-marquez',
    publishedAt: '2026-04-08T06:15:00Z',
    image: '/images/city-flood.png',
    imageAlt: 'Residents wading through flooded city streets beside a rescue boat',
    imageCaption: 'Residents move through flooded streets as rescue teams navigate by boat.',
    tags: ['Climate', 'Urban planning', 'Asia', 'Infrastructure'],
    trendingRank: 4,
    intro:
      'In several coastal cities, more rain fell in a single week than drainage networks were designed to handle in a month. As the water recedes, officials are asking a harder question than how to pump it away.',
    sections: [
      {
        id: 'designed-for-another-era',
        heading: 'Infrastructure designed for another era',
        paragraphs: [
          'Much of the region’s drainage was built decades ago using historic rainfall records. Hydrologists say those records no longer describe the extremes cities now face, particularly short bursts of extremely heavy rain.',
          'Paving over wetlands and canals has compounded the problem, removing the natural spaces where floodwater once spread out and soaked into the ground.',
        ],
      },
      {
        id: 'sponge-cities',
        heading: 'The rise of the “sponge city”',
        paragraphs: [
          'The sponge city approach uses parks, permeable pavements, green roofs and retention ponds to absorb and slowly release rainfall. Pilot districts have reported significantly lower peak flooding during storms.',
          'The approach is not a cure-all. Engineers stress that it works best alongside conventional pumps and barriers, and that it requires land, which is scarce and expensive in dense city centres.',
        ],
      },
      {
        id: 'living-with-water',
        heading: 'Learning to live with water',
        paragraphs: [
          'Some planners are reviving older ideas, including raised homes and floating community spaces, that treat periodic flooding as part of urban life rather than an exception.',
          'For residents still drying out their homes, the debate can feel abstract. Community groups are pressing for faster compensation and clearer early warnings before next year’s rains.',
        ],
      },
    ],
  },
  {
    slug: 'ai-chip-race-becomes-race-for-electricity',
    title: '🇫🇷 LA GUERRE EN FRANCE : LE DERNIER MESSAGE',
    subtitle:
      'As data centres multiply, the limiting factor for artificial intelligence is shifting from silicon to the power grid.',
    excerpt:
      'Chipmakers are redesigning processors around energy efficiency as data centre operators struggle to secure enough electricity.',
    category: 'war',
    authorId: 'david-okafor',
    publishedAt: '2026-04-10T13:00:00Z',
    image: '/images/franchc_1.png',
    imageAlt: 'A gloved hand holding a silicon chip wafer in a semiconductor cleanroom',
    imageCaption: 'A silicon wafer inspected in a semiconductor fabrication cleanroom.',
    tags: ['Artificial intelligence', 'Semiconductors', 'Energy', 'Data centres'],
    featured: true,
    breaking: true,
    trendingRank: 2,
    intro:
      'For most of computing history, the question was how fast a chip could go. Today the industry is increasingly asking a different question: how much useful work can it do for every watt it consumes?',
    sections: [
      {
        id: 'the-power-bottleneck',
        heading: 'The power bottleneck',
        paragraphs: [
          'Training and running large AI models requires enormous clusters of specialised processors. In several regions, new data centre projects now face waiting lists of years for a grid connection.',
          'That has pushed operators to sign long-term deals with power producers, revive interest in nuclear energy and locate facilities near abundant renewable generation.',
        ],
      },
      {
        id: 'efficiency-by-design',
        heading: 'Efficiency by design',
        paragraphs: [
          'Chip designers are responding with processors that move data less, since shuttling information between memory and compute is one of the most energy-hungry steps. Advanced packaging stacks memory directly beside the processor.',
          'Lower-precision arithmetic is another lever. Many AI workloads can run accurately with smaller numbers, which take less energy to calculate.',
        ],
      },
      {
        id: 'what-it-means',
        heading: 'What it means for everyone else',
        paragraphs: [
          'Analysts expect efficiency gains to be partly offset by rising demand, a pattern economists call the rebound effect. Cheaper AI tends to mean more AI.',
          'Regulators in several countries are now considering disclosure rules that would require operators to report the energy and water used by large facilities.',
        ],
      },
    ],
  },
  {
    slug: 'solid-state-batteries-edge-closer-to-market',
    title: 'Solid-state batteries edge closer to the mass market',
    subtitle:
      'Pilot production lines are running, but scaling a laboratory breakthrough into millions of cars is a manufacturing challenge of a different order.',
    excerpt:
      'Promising longer range and faster charging, solid-state cells are moving from prototype to pilot production.',
    category: 'technology',
    authorId: 'david-okafor',
    publishedAt: '2026-04-06T10:45:00Z',
    image: '/images/ev-factory.png',
    imageAlt: 'Robotic arms assembling electric vehicles on a factory production line',
    imageCaption: 'An electric vehicle assembly line using automated robotic welding.',
    tags: ['Batteries', 'Electric vehicles', 'Manufacturing'],
    intro:
      'Replace the liquid inside a lithium-ion battery with a solid material and, in theory, you get a cell that stores more energy, charges faster and is less prone to fire. The theory has been around for decades. The factories are only now arriving.',
    sections: [
      {
        id: 'why-solid-matters',
        heading: 'Why solid matters',
        paragraphs: [
          'Conventional batteries use a flammable liquid electrolyte to carry ions between electrodes. A solid electrolyte can enable lithium-metal anodes, which pack considerably more energy into the same space.',
          'That could translate into electric cars with longer range or lighter battery packs, and devices that recharge in minutes rather than hours.',
        ],
      },
      {
        id: 'the-scaling-problem',
        heading: 'The scaling problem',
        paragraphs: [
          'Solid electrolytes can crack as batteries swell and shrink during charging. Manufacturing them uniformly at high speed, and at a competitive cost, remains difficult.',
          'Most manufacturers now expect solid-state cells to appear first in premium vehicles and specialist applications before reaching mainstream models later in the decade.',
        ],
      },
      {
        id: 'competition',
        heading: 'Conventional batteries keep improving',
        paragraphs: [
          'The target is moving. Today’s lithium-ion cells are cheaper and denser than those of a decade ago, and new chemistries such as sodium-ion are emerging for lower-cost vehicles and grid storage.',
          'Industry analysts say the likely outcome is not one winner but a mix of chemistries, each suited to different uses.',
        ],
      },
    ],
  },
  {
    slug: 'water-vapour-detected-around-rocky-exoplanet',
    title: 'Astronomers detect signs of water vapour around a nearby rocky exoplanet',
    subtitle:
      'The faint signal, captured as the planet crossed its star, is among the strongest hints yet of an atmosphere on a small, rocky world.',
    excerpt:
      'Space telescope observations suggest a rocky planet 40 light years away may hold onto an atmosphere containing water vapour.',
    category: 'science',
    authorId: 'priya-raman',
    publishedAt: '2026-04-09T15:20:00Z',
    image: '/images/telescope.png',
    imageAlt: 'An observatory dome open beneath the Milky Way at night',
    imageCaption: 'Ground-based observatories will now attempt follow-up observations of the planet.',
    tags: ['Exoplanets', 'Astronomy', 'Space telescopes'],
    featured: true,
    editorsPick: true,
    trendingRank: 3,
    intro:
      'When a planet passes in front of its star, a sliver of starlight filters through its atmosphere, if it has one. In that light, astronomers say they have found a fingerprint consistent with water vapour.',
    sections: [
      {
        id: 'how-the-signal-was-found',
        heading: 'How the signal was found',
        paragraphs: [
          'Different molecules absorb specific wavelengths of light. By comparing the star’s spectrum during and outside a transit, researchers can infer what the planet’s atmosphere might contain.',
          'The team combined observations from several transits to pull the faint signal out of the noise. They describe the result as a strong indication rather than a confirmed detection.',
        ],
      },
      {
        id: 'reasons-for-caution',
        heading: 'Reasons for caution',
        paragraphs: [
          'Small red dwarf stars, like this planet’s host, often have starspots that can mimic atmospheric signals. Ruling out that possibility is the main focus of follow-up work.',
          'Water vapour alone would not mean the planet is habitable. Surface temperatures and pressure would determine whether any liquid water could exist.',
        ],
      },
      {
        id: 'why-it-matters',
        heading: 'Why it matters',
        paragraphs: [
          'Whether small rocky planets around red dwarfs can keep atmospheres at all is one of the biggest open questions in exoplanet science. These stars are the most common in the galaxy.',
          'If confirmed, the result would suggest that many such worlds could hold onto atmospheres, broadening the search for potentially habitable environments.',
        ],
      },
    ],
  },
  {
    slug: 'reusable-rockets-rewrite-economics-of-spaceflight',
    title: 'Reusable rockets are rewriting the economics of spaceflight',
    subtitle:
      'Launch costs have fallen sharply, opening orbit to universities, start-ups and countries that once could not afford it.',
    excerpt:
      'Landing and reflying boosters has turned launch from a bespoke event into something closer to a scheduled service.',
    category: 'science',
    authorId: 'priya-raman',
    publishedAt: '2026-04-03T09:00:00Z',
    image: '/images/rocket-launch.png',
    imageAlt: 'A rocket lifting off from a coastal launch pad at dawn',
    imageCaption: 'A reusable booster lifts off at dawn from a coastal launch site.',
    tags: ['Space', 'Rockets', 'Satellites'],
    intro:
      'For half a century, rockets were thrown away after a single use, like flying a passenger jet once and scrapping it. Reusability has changed that arithmetic, and with it, who gets to go to space.',
    sections: [
      {
        id: 'from-expendable-to-reusable',
        heading: 'From expendable to reusable',
        paragraphs: [
          'The most expensive part of a rocket is its first stage. Recovering and refurbishing it allows operators to spread that cost across many missions.',
          'Several companies and national agencies are now developing reusable vehicles, from small launchers to heavy-lift systems.',
        ],
      },
      {
        id: 'who-benefits',
        heading: 'Who benefits',
        paragraphs: [
          'Cheaper access has fuelled a boom in small satellites used for weather monitoring, crop forecasting and connectivity in remote areas.',
          'Universities can now fly experiments that would once have required decades of fundraising, and more countries are launching their first national satellites.',
        ],
      },
      {
        id: 'crowded-skies',
        heading: 'Crowded skies',
        paragraphs: [
          'The surge in launches brings new risks. Astronomers warn that bright satellites streak through telescope images, and space agencies are tracking a growing amount of orbital debris.',
          'International discussions on traffic management in orbit are under way, but there is no global authority with power to enforce rules.',
        ],
      },
    ],
  },
  {
    slug: 'markets-steady-central-banks-slower-path-on-rates',
    title: 'Markets steady as central banks signal a slower path on rates',
    subtitle:
      'Investors are recalibrating expectations after policymakers stressed patience, citing sticky services inflation.',
    excerpt:
      'Global stocks held steady and bond yields edged higher as central bankers signalled that interest rate cuts would come gradually.',
    category: 'business',
    authorId: 'james-whitfield',
    publishedAt: '2026-04-11T11:10:00Z',
    image: '/images/markets.png',
    imageAlt: 'Traders on a stock exchange floor surrounded by screens of market data',
    imageCaption: 'Traders monitor screens on the exchange floor after the policy announcements.',
    tags: ['Markets', 'Interest rates', 'Inflation', 'Central banks'],
    breaking: true,
    trendingRank: 5,
    intro:
      'Markets had priced in a quick succession of rate cuts. This week, policymakers on both sides of the Atlantic made clear they were in no hurry, and investors took the message in their stride.',
    sections: [
      {
        id: 'what-policymakers-said',
        heading: 'What policymakers said',
        paragraphs: [
          'Officials pointed to goods inflation that has cooled substantially, while prices for services such as rent, insurance and healthcare continue to rise faster than targets.',
          'Several policymakers said they wanted to see more months of data before concluding that inflation was sustainably back under control.',
        ],
      },
      {
        id: 'market-reaction',
        heading: 'How markets reacted',
        paragraphs: [
          'Equity indices finished broadly flat. Government bond yields rose modestly, reflecting expectations that borrowing costs would stay higher for longer.',
          'Currency markets were more volatile, with the dollar strengthening against a basket of peers before paring gains.',
        ],
      },
      {
        id: 'for-households',
        heading: 'What it means for households',
        paragraphs: [
          'For borrowers, a slower path of cuts means mortgage and credit card rates may ease only gradually. Savers, meanwhile, can expect deposit rates to remain relatively attractive.',
          'Economists caution that forecasts depend heavily on energy prices and labour markets, both of which could shift quickly.',
        ],
      },
    ],
  },
  {
    slug: 'shipping-lanes-adapt-as-trade-routes-shift',
    title: 'Shipping lanes adapt as global trade routes shift',
    subtitle:
      'Longer voyages, new ports and near-shoring are redrawing the map of how goods move around the world.',
    excerpt:
      'Disruptions at key chokepoints have pushed carriers to reroute vessels, raising costs and reshaping supply chains.',
    category: 'business',
    authorId: 'james-whitfield',
    publishedAt: '2026-04-05T07:30:00Z',
    image: '/images/port-shipping.png',
    imageAlt: 'Aerial view of a container port with cranes and stacked shipping containers',
    imageCaption: 'Container cranes at a major port, where volumes have shifted with new routes.',
    tags: ['Trade', 'Shipping', 'Supply chains'],
    intro:
      'Roughly 80 per cent of global trade by volume travels by sea. When a handful of narrow passages are disrupted, the effects ripple through prices on supermarket shelves thousands of miles away.',
    sections: [
      {
        id: 'chokepoints',
        heading: 'The problem with chokepoints',
        paragraphs: [
          'A small number of canals and straits carry a disproportionate share of maritime trade. Drought, conflict or a single grounded ship can force vessels onto much longer routes.',
          'Longer voyages tie up more ships for more days, effectively shrinking global capacity and pushing up freight rates.',
        ],
      },
      {
        id: 'nearshoring',
        heading: 'Closer to home',
        paragraphs: [
          'Many manufacturers are diversifying suppliers and moving some production closer to their main markets, a strategy known as near-shoring.',
          'The shift is gradual. Building factories and training workers takes years, and many supply chains remain deeply interconnected.',
        ],
      },
      {
        id: 'greener-shipping',
        heading: 'The push for greener shipping',
        paragraphs: [
          'Shipping accounts for a significant share of global emissions. New international rules are pushing carriers toward cleaner fuels and more efficient vessels.',
          'Ports are investing in shore power, allowing docked ships to switch off their engines and plug into the grid.',
        ],
      },
    ],
  },
  {
    slug: 'new-generation-vaccines-designed-in-weeks',
    title: 'A new generation of vaccines is being designed in weeks, not years',
    subtitle:
      'Platform technologies are transforming how quickly scientists can respond to emerging diseases, though testing still takes time.',
    excerpt:
      'Researchers can now design candidate vaccines within weeks of identifying a new pathogen. The challenge is everything that comes after.',
    category: 'health',
    authorId: 'sofia-lindqvist',
    publishedAt: '2026-04-07T12:00:00Z',
    image: '/images/hospital-lab.png',
    imageAlt: 'A medical researcher examining a vaccine vial in a laboratory',
    imageCaption: 'A researcher inspects a candidate vaccine sample in the laboratory.',
    tags: ['Vaccines', 'Medicine', 'Public health', 'Research'],
    editorsPick: true,
    intro:
      'Traditional vaccines could take a decade or more to develop. Today, using platform technologies, scientists can produce a candidate in a matter of weeks once a pathogen’s genetic sequence is known.',
    sections: [
      {
        id: 'what-is-a-platform',
        heading: 'What is a vaccine platform?',
        paragraphs: [
          'A platform is a reusable delivery system, such as messenger RNA or a harmless viral vector, into which instructions for a new target can be inserted.',
          'Because the platform itself has already been studied extensively, researchers can move faster on safety and manufacturing.',
        ],
      },
      {
        id: 'testing-still-matters',
        heading: 'Testing still matters',
        paragraphs: [
          'Speed in design does not eliminate the need for clinical trials. Vaccines must still be shown to be safe and effective in thousands of volunteers.',
          'Regulators have developed processes to run trial phases in parallel during emergencies without skipping steps.',
        ],
      },
      {
        id: 'beyond-infectious-disease',
        heading: 'Beyond infectious disease',
        paragraphs: [
          'The same technologies are being explored for personalised cancer treatments, which train the immune system to recognise a patient’s specific tumour.',
          'Early trial results have been encouraging, though larger studies are needed before such treatments become widely available.',
        ],
      },
    ],
  },
  {
    slug: 'why-a-twenty-minute-walk-matters',
    title: 'Why a 20-minute walk may matter more than you think',
    subtitle:
      'Research continues to show that modest, regular movement brings outsized benefits for heart health, mood and longevity.',
    excerpt:
      'You do not need a gym membership to see real benefits. The evidence for brisk daily walking keeps getting stronger.',
    category: 'health',
    authorId: 'sofia-lindqvist',
    publishedAt: '2026-04-02T06:00:00Z',
    image: '/images/running-health.png',
    imageAlt: 'A group of older adults jogging together in a park in the morning',
    imageCaption: 'Regular moderate exercise benefits people at every age.',
    tags: ['Fitness', 'Wellbeing', 'Heart health'],
    trendingRank: 6,
    intro:
      'Global health guidelines recommend at least 150 minutes of moderate activity a week. That works out to a little over 20 minutes a day, and for many people, a brisk walk is the easiest way to get there.',
    sections: [
      {
        id: 'the-evidence',
        heading: 'What the evidence shows',
        paragraphs: [
          'Large studies following hundreds of thousands of people have linked regular moderate activity with lower risk of heart disease, type 2 diabetes and several cancers.',
          'Some of the biggest gains appear when people go from doing almost nothing to doing a little. The first steps matter most.',
        ],
      },
      {
        id: 'mind-and-mood',
        heading: 'Mind and mood',
        paragraphs: [
          'Physical activity is consistently associated with improved mood and lower rates of depression and anxiety, and may support memory as we age.',
          'Walking outdoors, particularly in green spaces, appears to offer additional benefits for stress.',
        ],
      },
      {
        id: 'making-it-stick',
        heading: 'Making it stick',
        paragraphs: [
          'Experts suggest attaching walks to existing habits, such as a phone call or the commute, and walking with others for accountability.',
          'Anyone with a health condition should speak to a doctor before significantly changing their exercise routine.',
        ],
      },
    ],
  },
  {
    slug: 'excavation-reveals-lost-trading-city',
    title: 'Excavation reveals a trading city lost for 2,000 years',
    subtitle:
      'Pottery, coins and warehouse foundations suggest a bustling hub that connected inland producers with Mediterranean sea routes.',
    excerpt:
      'Archaeologists say the site could reshape understanding of regional trade networks in the ancient world.',
    category: 'history',
    authorId: 'marcus-chen',
    publishedAt: '2026-04-04T14:30:00Z',
    image: '/images/archaeology.png',
    imageAlt: 'Archaeologists excavating ancient stone ruins in afternoon sunlight',
    imageCaption: 'Excavators uncover the foundations of what appear to be storage buildings.',
    tags: ['Archaeology', 'Ancient world', 'Trade'],
    editorsPick: true,
    intro:
      'For centuries the low hill was farmland. Beneath it, archaeologists now say, lay the streets, warehouses and harbour walls of a city that traded goods across the ancient Mediterranean.',
    sections: [
      {
        id: 'the-discovery',
        heading: 'The discovery',
        paragraphs: [
          'Survey work using ground-penetrating radar first suggested a grid of buried walls. Excavations over three seasons have uncovered storage rooms, a paved road and fragments of imported amphorae.',
          'Coins found at the site span several centuries, suggesting the settlement thrived for generations before it was abandoned.',
        ],
      },
      {
        id: 'a-crossroads',
        heading: 'A crossroads of goods and people',
        paragraphs: [
          'Residue analysis of pottery points to olive oil, wine and fish sauce, staples of ancient trade. Some vessels came from workshops hundreds of miles away.',
          'Researchers believe the city linked inland agricultural regions with coastal merchants, acting as a warehouse and marketplace.',
        ],
      },
      {
        id: 'why-was-it-abandoned',
        heading: 'Why was it abandoned?',
        paragraphs: [
          'Sediment layers indicate that the nearby river shifted course, potentially cutting the city off from the waterways that sustained it.',
          'The team plans further work to determine whether environmental change, economic decline or conflict played the decisive role.',
        ],
      },
    ],
  },
  {
    slug: 'monks-who-saved-the-classics',
    title: 'The monks who saved the classics: inside Europe’s oldest libraries',
    subtitle:
      'Much of what we know of ancient literature survives because scribes copied it by hand, page by page, for centuries.',
    excerpt:
      'Monastic libraries preserved works of philosophy, science and poetry that might otherwise have vanished.',
    category: 'history',
    authorId: 'marcus-chen',
    publishedAt: '2026-03-30T10:00:00Z',
    image: '/images/ancient-library.png',
    imageAlt: 'Old manuscripts and leather-bound books in a historic library lit by a window',
    imageCaption: 'Manuscripts in a historic monastery library.',
    tags: ['Manuscripts', 'Medieval history', 'Libraries'],
    intro:
      'Ink, parchment and patience: for roughly a thousand years, these were the technologies that carried the written word from antiquity to the age of print.',
    sections: [
      {
        id: 'the-scriptorium',
        heading: 'Life in the scriptorium',
        paragraphs: [
          'Copying was slow, exacting work. A single large book could take a scribe months, and errors were sometimes copied along with the text.',
          'Notes left in the margins reveal the human side of the work, with scribes complaining of cold hands, poor light and aching backs.',
        ],
      },
      {
        id: 'what-survived',
        heading: 'What survived, and what did not',
        paragraphs: [
          'Only a fraction of ancient literature survives today. Some celebrated authors are known only through quotations in other works.',
          'Choices about what to copy reflected the priorities of each community, shaping the canon that later generations inherited.',
        ],
      },
      {
        id: 'digital-afterlife',
        heading: 'A digital afterlife',
        paragraphs: [
          'Libraries are now digitising manuscripts in high resolution, and imaging techniques can reveal text that was scraped away and written over.',
          'These hidden layers, known as palimpsests, have yielded previously unknown passages from ancient texts.',
        ],
      },
    ],
  },
  {
    slug: 'deep-sea-glows-most-animals-make-light',
    title: 'The deep sea glows: most ocean animals make their own light',
    subtitle:
      'A long-term survey found that roughly three-quarters of observed animals in the water column were bioluminescent.',
    excerpt:
      'In the darkest parts of the ocean, light is a language used to hunt, hide and find a mate.',
    category: 'facts',
    authorId: 'priya-raman',
    publishedAt: '2026-04-09T08:00:00Z',
    image: '/images/deep-ocean.png',
    imageAlt: 'Glowing bioluminescent jellyfish in the dark deep ocean',
    imageCaption: 'Bioluminescent jellyfish drifting in the deep ocean.',
    tags: ['Oceans', 'Biology', 'Bioluminescence'],
    editorsPick: true,
    trendingRank: 7,
    intro:
      'Sunlight fades to nothing a few hundred metres below the surface. Yet the deep ocean is far from dark: it flickers with the light of animals producing it themselves.',
    sections: [
      {
        id: 'how-common',
        heading: 'How common is it?',
        paragraphs: [
          'A study analysing hundreds of thousands of observations from remotely operated vehicles off California found that about 76 per cent of the animals observed were capable of producing light.',
          'Bioluminescence has evolved independently dozens of times across different groups, from bacteria to fish.',
        ],
      },
      {
        id: 'why-glow',
        heading: 'Why glow?',
        paragraphs: [
          'Some animals use light as a lure. The anglerfish dangles a glowing appendage to attract prey toward its jaws.',
          'Others use counter-illumination, lighting their bellies to match faint light from above and erase their silhouette from predators below.',
        ],
      },
      {
        id: 'blue-light',
        heading: 'Why it is mostly blue',
        paragraphs: [
          'Blue-green light travels farthest through seawater, so most marine bioluminescence falls in that range.',
          'A few species, such as some dragonfish, produce red light, which most deep-sea animals cannot see, giving them a private searchlight.',
        ],
      },
    ],
  },
  {
    slug: 'octopus-three-hearts-blue-blood-explained',
    title: 'Three hearts, blue blood and a brain in every arm: the octopus explained',
    subtitle:
      'The octopus is one of the most alien intelligences on Earth. Here is what makes it so remarkable.',
    excerpt:
      'From copper-based blood to arms that can act on their own, octopuses break many of the rules we take for granted.',
    category: 'facts',
    authorId: 'marcus-chen',
    publishedAt: '2026-04-01T09:30:00Z',
    image: '/images/octopus.png',
    imageAlt: 'Close-up of an octopus on a coral reef showing its textured skin and eye',
    imageCaption: 'An octopus can change colour and texture in a fraction of a second.',
    tags: ['Marine life', 'Animal intelligence', 'Biology'],
    trendingRank: 8,
    intro:
      'Octopuses last shared a common ancestor with humans more than 500 million years ago. Their intelligence evolved along an entirely separate path, and it shows.',
    sections: [
      {
        id: 'three-hearts',
        heading: 'Three hearts and blue blood',
        paragraphs: [
          'Two hearts pump blood through the gills while a third circulates it to the rest of the body.',
          'Their blood uses a copper-based protein called haemocyanin to carry oxygen, which gives it a blue colour and works well in cold, low-oxygen water.',
        ],
      },
      {
        id: 'thinking-arms',
        heading: 'Arms that think',
        paragraphs: [
          'Around two-thirds of an octopus’s neurons are located in its arms rather than its central brain. Each arm can taste, touch and react with remarkable independence.',
          'This distributed nervous system lets an octopus explore crevices and solve problems with several arms at once.',
        ],
      },
      {
        id: 'masters-of-disguise',
        heading: 'Masters of disguise',
        paragraphs: [
          'Specialised skin cells called chromatophores let octopuses change colour in milliseconds, while muscles alter skin texture to mimic rock or coral.',
          'Remarkably, most octopuses are thought to be colour-blind, and scientists are still investigating how they match their surroundings so precisely.',
        ],
      },
    ],
  },
  {
    slug: 'festival-season-opens-surge-international-cinema',
    title: 'Festival season opens with a surge of international cinema',
    subtitle:
      'Programmers say non-English-language films are drawing bigger audiences and bigger distribution deals than ever.',
    excerpt:
      'Subtitled films are no longer a niche. Streaming and a new generation of viewers have changed the market.',
    category: 'entertainment',
    authorId: 'amara-nwosu',
    publishedAt: '2026-04-10T19:00:00Z',
    image: '/images/film-festival.png',
    imageAlt: 'Photographers lining a red carpet at a film festival at dusk',
    imageCaption: 'Photographers await arrivals on the red carpet at the festival’s opening night.',
    tags: ['Film', 'Festivals', 'Streaming'],
    intro:
      'The red carpet looked familiar, but the line-up did not. More than half the films in competition this year are in languages other than English, and buyers are paying attention.',
    sections: [
      {
        id: 'subtitles-go-mainstream',
        heading: 'Subtitles go mainstream',
        paragraphs: [
          'Streaming platforms have made international series and films accessible worldwide, and younger viewers in particular appear comfortable reading subtitles.',
          'Distributors report rising demand for festival titles from markets that were once considered too small to justify a release.',
        ],
      },
      {
        id: 'new-voices',
        heading: 'New voices behind the camera',
        paragraphs: [
          'This year’s programme features a record number of debut directors, many of whom financed their films through international co-productions.',
          'Festival organisers say mentorship schemes and regional film funds have helped widen the talent pipeline.',
        ],
      },
      {
        id: 'cinema-vs-streaming',
        heading: 'Cinema versus streaming',
        paragraphs: [
          'Debate continues about whether festival films should premiere in cinemas or online. Many directors still see the big screen as essential.',
          'Hybrid releases, with short theatrical windows followed by streaming, are becoming the most common compromise.',
        ],
      },
    ],
  },
  {
    slug: 'stadium-tours-break-records-change-city-economies',
    title: 'Stadium tours are breaking records and changing city economies',
    subtitle:
      'Hotels, restaurants and transit systems feel the impact when a major tour comes to town.',
    excerpt:
      'The biggest concert tours now generate spending on the scale of major sporting events.',
    category: 'entertainment',
    authorId: 'amara-nwosu',
    publishedAt: '2026-04-06T17:30:00Z',
    image: '/images/concert.png',
    imageAlt: 'A packed stadium concert crowd with bright stage lights',
    imageCaption: 'Fans fill a stadium as the tour reaches its first stop of the season.',
    tags: ['Music', 'Live events', 'Tourism'],
    trendingRank: 9,
    intro:
      'When a global star books a stadium for three nights, the impact extends far beyond the ticket office. Cities are increasingly competing to host these tours.',
    sections: [
      {
        id: 'the-ripple-effect',
        heading: 'The ripple effect',
        paragraphs: [
          'Fans often travel long distances and stay overnight, spending on hotels, food, transport and merchandise. Local businesses report some of their busiest nights of the year.',
          'Economists caution that some of this spending would have happened anyway, and that estimates published by promoters can be generous.',
        ],
      },
      {
        id: 'ticket-prices',
        heading: 'The ticket price debate',
        paragraphs: [
          'Dynamic pricing, where ticket prices rise with demand, has frustrated many fans. Several governments are reviewing rules on resale and transparency.',
          'Artists have experimented with verified fan systems and capped resale prices to keep tickets in the hands of genuine supporters.',
        ],
      },
      {
        id: 'smaller-venues',
        heading: 'What about smaller venues?',
        paragraphs: [
          'While stadium tours thrive, many small venues where artists start their careers are struggling with rising costs.',
          'Industry groups have proposed levies on large-scale events to support grassroots venues, an idea gaining traction in several countries.',
        ],
      },
    ],
  },
]
