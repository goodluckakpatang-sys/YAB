export interface ResearchLabStep {
  stepNumber: number;
  title: string;
  instruction: string;
  standardCode: string;
  juniorCode: string;
  memoryGoal: string;
  memoryRequiredTokens: string[];
  tip: string;
}

export interface ResearchLabProject {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  category: 'School' | 'Home' | 'Community' | 'Culture' | 'Capstone';
  icon: string;
  difficultyLabel: 'Starter' | 'Builder' | 'Creator' | 'Champion';
  problemStory: string;
  whoItHelps: string;
  researchPrompt: string;
  tagsMastered: string[];
  steps: ResearchLabStep[];
}

export const RESEARCH_LAB_PROJECTS: ResearchLabProject[] = [
  {
    id: 'rl-homework-board',
    order: 1,
    title: 'Homework & Exam Timetable Board',
    subtitle: 'Never miss a school assignment or test date again',
    category: 'School',
    icon: 'event_note',
    difficultyLabel: 'Starter',
    problemStory:
      'Many pupils forget which homework is due tomorrow or which subject has a test on Friday. A simple, colorful webpage on a parent or teacher phone keeps every deadline crystal clear!',
    whoItHelps: 'Primary & JSS classmates and parents at home',
    researchPrompt: 'Which school subject homework do students in your class forget most often?',
    tagsMastered: ['<!DOCTYPE html>', '<header>', '<h1>', '<h2>', '<ul>', '<li>'],
    steps: [
      {
        stepNumber: 1,
        title: 'Create the School Header Banner',
        instruction: 'Start your HTML5 page and build a deep indigo welcome banner with your class title.',
        standardCode: `<!DOCTYPE html>
<html lang="en">
<body style="font-family:verdana;background:#f8fafc;padding:16px;">
<header style="background:#312e81;color:white;padding:18px;border-radius:14px;text-align:center;">
  <h1>Primary 5 Homework Board</h1>
  <p style="color:#fde68a;">Stay Ready Every Week!</p>
</header>`,
        juniorCode: `<!DOCTYPE html>
<html lang="en">
<body style="font-family:verdana;padding:14px;">
<header style="background:#312e81;color:white;padding:14px;text-align:center;">
  <h1>My Homework Board</h1>
  <p>Stay Ready Every Week!</p>
</header>`,
        memoryGoal: 'Write a <header> with a dark background and an <h1> title inside it.',
        memoryRequiredTokens: ['<header', '<h1', '</h1>', '</header>'],
        tip: 'Use <h1> for your biggest page title and wrap the top banner in <header>...</header>.'
      },
      {
        stepNumber: 2,
        title: 'List This Week’s Homework Tasks',
        instruction: 'Add a clean white card using <section> and an unordered list <ul> of assignments.',
        standardCode: `<section style="background:white;padding:16px;margin-top:14px;border-radius:12px;border:1px solid #e2e8f0;">
  <h2 style="color:#312e81;">Due This Week</h2>
  <ul>
    <li><strong>Monday:</strong> Mathematics Fraction Worksheet</li>
    <li><strong>Wednesday:</strong> Basic Science Plant Drawing</li>
    <li><strong>Friday:</strong> HTML Coding Practice</li>
  </ul>
</section>`,
        juniorCode: `<section style="background:white;padding:14px;margin-top:12px;">
  <h2>Due This Week</h2>
  <ul>
    <li>Monday: Maths Worksheet</li>
    <li>Friday: Coding Practice</li>
  </ul>
</section>`,
        memoryGoal: 'Create a <ul> list with at least two <li> homework items.',
        memoryRequiredTokens: ['<ul', '<li', '</li>', '</ul>'],
        tip: '<ul> means Unordered List (bullets), and every bullet goes inside <li>...</li>.'
      },
      {
        stepNumber: 3,
        title: 'Add an Exam Reminder Footer',
        instruction: 'Finish with a bright amber reminder box and close your </body> and </html> tags.',
        standardCode: `<footer style="background:#fef3c7;color:#92400e;padding:12px;margin-top:14px;border-radius:10px;text-align:center;">
  <p><strong>Exam Tip:</strong> Pack your school bag the night before!</p>
</footer>
</body>
</html>`,
        juniorCode: `<footer style="background:#fef3c7;padding:10px;margin-top:12px;text-align:center;">
  <p>Pack your bag the night before!</p>
</footer>
</body>
</html>`,
        memoryGoal: 'Add a <footer> with a <p> tip and close </body> and </html>.',
        memoryRequiredTokens: ['<footer', '<p', '</body>', '</html>'],
        tip: 'Every opening tag like <body> and <html> needs a matching closing tag at the bottom.'
      }
    ]
  },
  {
    id: 'rl-tuckshop-guide',
    order: 2,
    title: 'School Tuck-Shop & Pocket Money Guide',
    subtitle: 'Plan healthy snacks and budget pocket money wisely',
    category: 'School',
    icon: 'storefront',
    difficultyLabel: 'Starter',
    problemStory:
      'During break time, the tuck-shop queue moves fast and younger kids often struggle to calculate what snacks fit their pocket money. A neat price menu webpage solves that!',
    whoItHelps: 'Students budgeting break-time pocket money',
    researchPrompt: 'What are the 3 most popular snacks or drinks sold at your school tuck shop?',
    tagsMastered: ['<section>', '<span>', 'background-color', 'padding', 'border-radius'],
    steps: [
      {
        stepNumber: 1,
        title: 'Build the Tuck-Shop Signboard',
        instruction: 'Create a warm amber & emerald header for your school snack guide.',
        standardCode: `<!DOCTYPE html>
<html lang="en">
<body style="font-family:verdana;background:#fffbeb;padding:16px;">
<header style="background:#047857;color:white;padding:18px;border-radius:14px;text-align:center;">
  <h1>Smart Break-Time Menu</h1>
  <p style="color:#a7f3d0;">Compare prices and save pocket money!</p>
</header>`,
        juniorCode: `<!DOCTYPE html>
<html lang="en">
<body style="font-family:verdana;padding:14px;">
<header style="background:#047857;color:white;padding:14px;text-align:center;">
  <h1>Smart Snack Menu</h1>
  <p>Save your pocket money!</p>
</header>`,
        memoryGoal: 'Create a green <header> with an <h1> title and a <p> subtitle.',
        memoryRequiredTokens: ['<header', '<h1', '<p', '</header>'],
        tip: 'Hex colors like #047857 (emerald green) give webpages a fresh, friendly look.'
      },
      {
        stepNumber: 2,
        title: 'Add Snack Cards with Price Badges',
        instruction: 'Use <span> tags inside paragraphs to create colorful inline price pills.',
        standardCode: `<section style="background:white;padding:16px;margin-top:14px;border-radius:12px;">
  <h2 style="color:#065f46;">Today’s Prices</h2>
  <p>Meat Pie — <span style="background:#fef3c7;color:#92400e;padding:4px 10px;border-radius:99px;">N300</span></p>
  <p>Fresh Fruit Cup — <span style="background:#d1fae5;color:#065f46;padding:4px 10px;border-radius:99px;">N250</span></p>
  <p>Bottled Water — <span style="background:#e0f2fe;color:#075985;padding:4px 10px;border-radius:99px;">N150</span></p>
</section>`,
        juniorCode: `<section style="background:white;padding:14px;margin-top:12px;">
  <h2>Snack Prices</h2>
  <p>Meat Pie — <span style="background:#fef3c7;padding:4px;">N300</span></p>
  <p>Water — <span style="background:#e0f2fe;padding:4px;">N150</span></p>
</section>`,
        memoryGoal: 'Put a <span> price badge inside a <p> tag.',
        memoryRequiredTokens: ['<p', '<span', '</span>', '</p>'],
        tip: '<span> styles a small word or price right inside a line without breaking to a new line!'
      },
      {
        stepNumber: 3,
        title: 'Add a Smart Saver Box',
        instruction: 'Show kids how much they save when they choose water + fruit.',
        standardCode: `<div style="background:#ecfdf5;border:2px solid #10b981;padding:14px;margin-top:14px;border-radius:12px;">
  <h3 style="color:#065f46;margin:0;">Smart Combo Deal</h3>
  <p style="margin:6px 0 0;">Fruit Cup + Water = <strong>N400</strong> (Healthy &amp; saves N100!)</p>
</div>
</body>
</html>`,
        juniorCode: `<div style="background:#ecfdf5;padding:12px;margin-top:12px;">
  <p><strong>Smart Combo:</strong> Fruit + Water = N400!</p>
</div>
</body>
</html>`,
        memoryGoal: 'Create a <div> box with a border or background and close </body></html>.',
        memoryRequiredTokens: ['<div', '</div>', '</body>', '</html>'],
        tip: '<div> is a flexible box container for grouping related headings and text.'
      }
    ]
  },
  {
    id: 'rl-healthy-lunch',
    order: 3,
    title: 'Healthy Family Lunch & Water Tracker',
    subtitle: 'Visual meal planner with numbered hydration steps',
    category: 'Home',
    icon: 'restaurant',
    difficultyLabel: 'Starter',
    problemStory:
      'Parents often wonder what nutritious meal to pack for school lunch, and kids easily forget to drink enough water. This page pairs colorful meal cards with a numbered hydration checklist!',
    whoItHelps: 'Families, mums, dads, and school kids',
    researchPrompt: 'What is your favorite healthy Nigerian meal to eat after school?',
    tagsMastered: ['<img>', 'alt', 'width', '<ol>', '<li>'],
    steps: [
      {
        stepNumber: 1,
        title: 'Design the Family Kitchen Banner',
        instruction: 'Set up the page and add a cheerful coral-orange header.',
        standardCode: `<!DOCTYPE html>
<html lang="en">
<body style="font-family:verdana;background:#fff7ed;padding:16px;">
<header style="background:#ea580c;color:white;padding:18px;border-radius:14px;text-align:center;">
  <h1>Healthy Family Lunch Guide</h1>
  <p style="color:#ffedd5;">Good food powers great coding!</p>
</header>`,
        juniorCode: `<!DOCTYPE html>
<html lang="en">
<body style="font-family:verdana;padding:14px;">
<header style="background:#ea580c;color:white;padding:14px;text-align:center;">
  <h1>Healthy Lunch Guide</h1>
  <p>Eat well, code well!</p>
</header>`,
        memoryGoal: 'Build an orange <header> with <h1> and <p>.',
        memoryRequiredTokens: ['<header', '<h1', '<p', '</header>'],
        tip: 'Good contrast (white text on #ea580c orange) keeps headings super readable.'
      },
      {
        stepNumber: 2,
        title: 'Add a Meal Photo with Accessible Alt Text',
        instruction: 'Use the empty <img> tag with src, alt, and width attributes.',
        standardCode: `<section style="background:white;padding:16px;margin-top:14px;border-radius:12px;text-align:center;">
  <h2 style="color:#9a3412;">Today’s Star Plate</h2>
  <img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400" alt="Colorful bowl of rice, vegetables, and grilled protein" width="240" style="border-radius:12px;">
  <p>Jollof Rice, Plantain, Boiled Egg &amp; Fresh Salad</p>
</section>`,
        juniorCode: `<section style="background:white;padding:14px;margin-top:12px;text-align:center;">
  <h2>Star Meal</h2>
  <img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400" alt="Healthy colorful meal bowl" width="200">
  <p>Jollof Rice &amp; Salad</p>
</section>`,
        memoryGoal: 'Write an <img> tag with both src="..." and alt="..." attributes (no </img>!).',
        memoryRequiredTokens: ['<img', 'src=', 'alt='],
        tip: 'Remember: <img> is an empty tag — never write </img>! Always include alt="..." for accessibility.'
      },
      {
        stepNumber: 3,
        title: 'Create a Numbered Water-Drinking Checklist',
        instruction: 'Use <ol> (Ordered List) to number 3 daily hydration moments.',
        standardCode: `<section style="background:#eff6ff;padding:16px;margin-top:14px;border-radius:12px;">
  <h2 style="color:#1d4ed8;">Daily Water Steps</h2>
  <ol>
    <li>Drink 1 cup of water right after waking up.</li>
    <li>Finish your school water bottle before closing time.</li>
    <li>Drink 1 cup with dinner.</li>
  </ol>
</section>
</body>
</html>`,
        juniorCode: `<section style="background:#eff6ff;padding:14px;margin-top:12px;">
  <h2>Water Steps</h2>
  <ol>
    <li>Drink water in the morning.</li>
    <li>Drink water at school break.</li>
  </ol>
</section>
</body>
</html>`,
        memoryGoal: 'Build a numbered <ol> list with <li> items and close </body></html>.',
        memoryRequiredTokens: ['<ol', '<li', '</ol>', '</html>'],
        tip: '<ol> automatically numbers your steps 1, 2, 3!'
      }
    ]
  },
  {
    id: 'rl-emergency-card',
    order: 4,
    title: 'Neighborhood Emergency & Help Card',
    subtitle: 'One-tap phone and email links for family safety',
    category: 'Community',
    icon: 'emergency',
    difficultyLabel: 'Builder',
    problemStory:
      'When there is an urgent need—like a power fault, clinic visit, or calling a parent—searching through notebooks wastes time. A clean webpage with clickable links puts help in one place!',
    whoItHelps: 'Kids, parents, and neighbors in any estate or street',
    researchPrompt: 'Who are the top 2 trusted adults or community services every child should know how to reach?',
    tagsMastered: ['<a href="tel:...">', '<a href="mailto:...">', 'border', 'high contrast'],
    steps: [
      {
        stepNumber: 1,
        title: 'Create a Bold Safety Alert Header',
        instruction: 'Build a high-contrast crimson banner so the page is unmistakable.',
        standardCode: `<!DOCTYPE html>
<html lang="en-NG">
<body style="font-family:verdana;background:#fef2f2;padding:16px;">
<header style="background:#b91c1c;color:white;padding:18px;border-radius:14px;text-align:center;">
  <h1>Family Safety &amp; Help Card</h1>
  <p style="color:#fecaca;">Trusted Contacts — One Tap Away</p>
</header>`,
        juniorCode: `<!DOCTYPE html>
<html lang="en-NG">
<body style="font-family:verdana;padding:14px;">
<header style="background:#b91c1c;color:white;padding:14px;text-align:center;">
  <h1>Family Help Card</h1>
  <p>Trusted Contacts</p>
</header>`,
        memoryGoal: 'Start with <html lang="en-NG"> and a red <header> with <h1>.',
        memoryRequiredTokens: ['lang="en-ng"', '<header', '<h1', '</header>'],
        tip: 'lang="en-NG" tells browsers this webpage is written in Nigerian English!'
      },
      {
        stepNumber: 2,
        title: 'Add Clickable Call & Email Links',
        instruction: 'Use <a href="tel:..."> and <a href="mailto:..."> to make contacts clickable.',
        standardCode: `<section style="background:white;padding:16px;margin-top:14px;border-radius:12px;border:2px solid #fca5a5;">
  <h2 style="color:#991b1b;">Quick Contacts</h2>
  <p>Nigeria Emergency Line: <a href="tel:112" style="color:#b91c1c;font-weight:bold;">Call 112</a></p>
  <p>School Help Desk: <a href="mailto:help@myschool.ng" style="color:#1d4ed8;font-weight:bold;">Email School</a></p>
</section>`,
        juniorCode: `<section style="background:white;padding:14px;margin-top:12px;">
  <h2>Quick Contacts</h2>
  <p><a href="tel:112">Call 112 Emergency</a></p>
  <p><a href="mailto:help@myschool.ng">Email School</a></p>
</section>`,
        memoryGoal: 'Create an <a href="tel:112"> link and an <a href="mailto:..."> link.',
        memoryRequiredTokens: ['<a', 'href="tel:', 'href="mailto:', '</a>'],
        tip: 'href="tel:..." opens the phone dialer, and href="mailto:..." opens an email draft!'
      },
      {
        stepNumber: 3,
        title: 'Add a Calm Safety Checklist',
        instruction: 'Give kids 2 calm steps to follow when asking an adult for help.',
        standardCode: `<section style="background:#fffbeb;padding:14px;margin-top:14px;border-radius:12px;">
  <h3 style="color:#92400e;">Stay Calm Rules</h3>
  <ul>
    <li>Tell a trusted parent, teacher, or estate guard immediately.</li>
    <li>Never share your home address with strangers online.</li>
  </ul>
</section>
</body>
</html>`,
        juniorCode: `<section style="background:#fffbeb;padding:12px;margin-top:12px;">
  <ul>
    <li>Tell a trusted adult right away.</li>
  </ul>
</section>
</body>
</html>`,
        memoryGoal: 'Add a safety <ul> list and close </body></html>.',
        memoryRequiredTokens: ['<ul', '<li', '</body>', '</html>'],
        tip: 'Good web designers protect child privacy—never post real private phone numbers publicly!'
      }
    ]
  },
  {
    id: 'rl-flood-alert',
    order: 5,
    title: 'Rainy-Day Road & Flood Safety Board',
    subtitle: 'Color-coded street status badges with hover clues',
    category: 'Community',
    icon: 'thunderstorm',
    difficultyLabel: 'Builder',
    problemStory:
      'During rainy season in cities like Port Harcourt and Lagos, some side streets flood quickly while main roads stay passable. A simple status board helps families choose dry, safe routes to school!',
    whoItHelps: 'School buses, parents, and neighborhood walkers',
    researchPrompt: 'Which road or junction near your home or school collects rainwater after a heavy storm?',
    tagsMastered: ['title="..."', 'status badges', '<ol>', 'inline styling'],
    steps: [
      {
        stepNumber: 1,
        title: 'Build the Rain Alert Header',
        instruction: 'Use sky-blue and slate tones for a crisp weather-alert header.',
        standardCode: `<!DOCTYPE html>
<html lang="en-NG">
<body style="font-family:verdana;background:#f0f9ff;padding:16px;">
<header style="background:#0369a1;color:white;padding:18px;border-radius:14px;text-align:center;">
  <h1>Neighborhood Rain &amp; Road Board</h1>
  <p style="color:#bae6fd;">Check dry routes before leaving for school</p>
</header>`,
        juniorCode: `<!DOCTYPE html>
<html lang="en-NG">
<body style="font-family:verdana;padding:14px;">
<header style="background:#0369a1;color:white;padding:14px;text-align:center;">
  <h1>Rain &amp; Road Board</h1>
  <p>Stay dry and safe!</p>
</header>`,
        memoryGoal: 'Create a blue <header> with <h1> and <p>.',
        memoryRequiredTokens: ['<header', '<h1', '<p', '</header>'],
        tip: 'Blue (#0369a1) immediately signals weather and water information to visitors.'
      },
      {
        stepNumber: 2,
        title: 'Add Color-Coded Street Badges + Tooltips',
        instruction: 'Add title="..." hover tooltips on each street status so readers get extra clues.',
        standardCode: `<section style="background:white;padding:16px;margin-top:14px;border-radius:12px;">
  <h2 style="color:#0c4a6e;">Street Status</h2>
  <p title="Clear drainage and smooth walkway"><span style="background:#dcfce7;color:#166534;padding:3px 9px;border-radius:99px;font-weight:bold;">CLEAR</span> Main School Avenue</p>
  <p title="Deep puddles near the corner—use Main Avenue instead"><span style="background:#fee2e2;color:#991b1b;padding:3px 9px;border-radius:99px;font-weight:bold;">FLOODED</span> Low Bridge Junction</p>
</section>`,
        juniorCode: `<section style="background:white;padding:14px;margin-top:12px;">
  <h2>Street Status</h2>
  <p title="Dry walkway"><span style="background:#dcfce7;padding:3px;">CLEAR</span> School Road</p>
  <p title="Use another road"><span style="background:#fee2e2;padding:3px;">FLOODED</span> Bridge Junction</p>
</section>`,
        memoryGoal: 'Add a <p> with a title="..." tooltip attribute and a colored <span> status badge.',
        memoryRequiredTokens: ['title=', '<span', '</span>', '</p>'],
        tip: 'Hover your mouse over any element with title="..." to see its secret tooltip pop up!'
      },
      {
        stepNumber: 3,
        title: 'Add Rainy-Day Safety Rules',
        instruction: 'Close with a numbered safety guide for kids walking in the rain.',
        standardCode: `<section style="background:#e0f2fe;padding:14px;margin-top:14px;border-radius:12px;">
  <h3 style="color:#0369a1;">3 Rain Safety Tips</h3>
  <ol>
    <li>Wear rain boots or hold an umbrella tightly.</li>
    <li>Never step into fast-moving gutter water.</li>
    <li>Wait under a safe shelter if lightning flashes.</li>
  </ol>
</section>
</body>
</html>`,
        juniorCode: `<section style="background:#e0f2fe;padding:12px;margin-top:12px;">
  <ol>
    <li>Hold your umbrella tightly.</li>
    <li>Avoid deep puddles.</li>
  </ol>
</section>
</body>
</html>`,
        memoryGoal: 'Write an <ol> safety list and close </body></html>.',
        memoryRequiredTokens: ['<ol', '<li', '</body>', '</html>'],
        tip: 'Combining color badges + clear lists turns messy rumors into helpful community guides.'
      }
    ]
  },
  {
    id: 'rl-lost-and-found',
    order: 6,
    title: 'School Lost & Found Notice Board',
    subtitle: 'Reunite lost bottles, sweaters, and books with their owners',
    category: 'School',
    icon: 'find_in_page',
    difficultyLabel: 'Builder',
    problemStory:
      'Every week, water bottles, math sets, and cardigans get left in classrooms or on the playground. A visual Lost & Found webpage with photos and a claim link helps items get home fast!',
    whoItHelps: 'Students, class prefects, and school staff',
    researchPrompt: 'What item gets lost most often in your classroom or playground?',
    tagsMastered: ['<img>', '<a href="#claim">', 'id="..."', 'cards'],
    steps: [
      {
        stepNumber: 1,
        title: 'Header with Jump-to-Claim Link',
        instruction: 'Add an internal anchor link <a href="#claim"> right inside the header!',
        standardCode: `<!DOCTYPE html>
<html lang="en">
<body style="font-family:verdana;background:#f5f3ff;padding:16px;">
<header style="background:#6d28d9;color:white;padding:18px;border-radius:14px;text-align:center;">
  <h1>School Lost &amp; Found Board</h1>
  <p style="color:#ddd6fe;">Found something? Help it get back to its owner!</p>
  <a href="#claim" style="color:#fde68a;font-weight:bold;">Jump to Claim Desk &darr;</a>
</header>`,
        juniorCode: `<!DOCTYPE html>
<html lang="en">
<body style="font-family:verdana;padding:14px;">
<header style="background:#6d28d9;color:white;padding:14px;text-align:center;">
  <h1>Lost &amp; Found</h1>
  <a href="#claim" style="color:#fde68a;">Go to Claim Desk</a>
</header>`,
        memoryGoal: 'Add a jump link <a href="#claim"> inside your <header>.',
        memoryRequiredTokens: ['<a', 'href="#claim"', '</a>'],
        tip: 'href="#claim" jumps straight to any element on the page that has id="claim"!'
      },
      {
        stepNumber: 2,
        title: 'Showcase Found Items',
        instruction: 'Create a neat card with an image, item name, and where it was found.',
        standardCode: `<section style="background:white;padding:16px;margin-top:14px;border-radius:12px;">
  <h2 style="color:#5b21b6;">Items Waiting for Owners</h2>
  <div style="border:1px solid #ddd6fe;padding:12px;border-radius:10px;">
    <img src="https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=300" alt="Blue reusable school water bottle" width="140" style="border-radius:8px;">
    <h3>Blue Water Bottle</h3>
    <p>Found near the Football Field on Tuesday afternoon.</p>
  </div>
</section>`,
        juniorCode: `<section style="background:white;padding:14px;margin-top:12px;">
  <h2>Found Items</h2>
  <img src="https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=300" alt="Blue water bottle" width="120">
  <p>Blue Water Bottle — Found near the field.</p>
</section>`,
        memoryGoal: 'Show a found item using <img> with alt="..." and a <p> description.',
        memoryRequiredTokens: ['<img', 'alt=', '<p'],
        tip: 'Descriptive alt text helps even if the photo takes a moment to load.'
      },
      {
        stepNumber: 3,
        title: 'Add the Matching id="claim" Section',
        instruction: 'Create the target section with id="claim" so the top jump link works.',
        standardCode: `<section id="claim" style="background:#ede9fe;padding:16px;margin-top:14px;border-radius:12px;">
  <h2 style="color:#4c1d95;">How to Claim Your Item</h2>
  <p>Visit the Class Prefect desk at break time or email <a href="mailto:prefect@myschool.ng">prefect@myschool.ng</a>.</p>
</section>
</body>
</html>`,
        juniorCode: `<section id="claim" style="background:#ede9fe;padding:14px;margin-top:12px;">
  <h2>Claim Desk</h2>
  <p>Visit the Class Prefect desk at break time!</p>
</section>
</body>
</html>`,
        memoryGoal: 'Create a <section id="claim"> and close </body></html>.',
        memoryRequiredTokens: ['id="claim"', '<section', '</body>', '</html>'],
        tip: 'An id attribute must match the #name in your href="#claim" link!'
      }
    ]
  },
  {
    id: 'rl-recycling-club',
    order: 7,
    title: 'Clean Compound & Recycling Club Page',
    subtitle: 'Level up to Internal <style> CSS classes!',
    category: 'Community',
    icon: 'recycling',
    difficultyLabel: 'Creator',
    problemStory:
      'Plastic bottles and snack wrappers often litter school compounds after break. Here you graduate from inline styles to real CSS classes inside <style> so your whole page stays clean and reusable!',
    whoItHelps: 'School eco-clubs, teachers, and green-minded students',
    researchPrompt: 'Where should your school place one more recycling bin to keep the compound spotless?',
    tagsMastered: ['<head>', '<style>', '.class', 'margin', 'padding'],
    steps: [
      {
        stepNumber: 1,
        title: 'Write Reusable CSS Rules in <head><style>',
        instruction: 'Define .hero and .card CSS classes once so you can reuse them anywhere!',
        standardCode: `<!DOCTYPE html>
<html lang="en">
<head>
<style>
  body { font-family: verdana; background: #ecfdf5; padding: 16px; }
  .hero { background: #065f46; color: white; padding: 18px; border-radius: 14px; text-align: center; }
  .card { background: white; padding: 16px; margin-top: 14px; border-radius: 12px; border: 2px solid #a7f3d0; }
  .badge { background: #d1fae5; color: #065f46; padding: 4px 10px; border-radius: 99px; font-weight: bold; }
</style>
</head>`,
        juniorCode: `<!DOCTYPE html>
<html lang="en">
<head>
<style>
  body { font-family: verdana; background: #ecfdf5; padding: 14px; }
  .hero { background: #065f46; color: white; padding: 14px; text-align: center; }
  .card { background: white; padding: 14px; margin-top: 12px; }
</style>
</head>`,
        memoryGoal: 'Write a <style> block inside <head> defining at least one .card CSS class.',
        memoryRequiredTokens: ['<head', '<style', '.card', '</style>', '</head>'],
        tip: 'In CSS, a dot like .card styles every HTML element that has class="card"!'
      },
      {
        stepNumber: 2,
        title: 'Use Your .hero and .card Classes in <body>',
        instruction: 'Notice how clean your HTML becomes when CSS lives in <style>!',
        standardCode: `<body>
<header class="hero">
  <h1>Green Compound Recycling Club</h1>
  <p>Turn plastic waste into a cleaner school!</p>
</header>
<section class="card">
  <h2>3-Bin Sorting Guide</h2>
  <p><span class="badge">BLUE BIN</span> Plastic Bottles &amp; Cans</p>
  <p><span class="badge">GREEN BIN</span> Paper &amp; Cardboard</p>
</section>`,
        juniorCode: `<body>
<header class="hero">
  <h1>Green Recycling Club</h1>
</header>
<section class="card">
  <h2>Sorting Bins</h2>
  <p>Blue Bin: Plastic Bottles</p>
  <p>Green Bin: Paper</p>
</section>`,
        memoryGoal: 'Apply class="hero" and class="card" to HTML elements inside <body>.',
        memoryRequiredTokens: ['class="hero"', 'class="card"', '<body'],
        tip: 'No dot in HTML (class="card"), dot in CSS (.card { ... })!'
      },
      {
        stepNumber: 3,
        title: 'Add Weekly Eco-Challenge Goal',
        instruction: 'Reuse class="card" a second time without retyping any CSS!',
        standardCode: `<section class="card">
  <h2>This Week’s Goal</h2>
  <p>Collect <strong>50 plastic bottles</strong> by Friday afternoon for our Eco Star badge!</p>
</section>
</body>
</html>`,
        juniorCode: `<section class="card">
  <p>Goal: Collect 50 bottles by Friday!</p>
</section>
</body>
</html>`,
        memoryGoal: 'Reuse class="card" for a second section and close </body></html>.',
        memoryRequiredTokens: ['class="card"', '</body>', '</html>'],
        tip: 'That is the superpower of CSS classes — write the style once, reuse it 100 times!'
      }
    ]
  },
  {
    id: 'rl-city-guide',
    order: 8,
    title: 'Explore My City Mini-Guide',
    subtitle: 'Multi-section cultural guide with top navigation links',
    category: 'Culture',
    icon: 'travel_explore',
    difficultyLabel: 'Creator',
    problemStory:
      'Visitors and pen-pals from other cities love discovering what makes your city special—its famous foods, landmarks, and warm greetings. Build a mini travel website with smooth section navigation!',
    whoItHelps: 'Friends, visitors, and students celebrating Nigerian culture',
    researchPrompt: 'What is one landmark or local dish in your city that every visitor must try?',
    tagsMastered: ['<nav>', '<a href="#...">', 'CSS classes', 'multi-section layout'],
    steps: [
      {
        stepNumber: 1,
        title: 'Style Your Travel Guide & Nav Bar',
        instruction: 'Add CSS styles for a top navigation bar (.nav) and travel cards (.spot).',
        standardCode: `<!DOCTYPE html>
<html lang="en-NG">
<head>
<style>
  body { font-family: verdana; background: #f8fafc; padding: 16px; }
  .banner { background: #1e3a8a; color: white; padding: 20px; border-radius: 16px; text-align: center; }
  .nav { margin-top: 10px; }
  .nav a { color: #fde68a; margin: 0 10px; font-weight: bold; text-decoration: none; }
  .spot { background: white; padding: 16px; margin-top: 14px; border-radius: 12px; border-left: 5px solid #f59e0b; }
</style>
</head>`,
        juniorCode: `<!DOCTYPE html>
<html lang="en-NG">
<head>
<style>
  body { font-family: verdana; padding: 14px; }
  .banner { background: #1e3a8a; color: white; padding: 16px; text-align: center; }
  .spot { background: white; padding: 14px; margin-top: 12px; border-left: 4px solid #f59e0b; }
</style>
</head>`,
        memoryGoal: 'Create a <style> block with .banner and .spot CSS classes.',
        memoryRequiredTokens: ['<style', '.banner', '.spot', '</style>'],
        tip: 'border-left: 5px solid #f59e0b adds a crisp gold accent stripe to cards!'
      },
      {
        stepNumber: 2,
        title: 'Build the Hero Banner & <nav> Menu',
        instruction: 'Use <nav> with anchor links pointing to #food and #places.',
        standardCode: `<body>
<header class="banner">
  <h1>Welcome to Port Harcourt</h1>
  <p>The Garden City — Culture, Food &amp; Innovation</p>
  <nav class="nav">
    <a href="#food">Famous Food</a>
    <a href="#places">Fun Places</a>
  </nav>
</header>`,
        juniorCode: `<body>
<header class="banner">
  <h1>Welcome to My City</h1>
  <nav>
    <a href="#food" style="color:#fde68a;">Food</a> |
    <a href="#places" style="color:#fde68a;">Places</a>
  </nav>
</header>`,
        memoryGoal: 'Add a <nav> containing <a href="#food"> and <a href="#places">.',
        memoryRequiredTokens: ['<nav', 'href="#food"', 'href="#places"', '</nav>'],
        tip: '<nav> is the semantic HTML tag for navigation menus.'
      },
      {
        stepNumber: 3,
        title: 'Add the Food & Places Sections',
        instruction: 'Create matching id="food" and id="places" sections using class="spot".',
        standardCode: `<section id="food" class="spot">
  <h2>Must-Try Food: Bole &amp; Roasted Fish</h2>
  <p>Sweet roasted plantain served hot with pepper sauce and fresh grilled fish!</p>
</section>
<section id="places" class="spot">
  <h2>Fun Spot: Pleasure Park</h2>
  <p>A lively green park with boat rides, climbing towers, and family picnic lawns.</p>
</section>
</body>
</html>`,
        juniorCode: `<section id="food" class="spot">
  <h2>Famous Food</h2>
  <p>Hot Bole and Roasted Fish!</p>
</section>
<section id="places" class="spot">
  <h2>Fun Place</h2>
  <p>Pleasure Park for family fun!</p>
</section>
</body>
</html>`,
        memoryGoal: 'Build <section id="food"> and <section id="places"> and close </body></html>.',
        memoryRequiredTokens: ['id="food"', 'id="places"', '</body>', '</html>'],
        tip: 'Semantic tags (<header>, <nav>, <section>) make your websites professional and easy to read.'
      }
    ]
  },
  {
    id: 'rl-club-hub',
    order: 9,
    title: 'School Football & Coding Club Hub',
    subtitle: 'Side-by-side Flexbox cards for fixtures & team stars',
    category: 'School',
    icon: 'sports_soccer',
    difficultyLabel: 'Champion',
    problemStory:
      'School clubs lose members when students don’t know practice days or match results. Here you unlock CSS Flexbox (display:flex) to arrange colorful team cards side by side!',
    whoItHelps: 'School sports teams, coding clubs, and choir/debate groups',
    researchPrompt: 'Which school club or team would you love to build a website for?',
    tagsMastered: ['display: flex', 'gap', 'CSS cards', '<footer>'],
    steps: [
      {
        stepNumber: 1,
        title: 'Unlock CSS Flexbox Layout',
        instruction: 'Use display:flex and gap:12px so two cards sit cleanly side by side.',
        standardCode: `<!DOCTYPE html>
<html lang="en">
<head>
<style>
  body { font-family: verdana; background: #0f172a; color: #f8fafc; padding: 16px; }
  .top { background: #4f46e5; padding: 18px; border-radius: 14px; text-align: center; }
  .row { display: flex; gap: 12px; margin-top: 14px; flex-wrap: wrap; }
  .box { flex: 1; min-width: 180px; background: #1e293b; padding: 14px; border-radius: 12px; border: 1px solid #334155; }
</style>
</head>`,
        juniorCode: `<!DOCTYPE html>
<html lang="en">
<head>
<style>
  body { font-family: verdana; background: #0f172a; color: white; padding: 14px; }
  .row { display: flex; gap: 10px; margin-top: 12px; }
  .box { flex: 1; background: #1e293b; padding: 12px; border-radius: 10px; }
</style>
</head>`,
        memoryGoal: 'Write a .row CSS class using display: flex and gap.',
        memoryRequiredTokens: ['display:', 'flex', '.row', '.box'],
        tip: 'display: flex puts child boxes side by side; flex-wrap: wrap lets them stack neatly on phones!'
      },
      {
        stepNumber: 2,
        title: 'Build the Club Banner & Two Flexbox Cards',
        instruction: 'Place two .box cards inside a .row container.',
        standardCode: `<body>
<header class="top">
  <h1>Young Eagles Coding &amp; Football Club</h1>
  <p>Train Your Mind &amp; Play as a Team!</p>
</header>
<div class="row">
  <div class="box">
    <h2 style="color:#fde68a;">Next Practice</h2>
    <p>Friday at 4:00 PM on the Main Field</p>
  </div>
  <div class="box">
    <h2 style="color:#34d399;">Star of the Week</h2>
    <p>Chidi O. — 2 goals &amp; 100% in HTML Quiz!</p>
  </div>
</div>`,
        juniorCode: `<body>
<h1>Young Eagles Club</h1>
<div class="row">
  <div class="box">
    <h2>Next Match</h2>
    <p>Friday at 4:00 PM</p>
  </div>
  <div class="box">
    <h2>Team Star</h2>
    <p>Chidi O. — Great teamwork!</p>
  </div>
</div>`,
        memoryGoal: 'Nest two <div class="box"> elements inside <div class="row">.',
        memoryRequiredTokens: ['class="row"', 'class="box"', '</div>'],
        tip: 'Dark mode (#0f172a background + light text) makes sports and tech club sites look awesome!'
      },
      {
        stepNumber: 3,
        title: 'Add a Club Join Footer',
        instruction: 'Invite new classmates to join and close the document cleanly.',
        standardCode: `<footer style="text-align:center;margin-top:16px;color:#94a3b8;font-size:13px;">
  <p>Want to join? Meet our Coach every Friday after assembly!</p>
</footer>
</body>
</html>`,
        juniorCode: `<footer style="text-align:center;margin-top:14px;">
  <p>Meet our Coach every Friday!</p>
</footer>
</body>
</html>`,
        memoryGoal: 'Add a <footer> invite and close </body></html>.',
        memoryRequiredTokens: ['<footer', '</body>', '</html>'],
        tip: 'You just built a responsive dark-mode Flexbox webpage like a real web developer!'
      }
    ]
  },
  {
    id: 'rl-my-capstone',
    order: 10,
    title: 'My Own Community Solution (Capstone)',
    subtitle: 'Put all your memorized HTML & CSS together for YOUR real idea!',
    category: 'Capstone',
    icon: 'emoji_objects',
    difficultyLabel: 'Champion',
    problemStory:
      'Now YOU are the lead researcher and web builder! Look around your home, street, or school—pick a real problem you noticed, type the starter architecture, and customize it into your very own live web solution.',
    whoItHelps: 'The people you choose in your school, home, or neighborhood!',
    researchPrompt: 'Describe the real-world problem YOU discovered and how your webpage will solve it:',
    tagsMastered: ['Full HTML5', 'Internal <style>', 'Flexbox', 'Links', 'Lists'],
    steps: [
      {
        stepNumber: 1,
        title: 'Set Up Your Solution Theme in <style>',
        instruction: 'Build your custom CSS design system with a hero, card, and action button.',
        standardCode: `<!DOCTYPE html>
<html lang="en-NG">
<head>
<style>
  body { font-family: verdana; background: #eef2ff; padding: 16px; color: #1e293b; }
  .hero { background: linear-gradient(135deg, #4338ca, #0d9488); color: white; padding: 22px; border-radius: 16px; text-align: center; }
  .card { background: white; padding: 16px; margin-top: 14px; border-radius: 12px; border: 1px solid #c7d2fe; }
  .btn { display: inline-block; background: #4338ca; color: white; padding: 10px 18px; border-radius: 10px; text-decoration: none; font-weight: bold; }
</style>
</head>`,
        juniorCode: `<!DOCTYPE html>
<html lang="en-NG">
<head>
<style>
  body { font-family: verdana; background: #eef2ff; padding: 14px; }
  .hero { background: #4338ca; color: white; padding: 16px; border-radius: 12px; text-align: center; }
  .card { background: white; padding: 14px; margin-top: 12px; border-radius: 10px; }
</style>
</head>`,
        memoryGoal: 'Create a <style> block with .hero and .card CSS rules.',
        memoryRequiredTokens: ['<style', '.hero', '.card', '</style>'],
        tip: 'linear-gradient(...) blends two colors smoothly for an eye-catching hero banner!'
      },
      {
        stepNumber: 2,
        title: 'Present Your Problem & Solution',
        instruction: 'Explain who you are helping and list 3 clear action steps on your page.',
        standardCode: `<body>
<header class="hero">
  <h1>My Community Web Solution</h1>
  <p>Designed &amp; Coded by a Young App Builder</p>
</header>
<section class="card">
  <h2>The Problem I Found</h2>
  <p>Neighbors need one clear place to share helpful weekly updates and safety tips.</p>
  <h3>How My Page Helps</h3>
  <ul>
    <li>Easy to read on any phone</li>
    <li>Clear action steps anyone can follow</li>
    <li>Fast links to trusted contacts</li>
  </ul>
</section>`,
        juniorCode: `<body>
<header class="hero">
  <h1>My Web Solution</h1>
</header>
<section class="card">
  <h2>How My Page Helps</h2>
  <ul>
    <li>Clear information for everyone</li>
    <li>Easy to read on any phone</li>
  </ul>
</section>`,
        memoryGoal: 'Build a <header class="hero"> and a <section class="card"> with a <ul> list.',
        memoryRequiredTokens: ['class="hero"', 'class="card"', '<ul', '<li'],
        tip: 'After finishing Step 3, open Customize Mode to rewrite this with YOUR own project!'
      },
      {
        stepNumber: 3,
        title: 'Add Your Call-to-Action Button & Signature',
        instruction: 'Finish your capstone with a styled button link and your coder signature!',
        standardCode: `<section class="card" style="text-align:center;">
  <h2>Take Action Today</h2>
  <a href="mailto:techskill.inclusion@gmail.com" class="btn">Share Feedback</a>
</section>
<footer style="text-align:center;margin-top:14px;font-size:12px;color:#475569;">
  <p>Built in the Young App Builders Research Lab</p>
</footer>
</body>
</html>`,
        juniorCode: `<footer style="text-align:center;margin-top:14px;">
  <p>Built in the Young App Builders Research Lab!</p>
</footer>
</body>
</html>`,
        memoryGoal: 'Add a <footer> signature and close </body></html>.',
        memoryRequiredTokens: ['<footer', '</body>', '</html>'],
        tip: 'Congratulations! Save your custom solution so your instructor can showcase it in live class!'
      }
    ]
  }
];

export function getCombinedProjectHtml(project: ResearchLabProject, juniorMode: boolean): string {
  return project.steps
    .map((s) => (juniorMode ? s.juniorCode : s.standardCode))
    .join('\n');
}
