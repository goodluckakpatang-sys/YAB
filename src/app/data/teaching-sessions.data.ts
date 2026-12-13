import { QuizId, TeachingSessionSpec } from '../models/quiz.model';

export const TEACHING_SESSIONS: Record<QuizId, TeachingSessionSpec> = {
  quiz1: {
    quizId: 'quiz1',
    quizTitle: 'Introduction to Websites and HTML',
    shortTitle: 'Quiz 1: HTML Foundations',
    accentTheme: 'indigo',
    icon: 'school',
    heroTagline: 'Discover how browsers turn bracketed HTML labels into colorful pages you can read and explore.',
    agePacks: {
      level1: {
        level: 'level1',
        levelTitle: 'Little Coders',
        ageRange: 'Ages 7–10',
        durationLabel: '5 min warm-up',
        learningGoal: 'Understand websites, web browsers, angle brackets < >, closing slashes /, <h1> headings, <p> paragraphs, <body>, and .html files.',
        storyAnalogies: [
          {
            id: 'q1-l1-book',
            title: 'A Website Is Like an Online Storybook',
            everydayComparison: 'Imagine holding a big storybook in your school library. The whole book is the Website, each paper sheet inside is a Webpage, and your reading glasses (Chrome or Firefox) are the Web Browser!',
            htmlRule: 'HTML stands for HyperText Markup Language—the coding language that builds every webpage.',
            miniExample: '<h1>Welcome to Nigeria</h1>\n<p>Learning is fun!</p>',
            pitfallAlert: 'A website is NOT a keyboard or microwave—browsers like Google Chrome open websites!'
          },
          {
            id: 'q1-l1-brackets',
            title: 'Tags Wear Crocodile Mouths < > & a Stop Slash /',
            everydayComparison: 'Think of <h1> as opening a lunchbox lid and </h1> as snapping it shut! The forward slash / tells the browser: "This box is finished!"',
            htmlRule: 'Everything visitors see on the screen—headings and sentences—lives inside the <body> tag, and your file must be saved ending in .html.',
            miniExample: '<body>\n  <h1>Biggest Title</h1>\n  <p>My name is Amina.</p>\n</body>',
            pitfallAlert: 'Closing tags ALWAYS have a forward slash / right before the tag name, like </p> and </h1>.'
          }
        ],
        tinkerLab: {
          introText: 'Tap the experiment buttons or edit words inside <h1> and <p> to watch the browser hide the tags and show clean text!',
          starterHtml: '<body>\n  <h1>Welcome to Nigeria</h1>\n  <p>My name is Amina and I like coding.</p>\n</body>',
          presets: [
            {
              id: 'q1-l1-p1',
              label: 'Big Heading + Story',
              insight: '<h1> creates the biggest main title, while <p> displays a neat sentence underneath.',
              code: '<body>\n  <h1>Young App Builders</h1>\n  <p>I built my first webpage today!</p>\n</body>'
            },
            {
              id: 'q1-l1-p2',
              label: 'Compare H1 vs H2',
              insight: '<h1> is the largest title on the page; <h2> makes a slightly smaller sub-heading.',
              code: '<body>\n  <h1>My School Club</h1>\n  <h2>Coding Class in Lagos</h2>\n  <p>We learn HTML together every Saturday.</p>\n</body>'
            },
            {
              id: 'q1-l1-p3',
              label: 'Save as mypage.html',
              insight: 'Files ending in .html open in Chrome or Firefox; files like .pic or .game will not render as webpages.',
              code: '<body>\n  <h1>Saved as mypage.html</h1>\n  <p>Chrome reads every tag inside the body box.</p>\n</body>'
            }
          ],
          breakIt: {
            buttonLabel: 'Break It: Drop the Closing Slash',
            restoreLabel: 'Restore Clean Tags',
            bugName: 'Missing / in closing tag',
            brokenCode: '<body>\n  <h1>Welcome to Nigeria<h1>\n  <p>Wait... why does everything look like a giant heading?</p>\n</body>',
            whatBrokeExplanation: 'Without the forward slash in </h1>, the browser never gets the signal that the big heading ended—so check for </tag> on every container!'
          }
        },
        questionExplorers: [
          {
            id: 'q1-l1-qe1',
            formatLabel: 'Concept Check',
            questionType: 'multiple-choice',
            prompt: 'Which app acts like magic reading glasses to open websites on your tablet or computer?',
            options: [
              'A Web Browser like Google Chrome or Firefox',
              'A microwave oven',
              'A digital camera'
            ],
            correctIndex: 0,
            whyItWins: 'A Web Browser reads HTML tags behind the scenes and draws the colorful headings and paragraphs you see!',
            trapToAvoid: 'Watch out for hardware gadgets—browsers are software apps on your computer or tablet.'
          },
          {
            id: 'q1-l1-qe2',
            formatLabel: 'Tag Detective',
            questionType: 'code-fill',
            prompt: 'Finish this sentence element with the proper closing tag so the browser knows the paragraph is done:',
            codeFillBefore: '<p>Learning is fun!',
            codeFillAfter: '',
            options: ['</p>', '<p?>', '<end>'],
            correctIndex: 0,
            whyItWins: 'Closing tags always include a forward slash / before the tag name: </p>.',
            trapToAvoid: 'Never use <p?> or forget the slash when closing an opening tag.'
          },
          {
            id: 'q1-l1-qe3',
            formatLabel: 'Mini Code Coach',
            questionType: 'code-write',
            prompt: 'Type a big <h1> heading that says: Hello World',
            options: [],
            correctIndex: 0,
            whyItWins: 'You wrapped "Hello World" cleanly between <h1> and </h1> angle brackets!',
            trapToAvoid: 'Check both angle brackets < > and make sure the second tag starts with </h1>.',
            codeWrite: {
              requiredTokens: ['<h1>', 'hello world', '</h1>'],
              orderedTokens: ['<h1>', 'hello world', '</h1>'],
              hint: 'Write <h1>Hello World</h1>',
              starterCode: '',
              expectedCode: '<h1>Hello World</h1>',
              helperTags: ['<h1>', 'Hello World', '</h1>']
            }
          }
        ]
      },
      level2: {
        level: 'level2',
        levelTitle: 'Junior Web Creators',
        ageRange: 'Ages 11–13',
        durationLabel: '6 min warm-up',
        learningGoal: 'Distinguish website vs webpage, identify the 3 parts of an HTML element, order headings H1–H6, and see how links and images work.',
        storyAnalogies: [
          {
            id: 'q1-l2-sandwich',
            title: 'The 3-Part HTML Element Sandwich',
            everydayComparison: 'Think of a meat pie or sandwich: top bread = opening tag (<p>), tasty filling = content, bottom bread = closing tag (</p>). Together, all three make one complete HTML Element!',
            htmlRule: 'Headings run across 6 sizes from <h1> (most important) down to <h6> (smallest sub-heading).',
            miniExample: '<h1>Main Page Title</h1>\n<h2>Section Sub-Title</h2>\n<p>Body sentences go here.</p>',
            pitfallAlert: 'An HTML tag is just <p>, while the full HTML element includes opening tag + content + closing tag!'
          },
          {
            id: 'q1-l2-skeleton',
            title: 'HTML Is the Building Skeleton',
            everydayComparison: 'Before painting a house in Abuja or Port Harcourt, builders lay blocks and pillars for structure. HTML gives structure—and uses <a> with href for links and <img> with alt for photos.',
            htmlRule: 'A website is a collection of connected webpages; each individual screen is a single webpage.',
            miniExample: '<a href="page.html">Visit Page</a>\n<img src="trophy.jpg" alt="Champion Trophy">',
            pitfallAlert: 'Do not confuse <img> (which uses src and alt) with <a> (which uses href)!'
          }
        ],
        tinkerLab: {
          introText: 'Experiment with the H1–H6 scale, a clickable <a> link, and a descriptive alt attribute on <img>.',
          starterHtml: '<h1>My HTML Guide</h1>\n<h2>Section 1: Elements</h2>\n<p>Opening tag + content + closing tag make one element.</p>\n<a href="https://pagesolutions.ng">Visit Page Solutions</a>',
          presets: [
            {
              id: 'q1-l2-p1',
              label: 'Test H1, H2 & Paragraph',
              insight: '<h1> leads the document while <h2> introduces subsections—there are 6 heading levels total down to <h6>.',
              code: '<h1>Nigerian Young Coders</h1>\n<h2>Primary 5 Showcase</h2>\n<p>HTML provides the structure of every webpage.</p>'
            },
            {
              id: 'q1-l2-p2',
              label: 'Add Image + Link',
              insight: '<a> connects pages with href, while <img> displays pictures using src and alt.',
              code: '<h1>Award Showcase</h1>\n<img src="champion_trophy.jpg" alt="Gold HTML Trophy" width="140" height="140">\n<a href="https://pagesolutions.ng">Explore More Lessons</a>'
            },
            {
              id: 'q1-l2-p3',
              label: 'Website vs Webpage Note',
              insight: 'Think of a website as an entire book, and one HTML file like index.html as a single page inside.',
              code: '<h1>Page 1: Homepage</h1>\n<p>Click below to turn to another page in the same website book!</p>\n<a href="about.html">Read About Us</a>'
            }
          ],
          breakIt: {
            buttonLabel: 'Break It: Confuse Link & Image',
            restoreLabel: 'Restore Proper Tags',
            bugName: 'Missing </a> and wrong link attribute',
            brokenCode: '<h1>Broken Page</h1>\n<a src="about.html">Why does this link look broken?\n<p>Notice missing closing tag!</p>',
            whatBrokeExplanation: 'Links use href= (not src=) and need a closing </a> tag so surrounding text does not get swallowed.'
          }
        },
        questionExplorers: [
          {
            id: 'q1-l2-qe1',
            formatLabel: 'Concept Distinction',
            questionType: 'multiple-choice',
            prompt: 'What three parts come together to form one complete HTML element?',
            codeContext: '<p>Learning HTML is awesome!</p>',
            options: [
              'An opening tag, the content, and a closing tag',
              'A mouse click, a keyboard tap, and a screen swipe',
              'A question mark, exclamation point, and period',
              'A heading, a footer, and a battery'
            ],
            correctIndex: 0,
            whyItWins: 'A complete container element starts with <p>, holds text content inside, and finishes with </p>.',
            trapToAvoid: 'Do not mistake a single tag name for a full element with content inside.'
          },
          {
            id: 'q1-l2-qe2',
            formatLabel: 'Heading Scale Check',
            questionType: 'multiple-choice',
            prompt: 'How many heading levels exist in HTML, and which is the SMALLEST?',
            options: [
              '6 levels (H1 to H6), with <h6> being the smallest heading',
              '3 levels (H1 to H3), with <h3> being the smallest',
              '10 levels (H1 to H10), with <h1> being the smallest',
              '2 levels only: <h1> and <small>'
            ],
            correctIndex: 0,
            whyItWins: 'HTML defines six heading levels from <h1> (largest) down to <h6> (smallest).',
            trapToAvoid: 'Remember: larger numbers mean smaller heading size—<h6> is smaller than <h1>!'
          },
          {
            id: 'q1-l2-qe3',
            formatLabel: 'Mini Code Coach',
            questionType: 'code-write',
            prompt: 'Write a level-2 subheading <h2> that says: HTML Tags',
            options: [],
            correctIndex: 0,
            whyItWins: 'Clean <h2>...</h2> tag pair! You are ready for all heading questions in Quiz 1.',
            trapToAvoid: 'Make sure both tags say h2, not h1 on one side and h2 on the other.',
            codeWrite: {
              requiredTokens: ['<h2>', 'html tags', '</h2>'],
              orderedTokens: ['<h2>', 'html tags', '</h2>'],
              hint: 'Type <h2>HTML Tags</h2>',
              starterCode: '',
              expectedCode: '<h2>HTML Tags</h2>',
              helperTags: ['<h2>', 'HTML Tags', '</h2>']
            }
          }
        ]
      },
      level3: {
        level: 'level3',
        levelTitle: 'Young Web Developers',
        ageRange: 'Ages 14–17',
        durationLabel: '7 min warm-up',
        learningGoal: 'Master HTML5 document anatomy (<!DOCTYPE html>, <head>, <body>), attributes in start tags, .html UTF-8 saving, and debugging mismatched brackets.',
        storyAnalogies: [
          {
            id: 'q1-l3-passport',
            title: 'Head = Hidden Backstage vs Body = Main Stage',
            everydayComparison: 'At a school drama show, backstage (<head>) holds the title board and scripts the audience does not directly touch, while the illuminated stage (<body>) holds every heading, paragraph, photo, and link visitors see!',
            htmlRule: '<!DOCTYPE html> sits above <html> so browsers activate modern HTML5 standards.',
            miniExample: '<!DOCTYPE html>\n<html>\n  <body>\n    <h1>Portfolio</h1>\n  </body>\n</html>',
            pitfallAlert: 'Save files as plain text "index.html" (UTF-8), never .docx or .pdf!'
          },
          {
            id: 'q1-l3-bug',
            title: 'Two Classic Syntax Traps to Catch Fast',
            everydayComparison: 'Real developers review code like sharp-eyed editors: every opening tag must match its closing tag name (<h1> closes with </h1>, never <p>), and every start tag must close its right angle bracket > before inner text!',
            htmlRule: 'Attributes like href, src, and alt always sit inside the OPENING tag.',
            miniExample: '<a href="https://pagesolutions.ng">Visit Page Solutions Ltd</a>',
            pitfallAlert: 'Forgetting the closing > in <a href="..."Link</a> breaks the entire element!'
          }
        ],
        tinkerLab: {
          introText: 'Inspect full HTML5 document tags, compare clean links/images, and trigger a real syntax error tested in Quiz 1 Level 3.',
          starterHtml: '<!DOCTYPE html>\n<html>\n<body>\n  <h1>Young Web Developer</h1>\n  <p>Saved cleanly as index.html in UTF-8.</p>\n  <a href="https://pagesolutions.ng">Visit Page Solutions Ltd</a>\n</body>\n</html>',
          presets: [
            {
              id: 'q1-l3-p1',
              label: 'Valid HTML5 Skeleton',
              insight: '<!DOCTYPE html> starts the file, <html> wraps the page, and <body> holds visible elements.',
              code: '<!DOCTYPE html>\n<html>\n<body>\n  <h1>Hello Nigeria</h1>\n  <p>Double-click index.html to open in any browser.</p>\n</body>\n</html>'
            },
            {
              id: 'q1-l3-p2',
              label: 'Attributes in Start Tag',
              insight: 'href="...", src="...", and alt="..." live inside the opening tag before >.',
              code: '<body>\n  <h1>Nigerian Food Guide</h1>\n  <img src="showcase_food.jpg" alt="Nigerian Jollof Dish" width="150" height="120">\n  <a href="https://pagesolutions.ng">Read Recipes</a>\n</body>'
            }
          ],
          breakIt: {
            buttonLabel: 'Break It: Mismatched Tag + Missing >',
            restoreLabel: 'Fix Both Syntax Bugs',
            bugName: '<h1> closed with <p> and missing >',
            brokenCode: '<body>\n  <h1>Welcome to Young App Builders<p>\n  <a href="https://pagesolutions.ng"Click Here</a>\n</body>',
            whatBrokeExplanation: 'Two Quiz 1 Level 3 traps: (1) <h1> was wrongly closed with <p> instead of </h1>; (2) the opening <a> tag missed > before "Click Here"!'
          }
        },
        questionExplorers: [
          {
            id: 'q1-l3-qe1',
            formatLabel: 'Bug Hunter Preview',
            questionType: 'multiple-choice',
            prompt: 'Spot the exact HTML mistake in this line written by a student:',
            codeContext: '<a href="https://example.com"Click Here</a>',
            options: [
              'The opening <a> tag is missing its closing angle bracket > after the URL',
              '<a> tags cannot hold https:// links',
              'The words Click Here must be inside <img>',
              'There is no bug in this line'
            ],
            correctIndex: 0,
            whyItWins: 'After href="https://example.com", you MUST close the start tag with > before writing Click Here.',
            trapToAvoid: 'Scan right after the closing quotation mark " to confirm > is present!'
          },
          {
            id: 'q1-l3-qe2',
            formatLabel: 'File Saving Check',
            questionType: 'multiple-choice',
            prompt: 'How must you save your webpage code in a text editor so browsers open it as a real page?',
            options: [
              'Save as "index.html" with UTF-8 plain text encoding',
              'Save as "index.docx" in Microsoft Word',
              'Save as "index.pdf" as a read-only document',
              'Save as "index.mp3"'
            ],
            correctIndex: 0,
            whyItWins: 'The .html extension tells your operating system to launch the file in a web browser.',
            trapToAvoid: 'Word documents (.docx) store extra formatting codes, not raw HTML.'
          },
          {
            id: 'q1-l3-qe3',
            formatLabel: 'Mini Bug Fix Coach',
            questionType: 'code-write',
            prompt: 'Fix the broken closing tag so this heading opens and closes cleanly:',
            codeContext: '<h1>Welcome to Young App Builders<p>',
            options: [],
            correctIndex: 0,
            whyItWins: 'Matching <h1>...</h1> tags keep the heading clean and prevent layout leaks!',
            trapToAvoid: 'Never close an <h1> heading with <p> or <h1> without a slash.',
            codeWrite: {
              requiredTokens: ['<h1>', 'welcome to young app builders', '</h1>'],
              orderedTokens: ['<h1>', 'welcome to young app builders', '</h1>'],
              forbiddenTokens: ['<p>'],
              hint: 'Change the ending <p> to </h1>: <h1>Welcome to Young App Builders</h1>',
              starterCode: '<h1>Welcome to Young App Builders<p>',
              expectedCode: '<h1>Welcome to Young App Builders</h1>',
              helperTags: ['<h1>', 'Welcome to Young App Builders', '</h1>']
            }
          }
        ]
      }
    }
  },

  quiz2: {
    quizId: 'quiz2',
    quizTitle: 'Writing Your First HTML Code',
    shortTitle: 'Quiz 2: First HTML Code',
    accentTheme: 'amber',
    icon: 'terminal',
    heroTagline: 'Master the classic 7-line HTML5 document skeleton and watch your own typed code render live.',
    agePacks: {
      level1: {
        level: 'level1',
        levelTitle: 'Little Coders',
        ageRange: 'Ages 7–10',
        durationLabel: '5 min warm-up',
        learningGoal: 'Learn the 7-step HTML5 blueprint (<!DOCTYPE html>, <html>, <body>, <h1>, <p>, </body>, </html>) step by step.',
        storyAnalogies: [
          {
            id: 'q2-l1-bento',
            title: 'The 7-Part Lunchbox Blueprint',
            everydayComparison: 'Building your first webpage is just like packing a neat school lunchbox: Line 1 <!DOCTYPE html> is the sticker on top saying "Modern HTML5!", <html> is the outer bag, and <body> is the food tray inside holding your heading and paragraph!',
            htmlRule: 'Always follow the exact order from top to bottom: <!DOCTYPE html> -> <html> -> <body> -> content -> </body> -> </html>.',
            miniExample: '<!DOCTYPE html>\n<html>\n<body>\n  <h1>My First Heading</h1>\n  <p>My first paragraph.</p>\n</body>\n</html>',
            pitfallAlert: 'Never forget the final </html> tag at the very bottom of your page!'
          },
          {
            id: 'q2-l1-pair',
            title: 'Open First, Close Last',
            everydayComparison: 'If you put a small toy box (<body>) inside a big backpack (<html>), you zip the small toy box shut (</body>) FIRST before zipping the outer backpack (</html>)!',
            htmlRule: 'Inside <body>...</body>, type <h1>My First Heading</h1> and <p>My first paragraph.</p>.',
            miniExample: '<h1>My First Heading</h1>\n<p>My first paragraph.</p>',
            pitfallAlert: 'Make sure both closing tags have the forward slash /: </h1> and </p>.'
          }
        ],
        tinkerLab: {
          introText: 'Click the presets to build the 7-line starter webpage piece by piece, then try breaking the bottom closing tag!',
          starterHtml: '<!DOCTYPE html>\n<html>\n<body>\n\n<h1>My First Heading</h1>\n<p>My first paragraph.</p>\n\n</body>\n</html>',
          presets: [
            {
              id: 'q2-l1-p1',
              label: 'Classic 7-Line Blueprint',
              insight: 'Notice how clean and orderly every line sits inside <body> and </body>.',
              code: '<!DOCTYPE html>\n<html>\n<body>\n\n<h1>My First Heading</h1>\n<p>My first paragraph.</p>\n\n</body>\n</html>'
            },
            {
              id: 'q2-l1-p2',
              label: 'Add My Own Name',
              insight: 'You can change the text inside <h1> and <p> while keeping the exact HTML skeleton!',
              code: '<!DOCTYPE html>\n<html>\n<body>\n\n<h1>Hello From Port Harcourt!</h1>\n<p>I typed my very first webpage.</p>\n\n</body>\n</html>'
            }
          ],
          breakIt: {
            buttonLabel: 'Break It: Forget </html> & /',
            restoreLabel: 'Restore Full Skeleton',
            bugName: 'Missing </html> & unclosed heading',
            brokenCode: '<!DOCTYPE html>\n<html>\n<body>\n\n<h1>My First Heading<h1>\n<p>My first paragraph.</p>\n\n</body>',
            whatBrokeExplanation: 'Look closely at two Quiz 2 mistakes: <h1> at the end missed its slash (/h1), and </html> is missing at the bottom!'
          }
        },
        questionExplorers: [
          {
            id: 'q2-l1-qe1',
            formatLabel: 'Code-Fill Warm-Up',
            questionType: 'code-fill',
            prompt: 'Which special welcome line belongs at Line 1 at the very top of every modern HTML5 webpage?',
            codeFillBefore: '',
            codeFillAfter: '\n<html>\n<body>\n  <h1>My First Heading</h1>\n</body>\n</html>',
            options: ['<!DOCTYPE html>', '<start website>', '<hello browser>'],
            correctIndex: 0,
            whyItWins: '<!DOCTYPE html> goes on Line 1 to tell browsers to use modern HTML5 mode.',
            trapToAvoid: 'Remember the exclamation mark ! right after < and uppercase DOCTYPE.'
          },
          {
            id: 'q2-l1-qe2',
            formatLabel: 'Spot Missing Tag',
            questionType: 'multiple-choice',
            prompt: 'Look at the bottom of this code. Which tag did the student forget?',
            codeContext: '<!DOCTYPE html>\n<html>\n<body>\n  <h1>My First Heading</h1>\n</body>',
            options: [
              'The closing </html> tag at the bottom',
              'Another <!DOCTYPE html> at the bottom',
              'A <p> tag before <html>'
            ],
            correctIndex: 0,
            whyItWins: 'Every <html> opening tag needs a matching </html> closing tag at the very end.',
            trapToAvoid: '<!DOCTYPE html> only appears once at the top—it never has a closing tag!'
          },
          {
            id: 'q2-l1-qe3',
            formatLabel: 'Code-Write Practice',
            questionType: 'code-write',
            prompt: 'Type the paragraph line: <p>My first paragraph.</p>',
            options: [],
            correctIndex: 0,
            whyItWins: 'Spot-on! Opening <p>, sentence text, and closing </p> with the slash.',
            trapToAvoid: 'Check spelling of "paragraph" and make sure </p> ends the sentence.',
            codeWrite: {
              requiredTokens: ['<p>', 'my first paragraph', '</p>'],
              orderedTokens: ['<p>', 'my first paragraph', '</p>'],
              hint: 'Type <p>My first paragraph.</p>',
              starterCode: '',
              expectedCode: '<p>My first paragraph.</p>',
              helperTags: ['<p>', 'My first paragraph.', '</p>']
            }
          }
        ]
      },
      level2: {
        level: 'level2',
        levelTitle: 'Junior Web Creators',
        ageRange: 'Ages 11–13',
        durationLabel: '6 min warm-up',
        learningGoal: 'Understand reverse-order closing nesting (</body> before </html>), fix broken boilerplate, and build a full webpage from scratch.',
        storyAnalogies: [
          {
            id: 'q2-l2-matryoshka',
            title: 'Last Opened, First Closed (Nesting Rule)',
            everydayComparison: 'When wearing a raincoat (<html>) over a school sweater (<body>), you CANNOT pull off the sweater before opening the raincoat! In HTML, <body> opened last, so </body> MUST close first, then </html> last.',
            htmlRule: 'Correct bottom order: </body> always sits directly above </html>.',
            miniExample: '<!DOCTYPE html>\n<html>\n<body>\n  <h1>My First Heading</h1>\n  <p>My first paragraph.</p>\n</body>\n</html>',
            pitfallAlert: 'Closing </html> before </body> is an invalid nesting bug tested in Quiz 2!'
          },
          {
            id: 'q2-l2-root',
            title: '<html> Is the Root Container Box',
            everydayComparison: 'Every file needs one master folder wrapping both backstage metadata and visible body content—that master container is <html>...</html>.',
            htmlRule: 'Only <!DOCTYPE html> sits outside <html>; every other tag goes inside.',
            miniExample: '<!DOCTYPE html>\n<html>\n  <body>...</body>\n</html>',
            pitfallAlert: 'Watch out for missing / on closing tags like <h1>My First Heading<h1>!'
          }
        ],
        tinkerLab: {
          introText: 'Practice writing the full skeleton inside the editor, or test what happens when closing tags are swapped.',
          starterHtml: '<!DOCTYPE html>\n<html>\n<body>\n\n<h1>My First Heading</h1>\n<p>My first paragraph.</p>\n\n</body>\n</html>',
          presets: [
            {
              id: 'q2-l2-p1',
              label: 'Complete Nesting Order',
              insight: 'Notice <html> wraps <body>, and at the bottom </body> closes first before </html>.',
              code: '<!DOCTYPE html>\n<html>\n<body>\n\n<h1>My First Heading</h1>\n<p>My first paragraph.</p>\n\n</body>\n</html>'
            },
            {
              id: 'q2-l2-p2',
              label: 'Two Headings + Story',
              insight: 'Multiple elements stack top-to-bottom cleanly inside <body>...</body>.',
              code: '<!DOCTYPE html>\n<html>\n<body>\n\n<h1>Nigerian App Club</h1>\n<h2>HTML5 Lesson Two</h2>\n<p>Everything inside body shows up on screen!</p>\n\n</body>\n</html>'
            }
          ],
          breakIt: {
            buttonLabel: 'Break It: Swap </html> & </body>',
            restoreLabel: 'Fix Closing Order',
            bugName: 'Wrong closing order (</html> before </body>)',
            brokenCode: '<!DOCTYPE html>\n<html>\n<body>\n\n<h1>My First Heading</h1>\n<p>My first paragraph.</p>\n\n</html>\n</body>',
            whatBrokeExplanation: 'Last opened must close first! Because <body> was opened inside <html>, </body> MUST come before </html>.'
          }
        },
        questionExplorers: [
          {
            id: 'q2-l2-qe1',
            formatLabel: 'Nesting Rule Check',
            questionType: 'multiple-choice',
            prompt: 'Since <body> was opened INSIDE <html>, in what order must they close at the bottom?',
            codeContext: '<!DOCTYPE html>\n<html>\n<body>\n  <h1>Hello</h1>\n???',
            options: [
              'Close </body> first, then close </html> last',
              'Close </html> first, then close </body> last',
              'Only close </html> and skip </body>',
              'Order does not matter in HTML'
            ],
            correctIndex: 0,
            whyItWins: 'HTML follows "last opened, first closed": </body> finishes the visible section, then </html> closes the document.',
            trapToAvoid: 'Never close the outer <html> box while <body> is still open!'
          },
          {
            id: 'q2-l2-qe2',
            formatLabel: 'Fill Body Tag',
            questionType: 'code-fill',
            prompt: 'Pick the missing opening tag that wraps visible headings and paragraphs:',
            codeFillBefore: '<!DOCTYPE html>\n<html>\n',
            codeFillAfter: '\n<h1>My First Heading</h1>\n<p>My first paragraph.</p>\n</body>\n</html>',
            options: ['<body>', '<content>', '<visible>', '<mainpage>'],
            correctIndex: 0,
            whyItWins: 'The standard HTML tag for visible webpage content is <body>.',
            trapToAvoid: 'HTML does not use <visible> or <mainpage> tags.'
          },
          {
            id: 'q2-l2-qe3',
            formatLabel: 'Full Blueprint Coach',
            questionType: 'code-write',
            prompt: 'Complete this HTML5 boilerplate by adding <h1>My First Heading</h1> inside <body>:',
            options: [],
            correctIndex: 0,
            whyItWins: 'Full HTML5 structure mastered: DOCTYPE, html, body, h1, /body, and /html all in order!',
            trapToAvoid: 'Put <h1>...</h1> strictly inside <body>...</body>, not after </body>.',
            codeWrite: {
              requiredTokens: ['<!doctype html>', '<html>', '<body>', '<h1>', '</h1>', '</body>', '</html>'],
              orderedTokens: ['<!doctype html>', '<html>', '<body>', '<h1>', '</h1>', '</body>', '</html>'],
              hint: 'Add <h1>My First Heading</h1> between <body> and </body>.',
              starterCode: '<!DOCTYPE html>\n<html>\n<body>\n\n</body>\n</html>',
              expectedCode: '<!DOCTYPE html>\n<html>\n<body>\n<h1>My First Heading</h1>\n</body>\n</html>',
              helperTags: ['<h1>', 'My First Heading', '</h1>']
            }
          }
        ]
      },
      level3: {
        level: 'level3',
        levelTitle: 'Young Web Developers',
        ageRange: 'Ages 14–17',
        durationLabel: '7 min warm-up',
        learningGoal: 'Debug unclosed tags, avoid placing visible tags outside <body>, and write a complete HTML5 page on a blank canvas.',
        storyAnalogies: [
          {
            id: 'q2-l3-stage',
            title: 'Nothing Belongs Outside <body>',
            everydayComparison: 'Imagine putting a classroom desk outside the school gate after closing time! Putting <h1> or <p> after </body> or outside <html> violates valid HTML5 document structure.',
            htmlRule: 'All visible content stays inside <body>...</body>, nested strictly inside <html>...</html>.',
            miniExample: '<!DOCTYPE html>\n<html>\n  <body>\n    <h1>My First Heading</h1>\n    <p>My first paragraph.</p>\n  </body>\n</html>',
            pitfallAlert: 'Quiz 2 Level 3 finishes with a Blank Canvas Mastery Challenge—memorize all 7 structural lines!'
          },
          {
            id: 'q2-l3-checklist',
            title: 'The 4-Point Developer Pre-Flight Audit',
            everydayComparison: 'Before launching a real website, engineers verify 4 lines: (1) <!DOCTYPE html>, (2) <html> wraps all tags, (3) every tag has matching </tag>, (4) </body> sits right above </html>.',
            htmlRule: 'Missing a forward slash / on </h1> or </p> or leaving out </body> fails validation.',
            miniExample: '<h1>Valid Heading</h1>\n<p>Valid Paragraph.</p>',
            pitfallAlert: 'Check for sneaky look-alike typos like <h1>...<h1> or <p>...</p> swapped.'
          }
        ],
        tinkerLab: {
          introText: 'Practice writing from scratch or click Break It to inspect two classic Level 3 structure bugs.',
          starterHtml: '<!DOCTYPE html>\n<html>\n<body>\n  <h1>Young Developer Page</h1>\n  <p>Clean HTML5 architecture from line 1 to the end.</p>\n</body>\n</html>',
          presets: [
            {
              id: 'q2-l3-p1',
              label: 'Blank Canvas Reference',
              insight: 'This exact 7-element structure passes Quiz 2 Level 3 Blank Canvas Mastery!',
              code: '<!DOCTYPE html>\n<html>\n<body>\n  <h1>My First Heading</h1>\n  <p>My first paragraph.</p>\n</body>\n</html>'
            },
            {
              id: 'q2-l3-p2',
              label: 'Nigerian Coder Intro Page',
              insight: 'Swap custom titles and sentences while preserving every nested container.',
              code: '<!DOCTYPE html>\n<html>\n<body>\n  <h1>Chidi Builds Websites</h1>\n  <p>Coding from Port Harcourt with valid HTML5!</p>\n</body>\n</html>'
            }
          ],
          breakIt: {
            buttonLabel: 'Break It: Content Outside Body',
            restoreLabel: 'Restore Valid Nesting',
            bugName: 'Paragraph placed after </body>',
            brokenCode: '<!DOCTYPE html>\n<html>\n<body>\n  <h1>My First Heading</h1>\n</body>\n<p>Oops! I am trapped outside body!</p>\n</html>',
            whatBrokeExplanation: 'Visible paragraphs belong INSIDE <body>...</body>, never between </body> and </html>!'
          }
        },
        questionExplorers: [
          {
            id: 'q2-l3-qe1',
            formatLabel: 'Structural Rule',
            questionType: 'multiple-choice',
            prompt: 'Why is placing <p>Hello</p> AFTER </body> considered an HTML structure error?',
            options: [
              'All visible webpage content must live inside the <body>...</body> container',
              '<p> tags can only be placed inside <!DOCTYPE>',
              'Browsers delete paragraphs after 4 PM',
              'Only <h1> is allowed inside <body>'
            ],
            correctIndex: 0,
            whyItWins: 'The HTML specification requires visible elements to sit strictly inside <body>...</body>.',
            trapToAvoid: 'Always check where </body> ends before adding your final <p> tag.'
          },
          {
            id: 'q2-l3-qe2',
            formatLabel: 'Bug Spotter',
            questionType: 'multiple-choice',
            prompt: 'Which line breaks valid HTML5 boilerplate rules?',
            codeContext: '1. <!DOCTYPE html>\n2. <html>\n3. <body>\n4. <h1>Hello<h1>\n5. </body>\n6. </html>',
            options: [
              'Line 4 uses <h1> instead of closing </h1>',
              'Line 1 starts with <!DOCTYPE html>',
              'Line 5 closes </body> before </html>',
              'Line 2 opens <html>'
            ],
            correctIndex: 0,
            whyItWins: 'Line 4 opens with <h1> and ends with <h1> instead of </h1>!',
            trapToAvoid: 'Inspect closing tags slowly—our eyes often skip missing / characters.'
          },
          {
            id: 'q2-l3-qe3',
            formatLabel: 'Blank Canvas Warm-Up',
            questionType: 'code-write',
            prompt: 'From a blank box, write a valid mini HTML5 page containing <h1> and <p> inside <body>:',
            options: [],
            correctIndex: 0,
            whyItWins: 'Incredible! You wrote a valid HTML5 webpage completely from scratch!',
            trapToAvoid: 'Check <!DOCTYPE html>, <html>, <body>, <h1>...</h1>, <p>...</p>, </body>, and </html> in order.',
            codeWrite: {
              requiredTokens: ['<!doctype html>', '<html>', '<body>', '<h1>', '</h1>', '<p>', '</p>', '</body>', '</html>'],
              orderedTokens: ['<!doctype html>', '<html>', '<body>', '<h1>', '</h1>', '<p>', '</p>', '</body>', '</html>'],
              hint: 'Start with <!DOCTYPE html>, wrap <html><body><h1>Hello</h1><p>World</p></body></html>.',
              starterCode: '',
              expectedCode: '<!DOCTYPE html>\n<html>\n<body>\n<h1>My First Heading</h1>\n<p>My first paragraph.</p>\n</body>\n</html>',
              helperTags: ['<!DOCTYPE html>', '<html>', '<body>', '<h1>Hello</h1>', '<p>World</p>', '</body>', '</html>']
            }
          }
        ]
      }
    }
  },

  quiz3: {
    quizId: 'quiz3',
    quizTitle: 'HTML Images & Attributes',
    shortTitle: 'Quiz 3: HTML Images',
    accentTheme: 'emerald',
    icon: 'image',
    heroTagline: 'Learn how empty <img> tags display crisp photos with src, alt safety text, width, and height.',
    agePacks: {
      level1: {
        level: 'level1',
        levelTitle: 'Little Coders',
        ageRange: 'Ages 7–10',
        durationLabel: '5 min warm-up',
        learningGoal: 'Master the <img> tag (no closing tag!), src image filename, alt fallback words, and width/height sizing.',
        storyAnalogies: [
          {
            id: 'q3-l1-sticker',
            title: '<img> Is a One-Step Sticker Tag!',
            everydayComparison: 'Unlike <h1>...</h1> boxes that wrap words inside, <img> is like peeling and sticking a photo sticker onto your notebook—you place it in one single tag and NEVER write </img>!',
            htmlRule: '<img> is an empty tag with attributes inside: src (picture file) and alt (helpful words).',
            miniExample: '<img src="trophy.jpg" alt="Gold Trophy" width="120" height="120">',
            pitfallAlert: 'NEVER write </img> or <image>! Always write <img ...>.'
          },
          {
            id: 'q3-l1-backup',
            title: 'Why alt="Girl with a jacket" Is Your Safety Backup',
            everydayComparison: 'Suppose your tablet internet is slow and a photo has not loaded yet. The alt text steps in like a helpful friend describing what the picture shows!',
            htmlRule: 'width and height set the image size in pixels right inside the <img> tag.',
            miniExample: '<img src="hero.jpg" alt="Kids Coding Together" width="200" height="130">',
            pitfallAlert: 'Make sure src= points to the picture file, and alt= describes it!'
          }
        ],
        tinkerLab: {
          introText: 'Test live local photos, resize width and height numbers, or simulate a broken image link to see alt fallback in action!',
          starterHtml: '<img src="champion_trophy.jpg" alt="Gold HTML Champion Trophy" width="160" height="160">',
          presets: [
            {
              id: 'q3-l1-p1',
              label: 'Trophy Photo (160x160)',
              insight: 'src loads the file while width and height keep the frame tidy!',
              code: '<img src="champion_trophy.jpg" alt="Gold HTML Champion Trophy" width="160" height="160">'
            },
            {
              id: 'q3-l1-p2',
              label: 'Wide Kids Coding Photo',
              insight: 'Increase width to 240 for a wider landscape photo!',
              code: '<img src="hero_kids.jpg" alt="Young Nigerian Coders" width="240" height="145">'
            },
            {
              id: 'q3-l1-p3',
              label: 'Test Slow/Broken File + Alt',
              insight: 'When a filename has a typo (img_typo.jpg), the browser proudly shows your alt text!',
              code: '<img src="img_typo.jpg" alt="Smiling Student with Coding Laptop" width="180" height="130">'
            }
          ],
          breakIt: {
            buttonLabel: 'Break It: Add Forbidden </img> & source=',
            restoreLabel: 'Restore Clean <img>',
            bugName: 'Wrong tag <image>, source=, and </img>',
            brokenCode: '<image source="champion_trophy.jpg" alt="Trophy"></img>',
            whatBrokeExplanation: 'Three classic Quiz 3 traps: (1) use <img, not <image; (2) use src=, not source=; (3) <img> has NO closing </img> tag!'
          }
        },
        questionExplorers: [
          {
            id: 'q3-l1-qe1',
            formatLabel: 'Tag Anatomy',
            questionType: 'multiple-choice',
            prompt: 'Which attribute inside <img> tells the browser the filename or web address of the picture?',
            codeContext: '<img src="trophy.jpg" alt="Champion Trophy">',
            options: ['src', 'picture', 'link'],
            correctIndex: 0,
            whyItWins: 'src stands for "source"—it tells the browser where to find the image file.',
            trapToAvoid: 'Do not write source= or pic=; HTML requires the short word src=.'
          },
          {
            id: 'q3-l1-qe2',
            formatLabel: 'Fill Image Attribute',
            questionType: 'code-fill',
            prompt: 'Pick the missing safety attribute so blind visitors and slow connections still know what the photo shows:',
            codeFillBefore: '<img src="trophy.jpg" ',
            codeFillAfter: '="Gold Champion Trophy">',
            options: ['alt', 'word', 'speak'],
            correctIndex: 0,
            whyItWins: 'alt provides alternative text if the image cannot load and helps screen readers.',
            trapToAvoid: 'Always include alt="..." on every <img> tag!'
          },
          {
            id: 'q3-l1-qe3',
            formatLabel: 'Image Code Coach',
            questionType: 'code-write',
            prompt: 'Write an <img> tag with src="trophy.jpg" and alt="Gold Trophy":',
            options: [],
            correctIndex: 0,
            whyItWins: 'Awesome! No closing </img> tag, valid src=, and descriptive alt= text!',
            trapToAvoid: 'Do not add </img> at the end—<img> is a one-tag empty element.',
            codeWrite: {
              requiredTokens: ['<img', 'src="trophy.jpg"', 'alt="', '>'],
              orderedTokens: ['<img', '>'],
              forbiddenTokens: ['</img>', '</image>', '<image', 'source='],
              hint: 'Write <img src="trophy.jpg" alt="Gold Trophy">',
              starterCode: '',
              expectedCode: '<img src="trophy.jpg" alt="Gold Trophy">',
              helperTags: ['<img', 'src="trophy.jpg"', 'alt="Gold Trophy"', '>']
            }
          }
        ]
      },
      level2: {
        level: 'level2',
        levelTitle: 'Junior Web Creators',
        ageRange: 'Ages 11–13',
        durationLabel: '6 min warm-up',
        learningGoal: 'Explain empty (self-closing) tags, count all 4 attributes (src, alt, width, height), and debug broken <img> markup.',
        storyAnalogies: [
          {
            id: 'q3-l2-4pack',
            title: 'The 4 Essential Passport Stamps on <img>',
            everydayComparison: 'Every great image tag carries 4 clear stamps inside its brackets: WHERE the picture lives (src), WHAT it shows in words (alt), HOW WIDE it is (width), and HOW TALL it is (height).',
            htmlRule: 'Example: <img src="w3schools.jpg" alt="W3Schools.com" width="104" height="142">',
            miniExample: '<img src="student_avatar.jpg" alt="Student Portrait" width="120" height="120">',
            pitfallAlert: 'Only put attributes inside <img ...>, never invent a closing </img> tag!'
          },
          {
            id: 'q3-l2-empty',
            title: 'Why Empty Tags Have No Inner Words',
            everydayComparison: '<p> wraps words between <p> and </p>. An image already brings its pixels from src="...", so nothing needs to sit between an opening and closing tag!',
            htmlRule: '<img> contains attributes only and does NOT have a closing tag.',
            miniExample: '<img src="showcase_project.jpg" alt="Coding Desk" width="180" height="120">',
            pitfallAlert: 'Counting carefully: src, alt, width, height = 4 attributes inside one <img> tag.'
          }
        ],
        tinkerLab: {
          introText: 'Adjust all 4 attributes on <img> and test both a valid photo and a fallback demo.',
          starterHtml: '<img src="student_avatar.jpg" alt="Nigerian Student Coder" width="130" height="130">',
          presets: [
            {
              id: 'q3-l2-p1',
              label: '4-Attribute Standard',
              insight: 'src, alt, width, and height work cleanly together inside one empty tag.',
              code: '<img src="student_avatar.jpg" alt="Nigerian Student Coder" width="130" height="130">'
            },
            {
              id: 'q3-l2-p2',
              label: 'Tall Portrait Resize',
              insight: 'Try changing width and height pixel values directly in the code editor!',
              code: '<img src="champion_trophy.jpg" alt="W3Schools Gold Trophy" width="104" height="142">'
            },
            {
              id: 'q3-l2-p3',
              label: 'Broken Image Fallback Test',
              insight: 'Notice how alt="Project Desk Photo" saves the user experience when src breaks.',
              code: '<img src="missing_photo.jpg" alt="Project Desk Photo" width="160" height="120">'
            }
          ],
          breakIt: {
            buttonLabel: 'Break It: Add <image> & </img>',
            restoreLabel: 'Fix Image Tag',
            bugName: 'Forbidden <image> and </img>',
            brokenCode: '<image src="student_avatar.jpg" alt="Student" width="120" height="120"></img>',
            whatBrokeExplanation: 'Quiz 3 Level 2 checks if you spot <image> instead of <img and remove invalid closing </img> tags!'
          }
        },
        questionExplorers: [
          {
            id: 'q3-l2-qe1',
            formatLabel: 'Bug Spotter',
            questionType: 'multiple-choice',
            prompt: 'Which line of HTML contains a real coding bug?',
            options: [
              '<img source="school.jpg" alt="My School"></img>',
              '<img src="school.jpg" alt="My School" width="200" height="150">',
              '<img src="trophy.png" alt="Gold Trophy">',
              '<p>Look at my image below:</p>'
            ],
            correctIndex: 0,
            whyItWins: 'The first option has TWO errors: it uses source= instead of src=, and adds an invalid </img> closing tag!',
            trapToAvoid: 'Always look for src= (not source=) and zero </img> closing tags.'
          },
          {
            id: 'q3-l2-qe2',
            formatLabel: 'Attribute Count',
            questionType: 'code-fill',
            prompt: 'Add the missing width and height attributes to complete this 4-attribute image tag:',
            codeFillBefore: '<img src="student_avatar.jpg" alt="Coder" ',
            codeFillAfter: '>',
            options: ['width="120" height="120"', 'wide="120" tall="120"', 'size="120x120"'],
            correctIndex: 0,
            whyItWins: 'HTML uses separate width="..." and height="..." attributes with numeric pixel values.',
            trapToAvoid: 'Never combine them into size="120x120" or rename them wide/tall!'
          },
          {
            id: 'q3-l2-qe3',
            formatLabel: 'Mini Image Builder',
            questionType: 'code-write',
            prompt: 'Write a complete 4-attribute <img> for trophy.jpg with alt, width="104", and height="142":',
            options: [],
            correctIndex: 0,
            whyItWins: 'All 4 essential attributes spelled cleanly with quotes and no invalid closing tag!',
            trapToAvoid: 'Put quotes around every attribute value and omit </img>.',
            codeWrite: {
              requiredTokens: ['<img', 'src="trophy.jpg"', 'alt="', 'width="104"', 'height="142"', '>'],
              orderedTokens: ['<img', '>'],
              forbiddenTokens: ['</img>', '</image>', '<image', 'source='],
              hint: 'Write <img src="trophy.jpg" alt="Gold Trophy" width="104" height="142">',
              starterCode: '',
              expectedCode: '<img src="trophy.jpg" alt="Gold Trophy" width="104" height="142">',
              helperTags: ['<img', 'src="trophy.jpg"', 'alt="Gold Trophy"', 'width="104"', 'height="142"', '>']
            }
          }
        ]
      },
      level3: {
        level: 'level3',
        levelTitle: 'Young Web Developers',
        ageRange: 'Ages 14–17',
        durationLabel: '7 min warm-up',
        learningGoal: 'Understand void element architecture, why width & height prevent layout shift, quoting syntax, and embedding <img> in a full HTML5 page.',
        storyAnalogies: [
          {
            id: 'q3-l3-layout',
            title: 'Why width & height Stop "Jumping Webpages"',
            everydayComparison: 'Imagine reserving an exact parking space for a school bus before it arrives! Setting width and height tells the browser how much space to reserve BEFORE the photo downloads—preventing text from jumping around!',
            htmlRule: 'Always quote attribute values like width="180" height="120" and include descriptive alt text.',
            miniExample: '<!DOCTYPE html>\n<html>\n<body>\n  <img src="showcase.jpg" alt="Coding Desk" width="180" height="120">\n</body>\n</html>',
            pitfallAlert: 'Missing closing quote on src="photo.jpg alt="Photo" breaks both attributes!'
          },
          {
            id: 'q3-l3-void',
            title: 'Void Elements vs Container Elements',
            everydayComparison: 'In HTML5, <h1>, <p>, and <body> are containers with opening and closing tags; <img> is a void (empty) element that stands alone.',
            htmlRule: 'Combining <img ...> cleanly inside <body> completes Quiz 3 Level 3 Ultimate Mastery!',
            miniExample: '<img src="hero.jpg" alt="Nigerian Coding Club" width="200" height="130">',
            pitfallAlert: 'Never leave alt="" empty on important showcase pictures!'
          }
        ],
        tinkerLab: {
          introText: 'Embed an image inside a full HTML5 document and test what happens when an attribute quote is accidentally left open.',
          starterHtml: '<!DOCTYPE html>\n<html>\n<body>\n  <h1>Project Showcase</h1>\n  <img src="showcase_desk.jpg" alt="Nigerian Coding Desk" width="190" height="125">\n</body>\n</html>',
          presets: [
            {
              id: 'q3-l3-p1',
              label: 'Full HTML5 + Trophy Image',
              insight: 'Matches Quiz 3 Level 3 Ultimate Mastery: DOCTYPE, html, body, heading, and 4-attribute img.',
              code: '<!DOCTYPE html>\n<html>\n<body>\n  <h1>Champion Trophy</h1>\n  <img src="champion_trophy.jpg" alt="Champion Gold Trophy" width="140" height="140">\n</body>\n</html>'
            },
            {
              id: 'q3-l3-p2',
              label: 'Accessibility Fallback Test',
              insight: 'Screen readers read the alt attribute aloud even when src fails to load.',
              code: '<!DOCTYPE html>\n<html>\n<body>\n  <h1>Slow Network Test</h1>\n  <img src="broken_link.jpg" alt="Students collaborating at laptop" width="180" height="120">\n</body>\n</html>'
            }
          ],
          breakIt: {
            buttonLabel: 'Break It: Drop Quote + Add </img>',
            restoreLabel: 'Restore Valid Markup',
            bugName: 'Unclosed src quote & illegal </img>',
            brokenCode: '<!DOCTYPE html>\n<html>\n<body>\n  <img src="champion_trophy.jpg alt="Trophy"></img>\n</body>\n</html>',
            whatBrokeExplanation: 'A missing quote after .jpg causes the browser to swallow alt= into the src path, and </img> is forbidden on void elements.'
          }
        },
        questionExplorers: [
          {
            id: 'q3-l3-qe1',
            formatLabel: 'Performance Reason',
            questionType: 'multiple-choice',
            prompt: 'Why is it best practice to include width and height attributes on an <img> tag?',
            options: [
              'So the browser reserves exact layout space before the image finishes loading, preventing page flicker',
              'To automatically translate the photo into French',
              'To force <img> to require a closing </img> tag',
              'To delete the alt attribute'
            ],
            correctIndex: 0,
            whyItWins: 'Declaring width and height stops text below the image from jumping down once the file downloads.',
            trapToAvoid: 'Remember it helps layout stability—not file conversion or translation.'
          },
          {
            id: 'q3-l3-qe2',
            formatLabel: 'Quote Bug Check',
            questionType: 'multiple-choice',
            prompt: 'What is wrong with: <img src="trophy.jpg alt="Gold Trophy">?',
            options: [
              'The closing quote after trophy.jpg is missing before alt=',
              'Width must always be 1000',
              'alt must appear inside a <p> tag',
              'Nothing is wrong'
            ],
            correctIndex: 0,
            whyItWins: 'Every attribute value needs BOTH an opening and closing quote so the browser knows where src ends and alt begins!',
            trapToAvoid: 'Check the space right before alt= to make sure the previous quote closed.'
          },
          {
            id: 'q3-l3-qe3',
            formatLabel: 'HTML5 + Image Coach',
            questionType: 'code-write',
            prompt: 'Write a full mini HTML5 page containing an <img> with src="trophy.jpg", non-empty alt, width, and height:',
            options: [],
            correctIndex: 0,
            whyItWins: 'Clean HTML5 nesting + void <img> element with all 4 attributes!',
            trapToAvoid: 'Close </body> before </html> and omit </img>.',
            codeWrite: {
              requiredTokens: ['<!doctype html>', '<html>', '<body>', '<img', 'src="trophy.jpg"', 'alt="', 'width="', 'height="', '</body>', '</html>'],
              orderedTokens: ['<!doctype html>', '<html>', '<body>', '<img', '</body>', '</html>'],
              forbiddenTokens: ['</img>', '</image>', '<image', 'source='],
              hint: 'Wrap <img src="trophy.jpg" alt="Champion Trophy" width="120" height="120"> inside <body>...</body>.',
              starterCode: '<!DOCTYPE html>\n<html>\n<body>\n\n</body>\n</html>',
              expectedCode: '<!DOCTYPE html>\n<html>\n<body>\n<img src="trophy.jpg" alt="Champion Trophy" width="120" height="120">\n</body>\n</html>',
              helperTags: ['<img src="trophy.jpg" alt="Champion Trophy" width="120" height="120">']
            }
          }
        ]
      }
    }
  },

  quiz4: {
    quizId: 'quiz4',
    quizTitle: 'HTML Links & Hyperlinks',
    shortTitle: 'Quiz 4: HTML Links',
    accentTheme: 'sky',
    icon: 'link',
    heroTagline: 'Connect pages together like digital bridges using <a>, href destinations, and clickable text.',
    agePacks: {
      level1: {
        level: 'level1',
        levelTitle: 'Little Coders',
        ageRange: 'Ages 7–10',
        durationLabel: '5 min warm-up',
        learningGoal: 'Learn the <a> tag, href="https://..." attribute, clickable visible link text, and closing </a>.',
        storyAnalogies: [
          {
            id: 'q4-l1-bridge',
            title: '<a> Is a Magic Clickable Bridge',
            everydayComparison: 'Think of a signpost at a park: the wooden sign says "Visit W3Schools" (visible text between <a> and </a>), while the secret GPS map telling your feet where to walk is href="..." inside the start tag!',
            htmlRule: 'Syntax: <a href="https://www.w3schools.com">This is a link</a>.',
            miniExample: '<a href="https://www.w3schools.com">This is a link</a>',
            pitfallAlert: 'ALWAYS close a link with </a>—do NOT write <link> or forget </a>!'
          },
          {
            id: 'q4-l1-text',
            title: 'Visitors Click the Words Between > and </a>',
            everydayComparison: 'The browser hides href="https://..." behind the scenes and turns ONLY the words sitting between > and </a> into a blue underlined clickable link!',
            htmlRule: 'Opening <a> + href="..." + > + clickable words + </a>.',
            miniExample: '<a href="https://pagesolutions.ng">Open Coding Club</a>',
            pitfallAlert: 'Make sure href is spelled h-r-e-f, not src= or url=!'
          }
        ],
        tinkerLab: {
          introText: 'Swap the visible clickable words and destination href address to see how browsers turn <a> into interactive links!',
          starterHtml: '<a href="https://www.w3schools.com">This is a link</a>',
          presets: [
            {
              id: 'q4-l1-p1',
              label: 'Classic W3Schools Link',
              insight: 'href holds the destination URL while "This is a link" is what visitors click.',
              code: '<a href="https://www.w3schools.com">This is a link</a>'
            },
            {
              id: 'q4-l1-p2',
              label: 'Nigerian Coding Hub Link',
              insight: 'Change the clickable label without changing the URL—or link to another local page!',
              code: '<h1>My Useful Links</h1>\n<a href="https://pagesolutions.ng">Visit Young App Builders</a>'
            }
          ],
          breakIt: {
            buttonLabel: 'Break It: Use <link> & url=',
            restoreLabel: 'Restore Clean <a> Link',
            bugName: 'Wrong tag <link> and url= attribute',
            brokenCode: '<link url="https://www.w3schools.com">This is a link</link>',
            whatBrokeExplanation: 'In HTML, clickable hyperlinks NEVER use <link> or url=—always write <a href="...">Text</a>!'
          }
        },
        questionExplorers: [
          {
            id: 'q4-l1-qe1',
            formatLabel: 'Link Tag Check',
            questionType: 'multiple-choice',
            prompt: 'Which HTML tag defines a clickable hyperlink?',
            codeContext: '<a href="https://www.w3schools.com">This is a link</a>',
            options: ['The <a> tag', 'The <jump> tag', 'The <click> tag'],
            correctIndex: 0,
            whyItWins: '<a> (anchor tag) creates clickable hyperlinks across webpages.',
            trapToAvoid: 'Never guess <jump>, <click>, or <link> for clickable page links!'
          },
          {
            id: 'q4-l1-qe2',
            formatLabel: 'Attribute Spotter',
            questionType: 'code-fill',
            prompt: 'Complete the missing attribute that tells the browser where the link should go:',
            codeFillBefore: '<a ',
            codeFillAfter: '="https://www.w3schools.com">This is a link</a>',
            options: ['href', 'src', 'go'],
            correctIndex: 0,
            whyItWins: 'href (Hypertext Reference) holds the link destination URL.',
            trapToAvoid: 'Images use src=, while links ALWAYS use href=!'
          },
          {
            id: 'q4-l1-qe3',
            formatLabel: 'Link Code Coach',
            questionType: 'code-write',
            prompt: 'Write a complete hyperlink to https://www.w3schools.com with the clickable text: This is a link',
            options: [],
            correctIndex: 0,
            whyItWins: 'Spot-on hyperlink: <a>, href="...", > bracket, clickable text, and </a>!',
            trapToAvoid: 'Double-check both quotes around the URL and the closing </a> tag.',
            codeWrite: {
              requiredTokens: ['<a', 'href="https://www.w3schools.com"', 'this is a link', '</a>'],
              orderedTokens: ['<a', 'href="', '>', '</a>'],
              forbiddenTokens: ['<link', '</link>', 'url=', 'src='],
              hint: 'Type <a href="https://www.w3schools.com">This is a link</a>',
              starterCode: '',
              expectedCode: '<a href="https://www.w3schools.com">This is a link</a>',
              helperTags: ['<a href="https://www.w3schools.com">', 'This is a link', '</a>']
            }
          }
        ]
      },
      level2: {
        level: 'level2',
        levelTitle: 'Junior Web Creators',
        ageRange: 'Ages 11–13',
        durationLabel: '6 min warm-up',
        learningGoal: 'Know that <a> stands for Anchor, compare <a>...</a> container vs empty <img>, compare href vs src, and spot hyperlink bugs.',
        storyAnalogies: [
          {
            id: 'q4-l2-anchor',
            title: 'Why <a> Stands for "Anchor"',
            everydayComparison: 'A ship drops an anchor to connect to a safe dock. An <a> Anchor tag drops a clickable connection to another webpage—and unlike empty <img>, <a> MUST have a closing </a> tag to wrap its clickable text!',
            htmlRule: 'Remember the golden comparison: <a> uses href="..." and needs </a>; <img> uses src="..." and has no closing tag.',
            miniExample: '<a href="https://pagesolutions.ng">Click Me</a>',
            pitfallAlert: 'Mixing up src= and href= is the number one mistake in Quiz 4!'
          },
          {
            id: 'q4-l2-container',
            title: 'Anything Between <a> and </a> Becomes Clickable',
            everydayComparison: 'Like wrapping gift paper around a present, only the text wrapped inside <a>...</a> becomes clickable.',
            htmlRule: 'Never put the closing > AFTER the link text—it belongs right after href="...".',
            miniExample: '<a href="lessons.html">Open Lessons</a>',
            pitfallAlert: 'Writing <a href="lessons.html"Open Lessons</a> without > breaks the link!'
          }
        ],
        tinkerLab: {
          introText: 'Compare a clean <a> link alongside an <img> in one page, then click Break It to inspect common Quiz 4 bugs.',
          starterHtml: '<h1>Link & Image Comparison</h1>\n<p>Links use href and close with &lt;/a&gt;:</p>\n<a href="https://www.w3schools.com">Visit W3Schools</a>',
          presets: [
            {
              id: 'q4-l2-p1',
              label: 'External Link Example',
              insight: 'href points to an external web address starting with https://.',
              code: '<h1>Explore the Web</h1>\n<a href="https://www.w3schools.com">This is a link</a>'
            },
            {
              id: 'q4-l2-p2',
              label: 'Link + Image Together',
              insight: 'Compare href="..." + </a> on links against src="..." + no closing tag on images!',
              code: '<h1>Club Portal</h1>\n<img src="hero_kids.jpg" alt="Students Coding" width="180" height="115">\n<a href="https://pagesolutions.ng">Join Young App Builders</a>'
            }
          ],
          breakIt: {
            buttonLabel: 'Break It: Swap href for src & Drop >',
            restoreLabel: 'Fix Anchor Link',
            bugName: 'Using src= on <a> and missing >',
            brokenCode: '<a src="https://www.w3schools.com"Visit W3Schools</a>',
            whatBrokeExplanation: 'Two bugs spotted: (1) <a> must use href=, never src=; (2) the opening tag missed > before "Visit W3Schools"!'
          }
        },
        questionExplorers: [
          {
            id: 'q4-l2-qe1',
            formatLabel: 'href vs src Check',
            questionType: 'multiple-choice',
            prompt: 'How are the attributes inside <a> and <img> different?',
            options: [
              '<a> uses href="..." and closes with </a>, while <img> uses src="..." and has no closing tag',
              'Both <a> and <img> use url="..."',
              '<img> requires </img> while <a> never closes',
              'There is no difference between href and src'
            ],
            correctIndex: 0,
            whyItWins: '<a> anchors links with href="..." and </a>, whereas empty <img> embeds media with src="...".',
            trapToAvoid: 'Never use src= inside <a> or href= inside <img>!'
          },
          {
            id: 'q4-l2-qe2',
            formatLabel: 'Bug Spotter',
            questionType: 'multiple-choice',
            prompt: 'Find the bug in this hyperlink: <a href="https://example.com">Explore Coding',
            options: [
              'It is missing the closing </a> tag at the end',
              'href cannot hold a website address',
              'The word Explore is invalid',
              'It should end with </img>'
            ],
            correctIndex: 0,
            whyItWins: 'Every <a> container needs a matching </a> closing tag after the clickable text.',
            trapToAvoid: 'Scan to the end of every hyperlink to confirm </a> is there.'
          },
          {
            id: 'q4-l2-qe3',
            formatLabel: 'Link Builder Coach',
            questionType: 'code-write',
            prompt: 'Complete this starter <a> link by adding href="https://www.w3schools.com":',
            options: [],
            correctIndex: 0,
            whyItWins: 'Clean! href="https://www.w3schools.com" sits neatly inside the opening <a> tag.',
            trapToAvoid: 'Put href="..." inside <a> before the > bracket.',
            codeWrite: {
              requiredTokens: ['<a', 'href="https://www.w3schools.com"', '</a>'],
              orderedTokens: ['<a', 'href="https://www.w3schools.com"', '>', '</a>'],
              forbiddenTokens: ['<link', 'url=', 'src='],
              hint: 'Add href="https://www.w3schools.com" inside <a> so it reads <a href="https://www.w3schools.com">Visit W3Schools</a>.',
              starterCode: '<a>Visit W3Schools</a>',
              expectedCode: '<a href="https://www.w3schools.com">Visit W3Schools</a>',
              helperTags: ['href="https://www.w3schools.com"']
            }
          }
        ]
      },
      level3: {
        level: 'level3',
        levelTitle: 'Young Web Developers',
        ageRange: 'Ages 14–17',
        durationLabel: '7 min warm-up',
        learningGoal: 'Master Hypertext Reference (href), https:// absolute URLs, inline links inside <p>, avoiding empty link text, and full HTML5 page integration.',
        storyAnalogies: [
          {
            id: 'q4-l3-inline',
            title: 'Links Can Live Smoothly Inside a Sentence <p>',
            everydayComparison: 'Just like underlining one helpful phrase in the middle of a newspaper sentence, you can place <a href="...">...</a> right inside a <p> paragraph without breaking lines!',
            htmlRule: 'Inline order: <p>Read <a href="https://www.w3schools.com">our HTML guide</a> today.</p>.',
            miniExample: '<p>Check <a href="https://www.w3schools.com">W3Schools</a> for examples!</p>',
            pitfallAlert: 'Writing <a href="https://example.com"></a> with ZERO words inside leaves an invisible link nobody can click!'
          },
          {
            id: 'q4-l3-protocol',
            title: 'Absolute External URLs Start With https://',
            everydayComparison: 'When mailing a letter to another city, you write the full street, city, and country! Linking to an external site needs the full https:// protocol and domain.',
            htmlRule: 'Missing https:// on external websites causes browsers to treat the address as a broken local file.',
            miniExample: '<a href="https://www.w3schools.com">Visit W3Schools</a>',
            pitfallAlert: 'Never click-trap users with blank anchor text—descriptive words help screen readers too!'
          }
        ],
        tinkerLab: {
          introText: 'Test embedding a link inside a <p> sentence within an HTML5 skeleton and see why empty anchor text fails.',
          starterHtml: '<!DOCTYPE html>\n<html>\n<body>\n  <h1>Web Resources</h1>\n  <p>Learn tags on <a href="https://www.w3schools.com">W3Schools HTML Guide</a> today.</p>\n</body>\n</html>',
          presets: [
            {
              id: 'q4-l3-p1',
              label: 'Inline Link Inside <p>',
              insight: 'Look how natural the clickable link reads inside the full sentence!',
              code: '<!DOCTYPE html>\n<html>\n<body>\n  <h1>Study Resources</h1>\n  <p>Practice coding at <a href="https://www.w3schools.com">W3Schools Tutorials</a> every day.</p>\n</body>\n</html>'
            },
            {
              id: 'q4-l3-p2',
              label: 'Descriptive Link Text',
              insight: '"Download Flood Watch Guide" tells readers exactly where the link leads—much clearer than "Click here"!',
              code: '<!DOCTYPE html>\n<html>\n<body>\n  <h1>Port Harcourt Safety</h1>\n  <a href="https://pagesolutions.ng">Read Safe School Walk Routes</a>\n</body>\n</html>'
            }
          ],
          breakIt: {
            buttonLabel: 'Break It: Empty Link & Bad Tag',
            restoreLabel: 'Restore Valid Hyperlink',
            bugName: 'Empty link text & unclosed </a>',
            brokenCode: '<p>Visit <a href="https://www.w3schools.com"></a> and <anchor href="home.html">Home</p>',
            whatBrokeExplanation: 'Empty <a></a> renders invisible, and <anchor> is not a valid HTML tag—use <a>...</a> with clear text inside!'
          }
        },
        questionExplorers: [
          {
            id: 'q4-l3-qe1',
            formatLabel: 'Empty Link Pitfall',
            questionType: 'multiple-choice',
            prompt: 'What happens if a developer writes <a href="https://www.w3schools.com"></a> with nothing between <a> and </a>?',
            options: [
              'Nothing visible shows up on the page for visitors to see or click',
              'The browser automatically invents a title',
              'It downloads the whole website as a PDF',
              'It turns the whole page bright blue'
            ],
            correctIndex: 0,
            whyItWins: 'Visitors can only see and click content placed between <a> and </a>—empty anchors become invisible!',
            trapToAvoid: 'Always place meaningful words (or an image) between <a> and </a>.'
          },
          {
            id: 'q4-l3-qe2',
            formatLabel: 'Multi-Error Debug',
            questionType: 'multiple-choice',
            prompt: 'Spot BOTH mistakes in: <link url="https://www.w3schools.com">Visit Site</link>',
            options: [
              'It used <link> instead of <a>, and url= instead of href=',
              'It forgot https:// and used capital letters',
              'Visit Site is too short',
              'It should use src= inside <link>'
            ],
            correctIndex: 0,
            whyItWins: 'Hyperlinks ALWAYS require <a>...</a> and the href="..." attribute.',
            trapToAvoid: 'Watch closely for <link> and <anchor> decoys in Quiz 4!'
          },
          {
            id: 'q4-l3-qe3',
            formatLabel: 'HTML5 + Link Coach',
            questionType: 'code-write',
            prompt: 'Build a complete HTML5 page with an <h1> heading and a clickable <a href="https://www.w3schools.com"> link:',
            options: [],
            correctIndex: 0,
            whyItWins: 'Clean HTML5 document + valid hyperlink ready for Quiz 4 Level 3 Ultimate Mastery!',
            trapToAvoid: 'Verify <a>, href="https://www.w3schools.com", visible link text, and </a> before </body>.',
            codeWrite: {
              requiredTokens: ['<!doctype html>', '<html>', '<body>', '<h1>', '</h1>', '<a', 'href="https://www.w3schools.com"', '</a>', '</body>', '</html>'],
              orderedTokens: ['<!doctype html>', '<html>', '<body>', '</body>', '</html>'],
              forbiddenTokens: ['<link', '</link>', '<anchor', '</anchor>', 'url='],
              hint: 'Inside <body>...</body>, include <h1>My Links</h1> and <a href="https://www.w3schools.com">This is a link</a>.',
              starterCode: '<!DOCTYPE html>\n<html>\n<body>\n\n</body>\n</html>',
              expectedCode: '<!DOCTYPE html>\n<html>\n<body>\n<h1>My Links</h1>\n<a href="https://www.w3schools.com">This is a link</a>\n</body>\n</html>',
              helperTags: ['<h1>My Links</h1>', '<a href="https://www.w3schools.com">This is a link</a>']
            }
          }
        ]
      }
    }
  },

  quiz5: {
    quizId: 'quiz5',
    quizTitle: 'HTML Styles & CSS Properties',
    shortTitle: 'Quiz 5: HTML Styles',
    accentTheme: 'rose',
    icon: 'palette',
    heroTagline: 'Paint webpages with style="property:value;"—controlling colors, fonts, text sizes, and alignment.',
    agePacks: {
      level1: {
        level: 'level1',
        levelTitle: 'Little Coders',
        ageRange: 'Ages 7–10',
        durationLabel: '5 min warm-up',
        learningGoal: 'Use the style="..." attribute with background-color, color, font-family, font-size, and text-align.',
        storyAnalogies: [
          {
            id: 'q5-l1-paint',
            title: 'The Paintbrush Toolbox Inside style="..."',
            everydayComparison: 'Think of the style attribute as a magic paintbrush you hand to any HTML tag! Inside quotes, you pick WHAT to paint (like color or background-color) followed by a colon : and your color choice!',
            htmlRule: 'Syntax: <tagname style="property:value;">.',
            miniExample: '<h1 style="color:blue;">This is a heading</h1>\n<p style="color:red;">This is a paragraph.</p>',
            pitfallAlert: 'Text color uses simply color: (NOT text-color:), and uses a colon :, NOT =!'
          },
          {
            id: 'q5-l1-5tools',
            title: 'Your 5 Super Style Brushes',
            everydayComparison: 'Meet the 5 brushes you will explore in Quiz 5: (1) background-color paints behind words, (2) color paints the letters, (3) font-family picks the handwriting style (verdana, courier), (4) font-size zooms text (300%), (5) text-align moves text (center)!',
            htmlRule: 'Every CSS rule inside style="..." follows property:value; with a colon : and semicolon ;.',
            miniExample: '<h1 style="text-align:center;">Centered Heading</h1>',
            pitfallAlert: 'Centering text uses text-align:center; — NOT align:center;!'
          }
        ],
        tinkerLab: {
          introText: 'Click the 5 style brush presets below to watch background colors, text colors, fonts, sizes, and centering update live!',
          starterHtml: '<body style="background-color:powderblue;">\n  <h1 style="color:blue;text-align:center;">This is a heading</h1>\n  <p style="color:red;font-family:courier;">This is a paragraph.</p>\n</body>',
          presets: [
            {
              id: 'q5-l1-p1',
              label: 'Powderblue Page + Colors',
              insight: 'background-color:powderblue; paints the page backdrop, while color paints the text.',
              code: '<body style="background-color:powderblue;">\n  <h1 style="color:blue;">This is a heading</h1>\n  <p style="color:red;">This is a paragraph.</p>\n</body>'
            },
            {
              id: 'q5-l1-p2',
              label: 'Highlight Heading & Paragraph',
              insight: 'You can give <h1> and <p> their own separate background-color boxes!',
              code: '<body>\n  <h1 style="background-color:powderblue;">This is a heading</h1>\n  <p style="background-color:tomato;color:white;">This is a paragraph.</p>\n</body>'
            },
            {
              id: 'q5-l1-p3',
              label: 'Fonts, Big 300% & Center',
              insight: 'font-family changes the typeface, font-size scales text, and text-align:center; centers it!',
              code: '<body>\n  <h1 style="font-family:verdana;font-size:220%;text-align:center;">Centered Heading</h1>\n  <p style="font-family:courier;font-size:130%;text-align:center;">Courier paragraph.</p>\n</body>'
            }
          ],
          breakIt: {
            buttonLabel: 'Break It: Use text-color & =',
            restoreLabel: 'Restore Valid CSS Syntax',
            bugName: 'Using text-color=blue instead of color:blue;',
            brokenCode: '<h1 style="text-color=blue;align:center;">Why am I still plain black?</h1>',
            whatBrokeExplanation: 'CSS never understands text-color=, = instead of :, or align:! Use color:blue; and text-align:center;.'
          }
        },
        questionExplorers: [
          {
            id: 'q5-l1-qe1',
            formatLabel: 'Property Spotter',
            questionType: 'multiple-choice',
            prompt: 'Which CSS property inside style="..." changes the COLOR OF THE LETTERS?',
            codeContext: '<h1 style="color:blue;">This is a heading</h1>',
            options: ['color', 'text-color', 'paint'],
            correctIndex: 0,
            whyItWins: 'The CSS property for text color is simply color (whereas background-color paints behind the text).',
            trapToAvoid: 'Watch out for the trap answer "text-color"—that property does not exist in CSS!'
          },
          {
            id: 'q5-l1-qe2',
            formatLabel: 'Alignment Builder',
            questionType: 'code-fill',
            prompt: 'Complete the style rule to move this heading neatly into the center of the screen:',
            codeFillBefore: '<h1 style="',
            codeFillAfter: '">Centered Heading</h1>',
            options: ['text-align:center;', 'align:center;', 'center:text;'],
            correctIndex: 0,
            whyItWins: 'text-align:center; centers text horizontally inside its element.',
            trapToAvoid: 'Always write text-align:center; with a colon : between property and value!'
          },
          {
            id: 'q5-l1-qe3',
            formatLabel: 'Style Code Coach',
            questionType: 'code-write',
            prompt: 'Write a centered heading with blue text: <h1 style="color:blue;text-align:center;">Centered</h1>',
            options: [],
            correctIndex: 0,
            whyItWins: 'Perfect! Both color:blue; and text-align:center; use colons, semicolons, and quotes!',
            trapToAvoid: 'Never use = inside style="..."—use : after each CSS property name.',
            codeWrite: {
              requiredTokens: ['<h1', 'style="', 'color:blue', 'text-align:center', '</h1>'],
              orderedTokens: ['<h1', 'style="', '</h1>'],
              forbiddenTokens: ['text-color', '=blue', 'align:'],
              hint: 'Write <h1 style="color:blue;text-align:center;">Centered Heading</h1>',
              starterCode: '',
              expectedCode: '<h1 style="color:blue;text-align:center;">Centered Heading</h1>',
              helperTags: ['<h1 style="color:blue;text-align:center;">', 'Centered Heading', '</h1>']
            }
          }
        ]
      },
      level2: {
        level: 'level2',
        levelTitle: 'Junior Web Creators',
        ageRange: 'Ages 11–13',
        durationLabel: '6 min warm-up',
        learningGoal: 'Distinguish CSS property vs value, style page-wide <body> background vs individual tags, and debug punctuation inside style="...".',
        storyAnalogies: [
          {
            id: 'q5-l2-colon',
            title: 'Property : Value ; (The Question & Answer Pair)',
            everydayComparison: 'Inside style="...", the property BEFORE the colon asks the question ("What color?") and the value AFTER the colon gives the answer ("powderblue!"). A semicolon ; acts like a full stop before the next question!',
            htmlRule: 'Template: <tagname style="property:value;">.',
            miniExample: '<p style="font-family:courier;font-size:160%;">Styled text</p>',
            pitfallAlert: 'Putting style="background-color:powderblue;" on <body> colors the whole page; putting it on <h1> colors just the heading!'
          },
          {
            id: 'q5-l2-two',
            title: 'Two Ways to Style Different Elements',
            everydayComparison: 'You can paint the classroom wall (<body>) sky blue, OR give your desk (<h1>) and notebook (<p>) their own matching paint colors—powderblue and tomato!',
            htmlRule: 'Remember font-family for fonts (verdana, courier) and font-size (300%, 160%) for size.',
            miniExample: '<h1 style="background-color:powderblue;">Heading</h1>\n<p style="background-color:tomato;">Paragraph</p>',
            pitfallAlert: 'Never confuse font: with font-family:!'
          }
        ],
        tinkerLab: {
          introText: 'Try styling two different elements independently or applying a page-wide powderblue background on <body>.',
          starterHtml: '<body style="background-color:powderblue;">\n  <h1 style="color:blue;font-family:verdana;">Styled Page</h1>\n  <p style="color:red;font-size:150%;">Red Courier-free paragraph!</p>\n</body>',
          presets: [
            {
              id: 'q5-l2-p1',
              label: 'Two-Element Contrast',
              insight: '<h1> gets powderblue backdrop while <p> gets tomato backdrop on a clean page.',
              code: '<body>\n  <h1 style="background-color:powderblue;">This is a heading</h1>\n  <p style="background-color:tomato;color:white;">This is a paragraph.</p>\n</body>'
            },
            {
              id: 'q5-l2-p2',
              label: 'Typography Scale Combo',
              insight: 'Combine font-family:verdana; and font-size:200%; inside one quoted style attribute!',
              code: '<body>\n  <h1 style="font-family:verdana;font-size:200%;">Verdana Heading</h1>\n  <p style="font-family:courier;font-size:140%;">Courier Paragraph.</p>\n</body>'
            }
          ],
          breakIt: {
            buttonLabel: 'Break It: Swap font-family for font:',
            restoreLabel: 'Fix CSS Property Names',
            bugName: 'Invalid font: and text-color: properties',
            brokenCode: '<p style="text-color:red;font:courier;align:center;">Broken CSS!</p>',
            whatBrokeExplanation: 'Quiz 5 Level 2 tests whether you catch invalid CSS names: use color: (not text-color:), font-family: (not font:), and text-align: (not align:)!'
          }
        },
        questionExplorers: [
          {
            id: 'q5-l2-qe1',
            formatLabel: 'Property vs Value',
            questionType: 'multiple-choice',
            prompt: 'In <p style="font-family:courier;">Hello</p>, which part is the CSS PROPERTY and which is the VALUE?',
            options: [
              'Property is font-family, and Value is courier',
              'Property is style, and Value is <p>',
              'Property is courier, and Value is font-family',
              'Property is Hello, and Value is style'
            ],
            correctIndex: 0,
            whyItWins: 'The property comes before the colon (font-family) and the value comes after the colon (courier).',
            trapToAvoid: 'Remember: property:value — property is always on the LEFT of the colon!'
          },
          {
            id: 'q5-l2-qe2',
            formatLabel: 'Punctuation Fix',
            questionType: 'code-fill',
            prompt: 'Fix the punctuation inside style="..." so the page background turns powderblue:',
            codeFillBefore: '<body ',
            codeFillAfter: '>\n  <h1>Hello</h1>\n</body>',
            options: [
              'style="background-color:powderblue;"',
              'style="background-color=powderblue;"',
              'background-color="powderblue"'
            ],
            correctIndex: 0,
            whyItWins: 'All CSS styles go inside style="..." using a colon : between property and value.',
            trapToAvoid: 'Never use = instead of : between background-color and powderblue!'
          },
          {
            id: 'q5-l2-qe3',
            formatLabel: 'Style Builder Coach',
            questionType: 'code-write',
            prompt: 'Write a red paragraph using style="color:red;":',
            options: [],
            correctIndex: 0,
            whyItWins: 'Clean style="color:red;" syntax inside the <p> opening tag!',
            trapToAvoid: 'Avoid text-color: or =red—always write color:red; inside quotes.',
            codeWrite: {
              requiredTokens: ['<p', 'style="', 'color:red', '</p>'],
              orderedTokens: ['<p', 'style="', 'color:red', '>', '</p>'],
              forbiddenTokens: ['text-color', '=red'],
              hint: 'Type <p style="color:red;">This is a red paragraph.</p>',
              starterCode: '',
              expectedCode: '<p style="color:red;">This is a red paragraph.</p>',
              helperTags: ['<p style="color:red;">', 'This is a red paragraph.', '</p>']
            }
          }
        ]
      },
      level3: {
        level: 'level3',
        levelTitle: 'Young Web Developers',
        ageRange: 'Ages 14–17',
        durationLabel: '7 min warm-up',
        learningGoal: 'Master multi-declaration CSS semicolons, body vs element layering, debugging 3 CSS bugs at once, and building a styled HTML5 page.',
        storyAnalogies: [
          {
            id: 'q5-l3-semicolon',
            title: 'The Semicolon (;) Fence Between Multiple Styles',
            everydayComparison: 'When writing one style rule, a browser can forgive a missing semicolon. When stacking TWO or MORE rules inside one style="..." string, a semicolon ; acts like a fence keeping font-family separate from font-size and color!',
            htmlRule: 'Multi-declaration format: style="color:blue;font-family:verdana;font-size:200%;text-align:center;"',
            miniExample: '<h1 style="color:blue;font-family:verdana;text-align:center;">Styled!</h1>',
            pitfallAlert: 'Only put ONE pair of outer quotes around ALL declarations—never style="color:blue;" "font-size:200%;"'
          },
          {
            id: 'q5-l3-layer',
            title: 'Background Layering: Body Canvas + Element Cards',
            everydayComparison: 'Painting <body> sets the whole wall background, while painting <h1> adds a colorful signboard right on top of that wall!',
            htmlRule: 'Quiz 5 Level 3 tests debugging 3 invalid CSS names at once: text-color -> color, font -> font-family, align -> text-align.',
            miniExample: '<body style="background-color:powderblue;">\n  <h1 style="background-color:white;color:navy;">Layered</h1>\n</body>',
            pitfallAlert: 'Check colons : AND semicolons ; between every property:value pair!'
          }
        ],
        tinkerLab: {
          introText: 'Combine all 5 CSS properties in a styled HTML5 page and test multi-bug detection.',
          starterHtml: '<!DOCTYPE html>\n<html>\n<body style="background-color:powderblue;">\n  <h1 style="color:blue;font-family:verdana;font-size:220%;text-align:center;">Styled Heading</h1>\n  <p style="color:red;font-family:courier;font-size:130%;text-align:center;">Centered Courier text.</p>\n</body>\n</html>',
          presets: [
            {
              id: 'q5-l3-p1',
              label: 'All 5 Properties Combined',
              insight: 'background-color, color, font-family, font-size, and text-align working smoothly together!',
              code: '<!DOCTYPE html>\n<html>\n<body style="background-color:powderblue;">\n  <h1 style="color:blue;font-family:verdana;font-size:220%;text-align:center;">All 5 Styles!</h1>\n  <p style="background-color:white;color:navy;font-family:courier;text-align:center;">Clean layered card.</p>\n</body>\n</html>'
            }
          ],
          breakIt: {
            buttonLabel: 'Break It: 3 CSS Property Bugs',
            restoreLabel: 'Fix All 3 CSS Bugs',
            bugName: 'text-color, font:, and align: bugs',
            brokenCode: '<h1 style="text-color=blue;font:verdana;align:center;">Three Broken Styles!</h1>',
            whatBrokeExplanation: 'Fix all 3 Level 3 traps: text-color=blue -> color:blue;, font:verdana -> font-family:verdana;, and align:center -> text-align:center;.'
          }
        },
        questionExplorers: [
          {
            id: 'q5-l3-qe1',
            formatLabel: 'Punctuation Rule',
            questionType: 'multiple-choice',
            prompt: 'Why is the semicolon (;) essential in style="color:blue;font-family:verdana;"?',
            options: [
              'It separates multiple CSS property:value declarations inside the same style attribute',
              'It replaces the closing </h1> tag',
              'It tells the browser to delete font-family',
              'It makes the text bold automatically'
            ],
            correctIndex: 0,
            whyItWins: 'Each declaration ends with a semicolon ; so the browser knows where one CSS property ends and the next begins.',
            trapToAvoid: 'Never split two declarations into separate style="" attributes on the same tag!'
          },
          {
            id: 'q5-l3-qe2',
            formatLabel: 'Three-Bug Spotter',
            questionType: 'multiple-choice',
            prompt: 'Which set fixes ALL three errors in: <p style="text-color:red;font:courier;align:center;">Hi</p>?',
            options: [
              'color:red; font-family:courier; text-align:center;',
              'text-color=red; font-name:courier; center:true;',
              'paint:red; text-font:courier; align-text:center;',
              'color=red; font:courier; text-align=center;'
            ],
            correctIndex: 0,
            whyItWins: 'Standard CSS uses color, font-family, and text-align separated by colons and semicolons.',
            trapToAvoid: 'Double-check font-family and text-align—never shorten them to font or align!'
          },
          {
            id: 'q5-l3-qe3',
            formatLabel: 'Full Styled HTML5 Page',
            questionType: 'code-write',
            prompt: 'Style a full HTML5 page with powderblue <body> background plus a centered <h1> and <p>:',
            options: [],
            correctIndex: 0,
            whyItWins: 'Outstanding! You combined full HTML5 page nesting with multi-property inline CSS!',
            trapToAvoid: 'Keep background-color:powderblue; inside <body style="..."> and close </body></html>.',
            codeWrite: {
              requiredTokens: ['<!doctype html>', '<html>', '<body', 'background-color:powderblue', '<h1>', 'text-align:center', '</h1>', '<p', '</p>', '</body>', '</html>'],
              orderedTokens: ['<!doctype html>', '<html>', '<body', '</body>', '</html>'],
              forbiddenTokens: ['text-color', 'font:', 'align:'],
              hint: 'Write <body style="background-color:powderblue;"> and add <h1 style="text-align:center;">Title</h1> and <p>Text</p>.',
              starterCode: '<!DOCTYPE html>\n<html>\n<body style="">\n\n</body>\n</html>',
              expectedCode: '<!DOCTYPE html>\n<html>\n<body style="background-color:powderblue;">\n<h1 style="text-align:center;">Styled Page</h1>\n<p style="color:red;">Red paragraph.</p>\n</body>\n</html>',
              helperTags: ['background-color:powderblue;', '<h1 style="text-align:center;">Styled Page</h1>', '<p style="color:red;">Red paragraph.</p>']
            }
          }
        ]
      }
    }
  },

  quiz6: {
    quizId: 'quiz6',
    quizTitle: 'HTML Attributes & Element Info',
    shortTitle: 'Quiz 6: HTML Attributes',
    accentTheme: 'violet',
    icon: 'tune',
    heroTagline: 'Master all 8 start-tag attributes—href, src, width, height, alt, style, lang, and title tooltips.',
    agePacks: {
      level1: {
        level: 'level1',
        levelTitle: 'Little Coders',
        ageRange: 'Ages 7–10',
        durationLabel: '5 min warm-up',
        learningGoal: 'Understand where attributes go (ALWAYS start tag), name="value" format, href, src, alt, width, height, style, lang, and title tooltips.',
        storyAnalogies: [
          {
            id: 'q6-l1-idcard',
            title: 'Attributes Are Helpful Stickers on the START Tag',
            everydayComparison: 'Imagine putting a luggage nametag on a suitcase: you stick it on the FRONT (the opening/start tag), NEVER on the back handle (the closing tag)! Every attribute comes in a pair like name="value".',
            htmlRule: 'All HTML elements can have attributes, and attributes ALWAYS live inside the start tag.',
            miniExample: '<html lang="en">\n  <p title="I am a tooltip">Hover over me!</p>\n</html>',
            pitfallAlert: 'NEVER put attributes like href or title inside closing tags like </p> or </a>!'
          },
          {
            id: 'q6-l1-whisper',
            title: 'Meet lang (Language Passport) & title (Hover Whisper)',
            everydayComparison: '<html lang="en"> tells browsers and search engines "This page speaks English!" And title="I\'m a tooltip" pops up a secret little whisper note when your mouse pointer rests on a paragraph!',
            htmlRule: 'Quiz 6 tests all 8 chapter attributes: href, src, width, height, alt, style, lang, and title.',
            miniExample: '<p title="Secret tooltip">Move mouse here!</p>',
            pitfallAlert: 'Remember: lang goes inside <html>, while title gives extra hover info on elements!'
          }
        ],
        tinkerLab: {
          introText: 'Hover your mouse over the preview paragraph to see its title tooltip, and test <html lang="en"> and <img> attributes together!',
          starterHtml: '<html lang="en">\n<body>\n  <a href="https://www.w3schools.com">Visit W3Schools</a>\n  <img src="champion_trophy.jpg" alt="Gold Trophy" width="120" height="120">\n  <p style="color:red;" title="I\'m a tooltip">Hover your mouse over this paragraph!</p>\n</body>\n</html>',
          presets: [
            {
              id: 'q6-l1-p1',
              label: 'Hover Tooltip + Red Style',
              insight: 'Notice title="..." and style="..." sitting cleanly side-by-side inside the <p> start tag!',
              code: '<html lang="en">\n<body>\n  <p style="color:red;" title="I\'m a tooltip">Hover your mouse over me to see my tooltip!</p>\n</body>\n</html>'
            },
            {
              id: 'q6-l1-p2',
              label: 'Full 8-Attribute Showcase',
              insight: 'lang, href, src, alt, width, height, style, and title—all inside start tags!',
              code: '<html lang="en">\n<body>\n  <a href="https://www.w3schools.com">Visit W3Schools</a>\n  <img src="hero_kids.jpg" alt="Kids Coding" width="180" height="115">\n  <p style="color:blue;" title="Great job!">Attributes give elements superpowers!</p>\n</body>\n</html>'
            }
          ],
          breakIt: {
            buttonLabel: 'Break It: Put Attribute in </p>',
            restoreLabel: 'Move Attribute to Start Tag',
            bugName: 'Attribute wrongly placed in closing tag',
            brokenCode: '<p>Look! A tooltip fail!</p title="Broken">',
            whatBrokeExplanation: 'Attributes NEVER belong inside closing tags like </p>! Always place name="value" inside the START tag <p title="...">.'
          }
        },
        questionExplorers: [
          {
            id: 'q6-l1-qe1',
            formatLabel: 'Placement Rule',
            questionType: 'multiple-choice',
            prompt: 'Where are HTML attributes ALWAYS placed inside an HTML element?',
            options: [
              'Inside the start (opening) tag',
              'Inside the closing tag like </p href="...">',
              'Outside the angle brackets at the bottom'
            ],
            correctIndex: 0,
            whyItWins: 'HTML attributes always live inside the opening start tag using name="value" format.',
            trapToAvoid: 'Never attach attributes to a closing tag like </p> or </a>.'
          },
          {
            id: 'q6-l1-qe2',
            formatLabel: 'Tooltip Attribute',
            questionType: 'code-fill',
            prompt: 'Which attribute creates a little popup tooltip message when you hover your mouse over a paragraph?',
            codeFillBefore: '<p ',
            codeFillAfter: '="I\'m a tooltip">Hover over me!</p>',
            options: ['title', 'hover', 'tip'],
            correctIndex: 0,
            whyItWins: 'The title="..." attribute displays extra tooltip text when the cursor hovers over the element.',
            trapToAvoid: 'HTML calls tooltips "title", not "hover" or "tip"!'
          },
          {
            id: 'q6-l1-qe3',
            formatLabel: 'Language & Tooltip Coach',
            questionType: 'code-write',
            prompt: 'Add title="I\'m a tooltip" to a <p> paragraph:',
            options: [],
            correctIndex: 0,
            whyItWins: 'Nice! Lowercase attribute name title with proper quotes around the tooltip message.',
            trapToAvoid: 'Wrap multi-word tooltips in quotes so spaces do not cut off your words.',
            codeWrite: {
              requiredTokens: ['<p', 'title="', '</p>'],
              orderedTokens: ['<p', 'title="', '>', '</p>'],
              hint: 'Write <p title="I\'m a tooltip">This is a paragraph.</p>',
              starterCode: '',
              expectedCode: '<p title="I\'m a tooltip">This is a paragraph.</p>',
              helperTags: ['<p title="I\'m a tooltip">', 'This is a paragraph.', '</p>']
            }
          }
        ]
      },
      level2: {
        level: 'level2',
        levelTitle: 'Junior Web Creators',
        ageRange: 'Ages 11–13',
        durationLabel: '6 min warm-up',
        learningGoal: 'Compare Relative vs Absolute URLs in src, add country codes like lang="en-US", follow lowercase naming, and test broken-image fallback.',
        storyAnalogies: [
          {
            id: 'q6-l2-url',
            title: 'Relative URL (Next Door) vs Absolute URL (Another Website)',
            everydayComparison: 'Calling a photo stored inside your own website folder (src="img_girl.jpg" or src="/images/img_girl.jpg") is a Relative URL—it never breaks if you change your domain name! Linking to someone else\'s site (https://...) is an Absolute URL, which could break or raise copyright issues.',
            htmlRule: 'Tip: Relative URLs are almost always best for your own website images!',
            miniExample: '<img src="/images/img_girl.jpg" alt="Girl with a jacket">',
            pitfallAlert: 'External images can be copyrighted or removed anytime—prefer relative local paths!'
          },
          {
            id: 'q6-l2-lang',
            title: 'Language + Country Codes (lang="en-US") & Lowercase Style',
            everydayComparison: 'The first two letters set the language (en = English) and the last two after the hyphen set the country (US = United States)! W3C also recommends always writing attribute names in lowercase (title, NOT TITLE).',
            htmlRule: 'Always write lowercase attributes (href, src, lang, title) and quote every value.',
            miniExample: '<html lang="en-US">',
            pitfallAlert: 'Watch out for UPPERCASE attributes like TITLE= or HREF= in Quiz 6 debugging!'
          }
        ],
        tinkerLab: {
          introText: 'Compare relative paths against external paths, set lang="en-US", and test what happens when img_typo.jpg fails.',
          starterHtml: '<html lang="en-US">\n<body>\n  <h1>Relative URL Demo</h1>\n  <img src="img_typo.jpg" alt="Girl with a jacket" width="160" height="120">\n  <p style="color:red;" title="I\'m a tooltip">Hover to inspect my tooltip!</p>\n</body>\n</html>',
          presets: [
            {
              id: 'q6-l2-p1',
              label: 'Relative Local Image',
              insight: 'A relative src works safely inside your own site without hardcoding an external domain.',
              code: '<html lang="en-US">\n<body>\n  <img src="champion_trophy.jpg" alt="Gold Trophy" width="140" height="140">\n  <a href="https://www.w3schools.com/html/">Visit our HTML tutorial</a>\n</body>\n</html>'
            },
            {
              id: 'q6-l2-p2',
              label: 'Broken Typo + Alt Fallback',
              insight: 'Even when img_typo.jpg does not exist, alt="Girl with a jacket" keeps meaning intact!',
              code: '<html lang="en-US">\n<body>\n  <img src="img_typo.jpg" alt="Girl with a jacket" width="170" height="125">\n</body>\n</html>'
            }
          ],
          breakIt: {
            buttonLabel: 'Break It: Uppercase + Unquoted URL',
            restoreLabel: 'Restore Lowercase & Quotes',
            bugName: 'UPPERCASE HREF & missing quotes',
            brokenCode: '<a HREF=https://www.w3schools.com/html/>Bad Unquoted Link</a>',
            whatBrokeExplanation: 'W3C recommends lowercase attribute names (href, not HREF) and ALWAYS quoting attribute values (href="https://...")!'
          }
        },
        questionExplorers: [
          {
            id: 'q6-l2-qe1',
            formatLabel: 'Relative vs Absolute',
            questionType: 'multiple-choice',
            prompt: 'Why are relative URLs (like src="/images/img_girl.jpg") usually recommended over external https:// URLs for your website images?',
            options: [
              'They will not break if you change your website domain, and you stay safe from external copyright/removal risks',
              'They automatically make pictures 500x600 pixels',
              'They work without an <img> tag',
              'Relative URLs turn text into courier font'
            ],
            correctIndex: 0,
            whyItWins: 'Relative URLs stay portable across domain changes and avoid relying on someone else\'s external server.',
            trapToAvoid: 'Do not assume relative URLs change image dimensions or fonts.'
          },
          {
            id: 'q6-l2-qe2',
            formatLabel: 'Country Language Code',
            questionType: 'code-fill',
            prompt: 'Declare English as the language and United States as the country inside <html>:',
            codeFillBefore: '<html ',
            codeFillAfter: '>\n<body>...</body>\n</html>',
            options: ['lang="en-US"', 'country="USA-EN"', 'lang="US-en"'],
            correctIndex: 0,
            whyItWins: 'The first two characters are the language (en) and the last two are the country (US): lang="en-US".',
            trapToAvoid: 'Language ALWAYS comes BEFORE country (en-US, never US-en)!'
          },
          {
            id: 'q6-l2-qe3',
            formatLabel: 'Clean Lowercase & Quotes',
            questionType: 'code-write',
            prompt: 'Rewrite this link cleanly with lowercase href and double quotes: <a HREF=https://www.w3schools.com/html/>Visit Tutorial</a>',
            options: [],
            correctIndex: 0,
            whyItWins: 'Clean W3C-standard lowercase href with quotes around the URL!',
            trapToAvoid: 'Always wrap URLs in quotes: href="https://www.w3schools.com/html/".',
            codeWrite: {
              requiredTokens: ['<a', 'href="https://www.w3schools.com/html/"', '</a>'],
              orderedTokens: ['<a', 'href="', '>', '</a>'],
              forbiddenTokens: ['href=https'],
              hint: 'Write <a href="https://www.w3schools.com/html/">Visit Tutorial</a>',
              starterCode: '<a HREF=https://www.w3schools.com/html/>Visit Tutorial</a>',
              expectedCode: '<a href="https://www.w3schools.com/html/">Visit Tutorial</a>',
              helperTags: ['<a href="https://www.w3schools.com/html/">', 'Visit Tutorial', '</a>']
            }
          }
        ]
      },
      level3: {
        level: 'level3',
        levelTitle: 'Young Web Developers',
        ageRange: 'Ages 14–17',
        durationLabel: '7 min warm-up',
        learningGoal: 'Distinguish /images/... vs images/... relative URLs, spot unquoted space bugs, nest single/double quotes, and combine all 8 attributes cleanly.',
        storyAnalogies: [
          {
            id: 'q6-l3-spaces',
            title: 'Why Missing Quotes Break Multi-Word Values',
            everydayComparison: 'HTML uses spaces to separate attributes! If you write title=Description of W3Schools WITHOUT quotes, the browser stops reading right after "Description" and thinks "of" and "W3Schools" are weird unknown attributes!',
            htmlRule: 'Always quote values: <p title="Description of W3Schools">.',
            miniExample: '<p title="Description of W3Schools">Fixed tooltip!</p>',
            pitfallAlert: 'When the value itself contains double quotes (John "ShotGun" Nelson), wrap the outside in SINGLE quotes!'
          },
          {
            id: 'q6-l3-slash',
            title: 'Leading Slash (/images/...) vs No Slash (img_girl.jpg)',
            everydayComparison: 'No leading slash (img_girl.jpg) looks in the SAME folder as your current page; a leading slash (/images/img_girl.jpg) always starts cleanly from the root domain folder!',
            htmlRule: 'Nested quotes: <p title=\'John "ShotGun" Nelson\'> OR <p title="John \'ShotGun\' Nelson">.',
            miniExample: '<p title=\'John "ShotGun" Nelson\'>Nickname test</p>',
            pitfallAlert: 'Quiz 6 Level 3 Ultimate Mastery asks you to use ALL 8 chapter attributes in one HTML5 file!'
          }
        ],
        tinkerLab: {
          introText: 'Test nested single/double quotes in title="...", compare domain-relative /images/ paths, and inspect an unquoted space bug.',
          starterHtml: '<!DOCTYPE html>\n<html lang="en-US">\n<body>\n  <p title=\'John "ShotGun" Nelson\'>Hover me to see nested quotes!</p>\n  <img src="/images/champion_trophy_gold.jpg" alt="Champion Trophy" width="140" height="140">\n  <a href="https://www.w3schools.com/html/" style="color:indigo;">Visit HTML Tutorial</a>\n</body>\n</html>',
          presets: [
            {
              id: 'q6-l3-p1',
              label: 'Single Quotes Around Double',
              insight: 'Single outer quotes protect inner double quotes around "ShotGun"!',
              code: '<!DOCTYPE html>\n<html lang="en-US">\n<body>\n  <p title=\'John "ShotGun" Nelson\'>Hover me to see nested double quotes!</p>\n  <p title="John \'ShotGun\' Nelson">Or double outer quotes around single!</p>\n</body>\n</html>'
            },
            {
              id: 'q6-l3-p2',
              label: 'All 8 Chapter Attributes',
              insight: 'lang, href, src, alt, width, height, style, and title all working together cleanly.',
              code: '<!DOCTYPE html>\n<html lang="en-US">\n<body>\n  <h1 style="color:indigo;">Attributes Mastery</h1>\n  <a href="https://www.w3schools.com/html/">Visit W3Schools</a>\n  <img src="showcase_desk.jpg" alt="Student Coding Desk" width="180" height="120">\n  <p title="Description of W3Schools" style="color:navy;">Hover for full multi-word tooltip!</p>\n</body>\n</html>'
            }
          ],
          breakIt: {
            buttonLabel: 'Break It: Unquoted Space in title=',
            restoreLabel: 'Restore Quotes Around Tooltip',
            bugName: 'Unquoted multi-word title attribute',
            brokenCode: '<p title=Description of W3Schools>Hover me—why did "of W3Schools" vanish?</p>',
            whatBrokeExplanation: 'Without quotes around Description of W3Schools, the browser cuts off the tooltip at the first space after "Description"!'
          }
        },
        questionExplorers: [
          {
            id: 'q6-l3-qe1',
            formatLabel: 'Relative Path Rule',
            questionType: 'multiple-choice',
            prompt: 'In HTML relative URLs, what is the difference between src="img_girl.jpg" and src="/images/img_girl.jpg"?',
            options: [
              'Without a slash it is relative to the current page; starting with / it is relative to the root domain',
              'Starting with / loads an image from another company website',
              'Without a slash the alt attribute stops working',
              'There is no difference'
            ],
            correctIndex: 0,
            whyItWins: 'No leading slash stays relative to the current page folder, whereas a leading / resolves from the website domain root.',
            trapToAvoid: 'Remember: neither one includes https://, so both are relative URLs!'
          },
          {
            id: 'q6-l3-qe2',
            formatLabel: 'Nested Quotes Check',
            questionType: 'multiple-choice',
            prompt: 'Which snippet correctly displays double quotes inside a title attribute value: John "ShotGun" Nelson?',
            options: [
              '<p title=\'John "ShotGun" Nelson\'>Player</p>',
              '<p title="John "ShotGun" Nelson">Player</p>',
              '<p title=John "ShotGun" Nelson>Player</p>',
              '<p>John</p title=\'ShotGun\'>'
            ],
            correctIndex: 0,
            whyItWins: 'When the value itself contains double quotes, wrapping the attribute in single quotes keeps the browser from ending early!',
            trapToAvoid: 'Never use matching unescaped double quotes inside double quotes!'
          },
          {
            id: 'q6-l3-qe3',
            formatLabel: 'Fix Unquoted Tooltip Coach',
            questionType: 'code-write',
            prompt: 'Fix this broken paragraph by quoting the entire multi-word tooltip: <p title=Description of W3Schools>Read Me</p>',
            options: [],
            correctIndex: 0,
            whyItWins: 'Fixed! All three words "Description of W3Schools" stay cleanly inside the tooltip!',
            trapToAvoid: 'Put quotes before Description and after W3Schools so spaces stay inside the value.',
            codeWrite: {
              requiredTokens: ['<p', 'title="description of w3schools"', '</p>'],
              orderedTokens: ['<p', 'title="description of w3schools"', '>', '</p>'],
              forbiddenTokens: ['title=description'],
              hint: 'Wrap Description of W3Schools in quotes: <p title="Description of W3Schools">Read Me</p>',
              starterCode: '<p title=Description of W3Schools>Read Me</p>',
              expectedCode: '<p title="Description of W3Schools">Read Me</p>',
              helperTags: ['title="Description of W3Schools"']
            }
          }
        ]
      }
    }
  },
  quiz7: {
    quizId: 'quiz7',
    quizTitle: 'HTML Styles – CSS (Inline, Internal, External & Box Model)',
    shortTitle: 'Quiz 7: HTML Styles - CSS',
    accentTheme: 'cyan',
    icon: 'style',
    heroTagline: 'Paint, size, and space entire websites in seconds using Cascading Style Sheets—inline, <style>, and external styles.css!',
    agePacks: {
      level1: {
        level: 'level1',
        levelTitle: 'Little Coders',
        ageRange: 'Ages 7–10',
        durationLabel: '5 min warm-up',
        learningGoal: 'Learn what CSS stands for, how cascading parent colors flow to children, and the 3 ways to style HTML—inline style="", internal <style> in <head>, and external styles.css.',
        storyAnalogies: [
          {
            id: 'q7-l1-cascade',
            title: 'Cascading Is Like a Paint Waterfall!',
            everydayComparison: 'Imagine pouring blue paint onto the top step of a staircase (<body>): the paint flows ("cascades") down onto every step below (<h1> and <p>) unless a step wears its own raincoat color!',
            htmlRule: 'CSS stands for Cascading Style Sheets. If you set body { color: blue; }, headings and paragraphs inside body turn blue too unless they set their own color.',
            miniExample: '<style>\nbody { color: blue; }\np { color: red; }\n</style>',
            pitfallAlert: 'CSS stands for Cascading Style Sheets—NOT "Computer Super Screen"!'
          },
          {
            id: 'q7-l1-three-ways',
            title: '3 Ways to Dress Up Your Webpage',
            everydayComparison: '1) Inline style="" colors ONE single shirt. 2) Internal <style> in <head> colors a whole outfit on ONE page. 3) External styles.css with <link> is a uniform manual for EVERY page at school!',
            htmlRule: 'Put <style> and <link rel="stylesheet" href="styles.css"> inside the <head> section—not inside <body>.',
            miniExample: '<head>\n  <link rel="stylesheet" href="styles.css">\n</head>',
            pitfallAlert: 'An external .css file like styles.css MUST NOT contain any HTML tags like <style> or <h1>!'
          }
        ],
        tinkerLab: {
          introText: 'Switch between index.html and styles.css tabs! Watch how <link rel="stylesheet" href="styles.css"> connects both files in real time.',
          supportsDualCssTabs: true,
          starterHtml: '<!DOCTYPE html>\n<html>\n<head>\n  <link rel="stylesheet" href="styles.css">\n</head>\n<body>\n\n  <h1>A Blue Heading</h1>\n  <p>This paragraph listens to styles.css!</p>\n\n</body>\n</html>',
          starterCss: 'body {\n  background-color: powderblue;\n}\nh1 {\n  color: blue;\n}\np {\n  color: red;\n}',
          presets: [
            {
              id: 'q7-l1-p1',
              label: 'External styles.css Magic',
              insight: 'styles.css colors the whole page cleanly with zero HTML tags inside the CSS file!',
              code: '<!DOCTYPE html>\n<html>\n<head>\n  <link rel="stylesheet" href="styles.css">\n</head>\n<body>\n\n  <h1>This is a heading</h1>\n  <p>This is a paragraph.</p>\n\n</body>\n</html>',
              cssCode: 'body {\n  background-color: powderblue;\n}\nh1 {\n  color: blue;\n}\np {\n  color: red;\n}'
            },
            {
              id: 'q7-l1-p2',
              label: 'Cascade Waterfall Test',
              insight: 'When body sets color: blue, even <h1> inherits blue automatically—that is why it is called Cascading!',
              code: '<!DOCTYPE html>\n<html>\n<head>\n  <link rel="stylesheet" href="styles.css">\n</head>\n<body>\n\n  <h1>I inherited blue from body!</h1>\n  <p>I overrode body with red!</p>\n\n</body>\n</html>',
              cssCode: 'body {\n  background-color: #f0f9ff;\n  color: blue;\n}\np {\n  color: red;\n}'
            },
            {
              id: 'q7-l1-p3',
              label: 'Box Border & Padding',
              insight: 'CSS border draws a frame around <p>, while padding adds cozy breathing space INSIDE the frame!',
              code: '<!DOCTYPE html>\n<html>\n<head>\n  <link rel="stylesheet" href="styles.css">\n</head>\n<body>\n\n  <h1>Box Model Demo</h1>\n  <p>I have a powderblue border and 30px padding!</p>\n\n</body>\n</html>',
              cssCode: 'p {\n  border: 2px solid powderblue;\n  padding: 30px;\n  color: navy;\n}'
            }
          ],
          breakIt: {
            buttonLabel: 'Break It: Put <style> Tag Inside styles.css',
            restoreLabel: 'Restore Pure CSS File',
            bugName: 'HTML tag inside an external .css file',
            brokenCode: '<!DOCTYPE html>\n<html>\n<head>\n</head>\n<body>\n\n  <h1>Where did my colors go?</h1>\n  <p>My link tag is missing AND styles.css has HTML tags!</p>\n\n</body>\n</html>',
            brokenCss: '<style>\nbody { background-color: powderblue; }\n</style>',
            whatBrokeExplanation: 'Two bugs happened! 1) <link rel="stylesheet" href="styles.css"> was removed from <head>. 2) styles.css must NEVER have <style> HTML tags inside it—save pure CSS selectors like body { ... } only!'
          }
        },
        questionExplorers: [
          {
            id: 'q7-l1-qe1',
            formatLabel: 'CSS Meaning',
            questionType: 'multiple-choice',
            prompt: 'What does CSS stand for?',
            options: [
              'Cascading Style Sheets',
              'Creative Screen Shapes',
              'Computer Sound System'
            ],
            correctIndex: 0,
            whyItWins: 'CSS stands for Cascading Style Sheets—it controls colors, fonts, text sizes, borders, and spacing across webpages!',
            trapToAvoid: 'Remember "Cascading" means parent styles like body color flow down to child elements.'
          },
          {
            id: 'q7-l1-qe2',
            formatLabel: 'Fill the <head> Tag',
            questionType: 'code-fill',
            prompt: 'Which tag belongs inside <head> to write Internal CSS for one webpage?',
            codeFillBefore: '<head>\n  ',
            codeFillAfter: '\n    h1 { color: blue; }\n  </style>\n</head>',
            options: ['<style>', '<css>', '<paint>'],
            correctIndex: 0,
            whyItWins: 'Internal CSS always lives inside a <style> element placed in the <head> section!',
            trapToAvoid: 'There is no <css> or <paint> tag in HTML.'
          },
          {
            id: 'q7-l1-qe3',
            formatLabel: 'Inline CSS Coach',
            questionType: 'code-write',
            prompt: 'Use an inline style attribute to make a blue <h1> heading that says: A Blue Heading',
            options: [],
            correctIndex: 0,
            whyItWins: 'Spot on! style="color:blue;" applies blue text directly to that single <h1> element.',
            trapToAvoid: 'Remember quotes around "color:blue;" and the colon between color and blue.',
            codeWrite: {
              requiredTokens: ['<h1', 'style="color:blue;"', 'a blue heading', '</h1>'],
              orderedTokens: ['<h1', 'style="color:blue;"', 'a blue heading', '</h1>'],
              hint: '<h1 style="color:blue;">A Blue Heading</h1>',
              starterCode: '<h1 >A Blue Heading</h1>',
              expectedCode: '<h1 style="color:blue;">A Blue Heading</h1>',
              helperTags: ['style="color:blue;"', '<h1>', '</h1>']
            }
          }
        ]
      },
      level2: {
        level: 'level2',
        levelTitle: 'Junior Web Creators',
        ageRange: 'Ages 11–13',
        durationLabel: '6 min warm-up',
        learningGoal: 'Combine internal <style> and external <link rel="stylesheet" href="styles.css">, style color, font-family, and font-size, and distinguish padding (inside border) from margin (outside border).',
        storyAnalogies: [
          {
            id: 'q7-l2-boxmodel',
            title: 'Picture Frame Box Model: Padding vs Margin',
            everydayComparison: 'Imagine framing a family photo on a wall! The wooden frame is the BORDER. The soft white mat space INSIDE between your photo and frame is PADDING. The empty wall space OUTSIDE separating your frame from the next frame is MARGIN!',
            htmlRule: 'CSS border draws a line around an element; padding adds space INSIDE the border; margin adds space OUTSIDE the border.',
            miniExample: 'p {\n  border: 2px solid powderblue;\n  padding: 30px;\n  margin: 50px;\n}',
            pitfallAlert: 'Students often swap padding and margin: P = Padding = Pillow Inside; M = Margin = Moving Outside!'
          },
          {
            id: 'q7-l2-fonts-sizes',
            title: 'Typography Triplets: Color, Font-Family & Font-Size',
            everydayComparison: 'In internal or external CSS, one curly-brace block holds multiple declarations separated by semicolons—just like choosing ink color (color), handwriting style (font-family), and letter height (font-size) all at once!',
            htmlRule: 'Inside <style> or styles.css, write selector { color: blue; font-family: verdana; font-size: 300%; }.',
            miniExample: 'h1 {\n  color: blue;\n  font-family: verdana;\n  font-size: 300%;\n}',
            pitfallAlert: 'Every declaration ends with a semicolon ; and sits inside curly braces { ... }.'
          }
        ],
        tinkerLab: {
          introText: 'Edit index.html and styles.css in dual tabs! Experiment with font-family: courier, font-size: 160%, padding: 30px, and margin: 50px.',
          supportsDualCssTabs: true,
          starterHtml: '<!DOCTYPE html>\n<html>\n<head>\n  <link rel="stylesheet" href="styles.css">\n</head>\n<body>\n\n  <h1>This is a heading</h1>\n  <p>Watch padding and margin move this box!</p>\n\n</body>\n</html>',
          starterCss: 'body {\n  background-color: #f8fafc;\n}\nh1 {\n  color: blue;\n  font-family: verdana;\n  font-size: 220%;\n}\np {\n  color: red;\n  font-family: courier;\n  font-size: 120%;\n  border: 2px solid powderblue;\n  padding: 30px;\n  margin: 20px;\n}',
          presets: [
            {
              id: 'q7-l2-p1',
              label: 'Fonts & Percentage Sizes',
              insight: 'h1 gets blue Verdana while p gets red Courier—all controlled cleanly from styles.css!',
              code: '<!DOCTYPE html>\n<html>\n<head>\n  <link rel="stylesheet" href="styles.css">\n</head>\n<body>\n\n  <h1>This is a heading</h1>\n  <p>This is a paragraph.</p>\n\n</body>\n</html>',
              cssCode: 'h1 {\n  color: blue;\n  font-family: verdana;\n  font-size: 300%;\n}\np {\n  color: red;\n  font-family: courier;\n  font-size: 160%;\n}'
            },
            {
              id: 'q7-l2-p2',
              label: 'Compare Padding vs Margin',
              insight: 'Padding (30px) pushes text away from the powderblue border inside; Margin (50px) pushes the whole border box away from neighbors!',
              code: '<!DOCTYPE html>\n<html>\n<head>\n  <link rel="stylesheet" href="styles.css">\n</head>\n<body>\n\n  <h1>Box Spacing Demo</h1>\n  <p>Space inside border = padding. Space outside = margin.</p>\n  <p>Notice the 50px gap around us!</p>\n\n</body>\n</html>',
              cssCode: 'p {\n  border: 2px solid powderblue;\n  padding: 30px;\n  margin: 50px;\n}'
            }
          ],
          breakIt: {
            buttonLabel: 'Break It: Missing rel="stylesheet" in <link>',
            restoreLabel: 'Restore rel="stylesheet"',
            bugName: 'Missing rel="stylesheet" on <link>',
            brokenCode: '<!DOCTYPE html>\n<html>\n<head>\n  <link href="styles.css">\n</head>\n<body>\n\n  <h1>Why is my CSS ignored?</h1>\n  <p>Check the <link> tag in index.html!</p>\n\n</body>\n</html>',
            brokenCss: 'body {\n  background-color: powderblue;\n}\nh1 {\n  color: blue;\n}\np {\n  color: red;\n}',
            whatBrokeExplanation: 'Even with href="styles.css", the browser needs rel="stylesheet" inside <link> to know the external file is a CSS stylesheet!'
          }
        },
        questionExplorers: [
          {
            id: 'q7-l2-qe1',
            formatLabel: 'Padding vs Margin',
            questionType: 'multiple-choice',
            prompt: 'Which CSS property creates space INSIDE the border between the text and the border line?',
            options: [
              'padding',
              'margin',
              'font-family',
              'href'
            ],
            correctIndex: 0,
            whyItWins: 'CSS padding defines space between the text and the border, whereas margin defines space outside the border!',
            trapToAvoid: 'Margin is outside the border; padding cushions the content inside the border.'
          },
          {
            id: 'q7-l2-qe2',
            formatLabel: 'External Link Fill',
            questionType: 'code-fill',
            prompt: 'Complete the <link> element inside <head> to connect an external stylesheet named styles.css:',
            codeFillBefore: '<head>\n  <link ',
            codeFillAfter: ' href="styles.css">\n</head>',
            options: [
              'rel="stylesheet"',
              'type="html"',
              'src="stylesheet"',
              'style="external"'
            ],
            correctIndex: 0,
            whyItWins: '<link rel="stylesheet" href="styles.css"> tells the browser this linked file is a stylesheet!',
            trapToAvoid: 'Never use src= on <link>; external stylesheets use rel="stylesheet" and href="...".'
          },
          {
            id: 'q7-l2-qe3',
            formatLabel: 'Internal <style> Coach',
            questionType: 'code-write',
            prompt: 'Inside <head>, write an internal <style> block that gives all <p> elements border: 2px solid powderblue; and padding: 30px;',
            options: [],
            correctIndex: 0,
            whyItWins: 'Awesome! Putting <style> inside <head> styles every <p> on that HTML page consistently.',
            trapToAvoid: 'Place <style> inside <head> (not <body>) and include both border and padding inside p { ... }.',
            codeWrite: {
              requiredTokens: ['<head>', '<style>', 'p', 'border:', '2px solid powderblue', 'padding:', '30px', '</style>', '</head>'],
              orderedTokens: ['<head>', '<style>', 'border:', 'padding:', '</style>', '</head>'],
              hint: '<head><style>\np {\n  border: 2px solid powderblue;\n  padding: 30px;\n}\n</style></head>',
              starterCode: '<head>\n<style>\n\n</style>\n</head>',
              expectedCode: '<head>\n<style>\np {\n  border: 2px solid powderblue;\n  padding: 30px;\n}\n</style>\n</head>',
              helperTags: ['p {', 'border: 2px solid powderblue;', 'padding: 30px;', '}']
            }
          }
        ]
      },
      level3: {
        level: 'level3',
        levelTitle: 'Young Web Developers',
        ageRange: 'Ages 14–17',
        durationLabel: '7 min warm-up',
        learningGoal: 'Master CSS cascade/inheritance, pure .css syntax without HTML tags, full URL vs root-relative (/html/styles.css) vs same-folder (styles.css) paths, and complete multi-rule stylesheets.',
        storyAnalogies: [
          {
            id: 'q7-l3-paths',
            title: '3 Ways to Address External CSS Files',
            everydayComparison: 'Mailing a letter to a house across town needs the full street+city URL (https://www.w3schools.com/html/styles.css). Walking inside a school compound starting from the main gate uses a leading slash (/html/styles.css). Handing a note to your desk partner in the same room just uses the filename (styles.css)!',
            htmlRule: 'External CSS href can be a full URL (https://...), root-relative path (/html/styles.css), or same-folder path (styles.css).',
            miniExample: '<link rel="stylesheet" href="https://www.w3schools.com/html/styles.css">\n<link rel="stylesheet" href="/html/styles.css">\n<link rel="stylesheet" href="styles.css">',
            pitfallAlert: 'Changing ONE rule in styles.css updates an entire multi-page website at once—zero HTML tags allowed inside .css files!'
          },
          {
            id: 'q7-l3-cascade-precedence',
            title: 'Cascade Inheritance & Multi-Property Box Rules',
            everydayComparison: 'In real engineering, body sets global typography/colors that cascade down to headings and paragraphs, while specific element rules (h1, p) and inline attributes override inherited defaults.',
            htmlRule: 'Use <head> for <style> and <link>; reserve inline style="" only for quick single-element demos, and external .css for production sites.',
            miniExample: 'body { background-color: powderblue; font-family: verdana; }\np { border: 2px solid powderblue; padding: 30px; margin: 50px; }',
            pitfallAlert: 'Quiz 7 Level 3 checks BOTH index.html (<link rel="stylesheet">) AND styles.css (no <style> tags, valid CSS rules) simultaneously!'
          }
        ],
        tinkerLab: {
          introText: 'Test dual-file architecture: edit <link href="..."> in index.html and multi-property CSS rules in styles.css, then inspect inheritance and box spacing.',
          supportsDualCssTabs: true,
          starterHtml: '<!DOCTYPE html>\n<html>\n<head>\n  <link rel="stylesheet" href="/html/styles.css">\n</head>\n<body>\n\n  <h1>Portfolio Stylesheet Lab</h1>\n  <p>Styled by root-relative /html/styles.css with border, padding, and margin.</p>\n\n</body>\n</html>',
          starterCss: 'body {\n  background-color: powderblue;\n  font-family: verdana;\n}\nh1 {\n  color: blue;\n  font-size: 220%;\n}\np {\n  color: red;\n  font-family: courier;\n  border: 2px solid navy;\n  padding: 30px;\n  margin: 24px;\n}',
          presets: [
            {
              id: 'q7-l3-p1',
              label: 'Same-Folder styles.css',
              insight: 'href="styles.css" resolves to the CSS file in the exact same folder as index.html.',
              code: '<!DOCTYPE html>\n<html>\n<head>\n  <link rel="stylesheet" href="styles.css">\n</head>\n<body>\n\n  <h1>Same-Folder CSS</h1>\n  <p>Linked via href="styles.css".</p>\n\n</body>\n</html>',
              cssCode: 'body {\n  background-color: powderblue;\n}\nh1 {\n  color: blue;\n}\np {\n  color: red;\n  border: 2px solid navy;\n  padding: 20px;\n}'
            },
            {
              id: 'q7-l3-p2',
              label: 'Inline Overrides External',
              insight: 'Notice how inline style="color:emerald;" on the second <p> overrides the red rule from styles.css!',
              code: '<!DOCTYPE html>\n<html>\n<head>\n  <link rel="stylesheet" href="styles.css">\n</head>\n<body>\n\n  <h1>Cascade Priority</h1>\n  <p>I obey styles.css (red).</p>\n  <p style="color:green;">My inline style wins over styles.css (green)!</p>\n\n</body>\n</html>',
              cssCode: 'body {\n  background-color: #f0fdfa;\n}\nh1 {\n  color: teal;\n}\np {\n  color: red;\n  border: 2px solid teal;\n  padding: 16px;\n}'
            }
          ],
          breakIt: {
            buttonLabel: 'Break It: Mix HTML Inside styles.css',
            restoreLabel: 'Restore Clean Dual Files',
            bugName: 'Invalid HTML inside .css + unlinked stylesheet',
            brokenCode: '<!DOCTYPE html>\n<html>\n<head>\n  <link rel="stylesheet" href="styles.htm">\n</head>\n<body>\n\n  <h1>Extension Mismatch Bug</h1>\n  <p>Look at href="styles.htm" instead of .css!</p>\n\n</body>\n</html>',
            brokenCss: '<style>\nbody { background-color: powderblue; }\n</style>',
            whatBrokeExplanation: 'External CSS files must end in .css (not .htm) AND must contain pure CSS without <style> HTML tags!'
          }
        },
        questionExplorers: [
          {
            id: 'q7-l3-qe1',
            formatLabel: 'CSS File Paths',
            questionType: 'multiple-choice',
            prompt: 'Which <link> tag links to a stylesheet located inside the /html/ folder on the current website?',
            options: [
              '<link rel="stylesheet" href="/html/styles.css">',
              '<link rel="stylesheet" href="styles.css">',
              '<link rel="stylesheet" href="https://www.w3schools.com/html/styles.css">',
              '<style src="/html/styles.css">'
            ],
            correctIndex: 0,
            whyItWins: 'Starting href="/html/styles.css" with a leading slash points to the html folder from the current website root!',
            trapToAvoid: 'href="styles.css" looks in the same folder, while https://... is a full external URL.'
          },
          {
            id: 'q7-l3-qe2',
            formatLabel: 'External CSS Purity',
            questionType: 'multiple-choice',
            prompt: 'Which rule MUST be followed when saving an external stylesheet as styles.css?',
            options: [
              'It must NOT contain any HTML tags (like <style> or <head>) and must save with a .css extension',
              'It must start with <!DOCTYPE html> and wrap styles inside <style>',
              'It can only style one <h1> element per website',
              'It must be placed inside <body> instead of <head>'
            ],
            correctIndex: 0,
            whyItWins: 'External .css files contain pure CSS selectors and declarations only—never HTML tags—and let you restyle an entire multi-page website from one file!',
            trapToAvoid: 'Never paste <style>...</style> tags inside a .css file!'
          },
          {
            id: 'q7-l3-qe3',
            formatLabel: 'Dual-Tab CSS Architect',
            questionType: 'code-write',
            prompt: 'Write the <head> <link> for styles.css in index.html (use the code editor below—just type the HTML <head> link with rel="stylesheet" href="styles.css" and a <h1> + <p> inside <body>)!',
            options: [],
            correctIndex: 0,
            whyItWins: 'Clean separation! Your HTML links to styles.css inside <head>, ready for pure external CSS styling.',
            trapToAvoid: 'Always place <link rel="stylesheet" href="styles.css"> inside <head> with lowercase attributes.',
            codeWrite: {
              requiredTokens: ['<head>', '<link', 'rel="stylesheet"', 'href="styles.css"', '</head>', '<body>', '<h1>', '<p>'],
              orderedTokens: ['<head>', '<link', 'href="styles.css"', '</head>', '<body>'],
              forbiddenTokens: ['</link>'],
              hint: '<head>\n  <link rel="stylesheet" href="styles.css">\n</head>\n<body>\n  <h1>Styled Title</h1>\n  <p>Styled Paragraph</p>\n</body>',
              starterCode: '<head>\n  \n</head>\n<body>\n  <h1>Styled Title</h1>\n  <p>Styled Paragraph</p>\n</body>',
              expectedCode: '<head>\n  <link rel="stylesheet" href="styles.css">\n</head>\n<body>\n  <h1>Styled Title</h1>\n  <p>Styled Paragraph</p>\n</body>',
              helperTags: ['<link rel="stylesheet" href="styles.css">']
            }
          }
        ]
      }
    }
  }
};

export const TEACHING_QUIZ_ORDER: QuizId[] = ['quiz1', 'quiz2', 'quiz3', 'quiz4', 'quiz5', 'quiz6', 'quiz7'];
