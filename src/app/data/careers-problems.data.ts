import { CodingCareerTrack, LocalWebProblem } from '../models/quiz.model';

export const CODING_CAREERS: CodingCareerTrack[] = [
  {
    id: 'career-frontend',
    title: 'Frontend Web Designer',
    category: 'design',
    categoryLabel: 'Design & Visuals',
    icon: 'palette',
    tagline: 'Turns ideas into colorful, readable websites that work smoothly on phones and laptops.',
    whatYouBuild: 'School portals, digital magazines, personal portfolios, and clean community notice boards.',
    dayInLife: 'Chooses readable fonts, tests color contrast so text pops, arranges headings and photos neatly, and checks mobile layouts.',
    toolsBeyondHtml: ['CSS Layouts', 'Responsive Grids', 'JavaScript Interactivity'],
    skillsAlreadyLearned: 'You already used <h1>–<h3>, style="background-color:...;color:...;", and card spacing in Quiz 5 and Project 1!',
    practiceQuizId: 'quiz5',
    practiceLabel: 'Practice Quiz 5: HTML Styles',
    miniChallengePrompt: 'Can you make a welcome banner for a Port Harcourt school club using dark green and warm gold?',
    miniChallengeHint: 'Use background-color:#064e3b; on the container and color:#fde68a; on your tagline paragraph.',
    sampleSnippet: `<header style="background-color:#064e3b;color:white;padding:18px;text-align:center;">
  <h1>Rivers Science Club</h1>
  <p style="color:#fde68a;">Building Clean Webpages Together</p>
</header>`
  },
  {
    id: 'career-civic',
    title: 'Civic & Community App Builder',
    category: 'community',
    categoryLabel: 'Community Builder',
    icon: 'location_city',
    tagline: 'Solves real neighborhood challenges—like flood warnings, bus routes, and clean-air trackers—using the web.',
    whatYouBuild: 'Street flood alert pages for Port Harcourt neighborhoods, local market price guides, and public health checklists.',
    dayInLife: 'Listens to neighbors and parents, organizes confusing information into clear bullet lists and links, and publishes fast pages for phones.',
    toolsBeyondHtml: ['Open Maps', 'Forms & Alerts', 'Lightweight Mobile Web'],
    skillsAlreadyLearned: 'You already practiced hyperlinks (<a href="...">), lists (<ul> / <li>), and structured sections in Quiz 4 & Project 1!',
    practiceQuizId: 'quiz4',
    practiceLabel: 'Practice Quiz 4: HTML Links',
    miniChallengePrompt: 'What HTML tag helps neighbors jump straight to an emergency phone or email contact at the bottom of a flood alert?',
    miniChallengeHint: 'Use <a href="#contact"> or <a href="mailto:..."> with clear descriptive link text.',
    sampleSnippet: `<section style="background-color:#fffbeb;padding:16px;border-radius:12px;">
  <h2>Rumuokoro Rain Alert</h2>
  <p>Avoid blocked side drains after heavy rainfall.</p>
  <a href="#help" style="color:#b45309;">See Safe Route</a>
</section>`
  },
  {
    id: 'career-ux',
    title: 'UI / UX Product Designer',
    category: 'design',
    categoryLabel: 'Design & Visuals',
    icon: 'touch_app',
    tagline: 'Plans how websites feel so even first-time visitors and grandparents can find answers in seconds.',
    whatYouBuild: 'Clear buttons, step-by-step wizards, readable school dashboards, and kid-friendly learning apps.',
    dayInLife: 'Sketches screens on paper first, tests whether buttons are big enough for thumbs, and simplifies confusing walls of text.',
    toolsBeyondHtml: ['Wireframing', 'User Testing', 'Design Systems'],
    skillsAlreadyLearned: 'You already mastered webpage hierarchy (<h1> before <h2> before <p>) and clear labels in Quiz 2!',
    practiceQuizId: 'quiz2',
    practiceLabel: 'Practice Quiz 2: First HTML Code',
    miniChallengePrompt: 'Why should a page never put tiny pale-yellow text on a white background?',
    miniChallengeHint: 'Low contrast strains eyes—UI/UX designers pair dark text on light cards or light text on dark banners.',
    sampleSnippet: `<div style="background-color:white;padding:16px;border:1px solid #cbd5e1;border-radius:12px;">
  <h2 style="color:#0f172a;">Clear Card Title</h2>
  <p style="color:#334155;">High contrast makes reading effortless outdoors!</p>
</div>`
  },
  {
    id: 'career-a11y',
    title: 'Web Accessibility & Quality Specialist',
    category: 'engineering',
    categoryLabel: 'Logic & Engineering',
    icon: 'verified_user',
    tagline: 'Makes sure websites work for everyone—including blind screen-reader users and families on slow 3G data.',
    whatYouBuild: 'Fast, inclusive Nigerian websites where every image has descriptive alt text and every page declares lang="en-NG".',
    dayInLife: 'Checks HTML attributes, tests pages with images turned off, verifies hover title tooltips, and catches broken links before launch.',
    toolsBeyondHtml: ['Screen Readers', 'Speed Audits', 'Semantic HTML'],
    skillsAlreadyLearned: 'You already mastered alt, width, height, lang, and title attributes in Quiz 3 and Quiz 6!',
    practiceQuizId: 'quiz6',
    practiceLabel: 'Practice Quiz 6: HTML Attributes',
    miniChallengePrompt: 'If a student opens a school page on slow mobile data and a photo fails to load, what saves the day?',
    miniChallengeHint: 'The alt="..." attribute inside <img> displays clear descriptive text in place of the missing image!',
    sampleSnippet: `<html lang="en-NG">
<body>
  <img src="school_map.jpg" alt="Safe walking path to Choba gate" width="200" height="120">
</body>
</html>`
  },
  {
    id: 'career-edtech',
    title: 'Educational Game & Story Creator',
    category: 'community',
    categoryLabel: 'Community Builder',
    icon: 'sports_esports',
    tagline: 'Turns school subjects like science, Nigerian history, and maths into playful interactive webpages.',
    whatYouBuild: 'Interactive revision hubs, illustrated storybooks, BECE & Common Entrance quizzes, and coding labs just like this app!',
    dayInLife: 'Writes friendly explanations, pairs pictures with captions, tests ideas with classmates, and celebrates student wins.',
    toolsBeyondHtml: ['Interactive Logic', 'Canvas Graphics', 'Audio & Animation'],
    skillsAlreadyLearned: 'You already practiced combining images, headings, and tooltips across Quiz 3 & Project 1!',
    practiceQuizId: 'quiz3',
    practiceLabel: 'Practice Quiz 3: HTML Images',
    miniChallengePrompt: 'How can you add a helpful clue that pops up when a student hovers over a quiz word?',
    miniChallengeHint: 'Add the title="Your clue here" attribute inside a <p> or <a> tag!',
    sampleSnippet: `<section style="background-color:#eef2ff;padding:16px;border-radius:12px;">
  <h2>Nigerian States Explorer</h2>
  <p title="Port Harcourt is the capital of Rivers State!">Hover here for a Rivers State clue!</p>
</section>`
  },
  {
    id: 'career-fullstack',
    title: 'Full-Stack Web Engineer',
    category: 'engineering',
    categoryLabel: 'Logic & Engineering',
    icon: 'dns',
    tagline: 'Connects beautiful HTML webpages to live servers and databases so neighborhoods can save and share updates.',
    whatYouBuild: 'Live school leaderboards, shared community bulletin boards, and e-commerce stores for local artisans.',
    dayInLife: 'Builds clean HTML pages for users, writes server APIs that store scores or alerts safely, and tests everything end-to-end.',
    toolsBeyondHtml: ['TypeScript & APIs', 'Databases', 'Cloud Hosting'],
    skillsAlreadyLearned: 'You already understand the full webpage skeleton (<!DOCTYPE html>, <html>, <head>, <body>) from Quiz 1 & Quiz 2!',
    practiceQuizId: 'quiz1',
    practiceLabel: 'Practice Quiz 1: HTML Foundations',
    miniChallengePrompt: 'Where does the visible content live before a backend server sends data into a webpage?',
    miniChallengeHint: 'Inside the <body>...</body> container after <!DOCTYPE html> and <html>!',
    sampleSnippet: `<!DOCTYPE html>
<html lang="en">
<body>
  <h1 style="color:#1e1b4b;">Live Community Noticeboard</h1>
  <p>Ready to connect neighborhood updates!</p>
</body>
</html>`
  }
];

