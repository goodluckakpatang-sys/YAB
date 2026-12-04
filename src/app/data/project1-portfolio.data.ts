import { PortfolioSamplePreset, PortfolioStep } from '../models/quiz.model';

export const PROJECT1_PORTFOLIO_STEPS: PortfolioStep[] = [
  {
    id: 'p1-step-1',
    stepNumber: 1,
    title: 'Portfolio Header & Page Setup',
    subtitle: 'Document skeleton + styled hero banner',
    goalSummary: 'Set up your HTML5 page in English and build a bold dark-indigo hero banner with your name and coder title.',
    minAccuracy: 85,
    code: `<!DOCTYPE html>
<html lang="en">
<body style="background-color:#f8fafc;font-family:verdana;margin:0;padding:16px;">
<header style="background-color:#1e1b4b;color:white;text-align:center;padding:24px;border-radius:16px;">
  <h1>Amara Okonkwo</h1>
  <p style="color:#fde68a;">Young App Builder in Lagos</p>
</header>`,
    juniorCode: `<!DOCTYPE html>
<html lang="en">
<body>
<header style="background-color:#1e1b4b;color:white;padding:18px;text-align:center;">
  <h1>Amara Okonkwo</h1>
  <p>Young App Builder in Lagos</p>
</header>`,
    newTags: [
      {
        tagName: '<html> & <body>',
        targetKind: 'html',
        pairingType: 'pair',
        analogyTitle: 'The House & Its Rooms',
        analogyText: '<html> is the whole house. <body> holds everything visitors actually see on screen.'
      },
      {
        tagName: '<header>',
        targetKind: 'header',
        pairingType: 'pair',
        analogyTitle: 'The Welcome Signboard',
        analogyText: 'Sits at the top of your portfolio to show your name and title right away.'
      },
      {
        tagName: '<h1> & <p>',
        targetKind: 'h1',
        pairingType: 'pair',
        analogyTitle: 'Big Title & Story Line',
        analogyText: '<h1> is your largest heading; <p> writes a clean paragraph sentence.'
      }
    ],
    experiment: {
      type: 'no-header-bg',
      buttonLabel: 'Remove header background color',
      restoreLabel: 'Restore navy header background',
      explanation: 'Without background-color:#1e1b4b, white text becomes nearly invisible on a light page! Good contrast keeps text readable.'
    },
    conceptCues: [
      {
        tokenMatch: '<!DOCTYPE html>',
        label: '<!DOCTYPE html>',
        explanation: 'Tells the web browser to read your portfolio using modern HTML5 rules.'
      },
      {
        tokenMatch: 'lang="en"',
        label: 'lang="en"',
        explanation: 'Sets the webpage language to English so browsers and screen readers read it properly.'
      },
      {
        tokenMatch: 'font-family:verdana',
        label: 'font-family:verdana',
        explanation: 'Chooses a clean, kid-friendly font for all text inside the <body>.'
      },
      {
        tokenMatch: '<header',
        label: '<header style="...">',
        highlightKind: 'header',
        explanation: 'Creates the top banner of your portfolio with deep navy background (#1e1b4b), white text, and rounded corners (16px).'
      },
      {
        tokenMatch: '<h1>',
        label: '<h1>Amara Okonkwo</h1>',
        highlightKind: 'h1',
        explanation: 'Your main Level 1 heading—the biggest title on your portfolio website!'
      },
      {
        tokenMatch: '<p',
        label: '<p>Tagline</p>',
        highlightKind: 'p',
        explanation: 'Adds your short coder tagline right beneath your name inside the header.'
      }
    ],
    understandingCheck: {
      question: 'Why did we put style="background-color:#1e1b4b;color:white;" on the <header> tag?',
      options: [
        'To paint a dark navy banner with crisp white text that is easy to read',
        'To delete all paragraphs on the webpage',
        'To hide the student name from the browser'
      ],
      correctIndex: 0,
      explanation: 'Dark backgrounds need light text color (like white or warm gold) so visitors can read your portfolio easily!'
    }
  },
  {
    id: 'p1-step-2',
    stepNumber: 2,
    title: 'Profile Photo & About Me',
    subtitle: '<img> attributes + rounded bio card',
    goalSummary: 'Add your student portrait using src, alt, width, and height, plus a friendly About Me introduction.',
    minAccuracy: 88,
    code: `<section style="background-color:white;padding:20px;border-radius:16px;margin:16px 0;border:1px solid #e2e8f0;">
  <img src="portfolio_avatar.jpg" alt="Amara coding on her laptop" width="120" height="120" style="border-radius:16px;">
  <h2 style="color:#1e1b4b;">About Me</h2>
  <p style="color:#334155;">I am 12 years old and I love designing colorful webpages and science stories in HTML.</p>
</section>`,
    juniorCode: `<section style="background-color:white;padding:16px;">
  <img src="portfolio_avatar.jpg" alt="Amara coding on her laptop" width="120" height="120">
  <h2>About Me</h2>
  <p>I love designing colorful webpages in HTML.</p>
</section>`,
    newTags: [
      {
        tagName: '<section>',
        targetKind: 'section',
        pairingType: 'pair',
        analogyTitle: 'A Neat Room in the House',
        analogyText: 'Groups related content (your photo + bio) inside one clean white card.'
      },
      {
        tagName: '<img>',
        targetKind: 'img',
        pairingType: 'empty',
        analogyTitle: 'Framed Photo (Empty Tag)',
        analogyText: '<img> has NO closing tag! It uses src to find the picture and alt to describe it.'
      },
      {
        tagName: '<h2>',
        targetKind: 'h2',
        pairingType: 'pair',
        analogyTitle: 'Section Title',
        analogyText: 'Smaller than <h1> so visitors know "About Me" is a section below your name.'
      }
    ],
    experiment: {
      type: 'broken-img',
      buttonLabel: 'Break image filename to test alt text',
      restoreLabel: 'Restore working portrait image',
      explanation: 'When src has a typo (typo_avatar.jpg), the browser cannot show the photo—so it displays your alt description instead!'
    },
    conceptCues: [
      {
        tokenMatch: '<section',
        label: '<section style="...">',
        highlightKind: 'section',
        explanation: 'Groups related content (your bio + photo) inside a crisp white card with inner padding.'
      },
      {
        tokenMatch: 'src="portfolio_avatar.jpg"',
        label: 'src="portfolio_avatar.jpg"',
        highlightKind: 'img',
        explanation: 'A relative URL telling the browser which image file to display for your profile picture.'
      },
      {
        tokenMatch: 'alt="Amara coding on her laptop"',
        label: 'alt="..."',
        highlightKind: 'img',
        explanation: 'Describes your picture for screen readers and shows helpful text if the image cannot load.'
      },
      {
        tokenMatch: 'width="120" height="120"',
        label: 'width & height',
        highlightKind: 'img',
        explanation: 'Reserves an exact 120×120 pixel square so the layout never jumps while loading.'
      },
      {
        tokenMatch: '<h2',
        label: '<h2>About Me</h2>',
        highlightKind: 'h2',
        explanation: 'Creates the Level 2 section heading right above your biography paragraph.'
      }
    ],
    understandingCheck: {
      question: 'What happens if a visitor has a slow internet connection and your avatar image cannot load?',
      options: [
        'The browser shows the alt text "Amara coding on her laptop"',
        'The entire webpage crashes',
        'The browser writes a new paragraph automatically'
      ],
      correctIndex: 0,
      explanation: 'That is why the alt attribute is required on <img>—it explains the picture even when the image file is unavailable!'
    }
  },
  {
    id: 'p1-step-3',
    stepNumber: 3,
    title: 'My Coding Skills List',
    subtitle: 'Unordered list <ul> & <li> items',
    goalSummary: 'Showcase three skills you have learned using semantic <ul> and <li> list tags inside a soft indigo panel.',
    minAccuracy: 88,
    code: `<section style="background-color:#eef2ff;padding:20px;border-radius:16px;margin:16px 0;">
  <h2 style="color:#312e81;">My Coding Skills</h2>
  <ul style="color:#1e293b;">
    <li>HTML5 Page Structure</li>
    <li>Styled Images &amp; Links</li>
    <li>Clean Closing Tags</li>
  </ul>
</section>`,
    juniorCode: `<section style="background-color:#eef2ff;padding:16px;">
  <h2>My Coding Skills</h2>
  <ul>
    <li>HTML5 Page Structure</li>
    <li>Styled Images &amp; Links</li>
    <li>Clean Closing Tags</li>
  </ul>
</section>`,
    newTags: [
      {
        tagName: '<ul>',
        targetKind: 'ul',
        pairingType: 'pair',
        analogyTitle: 'The Shopping Bag (Unordered List)',
        analogyText: 'Holds a group of bulleted items neatly together from top to bottom.'
      },
      {
        tagName: '<li>',
        targetKind: 'li',
        pairingType: 'pair',
        analogyTitle: 'Each Item Inside the Bag',
        analogyText: 'Every <li>...</li> creates one clean bullet point inside <ul>.'
      }
    ],
    experiment: {
      type: 'no-ul',
      buttonLabel: 'Remove <ul> bullets to see plain text',
      restoreLabel: 'Restore <ul> & <li> bullet list',
      explanation: 'Without <ul> and <li>, your skills mush together into one hard-to-read sentence instead of neat bullet points!'
    },
    conceptCues: [
      {
        tokenMatch: '#eef2ff',
        label: 'background-color:#eef2ff',
        highlightKind: 'section',
        explanation: 'A gentle pale-indigo tint that visually separates your Skills section from the white About card.'
      },
      {
        tokenMatch: '<ul',
        label: '<ul> (Unordered List)',
        highlightKind: 'ul',
        explanation: 'Starts a bulleted list container to organize multiple skills neatly.'
      },
      {
        tokenMatch: '<li>',
        label: '<li> (List Item)',
        highlightKind: 'li',
        explanation: 'Each <li>...</li> tag adds one clean bullet point inside your <ul> list.'
      },
      {
        tokenMatch: '&amp;',
        label: '&amp;',
        highlightKind: 'li',
        explanation: 'The safe HTML character entity for the ampersand (&) symbol inside webpage text.'
      }
    ],
    understandingCheck: {
      question: 'Which pair of tags wraps the entire bulleted list, and which tag wraps each single skill?',
      options: [
        '<ul> wraps the list, and <li> wraps each skill item',
        '<h1> wraps the list, and <p> wraps each skill item',
        '<img> wraps the list, and <a> wraps each skill item'
      ],
      correctIndex: 0,
      explanation: '<ul> stands for Unordered List (the container), and <li> stands for List Item (each bullet inside it)!'
    }
  },
  {
    id: 'p1-step-4',
    stepNumber: 4,
    title: 'Featured Projects Showcase',
    subtitle: 'Project cards with <div>, <img> & <a>',
    goalSummary: 'Build a project highlight card with an award thumbnail, description, and a link with a hover tooltip.',
    minAccuracy: 90,
    code: `<section style="background-color:white;padding:20px;border-radius:16px;margin:16px 0;border:1px solid #e2e8f0;">
  <h2 style="color:#1e1b4b;">Featured Project</h2>
  <div style="background-color:#fffbeb;padding:16px;border-radius:12px;border:1px solid #fde68a;">
    <img src="trophy.jpg" alt="Gold HTML Champion Trophy" width="84" height="84" style="border-radius:12px;">
    <h3 style="color:#92400e;">Nigerian Heritage Page</h3>
    <p style="color:#451a03;">Built with headings, styled sections, and cultural photos.</p>
    <a href="#contact" title="Scroll down to contact Amara" style="color:#4f46e5;">Say Hello</a>
  </div>
</section>`,
    juniorCode: `<section style="background-color:white;padding:16px;">
  <h2>Featured Project</h2>
  <div style="background-color:#fffbeb;padding:14px;">
    <img src="trophy.jpg" alt="Gold HTML Champion Trophy" width="84" height="84">
    <h3>Nigerian Heritage Page</h3>
    <p>Built with headings and photos.</p>
    <a href="#contact" title="Scroll down to contact Amara">Say Hello</a>
  </div>
</section>`,
    newTags: [
      {
        tagName: '<div>',
        targetKind: 'div',
        pairingType: 'pair',
        analogyTitle: 'A Gift Box Inside a Room',
        analogyText: 'Groups your trophy photo, title, summary, and link into one yellow highlight card.'
      },
      {
        tagName: '<h3>',
        targetKind: 'h3',
        pairingType: 'pair',
        analogyTitle: 'Sub-Heading Inside a Card',
        analogyText: 'Smaller than <h2> so the project title fits nicely under "Featured Project".'
      },
      {
        tagName: '<a>',
        targetKind: 'a',
        pairingType: 'pair',
        analogyTitle: 'The Magic Doorway (Link)',
        analogyText: 'Creates a clickable link using href for where it goes and title for a hover tip.'
      }
    ],
    experiment: {
      type: 'no-link-href',
      buttonLabel: 'Remove href from <a> to test links',
      restoreLabel: 'Restore href="#contact" link',
      explanation: 'Without the href attribute, <a> stops being a working hyperlink! href tells the browser where to jump.'
    },
    conceptCues: [
      {
        tokenMatch: '<div',
        label: '<div style="...">',
        highlightKind: 'div',
        explanation: 'Acts as a styled card box grouping the trophy photo, project title, summary, and link together.'
      },
      {
        tokenMatch: '<h3>',
        label: '<h3>Nigerian Heritage Page</h3>',
        highlightKind: 'h3',
        explanation: 'A Level 3 heading—smaller than <h2> so visitors see clear visual hierarchy.'
      },
      {
        tokenMatch: 'href="#contact"',
        label: 'href="#contact"',
        highlightKind: 'a',
        explanation: 'An in-page anchor link that jumps visitors straight to the section with id="contact".'
      },
      {
        tokenMatch: 'title="Scroll down to contact Amara"',
        label: 'title="..."',
        highlightKind: 'a',
        explanation: 'Displays a helpful hover tooltip when someone rests their mouse pointer over the link!'
      }
    ],
    understandingCheck: {
      question: 'What does href="#contact" with title="Scroll down to contact Amara" do on an <a> tag?',
      options: [
        'It links to the contact section and shows a helpful tooltip on hover',
        'It changes the font family of the entire website',
        'It hides the trophy image from mobile browsers'
      ],
      correctIndex: 0,
      explanation: 'href sets the link destination (#contact jumps to that section on the page) and title adds extra tooltip info on hover!'
    }
  },
  {
    id: 'p1-step-5',
    stepNumber: 5,
    title: 'Contact Footer & Complete Page',
    subtitle: '<footer>, mailto link & closing tags',
    goalSummary: 'Finish your Personal Portfolio Website with an id="contact" footer, a clickable email link, and closing </body></html> tags.',
    minAccuracy: 92,
    code: `<footer id="contact" style="background-color:#0f172a;color:#e2e8f0;text-align:center;padding:20px;border-radius:16px;">
  <p>Want to collaborate on a school coding project?</p>
  <a href="mailto:amara@youngappbuilders.ng" title="Send Amara an email" style="color:#fbbf24;">Email Amara</a>
</footer>
</body>
</html>`,
    juniorCode: `<footer id="contact" style="background-color:#0f172a;color:white;padding:16px;text-align:center;">
  <p>Let's code together!</p>
  <a href="mailto:amara@youngappbuilders.ng" style="color:#fbbf24;">Email Amara</a>
</footer>
</body>
</html>`,
    newTags: [
      {
        tagName: '<footer>',
        targetKind: 'footer',
        pairingType: 'pair',
        analogyTitle: 'The Bottom Nameplate',
        analogyText: 'Sits at the bottom of your webpage for contact links and copyright.'
      },
      {
        tagName: '</body> & </html>',
        targetKind: 'footer',
        pairingType: 'pair',
        analogyTitle: 'Closing Nested Gift Boxes',
        analogyText: '<body> opened inside <html>, so </body> always closes first and </html> closes last!'
      }
    ],
    experiment: {
      type: 'no-card-box',
      buttonLabel: 'Remove footer padding & spacing',
      restoreLabel: 'Restore styled footer padding',
      explanation: 'Without padding, text touches the very edge of the box! Padding gives your words comfortable breathing room.'
    },
    conceptCues: [
      {
        tokenMatch: '<footer id="contact"',
        label: '<footer id="contact">',
        highlightKind: 'footer',
        explanation: 'Creates the bottom footer of your portfolio and gives it id="contact" so the Step 4 link can jump here!'
      },
      {
        tokenMatch: 'mailto:amara@youngappbuilders.ng',
        label: 'href="mailto:..."',
        highlightKind: 'a',
        explanation: 'A special href value that opens the visitor’s email app addressed to your email.'
      },
      {
        tokenMatch: 'color:#fbbf24',
        label: 'color:#fbbf24',
        highlightKind: 'a',
        explanation: 'Bright amber link color so visitors immediately spot your contact link on the dark slate footer.'
      },
      {
        tokenMatch: '</body>',
        label: '</body> and </html>',
        explanation: 'Always close </body> first and </html> last—like closing nested gift boxes in reverse order!'
      }
    ],
    understandingCheck: {
      question: 'Why must </body> appear before </html> at the very end of your portfolio?',
      options: [
        'Because <body> is inside <html>, so the inner tag closes before the outer tag',
        'Because </html> is only used for images',
        'Because footers are not allowed inside <html>'
      ],
      correctIndex: 0,
      explanation: 'HTML tags nest like boxes inside boxes: <html> opens first, <body> opens inside it, so </body> closes before </html>!'
    }
  }
];

