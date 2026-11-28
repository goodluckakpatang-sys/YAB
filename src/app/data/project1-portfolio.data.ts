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
        explanation: 'Creates the top banner of your portfolio with deep navy background (#1e1b4b), white text, and rounded corners (16px).'
      },
      {
        tokenMatch: '<h1>',
        label: '<h1>Amara Okonkwo</h1>',
        explanation: 'Your main Level 1 heading—the biggest title on your portfolio website!'
      },
      {
        tokenMatch: '#fde68a',
        label: 'color:#fde68a',
        explanation: 'Soft warm gold text color so your tagline stands out clearly against the dark banner.'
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
    conceptCues: [
      {
        tokenMatch: '<section',
        label: '<section style="...">',
        explanation: 'Groups related content (your bio + photo) inside a crisp white card with 20px inner padding and a subtle hairline border.'
      },
      {
        tokenMatch: 'src="portfolio_avatar.jpg"',
        label: 'src="portfolio_avatar.jpg"',
        explanation: 'A relative URL telling the browser which image file to display for your profile picture.'
      },
      {
        tokenMatch: 'alt="Amara coding on her laptop"',
        label: 'alt="..."',
        explanation: 'Describes your picture for screen readers and shows helpful text if the image cannot load.'
      },
      {
        tokenMatch: 'width="120" height="120"',
        label: 'width & height',
        explanation: 'Reserves an exact 120×120 pixel square so the layout never jumps while loading.'
      },
      {
        tokenMatch: 'border-radius:16px',
        label: 'border-radius:16px',
        explanation: 'Rounds the sharp corners of your photo and card for a polished, modern look.'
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
    conceptCues: [
      {
        tokenMatch: '#eef2ff',
        label: 'background-color:#eef2ff',
        explanation: 'A gentle pale-indigo tint that visually separates your Skills section from the white About card.'
      },
      {
        tokenMatch: '<ul',
        label: '<ul> (Unordered List)',
        explanation: 'Starts a bulleted list container to organize multiple skills neatly.'
      },
      {
        tokenMatch: '<li>',
        label: '<li> (List Item)',
        explanation: 'Each <li>...</li> tag adds one clean bullet point inside your <ul> list.'
      },
      {
        tokenMatch: '&amp;',
        label: '&amp;',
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
    conceptCues: [
      {
        tokenMatch: '<div',
        label: '<div style="...">',
        explanation: 'Acts as a styled card box grouping the trophy photo, project title, summary, and link together.'
      },
      {
        tokenMatch: '<h3>',
        label: '<h3>Nigerian Heritage Page</h3>',
        explanation: 'A Level 3 heading—smaller than <h2> so visitors see clear visual hierarchy.'
      },
      {
        tokenMatch: 'href="#contact"',
        label: 'href="#contact"',
        explanation: 'An in-page anchor link that jumps visitors straight to the section with id="contact".'
      },
      {
        tokenMatch: 'title="Scroll down to contact Amara"',
        label: 'title="..."',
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
    conceptCues: [
      {
        tokenMatch: '<footer id="contact"',
        label: '<footer id="contact">',
        explanation: 'Creates the bottom footer of your portfolio and gives it id="contact" so the Step 4 link can jump here!'
      },
      {
        tokenMatch: 'mailto:amara@youngappbuilders.ng',
        label: 'href="mailto:..."',
        explanation: 'A special href value that opens the visitor’s email app addressed to your email.'
      },
      {
        tokenMatch: 'color:#fbbf24',
        label: 'color:#fbbf24',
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
