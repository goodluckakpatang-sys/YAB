import { Question, DifficultyLevel, QuizId, QuizMeta } from '../models/quiz.model';

export const QUIZ_CATALOG: Record<QuizId, QuizMeta> = {
  quiz1: {
    id: 'quiz1',
    title: 'Introduction to Websites and HTML',
    shortTitle: 'Quiz 1: HTML Foundations',
    subtitle: 'Concepts, Tags & Web Browsers',
    description: 'Test what you know about websites, web browsers, HTML tags, headings, paragraphs, links, and images.',
    badgeText: '10 Concept Questions'
  },
  quiz2: {
    id: 'quiz2',
    title: 'Writing Your First HTML Code',
    shortTitle: 'Quiz 2: First HTML Code',
    subtitle: 'Hands-On Coding & Live Browser Mastery',
    description: 'Practice writing your very first real HTML document step by step with live browser previews until you master every tag!',
    badgeText: 'Interactive Code Practice'
  },
  quiz3: {
    id: 'quiz3',
    title: 'HTML Images & Attributes',
    shortTitle: 'Quiz 3: HTML Images',
    subtitle: '<img> Tag, src, alt, width & height',
    description: 'Learn how to add pictures to webpages using the <img> tag with src, alt, width, and height attributes!',
    badgeText: 'Interactive Image Studio'
  },
  quiz4: {
    id: 'quiz4',
    title: 'HTML Links & Hyperlinks',
    shortTitle: 'Quiz 4: HTML Links',
    subtitle: '<a> Tag, href Attribute & Link Text',
    description: 'Practice connecting webpages together with clickable hyperlinks using the <a> tag and href attribute!',
    badgeText: 'Interactive Link Studio'
  }
};

export const LEVEL_INFO: Record<DifficultyLevel, { name: string; ageRange: string; description: string; badgeColor: string }> = {
  level1: {
    name: 'Little Coders',
    ageRange: 'Ages 7–9',
    description: 'Fun, gentle questions with short words and friendly illustrations to explore websites and HTML.',
    badgeColor: 'emerald'
  },
  level2: {
    name: 'Junior Web Creators',
    ageRange: 'Ages 10–11',
    description: 'Explore HTML tags, webpage structure, headings, links, pictures, and browser essentials.',
    badgeColor: 'blue'
  },
  level3: {
    name: 'Young Web Developers',
    ageRange: 'Ages 12–14',
    description: 'Read real code snippets, master attributes like href, src and alt, spot errors, and build website layouts.',
    badgeColor: 'purple'
  }
};

export const LEVEL_1_QUESTIONS: Question[] = [
  {
    id: 101,
    curriculumTopic: 'What is a website?',
    text: 'What is a website?',
    scenario: 'Think of how you look at games or stories on a computer or tablet!',
    options: [
      'A collection of connected web pages on the Internet',
      'A keyboard used for typing games',
      'A toy you plug into the wall'
    ],
    correctIndex: 0,
    explanation: 'A website is like an online book made of connected web pages that you can read and explore on the Internet!'
  },
  {
    id: 102,
    curriculumTopic: 'What is HTML?',
    text: 'What does HTML stand for?',
    options: [
      'HyperText Markup Language',
      'High Technology Magic Letters',
      'Happy Teaching Machine Language'
    ],
    correctIndex: 0,
    explanation: 'HTML stands for HyperText Markup Language. It is the special coding language used to build every webpage in the world!'
  },
  {
    id: 103,
    curriculumTopic: 'What is a web browser?',
    text: 'Which of these is a Web Browser that opens websites on your screen?',
    scenario: 'You click this app icon when you want to visit a website!',
    options: [
      'Google Chrome or Mozilla Firefox',
      'A microwave oven',
      'A digital camera'
    ],
    correctIndex: 0,
    explanation: 'A web browser (like Google Chrome, Safari, or Firefox) reads HTML code and turns it into the colourful webpages you see!'
  },
  {
    id: 104,
    curriculumTopic: 'What are HTML tags?',
    text: 'What special symbols do we put around HTML tags?',
    codeSnippet: '<h1>Hello World</h1>',
    options: [
      'Angle brackets like < and >',
      'Smiley faces like :) and :D',
      'Dollar signs like $ and #'
    ],
    correctIndex: 0,
    explanation: 'HTML tags are always wrapped in angle brackets like < and >. They tell the browser what kind of content is inside!'
  },
  {
    id: 105,
    curriculumTopic: 'What is an opening and closing tag?',
    text: 'How do you know when an HTML tag is a CLOSING tag?',
    codeSnippet: '<p>Learning is fun!</p>',
    options: [
      'It has a forward slash / like </p>',
      'It has a question mark like <p?>',
      'It is written in giant red letters'
    ],
    correctIndex: 0,
    explanation: 'Closing tags always have a forward slash / right before the tag name, like </p> or </h1>, to tell the browser "this section is finished!"'
  },
  {
    id: 106,
    curriculumTopic: 'HTML headings',
    text: 'Which HTML tag creates the BIGGEST and most important heading?',
    options: [
      '<h1> for main titles',
      '<tiny> for small words',
      '<big> for big words'
    ],
    correctIndex: 0,
    explanation: '<h1> is the biggest heading in HTML! We use it for the main title at the very top of a webpage.'
  },
  {
    id: 107,
    curriculumTopic: 'Paragraph tag',
    text: 'Which tag do we use to write a regular sentence or paragraph of text?',
    codeSnippet: '<p>My name is Amina and I like coding.</p>',
    options: [
      '<p> for paragraph',
      '<pencil> for writing',
      '<book> for story'
    ],
    correctIndex: 0,
    explanation: 'The <p> tag stands for paragraph! It is used whenever you want to display sentences and stories on a webpage.'
  },
  {
    id: 108,
    curriculumTopic: 'Basic document structure',
    text: 'Where does the main visible content of a webpage live?',
    options: [
      'Inside the <body> tag',
      'Inside the computer speaker',
      'Under the mouse pad'
    ],
    correctIndex: 0,
    explanation: 'Everything that visitors can actually see on a webpage—such as headings, words, buttons, and photos—lives inside the <body> tag!'
  },
  {
    id: 109,
    curriculumTopic: 'Recognising simple HTML tags',
    text: 'Look at this code: <h1>Welcome to Nigeria</h1>. What will the browser show?',
    codeSnippet: '<h1>Welcome to Nigeria</h1>',
    options: [
      'A big bold heading that says: Welcome to Nigeria',
      'A singing robot',
      'An empty blank screen'
    ],
    correctIndex: 0,
    explanation: 'The browser hides the <h1> and </h1> tags and proudly displays "Welcome to Nigeria" as a big, bold heading!'
  },
  {
    id: 110,
    curriculumTopic: 'Saving an HTML file',
    text: 'When you save your webpage file on your computer, what letters must go at the end of the filename?',
    options: [
      '.html (example: mypage.html)',
      '.game (example: mypage.game)',
      '.pic (example: mypage.pic)'
    ],
    correctIndex: 0,
    explanation: 'Every HTML file must end with .html (like index.html or mypage.html) so the computer knows to open it with a web browser!'
  }
];

export const LEVEL_2_QUESTIONS: Question[] = [
  {
    id: 201,
    curriculumTopic: 'What is a website vs webpage?',
    text: 'What is the difference between a webpage and a website?',
    options: [
      'A webpage is a single document, while a website is a collection of related pages',
      'A website is printed on paper, while a webpage is on TV',
      'A webpage only works at night, while a website works all day',
      'They are completely the same thing with no difference'
    ],
    correctIndex: 0,
    explanation: 'Think of a website as an entire book (like the Young App Builders website), and a webpage as one single page inside that book!'
  },
  {
    id: 202,
    curriculumTopic: 'What does HTML stand for and what is its purpose?',
    text: 'What is the primary purpose of HTML when creating websites?',
    options: [
      'To provide the basic structure and content of a webpage',
      'To plug in the computer to electricity',
      'To clean viruses from the hard drive',
      'To play music through computer speakers'
    ],
    correctIndex: 0,
    explanation: 'HTML acts like the skeleton of a building or a human body: it gives structure to all words, pictures, headings, and links!'
  },
  {
    id: 203,
    curriculumTopic: 'HTML elements and tags',
    text: 'What three parts make up a complete HTML element?',
    codeSnippet: '<p>Learning HTML is awesome!</p>',
    options: [
      'An opening tag, the content, and a closing tag',
      'A mouse click, a keyboard tap, and a screen swipe',
      'A question mark, an exclamation point, and a period',
      'A heading, a footer, and a battery'
    ],
    correctIndex: 0,
    explanation: 'A complete element consists of: (1) Opening tag <p>, (2) Content "Learning HTML is awesome!", and (3) Closing tag </p>.'
  },
  {
    id: 204,
    curriculumTopic: 'Headings from H1 to H6',
    text: 'In HTML, how many levels of headings exist, and which is the SMALLEST?',
    options: [
      '6 levels (H1 to H6), with <h6> being the smallest heading',
      '10 levels (H1 to H10), with <h1> being the smallest heading',
      '3 levels (H1 to H3), with <h2> being the smallest heading',
      'Only 1 level (H1) exists in HTML'
    ],
    correctIndex: 0,
    explanation: 'HTML provides 6 levels of headings from <h1> (largest title) down to <h6> (smallest sub-heading).'
  },
  {
    id: 205,
    curriculumTopic: 'Paragraph tags',
    text: 'Which HTML code is written correctly to display a paragraph about young coders in Nigeria?',
    options: [
      '<p>Young App Builders are learning HTML in Lagos and Abuja.</p>',
      '<paragraph>Young App Builders are learning HTML in Lagos and Abuja.</paragraph>',
      '<p>Young App Builders are learning HTML in Lagos and Abuja.<p>',
      '<text>Young App Builders are learning HTML in Lagos and Abuja.</text>'
    ],
    correctIndex: 0,
    explanation: 'The standard paragraph element uses <p> at the start and </p> at the end with a forward slash in the closing tag.'
  },
  {
    id: 206,
    curriculumTopic: 'How do we create a hyperlink?',
    text: 'Which tag do we use to create a clickable hyperlink that takes a user to another page?',
    codeSnippet: '<a href="https://www.example.com">Visit Website</a>',
    options: [
      'The <a> tag (called the anchor tag)',
      'The <linkpage> tag',
      'The <click> tag',
      'The <goto> tag'
    ],
    correctIndex: 0,
    explanation: 'The <a> tag stands for "anchor". It links one webpage to another so you can jump to new websites with a click!'
  },
  {
    id: 207,
    curriculumTopic: 'What is the purpose of the HREF attribute?',
    text: 'In the hyperlink <a href="https://youngappbuilders.ng">Join Club</a>, what does "href" do?',
    codeSnippet: '<a href="https://youngappbuilders.ng">Join Club</a>',
    options: [
      'It specifies the web address (destination URL) where the link goes',
      'It changes the color of the computer screen',
      'It counts how many people clicked the link',
      'It prints the webpage out on paper'
    ],
    correctIndex: 0,
    explanation: 'href stands for "Hypertext Reference". It tells the browser the exact web address where the user should go when they click the link.'
  },
  {
    id: 208,
    curriculumTopic: 'How do we add an image to a webpage?',
    text: 'Which tag is used to display a picture or photo on a webpage?',
    codeSnippet: '<img src="laptop.jpg" alt="Student using a laptop">',
    options: [
      'The <img> tag',
      'The <picture-show> tag',
      'The <photo-album> tag',
      'The <draw> tag'
    ],
    correctIndex: 0,
    explanation: 'The <img> tag adds images to a webpage. It is an empty/self-closing tag, meaning it does not need a closing </img> tag.'
  },
  {
    id: 209,
    curriculumTopic: 'What is the purpose of the SRC attribute?',
    text: 'What is the purpose of the "src" attribute in the image tag <img src="logo.png">?',
    codeSnippet: '<img src="logo.png" alt="Company Logo">',
    options: [
      'It specifies the source file path or URL of the image to display',
      'It speeds up the Internet connection',
      'It stands for "screen resolution controller"',
      'It makes the image rotate in circles'
    ],
    correctIndex: 0,
    explanation: 'src stands for "source". It tells the browser where to find the image file so it can load and display it on your screen.'
  },
  {
    id: 210,
    curriculumTopic: 'What is a web browser?',
    text: 'What happens when a web browser reads an HTML file?',
    options: [
      'It interprets the tags and renders the page visually for the user',
      'It deletes the code from your computer',
      'It translates the file into a video game automatically',
      'It sends an invoice to your school'
    ],
    correctIndex: 0,
    explanation: 'The web browser parses all the HTML tags, hides the code syntax, and draws the beautiful text, colors, and pictures on your screen!'
  }
];