export const PROJECT1_SAMPLES: PortfolioSamplePreset[] = [
  {
    id: 'sample-amara',
    studentName: 'Amara Okonkwo',
    city: 'Lagos',
    roleTitle: 'Young App Builder',
    accentLabel: 'Indigo & Gold Theme',
    summary: 'Uses deep navy (#1e1b4b) and warm gold (#fde68a) contrast with a student avatar and Heritage Project card.',
    htmlCode: PROJECT1_PORTFOLIO_STEPS.map((s) => s.code).join('\n')
  },
  {
    id: 'sample-tunde',
    studentName: 'Tunde Balogun',
    city: 'Abuja',
    roleTitle: 'Junior Web & Art Creator',
    accentLabel: 'Forest Emerald Theme',
    summary: 'Swaps background-color to emerald (#064e3b) and uses clean left-aligned showcase cards for robotics & drawing.',
    htmlCode: `<!DOCTYPE html>
<html lang="en">
<body style="background-color:#f0fdf4;font-family:verdana;margin:0;padding:16px;">
<header style="background-color:#064e3b;color:white;text-align:center;padding:24px;border-radius:16px;">
  <h1>Tunde Balogun</h1>
  <p style="color:#a7f3d0;">Junior Web &amp; Art Creator · Abuja</p>
</header>
<section style="background-color:white;padding:20px;border-radius:16px;margin:16px 0;border:1px solid #bbf7d0;">
  <img src="portfolio_showcase.jpg" alt="Tunde coding desk with notebook" width="210" height="120" style="border-radius:12px;">
  <h2 style="color:#064e3b;">About Me</h2>
  <p style="color:#1e293b;">I sketch comic characters on paper and turn them into interactive HTML storybooks.</p>
</section>
<section style="background-color:#ecfdf5;padding:20px;border-radius:16px;margin:16px 0;">
  <h2 style="color:#065f46;">My Skills</h2>
  <ul style="color:#064e3b;">
    <li>Digital Storyboarding</li>
    <li>HTML Headings &amp; Lists</li>
    <li>Image Sizing &amp; Alt Text</li>
  </ul>
</section>
<footer id="contact" style="background-color:#064e3b;color:#ecfdf5;text-align:center;padding:18px;border-radius:16px;">
  <p>Thanks for visiting Tunde's Portfolio!</p>
  <a href="mailto:tunde@youngappbuilders.ng" title="Message Tunde" style="color:#fde047;">Contact Tunde</a>
</footer>
</body>
</html>`
  },
  {
    id: 'sample-zainab',
    studentName: 'Zainab Musa',
    city: 'Kano',
    roleTitle: 'Future Space & Science Coder',
    accentLabel: 'Sky & Slate Theme',
    summary: 'Demonstrates font-family:georgia, sky-blue accent boxes (#e0f2fe), and clear project links.',
    htmlCode: `<!DOCTYPE html>
<html lang="en-NG">
<body style="background-color:#f0f9ff;font-family:georgia;margin:0;padding:16px;">
<header style="background-color:#0369a1;color:white;text-align:center;padding:24px;border-radius:16px;">
  <h1>Zainab Musa</h1>
  <p style="color:#bae6fd;">Future Space &amp; Science Coder · Kano</p>
</header>
<section style="background-color:white;padding:20px;border-radius:16px;margin:16px 0;border:1px solid #bae6fd;">
  <img src="hero_kids.jpg" alt="Zainab and classmates building websites" width="200" height="120" style="border-radius:12px;">
  <h2 style="color:#0c4a6e;">About Me</h2>
  <p style="color:#334155;">I build science quiz pages for my JSS1 classmates so learning astronomy feels like a game.</p>
</section>
<section style="background-color:#e0f2fe;padding:20px;border-radius:16px;margin:16px 0;">
  <h2 style="color:#0c4a6e;">Featured Project</h2>
  <div style="background-color:white;padding:14px;border-radius:12px;">
    <h3 style="color:#0369a1;">Solar System Explorer</h3>
    <p style="color:#334155;">An HTML guide to all 8 planets with alt text on every planet photo.</p>
    <a href="#contact" title="Jump to Zainab's email" style="color:#0284c7;">Ask About This Project</a>
  </div>
</section>
<footer id="contact" style="background-color:#0f172a;color:#e0f2fe;text-align:center;padding:18px;border-radius:16px;">
  <p>Built with HTML5 &amp; CSS style attributes</p>
  <a href="mailto:zainab@youngappbuilders.ng" title="Email Zainab" style="color:#38bdf8;">Email Zainab</a>
</footer>
</body>
</html>`
  }
];