export const LOCAL_WEB_PROBLEMS: LocalWebProblem[] = [
  {
    id: 'ph-flood-watch',
    title: 'Port Harcourt Flood & Drain Watch',
    locationFocus: 'Port Harcourt · Rumuokoro, Ada George & Mile 1',
    icon: 'water_drop',
    relatableStory: 'During heavy Rivers State rainfall, busy roads like Ada George, Rumuokoro Junction, and Mile 1 can flood quickly when gutters are blocked—making school runs and market trips stressful.',
    whoItHelps: 'Parents driving kids to school, students walking home, and street sanitation volunteers.',
    webSolutionSummary: 'A fast-loading, high-contrast neighborhood webpage listing flooded spots, clear detour routes, and a link to report blocked drains.',
    defaultNeighborhood: 'Rumuokoro & Ada George',
    baseHeaderHtml: `<!DOCTYPE html>
<html lang="en-NG">
<body style="background-color:#f8fafc;font-family:verdana;padding:16px;">
<header style="background-color:#0f172a;color:white;text-align:center;padding:20px;border-radius:16px;">
  <h1>__AREA__ Rain &amp; Drain Watch</h1>
  <p style="color:#fde68a;">Community Street Safety Board · Port Harcourt</p>
</header>`,
    baseHeaderJuniorHtml: `<!DOCTYPE html>
<html lang="en-NG">
<body>
<header style="background-color:#0f172a;color:white;padding:16px;text-align:center;">
  <h1>__AREA__ Rain Watch</h1>
  <p>Port Harcourt Street Safety</p>
</header>`,
    modules: [
      {
        id: 'flood-alert-box',
        label: 'High-Water Warning Card',
        tagSummary: '<section> + <h2> + <p>',
        description: 'Shows an unmistakable amber warning banner so drivers spot flooded junctions right away.',
        htmlBlock: `<section style="background-color:#fffbeb;padding:18px;border-radius:14px;margin:14px 0;border:1px solid #fde68a;">
  <h2 style="color:#92400e;">Today's Rain Status: Caution</h2>
  <p style="color:#451a03;">Heavy afternoon rain reported near __AREA__. Allow 20 extra minutes for school pickup.</p>
</section>`,
        juniorHtmlBlock: `<section style="background-color:#fffbeb;padding:14px;">
  <h2>Rain Status: Caution</h2>
  <p>Heavy rain near __AREA__. Walk carefully!</p>
</section>`
      },
      {
        id: 'flood-hotspots',
        label: 'Blocked Gutter & Safe Route List',
        tagSummary: '<ul> + <li>',
        description: 'Organizes which lanes have standing water and which dry streets to use instead.',
        htmlBlock: `<section style="background-color:white;padding:18px;border-radius:14px;margin:14px 0;border:1px solid #e2e8f0;">
  <h2 style="color:#0f172a;">Street &amp; Gutter Updates</h2>
  <ul style="color:#334155;">
    <li>Use elevated pedestrian walkway by __AREA__ roundabout</li>
    <li>Keep plastic bottles out of side drains to stop flooding</li>
    <li>Avoid deep puddles where open gutters are hidden</li>
  </ul>
</section>`,
        juniorHtmlBlock: `<section style="background-color:white;padding:14px;">
  <h2>Safe Route List</h2>
  <ul>
    <li>Use high walkway at __AREA__</li>
    <li>Keep bottles out of gutters</li>
  </ul>
</section>`
      },
      {
        id: 'flood-report-footer',
        label: 'Report Blocked Drain Link',
        tagSummary: '<footer> + <a href>',
        description: 'Gives neighbors a one-tap link with a tooltip to alert the community cleanup team.',
        htmlBlock: `<footer style="background-color:#1e293b;color:#e2e8f0;text-align:center;padding:16px;border-radius:14px;">
  <p>Spot a blocked gutter? Help your street stay dry!</p>
  <a href="mailto:drainwatch@youngappbuilders.ng" title="Send a street alert" style="color:#fbbf24;">Report Blocked Drain</a>
</footer>`,
        juniorHtmlBlock: `<footer style="background-color:#1e293b;color:white;padding:14px;text-align:center;">
  <p>Keep our street dry!</p>
  <a href="mailto:drainwatch@youngappbuilders.ng" style="color:#fbbf24;">Report Drain</a>
</footer>`
      }
    ],
    understandingCheck: {
      question: 'Why did we put the Port Harcourt street updates inside <ul> and <li> tags instead of one long paragraph?',
      options: [
        'Bullet points let busy parents and students scan safe routes in 3 seconds',
        'Because <ul> turns off all rain in Rivers State',
        'Because <p> tags do not work on Nigerian phones'
      ],
      correctIndex: 0,
      explanation: 'Clear bullet lists help people scan urgent safety routes quickly on a small phone screen!'
    }
  },
  {
    id: 'ng-power-study',
    title: 'NEPA / Light & Solar Study Timetable',
    locationFocus: 'Port Harcourt (Elekahia, Rumuola) & Nigeria',
    icon: 'bolt',
    relatableStory: 'When electricity fluctuates in Elekahia or Rumuola, kids often lose study light right before homework or struggle to know which neighborhood center has solar charging for tablets.',
    whoItHelps: 'Primary & JSS/SS students planning evening homework and parents charging study devices.',
    webSolutionSummary: 'A lightweight neighborhood light-schedule board listing expected power windows, solar study spots, and offline homework tips.',
    defaultNeighborhood: 'Elekahia & Rumuola',
    baseHeaderHtml: `<!DOCTYPE html>
<html lang="en-NG">
<body style="background-color:#f8fafc;font-family:verdana;padding:16px;">
<header style="background-color:#312e81;color:white;text-align:center;padding:20px;border-radius:16px;">
  <h1>__AREA__ Study &amp; Power Hub</h1>
  <p style="color:#c7d2fe;">Smart Homework &amp; Solar Charging Guide</p>
</header>`,
    baseHeaderJuniorHtml: `<!DOCTYPE html>
<html lang="en-NG">
<body>
<header style="background-color:#312e81;color:white;padding:16px;text-align:center;">
  <h1>__AREA__ Study Hub</h1>
  <p>Light &amp; Homework Timetable</p>
</header>`,
    modules: [
      {
        id: 'power-schedule',
        label: 'Power & Charging Schedule',
        tagSummary: '<section> + <ul> + <li>',
        description: 'Lists today’s evening power window and nearby solar-powered library hours.',
        htmlBlock: `<section style="background-color:white;padding:18px;border-radius:14px;margin:14px 0;border:1px solid #e2e8f0;">
  <h2 style="color:#312e81;">Today's Charging &amp; Study Times</h2>
  <ul style="color:#334155;">
    <li>4:00 PM – 6:00 PM: Charge tablets &amp; rechargeable study lamps</li>
    <li>6:30 PM – 8:00 PM: Community Solar Reading Room open in __AREA__</li>
    <li>8:00 PM: Offline notebook revision (zero battery needed!)</li>
  </ul>
</section>`,
        juniorHtmlBlock: `<section style="background-color:white;padding:14px;">
  <h2>Study Times</h2>
  <ul>
    <li>4:00 PM: Charge study lamps</li>
    <li>6:30 PM: Solar Reading Room in __AREA__</li>
  </ul>
</section>`
      },
      {
        id: 'power-saver-tip',
        label: 'Battery-Saving Study Tip Card',
        tagSummary: '<div> + <h3>',
        description: 'Shares practical tips so students can finish HTML practice even when light goes off.',
        htmlBlock: `<div style="background-color:#ecfdf5;padding:16px;border-radius:14px;margin:14px 0;border:1px solid #a7f3d0;">
  <h3 style="color:#065f46;">Low-Battery Pro Tip</h3>
  <p style="color:#064e3b;">Lower screen brightness and save your HTML files offline so you can open them anytime without data or Wi-Fi!</p>
</div>`,
        juniorHtmlBlock: `<div style="background-color:#ecfdf5;padding:14px;">
  <h3>Battery Tip</h3>
  <p>Save your HTML files offline to practice anytime!</p>
</div>`
      },
      {
        id: 'power-contact',
        label: 'Study Group Coordinator Link',
        tagSummary: '<footer> + <a>',
        description: 'Helps students message their school study club coordinator for solar desk slots.',
        htmlBlock: `<footer style="background-color:#0f172a;color:#e2e8f0;text-align:center;padding:16px;border-radius:14px;">
  <p>Need a quiet solar lamp desk in __AREA__?</p>
  <a href="mailto:studyhub@youngappbuilders.ng" title="Book a solar reading desk" style="color:#fde047;">Ask Study Coordinator</a>
</footer>`,
        juniorHtmlBlock: `<footer style="background-color:#0f172a;color:white;padding:14px;text-align:center;">
  <p>Join our solar study club!</p>
  <a href="mailto:studyhub@youngappbuilders.ng" style="color:#fde047;">Email Coordinator</a>
</footer>`
      }
    ],
    understandingCheck: {
      question: 'Why is a simple HTML page with clean text and no heavy videos great for Nigeria’s power & data realities?',
      options: [
        'It loads instantly on low mobile data and uses almost zero phone battery',
        'Because HTML pages automatically charge phone batteries',
        'Because CSS style attributes disable the screen'
      ],
      correctIndex: 0,
      explanation: 'Lightweight HTML webpages load in milliseconds even on 3G networks and save battery life!'
    }
  },
  {
    id: 'ph-wakasafe-transit',
    title: 'WakaSafe: Port Harcourt Bus & Kekeh Guide',
    locationFocus: 'Port Harcourt · Choba, Rumuola, Garrison & GRA',
    icon: 'directions_bus',
    relatableStory: 'New students or visitors moving between Choba, Rumuokoro, Rumuola, Garrison, and GRA often do not know standard bus/kekeh stops or fair transport prices.',
    whoItHelps: 'Students commuting to coding clubs, parents, and visitors navigating Port Harcourt.',
    webSolutionSummary: 'A clear Port Harcourt route & fare card showing stops, estimated fares, and safety tips.',
    defaultNeighborhood: 'Choba to Garrison',
    baseHeaderHtml: `<!DOCTYPE html>
<html lang="en-NG">
<body style="background-color:#f0f9ff;font-family:verdana;padding:16px;">
<header style="background-color:#0369a1;color:white;text-align:center;padding:20px;border-radius:16px;">
  <h1>WakaSafe PH · __AREA__</h1>
  <p style="color:#bae6fd;">Clear Bus &amp; Kekeh Route Helper</p>
</header>`,
    baseHeaderJuniorHtml: `<!DOCTYPE html>
<html lang="en-NG">
<body>
<header style="background-color:#0369a1;color:white;padding:16px;text-align:center;">
  <h1>WakaSafe PH · __AREA__</h1>
  <p>Bus &amp; Kekeh Guide</p>
</header>`,
    modules: [
      {
        id: 'transit-fares',
        label: 'Popular Stops & Fare Card',
        tagSummary: '<div> + <h3> + <ul>',
        description: 'Lists clear bus and kekeh stops along East-West Road and Aba Road.',
        htmlBlock: `<section style="background-color:white;padding:18px;border-radius:14px;margin:14px 0;border:1px solid #bae6fd;">
  <h2 style="color:#0c4a6e;">Key Stops: __AREA__ Corridor</h2>
  <ul style="color:#334155;">
    <li>Choba Junction &rarr; Rumuokoro Park (Bus / Kekeh hub)</li>
    <li>Rumuokoro &rarr; Rumuola Flyover &rarr; Garrison Junction</li>
    <li>Garrison &rarr; New GRA / Olu Obasanjo Road</li>
  </ul>
</section>`,
        juniorHtmlBlock: `<section style="background-color:white;padding:14px;">
  <h2>Key Stops: __AREA__</h2>
  <ul>
    <li>Choba to Rumuokoro</li>
    <li>Rumuokoro to Garrison</li>
  </ul>
</section>`
      },
      {
        id: 'transit-safety',
        label: 'Student Travel Safety Box',
        tagSummary: '<section> + <p>',
        description: 'Reminds kids and teens of smart, safe transit habits in Port Harcourt.',
        htmlBlock: `<div style="background-color:#fffbeb;padding:16px;border-radius:14px;margin:14px 0;border:1px solid #fde68a;">
  <h3 style="color:#92400e;">Smart Rider Checklist</h3>
  <p style="color:#451a03;">Board at well-lit parks, keep change ready before entering kekeh, and share your stop name with family.</p>
</div>`,
        juniorHtmlBlock: `<div style="background-color:#fffbeb;padding:14px;">
  <h3>Rider Tip</h3>
  <p>Board at bright parks and tell family your bus stop!</p>
</div>`
      },
      {
        id: 'transit-map-link',
        label: 'Park Help Desk Link',
        tagSummary: '<footer> + <a title>',
        description: 'Adds a helpful footer contact link with an explanatory hover tooltip.',
        htmlBlock: `<footer style="background-color:#0f172a;color:#e0f2fe;text-align:center;padding:16px;border-radius:14px;">
  <p>Updated weekly by Young App Builders in Rivers State</p>
  <a href="mailto:wakasafe@youngappbuilders.ng" title="Suggest a Port Harcourt bus stop update" style="color:#38bdf8;">Suggest a Route Update</a>
</footer>`,
        juniorHtmlBlock: `<footer style="background-color:#0f172a;color:white;padding:14px;text-align:center;">
  <p>Young App Builders Transit Helper</p>
  <a href="mailto:wakasafe@youngappbuilders.ng" style="color:#38bdf8;">Update Route</a>
</footer>`
      }
    ],
    understandingCheck: {
      question: 'Why does adding title="Suggest a Port Harcourt bus stop update" on the <a> link help travelers?',
      options: [
        'It pops up a helpful tooltip explaining what clicking the link will do',
        'It changes the bus fare automatically',
        'It deletes the list of stops'
      ],
      correctIndex: 0,
      explanation: 'The title attribute gives users extra confidence about where a link leads before they click!'
    }
  },
  {
    id: 'ph-market-prices',
    title: 'Mile 1 & Oil Mill Market Price Board',
    locationFocus: 'Port Harcourt · Mile 1 & Oil Mill Markets',
    icon: 'shopping_basket',
    relatableStory: 'Food prices change every week at Mile 1, Creek Road, and Oil Mill markets. Families waste transport fare visiting multiple stalls just to check staple prices.',
    whoItHelps: 'Mums, dads, older teens shopping for home, and local fresh food sellers.',
    webSolutionSummary: 'A clean weekly price-check board for garri, plantain, tomatoes, and fresh fish, with an accessible market photo.',
    defaultNeighborhood: 'Mile 1 & Oil Mill',
    baseHeaderHtml: `<!DOCTYPE html>
<html lang="en-NG">
<body style="background-color:#fffbeb;font-family:verdana;padding:16px;">
<header style="background-color:#78350f;color:white;text-align:center;padding:20px;border-radius:16px;">
  <h1>__AREA__ Food Price Board</h1>
  <p style="color:#fde68a;">Fresh Weekly Staples · Port Harcourt</p>
</header>`,
    baseHeaderJuniorHtml: `<!DOCTYPE html>
<html lang="en-NG">
<body>
<header style="background-color:#78350f;color:white;padding:16px;text-align:center;">
  <h1>__AREA__ Market Board</h1>
  <p>Weekly Food Prices</p>
</header>`,
    modules: [
      {
        id: 'market-photo',
        label: 'Market Showcase Picture',
        tagSummary: '<img src alt width height>',
        description: 'Displays a market visual with descriptive alt text so shoppers understand even without images.',
        htmlBlock: `<section style="background-color:white;padding:18px;border-radius:14px;margin:14px 0;border:1px solid #fde68a;">
  <img src="portfolio_showcase.jpg" alt="Fresh market notebook and weekly food price list" width="200" height="115" style="border-radius:12px;">
  <h2 style="color:#78350f;">This Week's Market Notes</h2>
  <p style="color:#451a03;">Oil Mill Market opens early every Wednesday and Saturday for bulk garri, plantain, and fresh vegetables.</p>
</section>`,
        juniorHtmlBlock: `<section style="background-color:white;padding:14px;">
  <img src="portfolio_showcase.jpg" alt="Weekly market list notebook" width="180" height="110">
  <h2>Market Notes</h2>
  <p>Oil Mill Market is open Wednesday and Saturday!</p>
</section>`
      },
      {
        id: 'market-list',
        label: 'Staple Food Checklist',
        tagSummary: '<ul> + <li>',
        description: 'Lists everyday Nigerian kitchen staples cleanly so parents can budget before leaving home.',
        htmlBlock: `<section style="background-color:white;padding:18px;border-radius:14px;margin:14px 0;border:1px solid #e2e8f0;">
  <h2 style="color:#78350f;">__AREA__ Basket Checklist</h2>
  <ul style="color:#334155;">
    <li>Yellow Garri (Paint Bucket) — Compare Mile 1 vs Oil Mill</li>
    <li>Ripe &amp; Unripe Plantain Bunch — Fresh farm delivery</li>
    <li>Tomatoes, Pepper &amp; Fresh Fish — Morning stall prices</li>
  </ul>
</section>`,
        juniorHtmlBlock: `<section style="background-color:white;padding:14px;">
  <h2>Food Checklist</h2>
  <ul>
    <li>Yellow Garri</li>
    <li>Fresh Plantain &amp; Fish</li>
  </ul>
</section>`
      },
      {
        id: 'market-footer',
        label: 'Vendor Price Update Link',
        tagSummary: '<footer> + <a>',
        description: 'Lets local market helpers submit updated weekly stall prices.',
        htmlBlock: `<footer style="background-color:#451a03;color:#fef3c7;text-align:center;padding:16px;border-radius:14px;">
  <p>Helping Port Harcourt families shop smart</p>
  <a href="mailto:marketwatch@youngappbuilders.ng" title="Send this week's market price" style="color:#fde047;">Share Today's Price</a>
</footer>`,
        juniorHtmlBlock: `<footer style="background-color:#451a03;color:white;padding:14px;text-align:center;">
  <p>Shop smart in Port Harcourt!</p>
  <a href="mailto:marketwatch@youngappbuilders.ng" style="color:#fde047;">Share Price</a>
</footer>`
      }
    ],
    understandingCheck: {
      question: 'Why must the market photo <img> include alt="Fresh market notebook and weekly food price list"?',
      options: [
        'So screen readers and slow phones still understand what the photo shows',
        'To make tomatoes grow faster',
        'To turn the header into a hyperlink'
      ],
      correctIndex: 0,
      explanation: 'Every <img> requires alt text for accessibility and slow-connection fallback!'
    }
  },
  {
    id: 'ph-clean-air',
    title: 'Clean Air (Soot Watch) & Tree-Planting Club',
    locationFocus: 'Port Harcourt · Rivers State Schools',
    icon: 'park',
    relatableStory: 'Many children in Port Harcourt have seen dark morning dust ("black soot") on windowsills and balconies. Schools want simple air-care reminders and tree-planting clubs kids can join.',
    whoItHelps: 'Schoolchildren, asthma-aware families, science teachers, and eco-clubs in Rivers State.',
    webSolutionSummary: 'A positive action webpage combining morning clean-air habits with a school tree-planting pledge board.',
    defaultNeighborhood: 'GRA & Trans-Amadi',
    baseHeaderHtml: `<!DOCTYPE html>
<html lang="en-NG">
<body style="background-color:#f0fdf4;font-family:verdana;padding:16px;">
<header style="background-color:#064e3b;color:white;text-align:center;padding:20px;border-radius:16px;">
  <h1>__AREA__ Clean Air &amp; Green Club</h1>
  <p style="color:#a7f3d0;">Healthy Lungs &amp; School Trees · Port Harcourt</p>
</header>`,
    baseHeaderJuniorHtml: `<!DOCTYPE html>
<html lang="en-NG">
<body>
<header style="background-color:#064e3b;color:white;padding:16px;text-align:center;">
  <h1>__AREA__ Green Club</h1>
  <p>Clean Air for Port Harcourt</p>
</header>`,
    modules: [
      {
        id: 'air-habits',
        label: 'Daily Clean-Air Health Card',
        tagSummary: '<section> + <h2> + <ul>',
        description: 'Gives students three easy ways to protect their lungs on hazy mornings.',
        htmlBlock: `<section style="background-color:white;padding:18px;border-radius:14px;margin:14px 0;border:1px solid #bbf7d0;">
  <h2 style="color:#065f46;">Daily Clean-Air Habits</h2>
  <ul style="color:#1e293b;">
    <li>Keep windows wiped with a damp cloth on hazy mornings</li>
    <li>Drink plenty of clean water and wear a mask if dust is thick</li>
    <li>Play indoor sports if air looks smoky outside</li>
  </ul>
</section>`,
        juniorHtmlBlock: `<section style="background-color:white;padding:14px;">
  <h2>Clean Air Habits</h2>
  <ul>
    <li>Drink clean water daily</li>
    <li>Wear a mask on smoky mornings</li>
  </ul>
</section>`
      },
      {
        id: 'tree-pledge',
        label: 'School Tree-Planting Pledge Box',
        tagSummary: '<div> + <h3> + <p>',
        description: 'Celebrates planting shade and fruit trees around Port Harcourt schoolyards.',
        htmlBlock: `<div style="background-color:#ecfdf5;padding:16px;border-radius:14px;margin:14px 0;border:1px solid #6ee7b7;">
  <h3 style="color:#064e3b;">__AREA__ Tree Pledge: 50 Seedlings</h3>
  <p style="color:#065f46;">Every class plants two mango or palm seedlings this term to keep our compound cool and green!</p>
</div>`,
        juniorHtmlBlock: `<div style="background-color:#ecfdf5;padding:14px;">
  <h3>Tree Pledge</h3>
  <p>Every class plants two seedlings in __AREA__!</p>
</div>`
      },
      {
        id: 'eco-join',
        label: 'Join the Green Club Link',
        tagSummary: '<footer> + <a>',
        description: 'Lets any pupil sign up with their science teacher to join the eco-club.',
        htmlBlock: `<footer style="background-color:#064e3b;color:#ecfdf5;text-align:center;padding:16px;border-radius:14px;">
  <p>Young voices can protect Rivers State skies!</p>
  <a href="mailto:greenclub@youngappbuilders.ng" title="Join a school tree-planting team" style="color:#fde047;">Join Clean Air Club</a>
</footer>`,
        juniorHtmlBlock: `<footer style="background-color:#064e3b;color:white;padding:14px;text-align:center;">
  <p>Protect our green schools!</p>
  <a href="mailto:greenclub@youngappbuilders.ng" style="color:#fde047;">Join Club</a>
</footer>`
      }
    ],
    understandingCheck: {
      question: 'How does <div style="background-color:#ecfdf5;padding:16px;"> improve the Tree-Planting Pledge section?',
      options: [
        'It wraps the pledge inside a distinct soft-green card with comfortable breathing room',
        'It removes all text inside the paragraph',
        'It converts the text into an image file'
      ],
      correctIndex: 0,
      explanation: 'Styling a <div> container with background-color and padding turns important callouts into clear visual cards!'
    }
  },
  {
    id: 'ng-bookswap-hub',
    title: 'BookSwap & Exam Prep Study Hub',
    locationFocus: 'Port Harcourt, Lagos, Abuja & All Nigeria',
    icon: 'menu_book',
    relatableStory: 'Textbooks and BECE / Common Entrance past question booklets are expensive when students finish a class and leave old books unused at home.',
    whoItHelps: 'Primary 4–6 and JSS 1–3 students swapping clean textbooks and sharing study notes.',
    webSolutionSummary: 'A neighborhood school-book swap catalog with subject lists, revision tips, and a teacher-monitored swap link.',
    defaultNeighborhood: 'D-Line & Diobu',
    baseHeaderHtml: `<!DOCTYPE html>
<html lang="en-NG">
<body style="background-color:#f5f3ff;font-family:verdana;padding:16px;">
<header style="background-color:#4c1d95;color:white;text-align:center;padding:20px;border-radius:16px;">
  <h1>__AREA__ BookSwap &amp; Prep Hub</h1>
  <p style="color:#ddd6fe;">Share Textbooks · Ace Common Entrance &amp; BECE</p>
</header>`,
    baseHeaderJuniorHtml: `<!DOCTYPE html>
<html lang="en-NG">
<body>
<header style="background-color:#4c1d95;color:white;padding:16px;text-align:center;">
  <h1>__AREA__ BookSwap</h1>
  <p>Share School Books</p>
</header>`,
    modules: [
      {
        id: 'book-list',
        label: 'Available Textbooks List',
        tagSummary: '<section> + <ul> + <li>',
        description: 'Lists free books ready to pass down from JSS 3 and Primary 6 graduates.',
        htmlBlock: `<section style="background-color:white;padding:18px;border-radius:14px;margin:14px 0;border:1px solid #ddd6fe;">
  <h2 style="color:#4c1d95;">Books Ready to Swap in __AREA__</h2>
  <ul style="color:#334155;">
    <li>New General Mathematics JSS 1 &amp; JSS 2</li>
    <li>Basic Science &amp; Technology Workbook (Clean Copy)</li>
    <li>Quantitative &amp; Verbal Reasoning Past Questions</li>
  </ul>
</section>`,
        juniorHtmlBlock: `<section style="background-color:white;padding:14px;">
  <h2>Books in __AREA__</h2>
  <ul>
    <li>JSS 1 Mathematics</li>
    <li>Basic Science Workbook</li>
  </ul>
</section>`
      },
      {
        id: 'exam-corner',
        label: 'Weekly Revision Tip Card',
        tagSummary: '<div> + <h3>',
        description: 'Shares quick 15-minute study habits that cost zero mobile data.',
        htmlBlock: `<div style="background-color:#eef2ff;padding:16px;border-radius:14px;margin:14px 0;border:1px solid #c7d2fe;">
  <h3 style="color:#312e81;">BECE &amp; Primary 6 Study Formula</h3>
  <p style="color:#1e293b;">Teach one topic you learned today to a younger sibling or friend—teaching helps your brain remember twice as fast!</p>
</div>`,
        juniorHtmlBlock: `<div style="background-color:#eef2ff;padding:14px;">
  <h3>Study Formula</h3>
  <p>Explain what you learned today to a friend!</p>
</div>`
      },
      {
        id: 'book-coordinator',
        label: 'School Library Swap Link',
        tagSummary: '<footer> + <a>',
        description: 'Connects families to their school librarian or PTA coordinator to trade books safely.',
        htmlBlock: `<footer style="background-color:#1e1b4b;color:#ede9fe;text-align:center;padding:16px;border-radius:14px;">
  <p>All swaps happen safely at school pickup with parents</p>
  <a href="mailto:bookswap@youngappbuilders.ng" title="Request or donate a school textbook" style="color:#fde047;">Request or Donate a Book</a>
</footer>`,
        juniorHtmlBlock: `<footer style="background-color:#1e1b4b;color:white;padding:14px;text-align:center;">
  <p>Safe parent-approved book swaps</p>
  <a href="mailto:bookswap@youngappbuilders.ng" style="color:#fde047;">Request Book</a>
</footer>`
      }
    ],
    understandingCheck: {
      question: 'Why does <html lang="en-NG"> start this Nigerian student study webpage?',
      options: [
        'It tells browsers the webpage is written in Nigerian English',
        'It automatically prints all textbooks',
        'It replaces the need for a closing </html> tag'
      ],
      correctIndex: 0,
      explanation: 'lang="en-NG" combines the English language code (en) with the Nigeria country code (NG)!'
    }
  }
];
