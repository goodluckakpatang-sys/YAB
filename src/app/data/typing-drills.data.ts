import { QuizId, TypingDrill, TypingMasteryTierMeta } from '../models/quiz.model';

export const TYPING_MASTERY_TIERS: TypingMasteryTierMeta[] = [
  {
    level: 1,
    title: 'Level 1: Apprentice Coder',
    badgeTitle: 'Apprentice Typist',
    minAccuracy: 85,
    description: 'Type single-line HTML tags cleanly to build finger memory.'
  },
  {
    level: 2,
    title: 'Level 2: Code Builder',
    badgeTitle: 'Code Builder',
    minAccuracy: 88,
    description: 'Combine opening tags, attributes, and multi-line code blocks.'
  },
  {
    level: 3,
    title: 'Level 3: Page Architect',
    badgeTitle: 'Page Architect',
    minAccuracy: 92,
    description: 'Type full HTML5 structures and multi-attribute elements accurately.'
  },
  {
    level: 4,
    title: 'Level 4: Coding Grandmaster',
    badgeTitle: 'HTML Grandmaster',
    minAccuracy: 95,
    description: 'Master complete mini-webpages with high precision and confidence!'
  }
];

export const TYPING_DRILLS_BY_QUIZ: Record<QuizId, TypingDrill[]> = {
  quiz1: [
    {
      id: 't-q1-l1-1',
      quizId: 'quiz1',
      level: 1,
      title: 'First Heading Tag',
      instruction: 'Type an opening <h1> tag, your heading text, and the closing </h1> tag.',
      code: '<h1>Hello Nigeria</h1>'
    },
    {
      id: 't-q1-l1-2',
      quizId: 'quiz1',
      level: 1,
      title: 'Paragraph Sentence',
      instruction: 'Practice typing a clean paragraph tag with <p> and </p>.',
      code: '<p>HTML builds webpages.</p>'
    },
    {
      id: 't-q1-l2-1',
      quizId: 'quiz1',
      level: 2,
      title: 'Heading & Subheading Pair',
      instruction: 'Type two heading levels followed by a short paragraph.',
      code: '<h1>My School</h1>\n<h2>Coding Club</h2>\n<p>We learn HTML together.</p>'
    },
    {
      id: 't-q1-l2-2',
      quizId: 'quiz1',
      level: 2,
      title: 'Web Browser Greeting',
      instruction: 'Type a heading and a sentence explaining what a browser does.',
      code: '<h1>Web Browsers</h1>\n<p>Chrome opens HTML pages.</p>'
    },
    {
      id: 't-q1-l3-1',
      quizId: 'quiz1',
      level: 3,
      title: 'Full Document Skeleton',
      instruction: 'Type the complete HTML document structure including <head> and <title>.',
      code: '<!DOCTYPE html>\n<html>\n<head>\n<title>My Page</title>\n</head>\n<body>\n<h1>Welcome!</h1>\n</body>\n</html>'
    },
    {
      id: 't-q1-l3-2',
      quizId: 'quiz1',
      level: 3,
      title: 'Structured Story Page',
      instruction: 'Type a structured webpage inside <body> with two paragraphs.',
      code: '<!DOCTYPE html>\n<html>\n<body>\n<h1>Abuja Tech Kids</h1>\n<p>Html uses angle brackets.</p>\n<p>Closing tags use a slash.</p>\n</body>\n</html>'
    },
    {
      id: 't-q1-l4-1',
      quizId: 'quiz1',
      level: 4,
      title: 'Nigerian Food Showcase',
      instruction: 'Combine headings, paragraphs, and a link in one clean webpage.',
      code: '<!DOCTYPE html>\n<html>\n<body>\n<h1>Nigerian Dishes</h1>\n<h2>Jollof Rice</h2>\n<p>Popular across West Africa.</p>\n<a href="menu.html">See Menu</a>\n</body>\n</html>'
    },
    {
      id: 't-q1-l4-2',
      quizId: 'quiz1',
      level: 4,
      title: 'Young App Builders Card',
      instruction: 'Type a complete mini-page with a heading, paragraph, and trophy image.',
      code: '<!DOCTYPE html>\n<html>\n<body>\n<h1>HTML Champion</h1>\n<p>Learn. Think. Code.</p>\n<img src="trophy.jpg" alt="Gold Trophy" width="120" height="120">\n</body>\n</html>'
    }
  ],

  quiz2: [
    {
      id: 't-q2-l1-1',
      quizId: 'quiz2',
      level: 1,
      title: 'Doctype Declaration',
      instruction: 'Type the exact HTML5 declaration that starts every modern webpage.',
      code: '<!DOCTYPE html>'
    },
    {
      id: 't-q2-l1-2',
      quizId: 'quiz2',
      level: 1,
      title: 'My First Heading & Paragraph',
      instruction: 'Type the classic first heading and first paragraph.',
      code: '<h1>My First Heading</h1>\n<p>My first paragraph.</p>'
    },
    {
      id: 't-q2-l2-1',
      quizId: 'quiz2',
      level: 2,
      title: 'Inside the Body Tag',
      instruction: 'Wrap your heading and paragraph neatly inside <body> and </body>.',
      code: '<body>\n<h1>My First Heading</h1>\n<p>My first paragraph.</p>\n</body>'
    },
    {
      id: 't-q2-l2-2',
      quizId: 'quiz2',
      level: 2,
      title: 'Nested HTML Container',
      instruction: 'Practice opening and closing the <html> and <body> tags in order.',
      code: '<html>\n<body>\n<h1>Hello World</h1>\n</body>\n</html>'
    },
    {
      id: 't-q2-l3-1',
      quizId: 'quiz2',
      level: 3,
      title: 'Classic First Webpage',
      instruction: 'Type the entire classic 7-tag HTML document from top to bottom!',
      code: '<!DOCTYPE html>\n<html>\n<body>\n<h1>My First Heading</h1>\n<p>My first paragraph.</p>\n</body>\n</html>'
    },
    {
      id: 't-q2-l3-2',
      quizId: 'quiz2',
      level: 3,
      title: 'Lagos Coder Intro',
      instruction: 'Type a full HTML5 page introducing yourself as a Young App Builder.',
      code: '<!DOCTYPE html>\n<html>\n<body>\n<h1>I Am a Coder</h1>\n<p>I write clean HTML code.</p>\n</body>\n</html>'
    },
    {
      id: 't-q2-l4-1',
      quizId: 'quiz2',
      level: 4,
      title: 'Multi-Paragraph First Page',
      instruction: 'Type a complete HTML5 page with a main heading, subheading, and two paragraphs.',
      code: '<!DOCTYPE html>\n<html>\n<body>\n<h1>My First Heading</h1>\n<p>My first paragraph.</p>\n<h2>What I Learned</h2>\n<p>Every tag must close cleanly.</p>\n</body>\n</html>'
    },
    {
      id: 't-q2-l4-2',
      quizId: 'quiz2',
      level: 4,
      title: 'Full Page with Head & Title',
      instruction: 'Master the complete HTML5 document with <head>, <title>, and <body>!',
      code: '<!DOCTYPE html>\n<html>\n<head>\n<title>First Webpage</title>\n</head>\n<body>\n<h1>My First Heading</h1>\n<p>My first paragraph.</p>\n</body>\n</html>'
    }
  ],

  quiz3: [
    {
      id: 't-q3-l1-1',
      quizId: 'quiz3',
      level: 1,
      title: 'Image Source Basics',
      instruction: 'Type a simple <img> tag with the src attribute.',
      code: '<img src="w3schools.jpg">'
    },
    {
      id: 't-q3-l1-2',
      quizId: 'quiz3',
      level: 1,
      title: 'Adding Alt Text',
      instruction: 'Type an <img> tag with both src and alt attributes.',
      code: '<img src="trophy.jpg" alt="Champion Trophy">'
    },
    {
      id: 't-q3-l2-1',
      quizId: 'quiz3',
      level: 2,
      title: 'Sizing Your Image',
      instruction: 'Practice adding width and height attributes to an <img> tag.',
      code: '<img src="hero.jpg" width="180" height="120">'
    },
    {
      id: 't-q3-l2-2',
      quizId: 'quiz3',
      level: 2,
      title: 'Accessible Image Tag',
      instruction: 'Type an image tag for Young App Builders with descriptive alt text.',
      code: '<img src="hero_kids.jpg" alt="Kids Coding Together">'
    },
    {
      id: 't-q3-l3-1',
      quizId: 'quiz3',
      level: 3,
      title: 'All Four Image Attributes',
      instruction: 'Type the exact W3Schools <img> example with src, alt, width, and height.',
      code: '<img src="w3schools.jpg" alt="W3Schools.com" width="104" height="142">'
    },
    {
      id: 't-q3-l3-2',
      quizId: 'quiz3',
      level: 3,
      title: 'Trophy Badge Image',
      instruction: 'Type a complete 4-attribute <img> tag for the gold trophy.',
      code: '<img src="trophy.jpg" alt="Gold HTML Trophy" width="160" height="160">'
    },
    {
      id: 't-q3-l4-1',
      quizId: 'quiz3',
      level: 4,
      title: 'Photo Gallery Page',
      instruction: 'Build a complete HTML5 page displaying a heading, caption, and sized image.',
      code: '<!DOCTYPE html>\n<html>\n<body>\n<h1>Award Gallery</h1>\n<p>Here is our coding trophy:</p>\n<img src="trophy.jpg" alt="Gold Trophy" width="150" height="150">\n</body>\n</html>'
    },
    {
      id: 't-q3-l4-2',
      quizId: 'quiz3',
      level: 4,
      title: 'Dual Image Showcase',
      instruction: 'Type a full HTML5 page containing two different images with all attributes!',
      code: '<!DOCTYPE html>\n<html>\n<body>\n<h1>Young App Builders</h1>\n<img src="hero_kids.jpg" alt="Coding Class" width="200" height="120">\n<img src="trophy.jpg" alt="Champion Award" width="120" height="120">\n</body>\n</html>'
    }
  ],

  quiz4: [
    {
      id: 't-q4-l1-1',
      quizId: 'quiz4',
      level: 1,
      title: 'Simple Anchor Link',
      instruction: 'Type a basic <a> tag pointing to home.html.',
      code: '<a href="home.html">Home</a>'
    },
    {
      id: 't-q4-l1-2',
      quizId: 'quiz4',
      level: 1,
      title: 'Quiz Navigation Link',
      instruction: 'Type a clickable link with clear descriptive text.',
      code: '<a href="quiz.html">Start Quiz</a>'
    },
    {
      id: 't-q4-l2-1',
      quizId: 'quiz4',
      level: 2,
      title: 'Full External URL',
      instruction: 'Type the exact W3Schools link example with https://.',
      code: '<a href="https://www.w3schools.com">This is a link</a>'
    },
    {
      id: 't-q4-l2-2',
      quizId: 'quiz4',
      level: 2,
      title: 'Link Inside a Paragraph',
      instruction: 'Place an <a> hyperlink cleanly inside a <p> sentence.',
      code: '<p>Learn more at <a href="https://www.w3schools.com">W3Schools</a> today.</p>'
    },
    {
      id: 't-q4-l3-1',
      quizId: 'quiz4',
      level: 3,
      title: 'Mini Navigation Menu',
      instruction: 'Type a webpage body with a heading and two clickable links.',
      code: '<body>\n<h1>My Links</h1>\n<a href="about.html">About Me</a>\n<a href="projects.html">My Apps</a>\n</body>'
    },
    {
      id: 't-q4-l3-2',
      quizId: 'quiz4',
      level: 3,
      title: 'Study Resource Page',
      instruction: 'Type a full HTML page linking to W3Schools HTML tutorials.',
      code: '<!DOCTYPE html>\n<html>\n<body>\n<h1>Study Links</h1>\n<a href="https://www.w3schools.com">This is a link</a>\n</body>\n</html>'
    },
    {
      id: 't-q4-l4-1',
      quizId: 'quiz4',
      level: 4,
      title: 'Connected School Portal',
      instruction: 'Type a complete HTML5 page with heading, paragraph, and two links.',
      code: '<!DOCTYPE html>\n<html>\n<body>\n<h1>Young App Builders</h1>\n<p>Explore our coding resources:</p>\n<a href="https://www.w3schools.com">HTML Guide</a>\n<a href="leaderboard.html">Champions Board</a>\n</body>\n</html>'
    },
    {
      id: 't-q4-l4-2',
      quizId: 'quiz4',
      level: 4,
      title: 'Resource Hub with Trophy',
      instruction: 'Combine a heading, link, and trophy image in one complete HTML5 page.',
      code: '<!DOCTYPE html>\n<html>\n<body>\n<h1>Winners Portal</h1>\n<p>Visit the main site:</p>\n<a href="https://www.w3schools.com">This is a link</a>\n<img src="trophy.jpg" alt="Trophy" width="120" height="120">\n</body>\n</html>'
    }
  ],

  quiz5: [
    {
      id: 't-q5-l1-1',
      quizId: 'quiz5',
      level: 1,
      title: 'Blue Text Heading',
      instruction: 'Use the style attribute with color:blue; on an <h1> heading.',
      code: '<h1 style="color:blue;">This is a heading</h1>'
    },
    {
      id: 't-q5-l1-2',
      quizId: 'quiz5',
      level: 1,
      title: 'Red Paragraph Text',
      instruction: 'Use the style attribute with color:red; on a <p> paragraph.',
      code: '<p style="color:red;">This is a paragraph.</p>'
    },
    {
      id: 't-q5-l2-1',
      quizId: 'quiz5',
      level: 2,
      title: 'Element Background Colors',
      instruction: 'Give the heading a powderblue background and the paragraph a tomato background.',
      code: '<h1 style="background-color:powderblue;">This is a heading</h1>\n<p style="background-color:tomato;">This is a paragraph.</p>'
    },
    {
      id: 't-q5-l2-2',
      quizId: 'quiz5',
      level: 2,
      title: 'Custom Font Families',
      instruction: 'Apply font-family:verdana; to <h1> and font-family:courier; to <p>.',
      code: '<h1 style="font-family:verdana;">This is a heading</h1>\n<p style="font-family:courier;">This is a paragraph.</p>'
    },
    {
      id: 't-q5-l3-1',
      quizId: 'quiz5',
      level: 3,
      title: 'Text Size & Alignment',
      instruction: 'Style the heading at 300% centered and the paragraph at 160% centered.',
      code: '<h1 style="font-size:300%;text-align:center;">Centered Heading</h1>\n<p style="font-size:160%;text-align:center;">Centered paragraph.</p>'
    },
    {
      id: 't-q5-l3-2',
      quizId: 'quiz5',
      level: 3,
      title: 'Powderblue Page Background',
      instruction: 'Style the whole <body> with background-color:powderblue; and add a heading and paragraph.',
      code: '<body style="background-color:powderblue;">\n<h1>This is a heading</h1>\n<p>This is a paragraph.</p>\n</body>'
    },
    {
      id: 't-q5-l4-1',
      quizId: 'quiz5',
      level: 4,
      title: 'Full Styled Webpage',
      instruction: 'Type a full HTML5 page combining background-color, color, font-family, and text-align!',
      code: '<!DOCTYPE html>\n<html>\n<body style="background-color:powderblue;">\n<h1 style="color:blue;font-family:verdana;text-align:center;">HTML Styles</h1>\n<p style="color:red;font-family:courier;">CSS makes pages shine!</p>\n</body>\n</html>'
    },
    {
      id: 't-q5-l4-2',
      quizId: 'quiz5',
      level: 4,
      title: 'Champion Style Poster',
      instruction: 'Master all 5 CSS style properties together in one complete HTML5 page!',
      code: '<!DOCTYPE html>\n<html>\n<body style="background-color:powderblue;">\n<h1 style="background-color:tomato;color:white;font-size:250%;text-align:center;">Nigeria Coders</h1>\n<p style="color:navy;font-family:verdana;font-size:120%;text-align:center;">Young App Builders Rock!</p>\n</body>\n</html>'
    }
  ],

  quiz6: [
    {
      id: 't-q6-l1-1',
      quizId: 'quiz6',
      level: 1,
      title: 'The href Link Attribute',
      instruction: 'Type an <a> link using the lowercase href attribute with double quotes.',
      code: '<a href="https://www.w3schools.com">Visit W3Schools</a>'
    },
    {
      id: 't-q6-l1-2',
      quizId: 'quiz6',
      level: 1,
      title: 'Tooltip with title Attribute',
      instruction: 'Type a paragraph with a title tooltip attribute in its start tag.',
      code: '<p title="I\'m a tooltip">This is a paragraph.</p>'
    },
    {
      id: 't-q6-l2-1',
      quizId: 'quiz6',
      level: 2,
      title: 'Image Width & Height',
      instruction: 'Type an <img> tag with relative src, width="500", and height="600".',
      code: '<img src="img_girl.jpg" width="500" height="600">'
    },
    {
      id: 't-q6-l2-2',
      quizId: 'quiz6',
      level: 2,
      title: 'Broken Image & alt Text',
      instruction: 'Type the broken image example with alt="Girl with a jacket".',
      code: '<img src="img_typo.jpg" alt="Girl with a jacket">'
    },
    {
      id: 't-q6-l3-1',
      quizId: 'quiz6',
      level: 3,
      title: 'Document lang="en-US"',
      instruction: 'Declare the page language and country code inside the <html> start tag.',
      code: '<!DOCTYPE html>\n<html lang="en-US">\n<body>\n<p style="color:red;">This is a red paragraph.</p>\n</body>\n</html>'
    },
    {
      id: 't-q6-l3-2',
      quizId: 'quiz6',
      level: 3,
      title: 'Single vs Double Quotes',
      instruction: 'Wrap an attribute containing double quotes inside single quotes cleanly.',
      code: '<p title=\'John "ShotGun" Nelson\'>Double quotes inside single quotes</p>'
    },
    {
      id: 't-q6-l4-1',
      quizId: 'quiz6',
      level: 4,
      title: 'Domain-Relative Path & Link',
      instruction: 'Combine lang="en", a domain-relative /images/ src, alt, and a quoted href tutorial link.',
      code: '<!DOCTYPE html>\n<html lang="en">\n<body>\n<a href="https://www.w3schools.com/html/">Visit our HTML tutorial</a>\n<img src="/images/img_girl.jpg" alt="Girl with a jacket">\n</body>\n</html>'
    },
    {
      id: 't-q6-l4-2',
      quizId: 'quiz6',
      level: 4,
      title: 'All 8 Chapter Attributes',
      instruction: 'Master lang, style, title, href, src, alt, width, and height in one complete webpage!',
      code: '<!DOCTYPE html>\n<html lang="en">\n<body>\n<p style="color:red;" title="I\'m a tooltip">This is a red paragraph.</p>\n<a href="https://www.w3schools.com">Visit W3Schools</a>\n<img src="img_girl.jpg" alt="Girl with a jacket" width="500" height="600">\n</body>\n</html>'
    }
  ],
  quiz7: [
    {
      id: 't-q7-l1-1',
      quizId: 'quiz7',
      level: 1,
      title: 'Inline CSS Color',
      instruction: 'Type an inline CSS heading and paragraph using the style attribute.',
      code: '<h1 style="color:blue;">A Blue Heading</h1>\n<p style="color:red;">A red paragraph.</p>'
    },
    {
      id: 't-q7-l1-2',
      quizId: 'quiz7',
      level: 1,
      title: 'Link External Stylesheet',
      instruction: 'Practice typing the <link> tag that connects an external styles.css file.',
      code: '<link rel="stylesheet" href="styles.css">'
    },
    {
      id: 't-q7-l2-1',
      quizId: 'quiz7',
      level: 2,
      title: 'CSS Border & Padding',
      instruction: 'Type a pure CSS rule adding a border and inner padding space.',
      code: 'p {\n  border: 2px solid powderblue;\n  padding: 30px;\n}'
    },
    {
      id: 't-q7-l2-2',
      quizId: 'quiz7',
      level: 2,
      title: 'CSS Border & Margin',
      instruction: 'Type a CSS rule combining border and outer margin space.',
      code: 'p {\n  border: 2px solid powderblue;\n  margin: 50px;\n}'
    },
    {
      id: 't-q7-l3-1',
      quizId: 'quiz7',
      level: 3,
      title: 'Internal CSS in <head>',
      instruction: 'Type an Internal <style> block inside <head> styling body, h1, and p.',
      code: '<!DOCTYPE html>\n<html>\n<head>\n<style>\nbody {background-color: powderblue;}\nh1 {color: blue;}\np {color: red;}\n</style>\n</head>\n<body>\n<h1>This is a heading</h1>\n<p>This is a paragraph.</p>\n</body>\n</html>'
    },
    {
      id: 't-q7-l3-2',
      quizId: 'quiz7',
      level: 3,
      title: 'Fonts & Percentage Sizes',
      instruction: 'Combine color, font-family, and font-size inside a <style> block.',
      code: 'h1 {\n  color: blue;\n  font-family: verdana;\n  font-size: 300%;\n}\np {\n  color: red;\n  font-family: courier;\n  font-size: 160%;\n}'
    },
    {
      id: 't-q7-l4-1',
      quizId: 'quiz7',
      level: 4,
      title: 'Folder-Relative CSS Link',
      instruction: 'Type a complete HTML page linking to /html/styles.css inside <head>.',
      code: '<!DOCTYPE html>\n<html>\n<head>\n  <link rel="stylesheet" href="/html/styles.css">\n</head>\n<body>\n<h1>External CSS Page</h1>\n<p>Linked from /html/styles.css</p>\n</body>\n</html>'
    },
    {
      id: 't-q7-l4-2',
      quizId: 'quiz7',
      level: 4,
      title: 'Pure External styles.css',
      instruction: 'Master pure CSS syntax without HTML tags: body, h1, and full Box Model paragraph rules!',
      code: 'body {\n  background-color: powderblue;\n}\nh1 {\n  color: blue;\n  font-family: verdana;\n}\np {\n  color: red;\n  border: 2px solid powderblue;\n  padding: 30px;\n  margin: 50px;\n}'
    }
  ]
};