export const LEVEL_3_QUESTIONS: Question[] = [
  {
    id: 301,
    curriculumTopic: 'What is the purpose of the HTML document declaration?',
    text: 'Why do we place <!DOCTYPE html> at the very first line of an HTML document?',
    codeSnippet: '<!DOCTYPE html>\n<html>\n  <head>...</head>\n  <body>...</body>\n</html>',
    options: [
      'It informs the browser that the document is written in modern HTML5',
      'It acts as a password so hackers cannot open the webpage',
      'It tells the computer to turn on the printer',
      'It automatically downloads games to the browser'
    ],
    correctIndex: 0,
    explanation: '<!DOCTYPE html> is the document type declaration. It tells web browsers to render the page in standard modern HTML5 mode.'
  },
  {
    id: 302,
    curriculumTopic: 'Understanding HTML document structure',
    text: 'In standard HTML, what is the key difference between the <head> and the <body> sections?',
    options: [
      '<head> contains metadata and page title; <body> contains visible content shown to users',
      '<head> is only for images; <body> is only for headings',
      '<head> is visible to users; <body> is hidden information',
      'Both <head> and <body> show the exact same information on screen'
    ],
    correctIndex: 0,
    explanation: 'The <head> section stores information about the page (like title and character set), while the <body> contains everything users can see.'
  },
  {
    id: 303,
    curriculumTopic: 'How do we add an image to a webpage?',
    text: 'Imagine you want to create a website about Nigerian food. Which HTML tag and attribute would you use to add a picture of Jollof Rice?',
    scenario: 'You have a photo saved as "jollof.jpg" and want to display it with friendly descriptive text.',
    codeSnippet: '<img src="jollof.jpg" alt="Plate of delicious Nigerian Jollof Rice">',
    options: [
      '<img src="jollof.jpg" alt="Plate of delicious Nigerian Jollof Rice">',
      '<image file="jollof.jpg" description="Nigerian Jollof Rice">',
      '<picture name="jollof.jpg" link="show">',
      '<photo href="jollof.jpg" text="Plate of Jollof">'
    ],
    correctIndex: 0,
    explanation: 'The standard HTML syntax uses <img src="image_name.jpg" alt="Description">. The src attribute gives the file path, and alt describes it.'
  },
  {
    id: 304,
    curriculumTopic: 'What is the purpose of the ALT attribute?',
    text: 'Why is the "alt" attribute in the <img> tag so important for websites?',
    codeSnippet: '<img src="food.jpg" alt="Nigerian food">',
    options: [
      'It provides alternate text if the picture fails to load and helps screen readers for visually impaired people',
      'It changes the height and width of the picture automatically',
      'It changes the color of the photo to black and white',
      'It animates the picture across the screen'
    ],
    correctIndex: 0,
    explanation: 'alt stands for "alternative text". It ensures accessibility for screen readers and displays descriptive text if an image link is broken.'
  },
  {
    id: 305,
    curriculumTopic: 'How can we identify simple HTML coding mistakes?',
    text: 'A student wrote the following code snippet. Can you spot the error in this HTML?',
    codeSnippet: '<h1>Welcome to Young App Builders<p>',
    options: [
      'The heading was opened with <h1> but incorrectly closed with <p> instead of </h1>',
      'Headings cannot have text inside them',
      'The word "Welcome" is not allowed in HTML',
      'There is no error; this is valid HTML'
    ],
    correctIndex: 0,
    explanation: 'Tags must match! If an element opens with <h1>, it must be closed with </h1>, not <p>.'
  },
  {
    id: 306,
    curriculumTopic: 'How can we identify simple HTML coding mistakes?',
    text: 'Which of the following code snippets has a syntax error?',
    options: [
      '<a href="https://example.com"Click Here</a>  (missing closing angle bracket on opening tag)',
      '<p>Learn to code websites with HTML.</p>',
      '<img src="champion.png" alt="Champion Trophy">',
      '<h2>Introduction to Web Development</h2>'
    ],
    correctIndex: 0,
    explanation: 'Option 1 is missing the closing angle bracket > after the href attribute! It should be <a href="https://example.com">Click Here</a>.'
  },
  {
    id: 307,
    curriculumTopic: 'What are HTML attributes?',
    text: 'What are HTML attributes, and where are they always placed?',
    options: [
      'They provide additional information about elements and are placed inside the opening tag',
      'They are secret codes placed at the end of the computer keyboard',
      'They are comments placed only in the closing tag',
      'They are sound effects placed in the stylesheet'
    ],
    correctIndex: 0,
    explanation: 'Attributes (like href, src, alt, class) give extra instructions or properties to elements, and are always written inside the opening tag!'
  },
  {
    id: 308,
    curriculumTopic: 'How do we create a hyperlink?',
    text: 'Which HTML snippet properly creates a hyperlink to Page Solutions Ltd with clickable text?',
    codeSnippet: '<a href="https://pagesolutions.ng">Visit Page Solutions Ltd</a>',
    options: [
      '<a href="https://pagesolutions.ng">Visit Page Solutions Ltd</a>',
      '<link to="https://pagesolutions.ng">Visit Page Solutions Ltd</link>',
      '<href url="https://pagesolutions.ng">Visit Page Solutions Ltd</href>',
      '<a>https://pagesolutions.ng<href>Visit Page Solutions Ltd</href></a>'
    ],
    correctIndex: 0,
    explanation: 'Hyperlinks use the anchor tag <a> with the href attribute containing the target URL, followed by clickable anchor text and </a>.'
  },
  {
    id: 309,
    curriculumTopic: 'How can we save an HTML file?',
    text: 'When creating your first website in a text editor (like Notepad or VS Code), how should you save the file so browsers recognize it?',
    options: [
      'Save as "index.html" with UTF-8 encoding and All Files type',
      'Save as "index.docx" as a Microsoft Word document',
      'Save as "index.mp3" as an audio sound file',
      'Save as "index.pdf" as a read-only document'
    ],
    correctIndex: 0,
    explanation: 'Webpages must be saved as plain text with the .html extension (conventionally "index.html" for the homepage) so web browsers can render them.'
  },
  {
    id: 310,
    curriculumTopic: 'How can we view an HTML webpage in a browser?',
    text: 'Once you save your "index.html" file on your computer, how do you view it?',
    options: [
      'Double-click the file or right-click and choose "Open with" your web browser',
      'Restart the computer into recovery mode',
      'Upload it to a calculator',
      'Print it on paper and look at it through sunglasses'
    ],
    correctIndex: 0,
    explanation: 'You simply double-click the .html file or drag it into any web browser (Chrome, Edge, Firefox, Safari) to preview your live webpage!'
  }
];

export const CURRICULUM_TOPICS = [
  { id: 1, title: 'What is a Website?', summary: 'A collection of connected web pages accessible via the Internet under a common domain.' },
  { id: 2, title: 'What is a Webpage?', summary: 'A single digital document on the web that can contain text, photos, videos, and links.' },
  { id: 3, title: 'What is HTML?', summary: 'HyperText Markup Language, the fundamental code used to structure all web content.' },
  { id: 4, title: 'What HTML Stands For', summary: 'HyperText (clickable text links) Markup (tags that label content) Language (coding rules).' },
  { id: 5, title: 'What is a Web Browser?', summary: 'Software (e.g. Chrome, Safari, Firefox) that reads HTML code and turns it into visual pages.' },
  { id: 6, title: 'The Purpose of HTML', summary: 'Provides the backbone, hierarchy, and structural foundation for websites.' },
  { id: 7, title: 'What are HTML Tags?', summary: 'Keywords wrapped in angle brackets (<tag>) telling the browser how to display content.' },
  { id: 8, title: 'What are HTML Elements?', summary: 'The complete package: opening tag + content + closing tag (e.g. <p>Hello</p>).' },
  { id: 9, title: 'Opening Tags', summary: 'Marks the start of an HTML element, such as <h1> or <p>.' },
  { id: 10, title: 'Closing Tags', summary: 'Marks the end of an element, including a forward slash before the name, such as </h1>.' },
  { id: 11, title: 'Document Declaration (<!DOCTYPE html>)', summary: 'Tells the browser to parse the page using the modern HTML5 standard.' },
  { id: 12, title: 'The <html> Root Tag', summary: 'Wraps all content on the entire webpage; the root container of the document.' },
  { id: 13, title: 'The <body> Tag', summary: 'Contains all visible elements displayed in the browser viewport.' },
  { id: 14, title: 'HTML Headings', summary: 'Six levels of structural headings from <h1> down to <h6>.' },
  { id: 15, title: 'Difference Between H1 and H6', summary: '<h1> represents the main title (largest); <h6> represents the smallest sub-heading.' },
  { id: 16, title: 'The Paragraph Tag (<p>)', summary: 'Used to display blocks of readable prose and sentences.' },
  { id: 17, title: 'Creating Hyperlinks (<a>)', summary: 'The anchor tag links pages together across the World Wide Web.' },
  { id: 18, title: 'The HREF Attribute', summary: 'Hypertext Reference specifies the target web address (URL) for a link.' },
  { id: 19, title: 'Adding Images (<img>)', summary: 'An empty/self-closing element that embeds photos, illustrations, and logos.' },
  { id: 20, title: 'The SRC Attribute', summary: 'Specifies the source path or URL of the image file to display.' },
  { id: 21, title: 'The ALT Attribute', summary: 'Describes images for accessibility and when an image fails to load.' },
  { id: 22, title: 'HTML Attributes', summary: 'Key-value pairs placed inside opening tags to add extra settings and instructions.' },
  { id: 23, title: 'Saving an HTML File', summary: 'Saving code with the .html extension (e.g. index.html) with UTF-8 encoding.' },
  { id: 24, title: 'Viewing HTML in a Browser', summary: 'Opening local .html files with any modern web browser to test and preview.' },
  { id: 25, title: 'Spotting HTML Coding Mistakes', summary: 'Checking for matching closing tags, correct spelling, and closed quotes in attributes.' }
];

export const QUIZ2_LEVEL_1_QUESTIONS: Question[] = [
  {
    id: 2101,
    curriculumTopic: 'Step 1: <!DOCTYPE html>',
    questionType: 'code-fill',
    text: 'Every modern webpage starts with a special welcome line at the very top. Tap the right code block to complete Line 1!',
    scenario: 'Think of Line 1 as telling the browser: "Get ready, this is an HTML5 webpage!"',
    codeFillBefore: '',
    codeFillAfter: '\n<html>\n<body>\n\n<h1>My First Heading</h1>\n<p>My first paragraph.</p>\n\n</body>\n</html>',
    options: [
      '<!DOCTYPE html>',
      '<start website>',
      '<hello browser>'
    ],
    correctIndex: 0,
    explanation: 'Spot on! <!DOCTYPE html> always goes on the very first line so the browser knows you are writing modern HTML5 code.'
  },
  {
    id: 2102,
    curriculumTopic: 'Step 2: Root <html> Tag',
    questionType: 'code-fill',
    text: 'Right after <!DOCTYPE html>, which tag opens the big box that holds your whole webpage?',
    codeFillBefore: '<!DOCTYPE html>\n',
    codeFillAfter: '\n<body>\n\n<h1>My First Heading</h1>\n<p>My first paragraph.</p>\n\n</body>\n</html>',
    options: [
      '<html>',
      '<box>',
      '<page>'
    ],
    correctIndex: 0,
    explanation: 'Yes! <html> opens the root container of the webpage, and </html> closes it at the very end.'
  },
  {
    id: 2103,
    curriculumTopic: 'Step 3: The <body> Tag',
    questionType: 'code-fill',
    text: 'Everything kids can see on the screen—headings and paragraphs—goes inside which tag?',
    codeFillBefore: '<!DOCTYPE html>\n<html>\n',
    codeFillAfter: '\n\n<h1>My First Heading</h1>\n<p>My first paragraph.</p>\n\n</body>\n</html>',
    options: [
      '<body>',
      '<screen>',
      '<eyes>'
    ],
    correctIndex: 0,
    explanation: 'Awesome! Everything visible on the webpage lives between <body> and </body>.'
  },
  {
    id: 2104,
    curriculumTopic: 'Step 4: Write Your First Heading!',
    questionType: 'code-write',
    text: 'Your turn to code! Type an <h1> heading that says: My First Heading',
    scenario: 'Use the tap buttons below or your keyboard to write the heading and watch the Live Browser Preview update!',
    codeWrite: {
      requiredTokens: ['<h1>', 'my first heading', '</h1>'],
      orderedTokens: ['<h1>', 'my first heading', '</h1>'],
      hint: 'Wrap the words inside <h1> and </h1> like this: <h1>My First Heading</h1>',
      starterCode: '',
      expectedCode: '<h1>My First Heading</h1>',
      helperTags: ['<h1>', 'My First Heading', '</h1>']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Look at that big bold title in the preview! <h1> starts the main heading and </h1> closes it.'
  },
  {
    id: 2105,
    curriculumTopic: 'Step 5: Write Your First Paragraph!',
    questionType: 'code-write',
    text: 'Now let us write a sentence! Type a <p> paragraph that says: My first paragraph.',
    scenario: 'Remember: opening tag <p>, your words in the middle, and closing tag </p> with a slash!',
    codeWrite: {
      requiredTokens: ['<p>', 'my first paragraph', '</p>'],
      orderedTokens: ['<p>', 'my first paragraph', '</p>'],
      hint: 'Write <p>My first paragraph.</p> — check that you used a slash / in </p>!',
      starterCode: '',
      expectedCode: '<p>My first paragraph.</p>',
      helperTags: ['<p>', 'My first paragraph.', '</p>']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Brilliant! The <p>...</p> tag displays clean paragraph text right below your heading.'
  },
  {
    id: 2106,
    curriculumTopic: 'Step 6: Closing the Body',
    questionType: 'code-fill',
    text: 'We finished our heading and paragraph! Which closing tag finishes the visible body section?',
    codeFillBefore: '<!DOCTYPE html>\n<html>\n<body>\n\n<h1>My First Heading</h1>\n<p>My first paragraph.</p>\n\n',
    codeFillAfter: '\n</html>',
    options: [
      '</body>',
      '<body>',
      '</end>'
    ],
    correctIndex: 0,
    explanation: 'Great job! Closing tags always have a forward slash /, so </body> closes the <body> section.'
  },
  {
    id: 2107,
    curriculumTopic: 'Step 7: Spot the Missing Tag',
    questionType: 'multiple-choice',
    text: 'Oops! A little coder forgot something at the very end of this HTML page. What is missing?',
    codeSnippet: '<!DOCTYPE html>\n<html>\n<body>\n\n<h1>My First Heading</h1>\n<p>My first paragraph.</p>\n\n</body>',
    options: [
      'The closing </html> tag at the bottom',
      'Another <!DOCTYPE html> at the bottom',
      'A full stop after </body>'
    ],
    correctIndex: 0,
    explanation: 'Every <html> opening tag needs a matching </html> closing tag at the very end of the file!'
  },
  {
    id: 2108,
    curriculumTopic: 'Mastery Challenge: Full First Webpage!',
    questionType: 'code-write',
    text: 'Final Mastery Test! Complete the missing heading and paragraph inside this real HTML webpage!',
    scenario: 'Add <h1>My First Heading</h1> and <p>My first paragraph.</p> between <body> and </body>!',
    codeWrite: {
      requiredTokens: ['<!doctype html>', '<html>', '<body>', '<h1>', '</h1>', '<p>', '</p>', '</body>', '</html>'],
      orderedTokens: ['<!doctype html>', '<html>', '<body>', '<h1>', '</h1>', '<p>', '</p>', '</body>', '</html>'],
      hint: 'Inside <body> and </body>, write:\n<h1>My First Heading</h1>\n<p>My first paragraph.</p>',
      starterCode: '<!DOCTYPE html>\n<html>\n<body>\n\n\n\n</body>\n</html>',
      expectedCode: '<!DOCTYPE html>\n<html>\n<body>\n\n<h1>My First Heading</h1>\n<p>My first paragraph.</p>\n\n</body>\n</html>',
      helperTags: ['<h1>', 'My First Heading', '</h1>', '<p>', 'My first paragraph.', '</p>']
    },
    options: [],
    correctIndex: 0,
    explanation: 'You just built a complete, valid HTML5 webpage from start to finish! You are a Little Coder champion!'
  }
];

export const QUIZ2_LEVEL_2_QUESTIONS: Question[] = [
  {
    id: 2201,
    curriculumTopic: 'Document Declaration',
    questionType: 'code-fill',
    text: 'Complete Line 1 of this webpage so the browser renders it in modern HTML5 mode:',
    codeFillBefore: '',
    codeFillAfter: '\n<html>\n<body>\n\n<h1>My First Heading</h1>\n<p>My first paragraph.</p>\n\n</body>\n</html>',
    options: [
      '<!DOCTYPE html>',
      '<DOCTYPE=html5>',
      '<html version="5">',
      '<!START html>'
    ],
    correctIndex: 0,
    explanation: '<!DOCTYPE html> must be placed at the very top of every HTML5 document before the <html> tag.'
  },
  {
    id: 2202,
    curriculumTopic: 'Opening & Closing <html>',
    questionType: 'multiple-choice',
    text: 'Look at this starter webpage. What is the role of <html> and </html>?',
    codeSnippet: '<!DOCTYPE html>\n<html>\n<body>\n\n<h1>My First Heading</h1>\n<p>My first paragraph.</p>\n\n</body>\n</html>',
    options: [
      'They act as the root container wrapping the entire HTML page',
      'They make the text turn bright blue',
      'They only hold the website images',
      'They save the file onto a USB drive'
    ],
    correctIndex: 0,
    explanation: '<html> is the root element of an HTML document—everything on the page (except <!DOCTYPE html>) lives inside it.'
  },
  {
    id: 2203,
    curriculumTopic: 'Body Container Placement',
    questionType: 'code-fill',
    text: 'Fill in the missing opening tag that holds all visible headings and paragraphs:',
    codeFillBefore: '<!DOCTYPE html>\n<html>\n',
    codeFillAfter: '\n\n<h1>My First Heading</h1>\n<p>My first paragraph.</p>\n\n</body>\n</html>',
    options: [
      '<body>',
      '<content>',
      '<visible>',
      '<mainpage>'
    ],
    correctIndex: 0,
    explanation: 'The <body> tag encloses all visible elements—headings, paragraphs, images, and links—that appear in the browser window.'
  },
  {
    id: 2204,
    curriculumTopic: 'Writing Your First Heading',
    questionType: 'code-write',
    text: 'Write the HTML code for the main heading: <h1>My First Heading</h1>',
    scenario: 'Practice writing the exact opening tag, text, and closing tag.',
    codeWrite: {
      requiredTokens: ['<h1>', 'my first heading', '</h1>'],
      orderedTokens: ['<h1>', 'my first heading', '</h1>'],
      hint: 'Type <h1>My First Heading</h1> — make sure there are no typos in the angle brackets or closing slash.',
      starterCode: '',
      expectedCode: '<h1>My First Heading</h1>',
      helperTags: ['<h1>', 'My First Heading', '</h1>']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Perfect! <h1>My First Heading</h1> creates a level-1 heading, the largest and most important heading on the page.'
  },
  {
    id: 2205,
    curriculumTopic: 'Writing Your First Paragraph',
    questionType: 'code-write',
    text: 'Now write the paragraph element: <p>My first paragraph.</p>',
    codeWrite: {
      requiredTokens: ['<p>', 'my first paragraph', '</p>'],
      orderedTokens: ['<p>', 'my first paragraph', '</p>'],
      hint: 'Use <p> to open the paragraph and </p> to close it: <p>My first paragraph.</p>',
      starterCode: '',
      expectedCode: '<p>My first paragraph.</p>',
      helperTags: ['<p>', 'My first paragraph.', '</p>']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Clean code! Browsers automatically add a little space before and after each <p> element so paragraphs are easy to read.'
  },
  {
    id: 2206,
    curriculumTopic: 'Closing Order (Nesting)',
    questionType: 'multiple-choice',
    text: 'Since <body> was opened INSIDE <html>, in what order must they be closed at the bottom?',
    codeSnippet: '<!DOCTYPE html>\n<html>\n<body>\n  <h1>My First Heading</h1>\n  <p>My first paragraph.</p>\n???',
    options: [
      'Close </body> first, then close </html> last',
      'Close </html> first, then close </body> last',
      'Only close </html> and skip </body>',
      'Order does not matter in HTML'
    ],
    correctIndex: 0,
    explanation: 'HTML tags close in reverse order of opening ("last opened, first closed"): <body> was opened inside <html>, so </body> closes before </html>!'
  },
  {
    id: 2207,
    curriculumTopic: 'Spotting Coding Bugs',
    questionType: 'multiple-choice',
    text: 'Find the bug in this student\'s first HTML page:',
    codeSnippet: '<!DOCTYPE html>\n<html>\n<body>\n\n<h1>My First Heading<h1>\n<p>My first paragraph.</p>\n\n</body>\n</html>',
    options: [
      'The heading ends with <h1> instead of the closing tag </h1>',
      'The paragraph should come before <!DOCTYPE html>',
      '<body> needs a forward slash at the top',
      'There are no bugs in this code'
    ],
    correctIndex: 0,
    explanation: 'Sharp eyes! Line 5 has <h1> at the end instead of </h1>. Missing that forward slash / is one of the most common beginner bugs!'
  },
  {
    id: 2208,
    curriculumTopic: 'Practice Building Heading + Paragraph',
    questionType: 'code-write',
    text: 'Write BOTH a <h1> heading and a <p> paragraph inside the <body> below!',
    scenario: 'Put <h1>My First Heading</h1> on one line and <p>My first paragraph.</p> right beneath it.',
    codeWrite: {
      requiredTokens: ['<body>', '<h1>', '</h1>', '<p>', '</p>', '</body>'],
      orderedTokens: ['<body>', '<h1>', '</h1>', '<p>', '</p>', '</body>'],
      hint: 'Between <body> and </body>, type:\n<h1>My First Heading</h1>\n<p>My first paragraph.</p>',
      starterCode: '<body>\n\n</body>',
      expectedCode: '<body>\n<h1>My First Heading</h1>\n<p>My first paragraph.</p>\n</body>',
      helperTags: ['<h1>', 'My First Heading', '</h1>', '<p>', 'My first paragraph.', '</p>']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Excellent structure! Both elements are cleanly nested inside <body>...</body>.'
  },
  {
    id: 2209,
    curriculumTopic: 'Fixing Broken Boilerplate',
    questionType: 'code-write',
    text: 'Fix this broken HTML code! The closing tags at the bottom are missing.',
    scenario: 'Add the missing </body> and </html> closing tags in the right order at the bottom.',
    codeWrite: {
      requiredTokens: ['<!doctype html>', '<html>', '<body>', '<h1>', '</h1>', '<p>', '</p>', '</body>', '</html>'],
      orderedTokens: ['<!doctype html>', '<html>', '<body>', '<h1>', '</h1>', '<p>', '</p>', '</body>', '</html>'],
      hint: 'Add </body> on a new line at the bottom, followed by </html> on the very last line.',
      starterCode: '<!DOCTYPE html>\n<html>\n<body>\n\n<h1>My First Heading</h1>\n<p>My first paragraph.</p>\n\n',
      expectedCode: '<!DOCTYPE html>\n<html>\n<body>\n\n<h1>My First Heading</h1>\n<p>My first paragraph.</p>\n\n</body>\n</html>',
      helperTags: ['</body>', '</html>']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Debugged like a pro! Closing </body> before </html> keeps the HTML tree completely valid.'
  },
  {
    id: 2210,
    curriculumTopic: 'Mastery Challenge: Write From Scratch!',
    questionType: 'code-write',
    text: 'Mastery Finale! Write the complete 7-tag HTML page from scratch!',
    scenario: 'Include <!DOCTYPE html>, <html>, <body>, <h1>My First Heading</h1>, <p>My first paragraph.</p>, </body>, and </html>.',
    codeWrite: {
      requiredTokens: ['<!doctype html>', '<html>', '<body>', '<h1>', '</h1>', '<p>', '</p>', '</body>', '</html>'],
      orderedTokens: ['<!doctype html>', '<html>', '<body>', '<h1>', '</h1>', '<p>', '</p>', '</body>', '</html>'],
      hint: 'Start with <!DOCTYPE html>, then <html>, <body>, your <h1> and <p> elements, then close </body> and </html>!',
      starterCode: '',
      expectedCode: '<!DOCTYPE html>\n<html>\n<body>\n\n<h1>My First Heading</h1>\n<p>My first paragraph.</p>\n\n</body>\n</html>',
      helperTags: ['<!DOCTYPE html>', '<html>', '<body>', '<h1>', 'My First Heading', '</h1>', '<p>', 'My first paragraph.', '</p>', '</body>', '</html>']
    },
    options: [],
    correctIndex: 0,
    explanation: '100% Mastery unlocked! You wrote an entire HTML5 webpage from memory!'
  }
];

export const QUIZ2_LEVEL_3_QUESTIONS: Question[] = [
  {
    id: 2301,
    curriculumTopic: 'HTML5 Document Type Declaration',
    questionType: 'multiple-choice',
    text: 'In your first HTML file, why is <!DOCTYPE html> written without a closing </!DOCTYPE> tag?',
    codeSnippet: '<!DOCTYPE html>\n<html>\n<body>\n  <h1>My First Heading</h1>\n  <p>My first paragraph.</p>\n</body>\n</html>',
    options: [
      'Because it is a document declaration instruction for the browser, not an HTML element',
      'Because browsers automatically close it after <body>',
      'Because closing it causes a JavaScript crash',
      'Because only paragraphs need closing tags in HTML5'
    ],
    correctIndex: 0,
    explanation: '<!DOCTYPE html> is a declaration (metadata instruction) telling the browser to use HTML5 standards-compliant rendering mode—it is not an element and has no closing tag.'
  },
  {
    id: 2302,
    curriculumTopic: 'Document Root & Body Assembly',
    questionType: 'code-fill',
    text: 'Complete the missing opening tag that wraps the visible document body:',
    codeFillBefore: '<!DOCTYPE html>\n<html>\n',
    codeFillAfter: '\n\n<h1>My First Heading</h1>\n<p>My first paragraph.</p>\n\n</body>\n</html>',
    options: [
      '<body>',
      '<head>',
      '<section>',
      '<document>'
    ],
    correctIndex: 0,
    explanation: 'Visible elements such as <h1> and <p> belong inside <body>...</body>, whereas <head> holds non-visible page metadata.'
  },
  {
    id: 2303,
    curriculumTopic: 'Spotting Structural Nesting Errors',
    questionType: 'multiple-choice',
    text: 'Review this snippet carefully. Which structural mistake did the developer make?',
    codeSnippet: '<!DOCTYPE html>\n<html>\n<body>\n\n<h1>My First Heading</h1>\n<p>My first paragraph.</p>\n\n</html>\n</body>',
    options: [
      'The closing tags </html> and </body> are swapped—</body> must close before </html>',
      '<h1> must always be placed outside <body>',
      '<!DOCTYPE html> should be placed inside <body>',
      'Paragraph tags cannot follow heading tags'
    ],
    correctIndex: 0,
    explanation: 'Tags must nest properly without overlapping (LIFO: Last In, First Out). Since <body> opens inside <html>, </body> must close before </html>.'
  },
  {
    id: 2304,
    curriculumTopic: 'Writing Valid Heading Markup',
    questionType: 'code-write',
    text: 'Write a valid <h1> heading element with the text "My First Heading".',
    codeWrite: {
      requiredTokens: ['<h1>', 'my first heading', '</h1>'],
      orderedTokens: ['<h1>', 'my first heading', '</h1>'],
      hint: 'Write: <h1>My First Heading</h1>',
      starterCode: '',
      expectedCode: '<h1>My First Heading</h1>',
      helperTags: ['<h1>', 'My First Heading', '</h1>']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Clean syntax! Remember that <h1> should generally be used for the primary headline of a webpage for accessibility and SEO.'
  },
  {
    id: 2305,
    curriculumTopic: 'Writing Valid Paragraph Markup',
    questionType: 'code-write',
    text: 'Write a valid <p> element containing the text "My first paragraph.".',
    codeWrite: {
      requiredTokens: ['<p>', 'my first paragraph', '</p>'],
      orderedTokens: ['<p>', 'my first paragraph', '</p>'],
      hint: 'Write: <p>My first paragraph.</p>',
      starterCode: '',
      expectedCode: '<p>My first paragraph.</p>',
      helperTags: ['<p>', 'My first paragraph.', '</p>']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Well done! <p> is a block-level element used to structure standard text paragraphs.'
  },
  {
    id: 2306,
    curriculumTopic: 'Debugging Unclosed Elements',
    questionType: 'code-write',
    text: 'Debug and fix ALL syntax mistakes in the starter code below!',
    scenario: 'The snippet has a broken heading closing tag and a missing </html> closing tag.',
    codeWrite: {
      requiredTokens: ['<!doctype html>', '<html>', '<body>', '<h1>', '</h1>', '<p>', '</p>', '</body>', '</html>'],
      orderedTokens: ['<!doctype html>', '<html>', '<body>', '<h1>', '</h1>', '<p>', '</p>', '</body>', '</html>'],
      hint: 'Change the second <h1> to </h1> and add </html> at the very end.',
      starterCode: '<!DOCTYPE html>\n<html>\n<body>\n\n<h1>My First Heading<h1>\n<p>My first paragraph.</p>\n\n</body>',
      expectedCode: '<!DOCTYPE html>\n<html>\n<body>\n\n<h1>My First Heading</h1>\n<p>My first paragraph.</p>\n\n</body>\n</html>',
      helperTags: ['</h1>', '</html>']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Great debugging! Fixing unclosed <h1> and missing </html> keeps the DOM tree clean and predictable.'
  },
  {
    id: 2307,
    curriculumTopic: 'Content Outside Body Rule',
    questionType: 'multiple-choice',
    text: 'What happens if a student accidentally places <p>My first paragraph.</p> BEFORE the <body> tag, instead of inside it?',
    codeSnippet: '<!DOCTYPE html>\n<html>\n<p>My first paragraph.</p>\n<body>\n  <h1>My First Heading</h1>\n</body>\n</html>',
    options: [
      'It is invalid HTML structure—all visible content belongs inside <body>...</body>',
      'The browser refuses to open the file completely',
      'The text becomes invisible unless bolded',
      'It automatically creates a second webpage'
    ],
    correctIndex: 0,
    explanation: 'Even though browsers try to auto-repair mistakes, placing visible tags outside <body> is invalid HTML structure and can break layouts and scripts.'
  },
  {
    id: 2308,
    curriculumTopic: 'Rebuilding Document Skeleton',
    questionType: 'code-write',
    text: 'Wrap the heading and paragraph below inside a complete HTML5 skeleton (<!DOCTYPE html>, <html>, <body>, </body>, </html>).',
    codeWrite: {
      requiredTokens: ['<!doctype html>', '<html>', '<body>', '<h1>', '</h1>', '<p>', '</p>', '</body>', '</html>'],
      orderedTokens: ['<!doctype html>', '<html>', '<body>', '<h1>', '</h1>', '<p>', '</p>', '</body>', '</html>'],
      hint: 'Place <!DOCTYPE html>, <html>, and <body> above the heading, and close with </body> and </html> below the paragraph.',
      starterCode: '<h1>My First Heading</h1>\n<p>My first paragraph.</p>',
      expectedCode: '<!DOCTYPE html>\n<html>\n<body>\n\n<h1>My First Heading</h1>\n<p>My first paragraph.</p>\n\n</body>\n</html>',
      helperTags: ['<!DOCTYPE html>', '<html>', '<body>', '</body>', '</html>']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Clean architecture! Wrapping content properly inside <!DOCTYPE html>, <html>, and <body> is a foundational web dev habit.'
  },
  {
    id: 2309,
    curriculumTopic: 'Custom Nigerian Coder Page',
    questionType: 'code-write',
    text: 'Build a valid HTML5 page with an <h1> title about coding in Nigeria and a <p> paragraph introducing yourself!',
    scenario: 'Use any text you want inside <h1>...</h1> and <p>...</p>, wrapped inside <!DOCTYPE html>, <html>, and <body>.',
    codeWrite: {
      requiredTokens: ['<!doctype html>', '<html>', '<body>', '<h1>', '</h1>', '<p>', '</p>', '</body>', '</html>'],
      orderedTokens: ['<!doctype html>', '<html>', '<body>', '<h1>', '</h1>', '<p>', '</p>', '</body>', '</html>'],
      hint: 'Example:\n<!DOCTYPE html>\n<html>\n<body>\n<h1>Hello from Nigeria!</h1>\n<p>I am building my first webpage.</p>\n</body>\n</html>',
      starterCode: '<!DOCTYPE html>\n<html>\n<body>\n\n<!-- Write your heading and paragraph here -->\n\n</body>\n</html>',
      expectedCode: '<!DOCTYPE html>\n<html>\n<body>\n\n<h1>Young App Builders Nigeria</h1>\n<p>I am mastering HTML5!</p>\n\n</body>\n</html>',
      helperTags: ['<h1>', '</h1>', '<p>', '</p>']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Fantastic creativity and clean HTML5 structure!'
  },
  {
    id: 2310,
    curriculumTopic: 'Mastery Challenge: Blank Canvas HTML5',
    questionType: 'code-write',
    text: 'Ultimate Mastery Test! Write the complete starter HTML document from a totally blank editor!',
    scenario: 'Include <!DOCTYPE html>, <html>, <body>, <h1>My First Heading</h1>, <p>My first paragraph.</p>, </body>, and </html>.',
    codeWrite: {
      requiredTokens: ['<!doctype html>', '<html>', '<body>', '<h1>', '</h1>', '<p>', '</p>', '</body>', '</html>'],
      orderedTokens: ['<!doctype html>', '<html>', '<body>', '<h1>', '</h1>', '<p>', '</p>', '</body>', '</html>'],
      hint: 'Line 1: <!DOCTYPE html>\nLine 2: <html>\nLine 3: <body>\nLine 4: <h1>My First Heading</h1>\nLine 5: <p>My first paragraph.</p>\nLine 6: </body>\nLine 7: </html>',
      starterCode: '',
      expectedCode: '<!DOCTYPE html>\n<html>\n<body>\n\n<h1>My First Heading</h1>\n<p>My first paragraph.</p>\n\n</body>\n</html>',
      helperTags: ['<!DOCTYPE html>', '<html>', '<body>', '<h1>', 'My First Heading', '</h1>', '<p>', 'My first paragraph.', '</p>', '</body>', '</html>']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Mastery Achieved! You can confidently write a complete HTML5 page from scratch!'
  }
];

/* ============================================================================
   QUIZ 3: HTML IMAGES (<img>, src, alt, width, height)
   ============================================================================ */

export const QUIZ3_LEVEL_1_QUESTIONS: Question[] = [
  {
    id: 3101,
    curriculumTopic: 'The <img> Tag',
    questionType: 'multiple-choice',
    text: 'Which HTML tag is used to put an image (picture) on a webpage?',
    codeSnippet: '<img src="w3schools.jpg" alt="W3Schools.com" width="104" height="142">',
    options: [
      '<img>',
      '<picture-book>',
      '<photo-box>'
    ],
    correctIndex: 0,
    explanation: 'HTML images are defined with the <img> tag! "img" is short for image.'
  },
  {
    id: 3102,
    curriculumTopic: 'The src Attribute',
    questionType: 'multiple-choice',
    text: 'Look at this image code. What does src="w3schools.jpg" tell the web browser?',
    codeSnippet: '<img src="w3schools.jpg" alt="W3Schools.com" width="104" height="142">',
    options: [
      'Which image source file to show on the page',
      'What music to play in the background',
      'How fast the computer should turn off'
    ],
    correctIndex: 0,
    explanation: '"src" stands for source. It tells the browser the file name or web address of the picture to display!'
  },
  {
    id: 3103,
    curriculumTopic: 'Starting an Image Tag',
    questionType: 'code-fill',
    text: 'Pick the missing opening tag to complete this HTML image:',
    codeFillBefore: '',
    codeFillAfter: ' src="w3schools.jpg" alt="W3Schools.com" width="104" height="142">',
    options: [
      '<img',
      '<h1',
      '<body'
    ],
    correctIndex: 0,
    explanation: 'Every HTML image starts with <img followed by attributes like src, alt, width, and height!'
  },
  {
    id: 3104,
    curriculumTopic: 'Alternative Text (alt)',
    questionType: 'multiple-choice',
    text: 'Why do we include alt="W3Schools.com" inside our <img> tag?',
    codeSnippet: '<img src="w3schools.jpg" alt="W3Schools.com">',
    options: [
      'It shows helpful words if the picture cannot load or for screen readers',
      'It changes the picture into a video game',
      'It deletes the picture after 5 seconds'
    ],
    correctIndex: 0,
    explanation: '"alt" stands for alternative text. It describes the picture if the image fails to load and helps blind or low-vision users hear what the picture shows!'
  },
  {
    id: 3105,
    curriculumTopic: 'Image Width Attribute',
    questionType: 'code-fill',
    text: 'Which attribute controls how WIDE the picture is (104 pixels)?',
    codeFillBefore: '<img src="w3schools.jpg" alt="W3Schools.com" ',
    codeFillAfter: '="104" height="142">',
    options: [
      'width',
      'tall',
      'color'
    ],
    correctIndex: 0,
    explanation: 'The width attribute sets how wide an image appears on the webpage!'
  },
  {
    id: 3106,
    curriculumTopic: 'Image Height Attribute',
    questionType: 'code-fill',
    text: 'Which attribute sets how TALL the picture is (142 pixels)?',
    codeFillBefore: '<img src="w3schools.jpg" alt="W3Schools.com" width="104" ',
    codeFillAfter: '="142">',
    options: [
      'height',
      'weight',
      'speed'
    ],
    correctIndex: 0,
    explanation: 'The height attribute sets how tall the image appears—here it is 142 pixels tall!'
  },
  {
    id: 3107,
    curriculumTopic: 'Writing Your First Image Tag',
    questionType: 'code-write',
    text: 'Write an <img> tag that shows w3schools.jpg with alt="W3Schools.com"!',
    scenario: 'Tap the helper blocks below or type: <img src="w3schools.jpg" alt="W3Schools.com">',
    codeWrite: {
      requiredTokens: ['<img', 'src="w3schools.jpg"', 'alt="w3schools.com"', '>'],
      orderedTokens: ['<img', '>'],
      forbiddenTokens: ['</img>'],
      hint: 'Type or tap:\n<img src="w3schools.jpg" alt="W3Schools.com">',
      starterCode: '',
      expectedCode: '<img src="w3schools.jpg" alt="W3Schools.com">',
      helperTags: ['<img', 'src="w3schools.jpg"', 'alt="W3Schools.com"', '>']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Awesome! You just created your first working HTML <img> tag with both src and alt attributes!'
  },
  {
    id: 3108,
    curriculumTopic: 'Mastery Challenge: Full Image Attributes',
    questionType: 'code-write',
    text: 'Mastery Finale! Write the complete <img> tag with src, alt, width="104", and height="142"!',
    scenario: 'Goal: <img src="w3schools.jpg" alt="W3Schools.com" width="104" height="142">',
    codeWrite: {
      requiredTokens: ['<img', 'src="w3schools.jpg"', 'alt="w3schools.com"', 'width="104"', 'height="142"', '>'],
      orderedTokens: ['<img', '>'],
      forbiddenTokens: ['</img>'],
      hint: 'Put all 4 attributes inside <img ... >:\n<img src="w3schools.jpg" alt="W3Schools.com" width="104" height="142">',
      starterCode: '<img src="w3schools.jpg" alt="W3Schools.com">',
      expectedCode: '<img src="w3schools.jpg" alt="W3Schools.com" width="104" height="142">',
      helperTags: ['width="104"', 'height="142"']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Champion work! You added the source file, alternative text, width, and height like a pro!'
  }
];

export const QUIZ3_LEVEL_2_QUESTIONS: Question[] = [
  {
    id: 3201,
    curriculumTopic: 'Self-Closing <img> Tag',
    questionType: 'multiple-choice',
    text: 'Which statement is TRUE about the HTML <img> tag?',
    codeSnippet: '<img src="w3schools.jpg" alt="W3Schools.com" width="104" height="142">',
    options: [
      'It is an empty tag that contains attributes only and does NOT use a </img> closing tag',
      'It must always have a </img> closing tag at the bottom of the page',
      'It can only hold text and never pictures',
      'It goes above <!DOCTYPE html>'
    ],
    correctIndex: 0,
    explanation: '<img> is an empty (void) element—it only holds attributes like src, alt, width, and height, and has no closing </img> tag!'
  },
  {
    id: 3202,
    curriculumTopic: 'Counting Image Attributes',
    questionType: 'multiple-choice',
    text: 'How many HTML attributes are inside this example <img> tag?',
    codeSnippet: '<img src="w3schools.jpg" alt="W3Schools.com" width="104" height="142">',
    options: [
      '4 attributes (src, alt, width, height)',
      '1 attribute (img only)',
      '2 attributes (w3schools.jpg and 104)',
      '6 attributes'
    ],
    correctIndex: 0,
    explanation: 'There are 4 attributes providing extra details about the image: src, alt, width, and height!'
  },
  {
    id: 3203,
    curriculumTopic: 'Source File Attribute (src)',
    questionType: 'code-fill',
    text: 'Complete the missing src attribute to display the file w3schools.jpg:',
    codeFillBefore: '<img ',
    codeFillAfter: ' alt="W3Schools.com" width="104" height="142">',
    options: [
      'src="w3schools.jpg"',
      'file="w3schools.jpg"',
      'href="w3schools.jpg"',
      'image="w3schools.jpg"'
    ],
    correctIndex: 0,
    explanation: 'Images always use src="filename" (source), whereas links (<a>) use href="..."!'
  },
  {
    id: 3204,
    curriculumTopic: 'Alternative Text Fallback',
    questionType: 'multiple-choice',
    text: 'If a student types a wrong file name in src so the picture cannot load, what will the browser show instead?',
    codeSnippet: '<img src="missing_photo.jpg" alt="W3Schools.com" width="104" height="142">',
    options: [
      'The alt text: W3Schools.com',
      'The numbers 104 and 142',
      'Nothing at all—even if alt is written',
      'The entire website shuts down'
    ],
    correctIndex: 0,
    explanation: 'When an image cannot load, the browser displays the alt attribute text ("W3Schools.com") so visitors still know what the image was about!'
  },
  {
    id: 3205,
    curriculumTopic: 'Width & Height Attributes',
    questionType: 'code-fill',
    text: 'Fill in the missing height attribute so the image is 142 pixels tall:',
    codeFillBefore: '<img src="w3schools.jpg" alt="W3Schools.com" width="104" ',
    codeFillAfter: '>',
    options: [
      'height="142"',
      'tall="142"',
      'size="142"',
      'top="142"'
    ],
    correctIndex: 0,
    explanation: 'width="104" and height="142" specify the image width and height attributes!'
  },
  {
    id: 3206,
    curriculumTopic: 'Spotting Image Tag Bugs',
    questionType: 'multiple-choice',
    text: 'Spot the mistake in this student\'s HTML image code for a Nigerian Jollof Rice webpage:',
    codeSnippet: '<img link="jollof.jpg" title="Plate of Jollof Rice" width="200" height="150">',
    options: [
      'It uses link="jollof.jpg" instead of src="jollof.jpg", and lacks an alt attribute',
      'Width and height cannot be numbers',
      'Images are not allowed to show food',
      'It needs </img> at the end'
    ],
    correctIndex: 0,
    explanation: 'Great catch! <img> needs src="..." (not link="...") for the source image file and alt="..." for accessible alternative text.'
  },
  {
    id: 3207,
    curriculumTopic: 'Writing an Image Tag With src & alt',
    questionType: 'code-write',
    text: 'Write an HTML <img> tag with src="w3schools.jpg" and alt="W3Schools.com".',
    codeWrite: {
      requiredTokens: ['<img', 'src="w3schools.jpg"', 'alt="w3schools.com"', '>'],
      orderedTokens: ['<img', '>'],
      forbiddenTokens: ['</img>'],
      hint: 'Write: <img src="w3schools.jpg" alt="W3Schools.com">',
      starterCode: '',
      expectedCode: '<img src="w3schools.jpg" alt="W3Schools.com">',
      helperTags: ['<img', 'src="w3schools.jpg"', 'alt="W3Schools.com"', '>']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Spot on! Always pair src with a meaningful alt attribute.'
  },
  {
    id: 3208,
    curriculumTopic: 'Setting Width & Height in Code',
    questionType: 'code-write',
    text: 'Update the starter image tag below by adding width="104" and height="142"!',
    scenario: 'Keep src="w3schools.jpg" and alt="W3Schools.com" and add width="104" height="142" inside the tag.',
    codeWrite: {
      requiredTokens: ['<img', 'src="w3schools.jpg"', 'alt="w3schools.com"', 'width="104"', 'height="142"', '>'],
      orderedTokens: ['<img', '>'],
      forbiddenTokens: ['</img>'],
      hint: 'Place width="104" height="142" right before the closing > bracket.',
      starterCode: '<img src="w3schools.jpg" alt="W3Schools.com">',
      expectedCode: '<img src="w3schools.jpg" alt="W3Schools.com" width="104" height="142">',
      helperTags: ['width="104"', 'height="142"']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Nice sizing! Watch how the Live Preview frame immediately resized to 104 × 142!'
  },
  {
    id: 3209,
    curriculumTopic: 'Debugging Broken Image Markup',
    questionType: 'code-write',
    text: 'Debug and fix the two mistakes in this broken <img> tag!',
    scenario: 'Change source= to src= and remove the invalid </img> closing tag.',
    codeWrite: {
      requiredTokens: ['<img', 'src="w3schools.jpg"', 'alt="w3schools.com"', 'width="104"', 'height="142"', '>'],
      orderedTokens: ['<img', '>'],
      forbiddenTokens: ['source=', '</img>'],
      hint: 'Replace source="w3schools.jpg" with src="w3schools.jpg" and delete </img> at the end.',
      starterCode: '<img source="w3schools.jpg" alt="W3Schools.com" width="104" height="142"></img>',
      expectedCode: '<img src="w3schools.jpg" alt="W3Schools.com" width="104" height="142">',
      helperTags: ['src="w3schools.jpg"']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Awesome debugging! Using src= and avoiding </img> keeps your HTML clean and standard.'
  },
  {
    id: 3210,
    curriculumTopic: 'Mastery Finale: Complete Image Element',
    questionType: 'code-write',
    text: 'Mastery Challenge! Write the complete <img> tag with src, alt, width, and height from a blank editor!',
    scenario: 'Exact target: <img src="w3schools.jpg" alt="W3Schools.com" width="104" height="142">',
    codeWrite: {
      requiredTokens: ['<img', 'src="w3schools.jpg"', 'alt="w3schools.com"', 'width="104"', 'height="142"', '>'],
      orderedTokens: ['<img', '>'],
      forbiddenTokens: ['</img>'],
      hint: '<img src="w3schools.jpg" alt="W3Schools.com" width="104" height="142">',
      starterCode: '',
      expectedCode: '<img src="w3schools.jpg" alt="W3Schools.com" width="104" height="142">',
      helperTags: ['<img', 'src="w3schools.jpg"', 'alt="W3Schools.com"', 'width="104"', 'height="142"', '>']
    },
    options: [],
    correctIndex: 0,
    explanation: '100% HTML Image Mastery! You can write complete <img> elements with all four core attributes from memory!'
  }
];

export const QUIZ3_LEVEL_3_QUESTIONS: Question[] = [
  {
    id: 3301,
    curriculumTopic: 'Void (Empty) Element Architecture',
    questionType: 'multiple-choice',
    text: 'Why does <img src="w3schools.jpg" alt="W3Schools.com" width="104" height="142"> have NO </img> closing tag?',
    codeSnippet: '<img src="w3schools.jpg" alt="W3Schools.com" width="104" height="142">',
    options: [
      '<img> is a void (empty) HTML element that cannot wrap child content—its data lives in attributes',
      'Because browsers only support closing tags for headings and paragraphs',
      'Because adding width and height automatically closes any HTML tag',
      'Because images do not live inside the <body> element'
    ],
    correctIndex: 0,
    explanation: 'In HTML5, <img> is a void element: it has no inner text or child nodes, so a closing </img> tag is never used.'
  },
  {
    id: 3302,
    curriculumTopic: 'Accessibility & Fallback with alt',
    questionType: 'multiple-choice',
    text: 'What are the TWO key purposes of alt="W3Schools.com" inside an <img> tag?',
    codeSnippet: '<img src="w3schools.jpg" alt="W3Schools.com" width="104" height="142">',
    options: [
      'Screen-reader accessibility for visually impaired users AND fallback text if the image fails to load',
      'Compressing the JPG file size AND rotating it 90 degrees',
      'Making the image clickable AND changing its border colour',
      'Uploading the file to a server AND renaming it'
    ],
    correctIndex: 0,
    explanation: 'The alt attribute makes images accessible to assistive screen readers and displays descriptive fallback text if the network or path breaks.'
  },
  {
    id: 3303,
    curriculumTopic: 'Assembling Image Attributes',
    questionType: 'code-fill',
    text: 'Select the valid attribute pair that provides the source file and alternative text:',
    codeFillBefore: '<img ',
    codeFillAfter: ' width="104" height="142">',
    options: [
      'src="w3schools.jpg" alt="W3Schools.com"',
      'href="w3schools.jpg" title="W3Schools.com"',
      'url="w3schools.jpg" desc="W3Schools.com"',
      'src="W3Schools.com" alt="w3schools.jpg"'
    ],
    correctIndex: 0,
    explanation: 'Always assign the image file path (w3schools.jpg) to src and the human-readable description (W3Schools.com) to alt!'
  },
  {
    id: 3304,
    curriculumTopic: 'Why width & height Matter for Performance',
    questionType: 'multiple-choice',
    text: 'Why do experienced web developers include width="104" and height="142" attributes on <img> elements?',
    codeSnippet: '<img src="w3schools.jpg" alt="W3Schools.com" width="104" height="142">',
    options: [
      'The browser reserves the exact layout space before the image finishes downloading, preventing page jump',
      'Without width and height, the image is hidden by CSS',
      'It converts JPG files into PNG automatically',
      'It doubles the internet download speed'
    ],
    correctIndex: 0,
    explanation: 'Specifying width and height lets the browser calculate the aspect ratio and reserve space immediately, avoiding annoying layout shifts while loading!'
  },
  {
    id: 3305,
    curriculumTopic: 'Spotting Attribute Quoting Bugs',
    questionType: 'multiple-choice',
    text: 'Look closely at this code. Why will the browser only read "Lagos" as the alt text and ignore "Beach"?',
    codeSnippet: '<img src="lagos.jpg" alt=Lagos Beach width="104" height="142">',
    options: [
      'Because alt=Lagos Beach is missing quotation marks around the multi-word value',
      'Because "Beach" is a reserved HTML5 tag',
      'Because width must come before alt',
      'Because .jpg files cannot have spaces in alt text'
    ],
    correctIndex: 0,
    explanation: 'Without quotes ("Lagos Beach"), the browser stops reading the alt value at the space and mistakenly treats "Beach" as a separate unknown attribute!'
  },
  {
    id: 3306,
    curriculumTopic: 'Writing Standard Image Markup',
    questionType: 'code-write',
    text: 'Write the complete HTML image tag: <img src="w3schools.jpg" alt="W3Schools.com" width="104" height="142">',
    codeWrite: {
      requiredTokens: ['<img', 'src="w3schools.jpg"', 'alt="w3schools.com"', 'width="104"', 'height="142"', '>'],
      orderedTokens: ['<img', '>'],
      forbiddenTokens: ['</img>'],
      hint: 'Write: <img src="w3schools.jpg" alt="W3Schools.com" width="104" height="142">',
      starterCode: '',
      expectedCode: '<img src="w3schools.jpg" alt="W3Schools.com" width="104" height="142">',
      helperTags: ['<img', 'src="w3schools.jpg"', 'alt="W3Schools.com"', 'width="104"', 'height="142"', '>']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Clean syntax! Every attribute is quoted properly and placed inside the <img> tag.'
  },
  {
    id: 3307,
    curriculumTopic: 'Debugging Multiple Image Errors',
    questionType: 'code-write',
    text: 'Fix ALL 3 bugs in the starter code below!',
    scenario: 'Fix the tag name (<image -> <img), the attribute name (source -> src), and remove </image>.',
    codeWrite: {
      requiredTokens: ['<img', 'src="w3schools.jpg"', 'alt="w3schools.com"', 'width="104"', 'height="142"', '>'],
      orderedTokens: ['<img', '>'],
      forbiddenTokens: ['<image', 'source=', '</image>', '</img>'],
      hint: 'Change <image to <img, change source= to src=, and delete </image>.',
      starterCode: '<image source="w3schools.jpg" alt="W3Schools.com" width="104" height="142"></image>',
      expectedCode: '<img src="w3schools.jpg" alt="W3Schools.com" width="104" height="142">',
      helperTags: ['<img', 'src="w3schools.jpg"']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Sharp debugging! <image> and source= are common typos—HTML strictly expects <img> and src=.'
  },
  {
    id: 3308,
    curriculumTopic: 'Embedding an Image Inside an HTML5 Document',
    questionType: 'code-write',
    text: 'Add <img src="w3schools.jpg" alt="W3Schools.com" width="104" height="142"> inside <body> right below the <h1> heading!',
    codeWrite: {
      requiredTokens: ['<!doctype html>', '<html>', '<body>', '<h1>', '</h1>', '<img', 'src="w3schools.jpg"', 'alt="w3schools.com"', 'width="104"', 'height="142"', '</body>', '</html>'],
      orderedTokens: ['<!doctype html>', '<html>', '<body>', '<h1>', '</h1>', '<img', '</body>', '</html>'],
      forbiddenTokens: ['</img>'],
      hint: 'Paste or type <img src="w3schools.jpg" alt="W3Schools.com" width="104" height="142"> on the line after </h1> and before </body>.',
      starterCode: '<!DOCTYPE html>\n<html>\n<body>\n\n<h1>My First Image</h1>\n\n</body>\n</html>',
      expectedCode: '<!DOCTYPE html>\n<html>\n<body>\n\n<h1>My First Image</h1>\n<img src="w3schools.jpg" alt="W3Schools.com" width="104" height="142">\n\n</body>\n</html>',
      helperTags: ['<img', 'src="w3schools.jpg"', 'alt="W3Schools.com"', 'width="104"', 'height="142"', '>']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Great integration! Headings and images work together cleanly inside <body>...</body>.'
  },
  {
    id: 3309,
    curriculumTopic: 'Custom Trophy Image Tag',
    questionType: 'code-write',
    text: 'Write an <img> tag for src="trophy.jpg" with your own alt description, width="200", and height="150"!',
    scenario: 'Use src="trophy.jpg", width="200", height="150", and any descriptive alt="..." text inside quotes.',
    codeWrite: {
      requiredTokens: ['<img', 'src="trophy.jpg"', 'alt="', 'width="200"', 'height="150"', '>'],
      orderedTokens: ['<img', '>'],
      forbiddenTokens: ['</img>'],
      hint: 'Example:\n<img src="trophy.jpg" alt="Gold HTML Champion Trophy" width="200" height="150">',
      starterCode: '',
      expectedCode: '<img src="trophy.jpg" alt="Gold HTML Champion Trophy" width="200" height="150">',
      helperTags: ['<img', 'src="trophy.jpg"', 'alt="Gold Champion Trophy"', 'width="200"', 'height="150"', '>']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Brilliant! Descriptive alt text plus explicit dimensions makes every image webpage-ready.'
  },
  {
    id: 3310,
    curriculumTopic: 'Ultimate Mastery: Full Page + Image From Scratch',
    questionType: 'code-write',
    text: 'Ultimate Mastery Challenge! Write a complete HTML5 page from scratch featuring an <h1> heading AND <img src="w3schools.jpg" alt="W3Schools.com" width="104" height="142">!',
    scenario: 'Include <!DOCTYPE html>, <html>, <body>, <h1>...</h1>, the full <img> tag, </body>, and </html>.',
    codeWrite: {
      requiredTokens: ['<!doctype html>', '<html>', '<body>', '<h1>', '</h1>', '<img', 'src="w3schools.jpg"', 'alt="w3schools.com"', 'width="104"', 'height="142"', '</body>', '</html>'],
      orderedTokens: ['<!doctype html>', '<html>', '<body>', '<h1>', '</h1>', '<img', '</body>', '</html>'],
      forbiddenTokens: ['</img>'],
      hint: '<!DOCTYPE html>\n<html>\n<body>\n<h1>HTML Images</h1>\n<img src="w3schools.jpg" alt="W3Schools.com" width="104" height="142">\n</body>\n</html>',
      starterCode: '',
      expectedCode: '<!DOCTYPE html>\n<html>\n<body>\n\n<h1>HTML Images</h1>\n<img src="w3schools.jpg" alt="W3Schools.com" width="104" height="142">\n\n</body>\n</html>',
      helperTags: ['<!DOCTYPE html>', '<html>', '<body>', '<h1>', 'HTML Images', '</h1>', '<img', 'src="w3schools.jpg"', 'alt="W3Schools.com"', 'width="104"', 'height="142"', '>', '</body>', '</html>']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Mastery Unlocked! You combined HTML5 document structure, headings, and full <img> markup from memory!'
  }
];

/* ============================================================================
   QUIZ 4: HTML LINKS (<a>, href, link text, </a>)
   ============================================================================ */

export const QUIZ4_LEVEL_1_QUESTIONS: Question[] = [
  {
    id: 4101,
    curriculumTopic: 'The <a> Link Tag',
    questionType: 'multiple-choice',
    text: 'Which HTML tag creates a clickable link (hyperlink) on a webpage?',
    codeSnippet: '<a href="https://www.w3schools.com">This is a link</a>',
    options: [
      '<a>',
      '<jump>',
      '<click>'
    ],
    correctIndex: 0,
    explanation: 'HTML links are defined with the <a> tag! "a" stands for anchor.'
  },
  {
    id: 4102,
    curriculumTopic: 'The href Attribute',
    questionType: 'multiple-choice',
    text: 'Look at this link code. What does href="https://www.w3schools.com" tell the web browser?',
    codeSnippet: '<a href="https://www.w3schools.com">This is a link</a>',
    options: [
      'The website address to visit when someone clicks the link',
      'What colour the webpage background should be',
      'How many pictures are on the screen'
    ],
    correctIndex: 0,
    explanation: 'The href attribute tells the browser the destination web address (URL) where the link goes!'
  },
  {
    id: 4103,
    curriculumTopic: 'Starting an HTML Link',
    questionType: 'code-fill',
    text: 'Pick the missing opening tag to complete this HTML link:',
    codeFillBefore: '',
    codeFillAfter: ' href="https://www.w3schools.com">This is a link</a>',
    options: [
      '<a',
      '<p',
      '<h1'
    ],
    correctIndex: 0,
    explanation: 'Every HTML link starts with <a followed by the href="..." attribute!'
  },
  {
    id: 4104,
    curriculumTopic: 'Visible Clickable Link Text',
    questionType: 'multiple-choice',
    text: 'When a user looks at the webpage, what clickable words do they see for this code?',
    codeSnippet: '<a href="https://www.w3schools.com">This is a link</a>',
    options: [
      'This is a link',
      'href="https://www.w3schools.com"',
      '</a>'
    ],
    correctIndex: 0,
    explanation: 'Only the text between <a> and </a> ("This is a link") is shown as the clickable link on the page!'
  },
  {
    id: 4105,
    curriculumTopic: 'Closing the <a> Tag',
    questionType: 'code-fill',
    text: 'Pick the missing closing tag at the end of the link:',
    codeFillBefore: '<a href="https://www.w3schools.com">This is a link',
    codeFillAfter: '',
    options: [
      '</a>',
      '</p>',
      '</href>'
    ],
    correctIndex: 0,
    explanation: 'Always close your link with </a> right after the clickable text!'
  },
  {
    id: 4106,
    curriculumTopic: 'Finding the href Attribute',
    questionType: 'code-fill',
    text: 'Which attribute holds the website link address "https://www.w3schools.com"?',
    codeFillBefore: '<a ',
    codeFillAfter: '="https://www.w3schools.com">This is a link</a>',
    options: [
      'href',
      'src',
      'alt'
    ],
    correctIndex: 0,
    explanation: 'Links use href="..." for their web address, whereas images use src="..."!'
  },
  {
    id: 4107,
    curriculumTopic: 'Writing Your First HTML Link',
    questionType: 'code-write',
    text: 'Write an HTML link to "https://www.w3schools.com" with the text "This is a link"!',
    scenario: 'Tap the helper blocks below or type: <a href="https://www.w3schools.com">This is a link</a>',
    codeWrite: {
      requiredTokens: ['<a', 'href="https://www.w3schools.com"', '>', 'this is a link', '</a>'],
      orderedTokens: ['<a', 'href="https://www.w3schools.com"', '>', 'this is a link', '</a>'],
      forbiddenTokens: ['<link', '</link>'],
      hint: 'Type or tap:\n<a href="https://www.w3schools.com">This is a link</a>',
      starterCode: '',
      expectedCode: '<a href="https://www.w3schools.com">This is a link</a>',
      helperTags: ['<a', 'href="https://www.w3schools.com"', '>', 'This is a link', '</a>']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Awesome coding! You just built a real clickable HTML link with <a>, href, text, and </a>!'
  },
  {
    id: 4108,
    curriculumTopic: 'Mastery Challenge: Complete the Link',
    questionType: 'code-write',
    text: 'Mastery Finale! Fix this starter link by adding href="https://www.w3schools.com" and the closing </a> tag!',
    scenario: 'Goal: <a href="https://www.w3schools.com">This is a link</a>',
    codeWrite: {
      requiredTokens: ['<a', 'href="https://www.w3schools.com"', '>', 'this is a link', '</a>'],
      orderedTokens: ['<a', 'href="https://www.w3schools.com"', '>', 'this is a link', '</a>'],
      forbiddenTokens: ['<link', '</link>'],
      hint: 'Put href="https://www.w3schools.com" inside <a ...> and add </a> at the very end.',
      starterCode: '<a>This is a link',
      expectedCode: '<a href="https://www.w3schools.com">This is a link</a>',
      helperTags: ['href="https://www.w3schools.com"', '</a>']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Link Champion! You fixed both the destination attribute and the closing tag!'
  }
];

export const QUIZ4_LEVEL_2_QUESTIONS: Question[] = [
  {
    id: 4201,
    curriculumTopic: 'What <a> Stands For',
    questionType: 'multiple-choice',
    text: 'In HTML, what does the <a> tag stand for and what does it create?',
    codeSnippet: '<a href="https://www.w3schools.com">This is a link</a>',
    options: [
      'Anchor tag — creates a clickable hyperlink to another webpage or resource',
      'Animation tag — makes text bounce across the screen',
      'Audio tag — plays music automatically',
      'Alert tag — pops up a warning box'
    ],
    correctIndex: 0,
    explanation: '<a> stands for Anchor! It anchors a piece of text (or image) to another web address using the href attribute.'
  },
  {
    id: 4202,
    curriculumTopic: 'Opening & Closing <a> vs <img>',
    questionType: 'multiple-choice',
    text: 'Unlike <img>, why does <a href="https://www.w3schools.com">This is a link</a> MUST have a closing </a> tag?',
    codeSnippet: '<a href="https://www.w3schools.com">This is a link</a>',
    options: [
      'Because <a> wraps the clickable link text between the opening and closing tags',
      'Because <a> cannot hold any attributes without </a>',
      'Because browsers only show links at the bottom of the page',
      'Because href only works inside </a>'
    ],
    correctIndex: 0,
    explanation: '<a> is a container element—everything placed between <a ...> and </a> becomes clickable, so </a> tells the browser where the link stops!'
  },
  {
    id: 4203,
    curriculumTopic: 'Adding the href Destination',
    questionType: 'code-fill',
    text: 'Complete the missing href attribute so this link visits https://www.w3schools.com:',
    codeFillBefore: '<a ',
    codeFillAfter: '>This is a link</a>',
    options: [
      'href="https://www.w3schools.com"',
      'src="https://www.w3schools.com"',
      'link="https://www.w3schools.com"',
      'goto="https://www.w3schools.com"'
    ],
    correctIndex: 0,
    explanation: 'href="..." (Hypertext Reference) is the exact HTML attribute used to set a link destination!'
  },
  {
    id: 4204,
    curriculumTopic: 'href vs src Comparison',
    questionType: 'multiple-choice',
    text: 'How do you remember when to use href versus src in HTML?',
    codeSnippet: '<a href="https://www.w3schools.com">This is a link</a>\n<img src="w3schools.jpg" alt="W3Schools.com">',
    options: [
      '<a> links use href (destination to jump to); <img> pictures use src (image file to embed)',
      '<a> links use src and <img> pictures use href',
      'Both <a> and <img> only use href',
      'href is only for headings and src is only for paragraphs'
    ],
    correctIndex: 0,
    explanation: 'Easy rule: Links jump to a reference (href on <a>), while images pull in a source file (src on <img>)!'
  },
  {
    id: 4205,
    curriculumTopic: 'Closing the Hyperlink Container',
    questionType: 'code-fill',
    text: 'Fill in the missing closing tag after the clickable text:',
    codeFillBefore: '<a href="https://www.w3schools.com">This is a link',
    codeFillAfter: '',
    options: [
      '</a>',
      '</link>',
      '</anchor>',
      '</a href>'
    ],
    correctIndex: 0,
    explanation: 'Closing tags never repeat attributes—just write </a>!'
  },
  {
    id: 4206,
    curriculumTopic: 'Spotting Hyperlink Bugs',
    questionType: 'multiple-choice',
    text: 'Find the TWO mistakes in this student\'s HTML link code:',
    codeSnippet: '<a src="https://www.w3schools.com">This is a link<a>',
    options: [
      'It uses src= instead of href=, and ends with <a> instead of </a>',
      'It needs width="104" and height="142"',
      'The link text should be placed inside quotes',
      'https:// cannot be used inside <a>'
    ],
    correctIndex: 0,
    explanation: 'Sharp eyes! <a> requires href="..." (not src) and must close with the forward slash: </a>!'
  },
  {
    id: 4207,
    curriculumTopic: 'Writing a Complete Hyperlink',
    questionType: 'code-write',
    text: 'Write the complete HTML link: <a href="https://www.w3schools.com">This is a link</a>',
    codeWrite: {
      requiredTokens: ['<a', 'href="https://www.w3schools.com"', '>', 'this is a link', '</a>'],
      orderedTokens: ['<a', 'href="https://www.w3schools.com"', '>', 'this is a link', '</a>'],
      forbiddenTokens: ['<link', '</link>'],
      hint: 'Write: <a href="https://www.w3schools.com">This is a link</a>',
      starterCode: '',
      expectedCode: '<a href="https://www.w3schools.com">This is a link</a>',
      helperTags: ['<a', 'href="https://www.w3schools.com"', '>', 'This is a link', '</a>']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Spot on! Check out the Live Preview—you can see your clickable blue underlined link!'
  },
  {
    id: 4208,
    curriculumTopic: 'Adding href to a Starter Link',
    questionType: 'code-write',
    text: 'Update the starter <a> tag below by adding href="https://www.w3schools.com"!',
    scenario: 'Keep the link text "This is a link" and closing </a> tag, and place href="https://www.w3schools.com" inside <a ...>.',
    codeWrite: {
      requiredTokens: ['<a', 'href="https://www.w3schools.com"', '>', 'this is a link', '</a>'],
      orderedTokens: ['<a', 'href="https://www.w3schools.com"', '>', 'this is a link', '</a>'],
      forbiddenTokens: ['<link', '</link>'],
      hint: 'Change <a> to <a href="https://www.w3schools.com">.',
      starterCode: '<a>This is a link</a>',
      expectedCode: '<a href="https://www.w3schools.com">This is a link</a>',
      helperTags: ['href="https://www.w3schools.com"']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Great edit! Without href, an <a> tag is just plain text; adding href turns it into a working hyperlink!'
  },
  {
    id: 4209,
    curriculumTopic: 'Debugging Broken Link Tags',
    questionType: 'code-write',
    text: 'Fix ALL mistakes in this broken hyperlink code!',
    scenario: 'Replace <link and </link> with <a and </a>, and change url= to href=.',
    codeWrite: {
      requiredTokens: ['<a', 'href="https://www.w3schools.com"', '>', 'this is a link', '</a>'],
      orderedTokens: ['<a', 'href="https://www.w3schools.com"', '>', 'this is a link', '</a>'],
      forbiddenTokens: ['<link', 'url=', '</link>'],
      hint: 'Rewrite it as:\n<a href="https://www.w3schools.com">This is a link</a>',
      starterCode: '<link url="https://www.w3schools.com">This is a link</link>',
      expectedCode: '<a href="https://www.w3schools.com">This is a link</a>',
      helperTags: ['<a', 'href="https://www.w3schools.com"', '</a>']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Debugged like a pro! <a href="...">...</a> is the universal HTML tag for clickable links.'
  },
  {
    id: 4210,
    curriculumTopic: 'Mastery Finale: Links Inside a Webpage',
    questionType: 'code-write',
    text: 'Mastery Finale! Add <a href="https://www.w3schools.com">This is a link</a> inside <body> below the <h1> heading!',
    scenario: 'Place the full link between </h1> and </body>.',
    codeWrite: {
      requiredTokens: ['<!doctype html>', '<html>', '<body>', '<h1>', '</h1>', '<a', 'href="https://www.w3schools.com"', 'this is a link', '</a>', '</body>', '</html>'],
      orderedTokens: ['<!doctype html>', '<html>', '<body>', '<h1>', '</h1>', '<a', '</a>', '</body>', '</html>'],
      forbiddenTokens: ['<link', '</link>'],
      hint: 'Below <h1>HTML Links</h1>, write:\n<a href="https://www.w3schools.com">This is a link</a>',
      starterCode: '<!DOCTYPE html>\n<html>\n<body>\n\n<h1>HTML Links</h1>\n\n</body>\n</html>',
      expectedCode: '<!DOCTYPE html>\n<html>\n<body>\n\n<h1>HTML Links</h1>\n<a href="https://www.w3schools.com">This is a link</a>\n\n</body>\n</html>',
      helperTags: ['<a', 'href="https://www.w3schools.com"', '>', 'This is a link', '</a>']
    },
    options: [],
    correctIndex: 0,
    explanation: '100% HTML Links Mastery! You built a real webpage with both a heading and a clickable hyperlink!'
  }
];

export const QUIZ4_LEVEL_3_QUESTIONS: Question[] = [
  {
    id: 4301,
    curriculumTopic: 'Hypertext Reference (href) Meaning',
    questionType: 'multiple-choice',
    text: 'In <a href="https://www.w3schools.com">This is a link</a>, what does href stand for?',
    codeSnippet: '<a href="https://www.w3schools.com">This is a link</a>',
    options: [
      'Hypertext Reference — defines the target URL of the hyperlink',
      'HTML Rendering Engine File — loads CSS colours',
      'Header Relay Format — sets the font size of the text',
      'Hidden Resource Folder — encrypts the webpage'
    ],
    correctIndex: 0,
    explanation: 'href stands for Hypertext Reference. It specifies the destination URL (external or internal) that the anchor tag links to.'
  },
  {
    id: 4302,
    curriculumTopic: 'Absolute URLs & https:// Protocol',
    questionType: 'multiple-choice',
    text: 'Why is including "https://" in <a href="https://www.w3schools.com">This is a link</a> important when linking to an external website?',
    codeSnippet: '<!-- Compare: -->\n<a href="https://www.w3schools.com">Works externally</a>\n<a href="www.w3schools.com">Treated as local file!</a>',
    options: [
      'Without https://, the browser treats www.w3schools.com as a relative local file path on your own site',
      'Without https://, the link text turns invisible',
      'Because <a> tags forbid dots unless https:// is present',
      'https:// automatically adds width and height to the link'
    ],
    correctIndex: 0,
    explanation: 'Full external links are Absolute URLs and need a scheme like https://. Otherwise, browsers look for a local file named "www.w3schools.com" inside your current folder!'
  },
  {
    id: 4303,
    curriculumTopic: 'Embedding Links Inside Paragraphs',
    questionType: 'code-fill',
    text: 'Complete this paragraph so only the phrase "This is a link" becomes clickable:',
    codeFillBefore: '<p>Learn web coding here: ',
    codeFillAfter: '</p>',
    options: [
      '<a href="https://www.w3schools.com">This is a link</a>',
      '<a src="https://www.w3schools.com">This is a link</a>',
      '<link href="https://www.w3schools.com">This is a link</link>',
      '<a href="This is a link">https://www.w3schools.com</a>'
    ],
    correctIndex: 0,
    explanation: 'Putting <a href="https://www.w3schools.com">This is a link</a> inside <p>...</p> cleanly embeds an inline hyperlink inside a sentence!'
  },
  {
    id: 4304,
    curriculumTopic: 'Empty Link Text Pitfall',
    questionType: 'multiple-choice',
    text: 'What problem occurs if a developer writes <a href="https://www.w3schools.com"></a> with nothing between the opening and closing tags?',
    codeSnippet: '<a href="https://www.w3schools.com"></a>',
    options: [
      'The link has no visible clickable text or content on the page, making it unusable for visitors',
      'The browser automatically types "Click Here" inside it',
      'It converts the link into an <img> tag',
      'It deletes the rest of the <body>'
    ],
    correctIndex: 0,
    explanation: 'An anchor with empty inner content renders nothing clickable! Always place clear, descriptive link text (or an image) between <a> and </a>.'
  },
  {
    id: 4305,
    curriculumTopic: 'Unclosed Anchor Tag Bug',
    questionType: 'multiple-choice',
    text: 'Look at this code snippet. Why does the paragraph below the link ALSO become clickable blue underlined text?',
    codeSnippet: '<body>\n  <a href="https://www.w3schools.com">This is a link\n  <p>Welcome to Young App Builders Nigeria!</p>\n</body>',
    options: [
      'The closing </a> tag is missing, so the browser treats the following <p> as part of the link',
      'Paragraph tags are always clickable inside <body>',
      'The https:// prefix spreads to all tags below it',
      'The href attribute needs single quotes instead of double quotes'
    ],
    correctIndex: 0,
    explanation: 'Forgetting </a> is a classic bug: until the browser sees </a>, it keeps extending the hyperlink across the text below!'
  },
  {
    id: 4306,
    curriculumTopic: 'Writing Clean Hyperlink Syntax',
    questionType: 'code-write',
    text: 'Write the exact standard HTML hyperlink: <a href="https://www.w3schools.com">This is a link</a>',
    codeWrite: {
      requiredTokens: ['<a', 'href="https://www.w3schools.com"', '>', 'this is a link', '</a>'],
      orderedTokens: ['<a', 'href="https://www.w3schools.com"', '>', 'this is a link', '</a>'],
      forbiddenTokens: ['<link', '</link>', '<anchor'],
      hint: 'Write: <a href="https://www.w3schools.com">This is a link</a>',
      starterCode: '',
      expectedCode: '<a href="https://www.w3schools.com">This is a link</a>',
      helperTags: ['<a', 'href="https://www.w3schools.com"', '>', 'This is a link', '</a>']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Clean syntax! Notice how <a href="..."> opens, wraps the clickable text, and closes with </a>.'
  },
  {
    id: 4307,
    curriculumTopic: 'Debugging Multiple Hyperlink Errors',
    questionType: 'code-write',
    text: 'Debug and fix ALL 3 errors in the broken link below!',
    scenario: 'Fix <anchor -> <a, change src= -> href=, and fix the closing tag <a> -> </a>.',
    codeWrite: {
      requiredTokens: ['<a', 'href="https://www.w3schools.com"', '>', 'this is a link', '</a>'],
      orderedTokens: ['<a', 'href="https://www.w3schools.com"', '>', 'this is a link', '</a>'],
      forbiddenTokens: ['<anchor', 'src=', '</anchor>'],
      hint: 'Correct code:\n<a href="https://www.w3schools.com">This is a link</a>',
      starterCode: '<anchor src="https://www.w3schools.com">This is a link<a>',
      expectedCode: '<a href="https://www.w3schools.com">This is a link</a>',
      helperTags: ['<a', 'href="https://www.w3schools.com"', '</a>']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Great debugging! HTML uses <a> (not <anchor>), href= (not src=), and closes with </a> (not <a>).'
  },
  {
    id: 4308,
    curriculumTopic: 'Adding Links to an HTML5 Page',
    questionType: 'code-write',
    text: 'Add <a href="https://www.w3schools.com">This is a link</a> inside <body> right below the <h1> heading!',
    codeWrite: {
      requiredTokens: ['<!doctype html>', '<html>', '<body>', '<h1>', '</h1>', '<a', 'href="https://www.w3schools.com"', 'this is a link', '</a>', '</body>', '</html>'],
      orderedTokens: ['<!doctype html>', '<html>', '<body>', '<h1>', '</h1>', '<a', '</a>', '</body>', '</html>'],
      forbiddenTokens: ['<link', '</link>'],
      hint: 'Add <a href="https://www.w3schools.com">This is a link</a> on the line below <h1>My Links Page</h1>.',
      starterCode: '<!DOCTYPE html>\n<html>\n<body>\n\n<h1>My Links Page</h1>\n\n</body>\n</html>',
      expectedCode: '<!DOCTYPE html>\n<html>\n<body>\n\n<h1>My Links Page</h1>\n<a href="https://www.w3schools.com">This is a link</a>\n\n</body>\n</html>',
      helperTags: ['<a', 'href="https://www.w3schools.com"', '>', 'This is a link', '</a>']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Clean page structure! Your heading and hyperlink render properly inside <body>.'
  },
  {
    id: 4309,
    curriculumTopic: 'Custom Descriptive Link Text',
    questionType: 'code-write',
    text: 'Write an HTML link pointing to href="https://www.w3schools.com" using your own helpful clickable link text!',
    scenario: 'Use href="https://www.w3schools.com" and put any descriptive text (like "Visit W3Schools") between <a ...> and </a>.',
    codeWrite: {
      requiredTokens: ['<a', 'href="https://www.w3schools.com"', '>', '</a>'],
      orderedTokens: ['<a', 'href="https://www.w3schools.com"', '>', '</a>'],
      forbiddenTokens: ['<link', '</link>', 'src='],
      hint: 'Example:\n<a href="https://www.w3schools.com">Visit W3Schools to Learn HTML</a>',
      starterCode: '',
      expectedCode: '<a href="https://www.w3schools.com">Visit W3Schools</a>',
      helperTags: ['<a', 'href="https://www.w3schools.com"', '>', 'Visit W3Schools', '</a>']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Accessible & clear! Descriptive link text helps every visitor—and screen readers—know where a link leads.'
  },
  {
    id: 4310,
    curriculumTopic: 'Ultimate Mastery: Full HTML5 Page + Link From Scratch',
    questionType: 'code-write',
    text: 'Ultimate Mastery Test! Write a complete HTML5 page from scratch with an <h1> heading, a <p> paragraph, AND <a href="https://www.w3schools.com">This is a link</a>!',
    scenario: 'Include <!DOCTYPE html>, <html>, <body>, <h1>...</h1>, <p>...</p>, <a href="https://www.w3schools.com">This is a link</a>, </body>, and </html>.',
    codeWrite: {
      requiredTokens: ['<!doctype html>', '<html>', '<body>', '<h1>', '</h1>', '<p>', '</p>', '<a', 'href="https://www.w3schools.com"', 'this is a link', '</a>', '</body>', '</html>'],
      orderedTokens: ['<!doctype html>', '<html>', '<body>', '<h1>', '</h1>', '<p>', '</p>', '<a', '</a>', '</body>', '</html>'],
      forbiddenTokens: ['<link', '</link>'],
      hint: '<!DOCTYPE html>\n<html>\n<body>\n<h1>HTML Links</h1>\n<p>Click below:</p>\n<a href="https://www.w3schools.com">This is a link</a>\n</body>\n</html>',
      starterCode: '',
      expectedCode: '<!DOCTYPE html>\n<html>\n<body>\n\n<h1>HTML Links</h1>\n<p>Click below to learn:</p>\n<a href="https://www.w3schools.com">This is a link</a>\n\n</body>\n</html>',
      helperTags: ['<!DOCTYPE html>', '<html>', '<body>', '<h1>', 'HTML Links', '</h1>', '<p>', 'Click below:', '</p>', '<a', 'href="https://www.w3schools.com"', '>', 'This is a link', '</a>', '</body>', '</html>']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Ultimate Mastery Achieved! You combined document structure, headings, paragraphs, and hyperlinks from memory!'
  }
];


