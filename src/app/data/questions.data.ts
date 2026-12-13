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
  },
  quiz5: {
    id: 'quiz5',
    title: 'HTML Styles & CSS Properties',
    shortTitle: 'Quiz 5: HTML Styles',
    subtitle: 'style="", Colors, Fonts, Size & Alignment',
    description: 'Bring webpages to life with background-color, color, font-family, font-size, and text-align!',
    badgeText: 'Interactive Style Studio'
  },
  quiz6: {
    id: 'quiz6',
    title: 'HTML Attributes & Element Info',
    shortTitle: 'Quiz 6: HTML Attributes',
    subtitle: 'href, src, alt, width, height, style, lang & title',
    description: 'Master HTML attributes in start tags—including links, relative vs absolute URLs, image sizing, tooltips, language codes, and quoting best practices!',
    badgeText: 'Attributes Mastery Studio'
  },
  quiz7: {
    id: 'quiz7',
    title: 'HTML Styles – CSS',
    shortTitle: 'Quiz 7: HTML Styles - CSS',
    subtitle: 'Inline, Internal <style>, External <link>, Border, Padding & Margin',
    description: 'Master Cascading Style Sheets (CSS): Inline style, Internal <style> in <head>, External styles.css with <link>, cascading inheritance, fonts, borders, padding, and margin!',
    badgeText: 'Dual-Tab CSS Studio'
  }
};

export const LEVEL_INFO: Record<DifficultyLevel, { name: string; ageRange: string; description: string; badgeColor: string }> = {
  level1: {
    name: 'Little Coders',
    ageRange: 'Ages 7–10',
    description: 'Fun, gentle questions with short words and friendly illustrations to explore websites and HTML.',
    badgeColor: 'emerald'
  },
  level2: {
    name: 'Junior Web Creators',
    ageRange: 'Ages 11–13',
    description: 'Explore HTML tags, webpage structure, headings, links, pictures, and browser essentials.',
    badgeColor: 'blue'
  },
  level3: {
    name: 'Young Web Developers',
    ageRange: 'Ages 14–17',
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

/* ============================================================================
   QUIZ 5: HTML STYLES (style="", background-color, color, font-family, font-size, text-align)
   ============================================================================ */

export const QUIZ5_LEVEL_1_QUESTIONS: Question[] = [
  {
    id: 5101,
    curriculumTopic: 'The HTML style Attribute',
    questionType: 'multiple-choice',
    text: 'Which HTML attribute lets you add colours, fonts, and text sizes to an element?',
    codeSnippet: '<h1 style="color:blue;">This is a heading</h1>',
    options: [
      'style',
      'paint',
      'music'
    ],
    correctIndex: 0,
    explanation: 'The HTML style attribute is used to add styles like color, font, size, and alignment to any HTML element!'
  },
  {
    id: 5102,
    curriculumTopic: 'Text Color (color)',
    questionType: 'multiple-choice',
    text: 'What will <h1 style="color:blue;">This is a heading</h1> look like in the web browser?',
    codeSnippet: '<h1 style="color:blue;">This is a heading</h1>',
    options: [
      'The heading words will appear in blue text',
      'The whole screen will turn blue and hide the words',
      'The heading will disappear'
    ],
    correctIndex: 0,
    explanation: 'The CSS color property defines the text colour for an HTML element—so the heading letters turn blue!'
  },
  {
    id: 5103,
    curriculumTopic: 'Background Color (background-color)',
    questionType: 'code-fill',
    text: 'Pick the missing CSS property that paints the page background powderblue:',
    codeFillBefore: '<body style="',
    codeFillAfter: ':powderblue;">\n\n<h1>This is a heading</h1>\n<p>This is a paragraph.</p>\n\n</body>',
    options: [
      'background-color',
      'font-size',
      'text-align'
    ],
    correctIndex: 0,
    explanation: 'The CSS background-color property defines the background colour behind an HTML element or the whole <body>!'
  },
  {
    id: 5104,
    curriculumTopic: 'Fonts (font-family)',
    questionType: 'code-fill',
    text: 'Which CSS property chooses the font style (like verdana) for a heading?',
    codeFillBefore: '<h1 style="',
    codeFillAfter: ':verdana;">This is a heading</h1>',
    options: [
      'font-family',
      'background-color',
      'font-size'
    ],
    correctIndex: 0,
    explanation: 'The CSS font-family property defines which font (like verdana or courier) to use for the text!'
  },
  {
    id: 5105,
    curriculumTopic: 'Text Alignment (text-align)',
    questionType: 'multiple-choice',
    text: 'What does <h1 style="text-align:center;">Centered Heading</h1> do on the webpage?',
    codeSnippet: '<h1 style="text-align:center;">Centered Heading</h1>',
    options: [
      'Moves the heading neatly into the center of the page',
      'Makes the heading 300% bigger',
      'Turns the background tomato red'
    ],
    correctIndex: 0,
    explanation: 'The CSS text-align property controls horizontal alignment—text-align:center; places your heading right in the middle!'
  },
  {
    id: 5106,
    curriculumTopic: 'Text Size (font-size)',
    questionType: 'code-fill',
    text: 'Which CSS property makes paragraph text larger, like 160%?',
    codeFillBefore: '<p style="',
    codeFillAfter: ':160%;">This is a paragraph.</p>',
    options: [
      'font-size',
      'color',
      'text-align'
    ],
    correctIndex: 0,
    explanation: 'The CSS font-size property defines how big or small the text appears!'
  },
  {
    id: 5107,
    curriculumTopic: 'Writing a Coloured Heading',
    questionType: 'code-write',
    text: 'Make this heading blue! Write: <h1 style="color:blue;">This is a heading</h1>',
    scenario: 'Use style="color:blue;" inside the opening <h1 ...> tag.',
    codeWrite: {
      requiredTokens: ['<h1', 'style="', 'color:blue', '>', 'this is a heading', '</h1>'],
      orderedTokens: ['<h1', 'style="', 'color:blue', '>', 'this is a heading', '</h1>'],
      hint: 'Type or tap:\n<h1 style="color:blue;">This is a heading</h1>',
      starterCode: '',
      expectedCode: '<h1 style="color:blue;">This is a heading</h1>',
      helperTags: ['<h1', 'style="color:blue;"', '>', 'This is a heading', '</h1>']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Brilliant! Watch how your heading turned bright blue in the Live Preview!'
  },
  {
    id: 5108,
    curriculumTopic: 'Mastery Challenge: Centering Text',
    questionType: 'code-write',
    text: 'Mastery Finale! Add style="text-align:center;" to center the paragraph below!',
    scenario: 'Goal: <p style="text-align:center;">Centered paragraph.</p>',
    codeWrite: {
      requiredTokens: ['<p', 'style="', 'text-align:center', '>', 'centered paragraph', '</p>'],
      orderedTokens: ['<p', 'style="', 'text-align:center', '>', 'centered paragraph', '</p>'],
      hint: 'Put style="text-align:center;" inside the opening <p> tag.',
      starterCode: '<p>Centered paragraph.</p>',
      expectedCode: '<p style="text-align:center;">Centered paragraph.</p>',
      helperTags: ['style="text-align:center;"']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Style Champion! You centered your paragraph using text-align:center;!'
  }
];

export const QUIZ5_LEVEL_2_QUESTIONS: Question[] = [
  {
    id: 5201,
    curriculumTopic: 'HTML Style Attribute Syntax',
    questionType: 'multiple-choice',
    text: 'Which syntax pattern correctly shows how the HTML style attribute is written?',
    codeSnippet: '<h1 style="color:blue;">This is a heading</h1>',
    options: [
      '<tagname style="property:value;">',
      '<tagname style="property=value">',
      '<style tagname="property:value">',
      '<tagname css="property->value">'
    ],
    correctIndex: 0,
    explanation: 'HTML style attributes always follow <tagname style="property:value;"> using a colon : between property and value!'
  },
  {
    id: 5202,
    curriculumTopic: 'CSS Property vs CSS Value',
    questionType: 'multiple-choice',
    text: 'In <body style="background-color:powderblue;">, what are background-color and powderblue called?',
    codeSnippet: '<body style="background-color:powderblue;">',
    options: [
      'background-color is a CSS property, and powderblue is a CSS value',
      'background-color is an HTML tag, and powderblue is a closing tag',
      'Both are HTML filenames',
      'powderblue is the CSS property, and background-color is the value'
    ],
    correctIndex: 0,
    explanation: 'In style="property:value;", the left side (background-color) is the CSS property and the right side (powderblue) is its CSS value!'
  },
  {
    id: 5203,
    curriculumTopic: 'Styling Element Background Color',
    questionType: 'code-fill',
    text: 'Complete this paragraph tag to give it a tomato background colour:',
    codeFillBefore: '<p ',
    codeFillAfter: '>This is a paragraph.</p>',
    options: [
      'style="background-color:tomato;"',
      'style="color:tomato;"',
      'style="font-family:tomato;"',
      'background="tomato"'
    ],
    correctIndex: 0,
    explanation: 'style="background-color:tomato;" fills the paragraph background with tomato colour while keeping the text readable!'
  },
  {
    id: 5204,
    curriculumTopic: 'Choosing Fonts with font-family',
    questionType: 'code-fill',
    text: 'Fill in the style declaration to set the paragraph font to courier:',
    codeFillBefore: '<p style="',
    codeFillAfter: '">This is a paragraph.</p>',
    options: [
      'font-family:courier;',
      'font-size:courier;',
      'text-align:courier;',
      'color:courier;'
    ],
    correctIndex: 0,
    explanation: 'Use font-family:courier; to apply the Courier typeface to your paragraph!'
  },
  {
    id: 5205,
    curriculumTopic: 'color vs background-color',
    questionType: 'multiple-choice',
    text: 'What is the difference between color and background-color in HTML styles?',
    codeSnippet: '<h1 style="background-color:powderblue;">Heading</h1>\n<p style="color:red;">Paragraph</p>',
    options: [
      'color changes the text colour, whereas background-color fills the area behind the element',
      'color paints the whole webpage, whereas background-color paints only the border',
      'There is no difference—they do the exact same thing',
      'background-color only works on <h1> tags'
    ],
    correctIndex: 0,
    explanation: 'Always remember: color = text colour, and background-color = background colour behind the element!'
  },
  {
    id: 5206,
    curriculumTopic: 'Scaling Text Size (font-size)',
    questionType: 'code-fill',
    text: 'Complete the style below so the heading text size is 300%:',
    codeFillBefore: '<h1 style="',
    codeFillAfter: '">This is a heading</h1>',
    options: [
      'font-size:300%;',
      'text-size:300%;',
      'font-family:300%;',
      'width:300%;'
    ],
    correctIndex: 0,
    explanation: 'The CSS font-size property defines the text size (like 300% or 160%)!'
  },
  {
    id: 5207,
    curriculumTopic: 'Styling Red Paragraph Text',
    questionType: 'code-write',
    text: 'Write a red paragraph: <p style="color:red;">This is a paragraph.</p>',
    codeWrite: {
      requiredTokens: ['<p', 'style="', 'color:red', '>', 'this is a paragraph', '</p>'],
      orderedTokens: ['<p', 'style="', 'color:red', '>', 'this is a paragraph', '</p>'],
      forbiddenTokens: ['text-color'],
      hint: 'Write: <p style="color:red;">This is a paragraph.</p>',
      starterCode: '',
      expectedCode: '<p style="color:red;">This is a paragraph.</p>',
      helperTags: ['<p', 'style="color:red;"', '>', 'This is a paragraph.', '</p>']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Nice! You used style="color:red;" to style the paragraph text red!'
  },
  {
    id: 5208,
    curriculumTopic: 'Page-Wide Background Styling',
    questionType: 'code-write',
    text: 'Style the <body> tag below so the entire webpage background is powderblue!',
    scenario: 'Add style="background-color:powderblue;" to the opening <body> tag.',
    codeWrite: {
      requiredTokens: ['<body', 'style="', 'background-color:powderblue', '<h1>', '</h1>', '<p>', '</p>', '</body>'],
      orderedTokens: ['<body', 'background-color:powderblue', '<h1>', '<p>', '</body>'],
      hint: 'Change <body> to <body style="background-color:powderblue;">.',
      starterCode: '<body>\n\n<h1>This is a heading</h1>\n<p>This is a paragraph.</p>\n\n</body>',
      expectedCode: '<body style="background-color:powderblue;">\n\n<h1>This is a heading</h1>\n<p>This is a paragraph.</p>\n\n</body>',
      helperTags: ['style="background-color:powderblue;"']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Look at that powderblue Live Preview! Styling <body> colours the entire webpage canvas!'
  },
  {
    id: 5209,
    curriculumTopic: 'Debugging CSS Style Syntax',
    questionType: 'code-write',
    text: 'Debug and fix the two syntax mistakes in this broken style tag!',
    scenario: 'Change text-color to color and replace = with a colon : (style="color:blue;").',
    codeWrite: {
      requiredTokens: ['<h1', 'style="', 'color:blue', '>', 'this is a heading', '</h1>'],
      orderedTokens: ['<h1', 'color:blue', '</h1>'],
      forbiddenTokens: ['text-color', '=blue'],
      hint: 'Correct syntax:\n<h1 style="color:blue;">This is a heading</h1>',
      starterCode: '<h1 style="text-color=blue;">This is a heading</h1>',
      expectedCode: '<h1 style="color:blue;">This is a heading</h1>',
      helperTags: ['style="color:blue;"']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Debugged! CSS uses color (not text-color) and a colon : (not =) between property and value.'
  },
  {
    id: 5210,
    curriculumTopic: 'Mastery Finale: Styling Two Different Elements',
    questionType: 'code-write',
    text: 'Mastery Finale! Give <h1> background-color:powderblue; AND give <p> background-color:tomato;!',
    scenario: 'Style both elements inside <body>...</body> and watch the Live Preview update!',
    codeWrite: {
      requiredTokens: ['<body>', '<h1', 'background-color:powderblue', '</h1>', '<p', 'background-color:tomato', '</p>', '</body>'],
      orderedTokens: ['<body>', '<h1', 'background-color:powderblue', '</h1>', '<p', 'background-color:tomato', '</p>', '</body>'],
      hint: '<h1 style="background-color:powderblue;">This is a heading</h1>\n<p style="background-color:tomato;">This is a paragraph.</p>',
      starterCode: '<body>\n\n<h1>This is a heading</h1>\n<p>This is a paragraph.</p>\n\n</body>',
      expectedCode: '<body>\n\n<h1 style="background-color:powderblue;">This is a heading</h1>\n<p style="background-color:tomato;">This is a paragraph.</p>\n\n</body>',
      helperTags: ['style="background-color:powderblue;"', 'style="background-color:tomato;"']
    },
    options: [],
    correctIndex: 0,
    explanation: '100% Style Mastery! Different elements on the same page can each have their own background-color!'
  }
];

export const QUIZ5_LEVEL_3_QUESTIONS: Question[] = [
  {
    id: 5301,
    curriculumTopic: 'CSS Declaration Punctuation (: and ;)',
    questionType: 'multiple-choice',
    text: 'In <tagname style="property:value;">, what punctuation separates the property from the value, and what separates multiple declarations?',
    codeSnippet: '<h1 style="color:blue; text-align:center;">Centered Heading</h1>',
    options: [
      'A colon (:) separates property and value; a semicolon (;) ends each declaration',
      'An equals sign (=) separates property and value; a comma (,) ends each declaration',
      'A slash (/) separates property and value; a period (.) ends each declaration',
      'Quotes separate every single word inside style'
    ],
    correctIndex: 0,
    explanation: 'CSS uses property:value; — the colon links property to value, and the semicolon separates multiple styles like color:blue; text-align:center;!'
  },
  {
    id: 5302,
    curriculumTopic: 'Body vs Element Background Layering',
    questionType: 'multiple-choice',
    text: 'If a developer sets <body style="background-color:powderblue;"> and <p style="background-color:tomato;"> inside it, what displays?',
    codeSnippet: '<body style="background-color:powderblue;">\n  <h1>This is a heading</h1>\n  <p style="background-color:tomato;">This is a paragraph.</p>\n</body>',
    options: [
      'The entire page background is powderblue, while the paragraph box shows a tomato background behind its text',
      'The tomato background overrides the entire <body> and erases powderblue',
      'The browser ignores both styles because two background-colors are forbidden',
      'The heading turns tomato while the paragraph turns powderblue'
    ],
    correctIndex: 0,
    explanation: 'Each HTML element renders its own box—<body> sets the outer page canvas while <p> paints its own element box on top!'
  },
  {
    id: 5303,
    curriculumTopic: 'Combining Font Family & Size',
    questionType: 'code-fill',
    text: 'Select the valid style attribute that sets the paragraph font to courier and size to 160%:',
    codeFillBefore: '<p ',
    codeFillAfter: '>This is a paragraph.</p>',
    options: [
      'style="font-family:courier; font-size:160%;"',
      'style="font:courier, size:160%;"',
      'style="font-family=courier; font-size=160%;"',
      'font-family="courier" font-size="160%"'
    ],
    correctIndex: 0,
    explanation: 'Multiple CSS declarations inside one style="..." attribute are separated cleanly by a semicolon (;).'
  },
  {
    id: 5304,
    curriculumTopic: 'Spotting Invalid Alignment Property',
    questionType: 'multiple-choice',
    text: 'Spot the CSS property mistake in <h1 style="align:center;">Centered Heading</h1>:',
    codeSnippet: '<h1 style="align:center;">Centered Heading</h1>',
    options: [
      'align is not the CSS property—horizontal alignment requires text-align:center;',
      'center must be spelled centre in HTML5',
      'Headings cannot be centered with the style attribute',
      'It needs px after center'
    ],
    correctIndex: 0,
    explanation: 'In CSS, horizontal text alignment uses text-align (e.g. text-align:center;), not align!'
  },
  {
    id: 5305,
    curriculumTopic: 'Quoting Multi-Declaration Styles',
    questionType: 'multiple-choice',
    text: 'Look closely at this code. Why does font-size:160%; fail to apply to the paragraph?',
    codeSnippet: '<p style=color:red; font-size:160%;>This is a paragraph.</p>',
    options: [
      'Missing quotes around style="..." caused the space before font-size to break the attribute',
      'color:red; cannot be placed before font-size',
      'Percentages like 160% only work on <h1> tags',
      'Paragraph tags only allow one CSS property'
    ],
    correctIndex: 0,
    explanation: 'Because there are no double quotes around the style value, the HTML parser stops reading style= at the first space, ignoring font-size:160%;!'
  },
  {
    id: 5306,
    curriculumTopic: 'Styling Typography (font-family)',
    questionType: 'code-write',
    text: 'Style the <h1> with font-family:verdana; and the <p> with font-family:courier;!',
    codeWrite: {
      requiredTokens: ['<h1', 'font-family:verdana', '</h1>', '<p', 'font-family:courier', '</p>'],
      orderedTokens: ['<h1', 'font-family:verdana', '</h1>', '<p', 'font-family:courier', '</p>'],
      forbiddenTokens: ['font:'],
      hint: '<h1 style="font-family:verdana;">This is a heading</h1>\n<p style="font-family:courier;">This is a paragraph.</p>',
      starterCode: '<h1>This is a heading</h1>\n<p>This is a paragraph.</p>',
      expectedCode: '<h1 style="font-family:verdana;">This is a heading</h1>\n<p style="font-family:courier;">This is a paragraph.</p>',
      helperTags: ['style="font-family:verdana;"', 'style="font-family:courier;"']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Sharp typography! Compare Verdana (sans-serif) and Courier (monospace) right in the Live Preview.'
  },
  {
    id: 5307,
    curriculumTopic: 'Debugging Three CSS Property Bugs',
    questionType: 'code-write',
    text: 'Fix ALL 3 invalid CSS property names in the starter heading!',
    scenario: 'Replace text-color -> color, font -> font-family, and align -> text-align.',
    codeWrite: {
      requiredTokens: ['<h1', 'style="', 'color:blue', 'font-family:verdana', 'text-align:center', 'centered heading', '</h1>'],
      orderedTokens: ['<h1', '</h1>'],
      forbiddenTokens: ['text-color:', 'font:', 'align:'],
      hint: '<h1 style="color:blue; font-family:verdana; text-align:center;">Centered Heading</h1>',
      starterCode: '<h1 style="text-color:blue; font:verdana; align:center;">Centered Heading</h1>',
      expectedCode: '<h1 style="color:blue; font-family:verdana; text-align:center;">Centered Heading</h1>',
      helperTags: ['color:blue;', 'font-family:verdana;', 'text-align:center;']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Notice that when fixing align: -> text-align:, both color, font-family, and text-align must be spelled accurately!'
  },
  {
    id: 5308,
    curriculumTopic: 'Controlling Text Size (font-size)',
    questionType: 'code-write',
    text: 'Set font-size:300%; on <h1> and font-size:160%; on <p> in the starter code below!',
    codeWrite: {
      requiredTokens: ['<h1', 'font-size:300%', '</h1>', '<p', 'font-size:160%', '</p>'],
      orderedTokens: ['<h1', 'font-size:300%', '</h1>', '<p', 'font-size:160%', '</p>'],
      hint: '<h1 style="font-size:300%;">This is a heading</h1>\n<p style="font-size:160%;">This is a paragraph.</p>',
      starterCode: '<h1>This is a heading</h1>\n<p>This is a paragraph.</p>',
      expectedCode: '<h1 style="font-size:300%;">This is a heading</h1>\n<p style="font-size:160%;">This is a paragraph.</p>',
      helperTags: ['style="font-size:300%;"', 'style="font-size:160%;"']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Great sizing! Percentage values like 300% and 160% scale text relative to the browser default.'
  },
  {
    id: 5309,
    curriculumTopic: 'Multi-Property Styling & Alignment',
    questionType: 'code-write',
    text: 'Give <h1> centered blue text (color:blue; text-align:center;), and give <p> centered text on a tomato background (background-color:tomato; text-align:center;)!',
    codeWrite: {
      requiredTokens: ['<h1', 'color:blue', 'text-align:center', '</h1>', '<p', 'background-color:tomato', '</p>'],
      orderedTokens: ['<h1', '</h1>', '<p', '</p>'],
      hint: '<h1 style="color:blue; text-align:center;">Centered Heading</h1>\n<p style="background-color:tomato; text-align:center;">Centered paragraph.</p>',
      starterCode: '<h1>Centered Heading</h1>\n<p>Centered paragraph.</p>',
      expectedCode: '<h1 style="color:blue; text-align:center;">Centered Heading</h1>\n<p style="background-color:tomato; text-align:center;">Centered paragraph.</p>',
      helperTags: ['style="color:blue; text-align:center;"', 'style="background-color:tomato; text-align:center;"']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Fantastic styling! Separating CSS declarations with semicolons lets you combine multiple visual effects on one element.'
  },
  {
    id: 5310,
    curriculumTopic: 'Ultimate Mastery: Styled HTML5 Page From Scratch',
    questionType: 'code-write',
    text: 'Ultimate Mastery Finale! From a blank editor, build a complete HTML5 page with a powderblue <body>, a centered blue <h1>, and a courier <p>!',
    scenario: 'Use <!DOCTYPE html>, <html>, <body style="background-color:powderblue;">, <h1> with color:blue; & text-align:center;, <p> with font-family:courier;, </body>, and </html>.',
    codeWrite: {
      requiredTokens: ['<!doctype html>', '<html>', '<body', 'background-color:powderblue', '<h1', 'color:blue', 'text-align:center', '</h1>', '<p', 'font-family:courier', '</p>', '</body>', '</html>'],
      orderedTokens: ['<!doctype html>', '<html>', '<body', '<h1', '</h1>', '<p', '</p>', '</body>', '</html>'],
      hint: '<!DOCTYPE html>\n<html>\n<body style="background-color:powderblue;">\n<h1 style="color:blue; text-align:center;">This is a heading</h1>\n<p style="font-family:courier;">This is a paragraph.</p>\n</body>\n</html>',
      starterCode: '',
      expectedCode: '<!DOCTYPE html>\n<html>\n<body style="background-color:powderblue;">\n\n<h1 style="color:blue; text-align:center;">This is a heading</h1>\n<p style="font-family:courier;">This is a paragraph.</p>\n\n</body>\n</html>',
      helperTags: ['<!DOCTYPE html>', '<html>', '<body style="background-color:powderblue;">', '<h1 style="color:blue; text-align:center;">', 'This is a heading', '</h1>', '<p style="font-family:courier;">', 'This is a paragraph.', '</p>', '</body>', '</html>']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Ultimate HTML Style Mastery! You combined HTML5 document structure with background-color, color, text-align, and font-family from scratch!'
  }
];

export const QUIZ6_LEVEL_1_QUESTIONS: Question[] = [
  {
    id: 6101,
    curriculumTopic: 'Where Attributes Are Placed',
    questionType: 'multiple-choice',
    text: 'Where do we ALWAYS write HTML attributes?',
    codeSnippet: '<a href="https://www.w3schools.com">Visit W3Schools</a>',
    options: [
      'Inside the start tag (like <a href="...">)',
      'Inside the closing tag (like </a href="...">)',
      'On a separate empty line after the page ends'
    ],
    correctIndex: 0,
    explanation: 'HTML attributes are ALWAYS specified inside the start (opening) tag to give the element extra information!'
  },
  {
    id: 6102,
    curriculumTopic: 'Attribute Name/Value Pairs',
    questionType: 'multiple-choice',
    text: 'How do HTML attributes usually appear inside a tag?',
    options: [
      'In name/value pairs like name="value"',
      'Inside curly brackets like {name}',
      'As plain numbers without words'
    ],
    correctIndex: 0,
    explanation: 'Attributes come in name/value pairs like name="value" — for example, src="img_girl.jpg" or lang="en".'
  },
  {
    id: 6103,
    curriculumTopic: 'The href Attribute (<a>)',
    questionType: 'code-fill',
    text: 'Pick the missing attribute that tells the <a> link where to go:',
    codeFillBefore: '<a ',
    codeFillAfter: '="https://www.w3schools.com">Visit W3Schools</a>',
    options: ['href', 'src', 'title'],
    correctIndex: 0,
    explanation: 'The href attribute on the <a> tag specifies the URL of the page the link goes to!'
  },
  {
    id: 6104,
    curriculumTopic: 'The src & alt Attributes (<img>)',
    questionType: 'multiple-choice',
    text: 'What does the alt attribute do inside <img src="img_girl.jpg" alt="Girl with a jacket">?',
    codeSnippet: '<img src="img_girl.jpg" alt="Girl with a jacket">',
    options: [
      'Shows helpful alternate text if the image cannot be displayed',
      'Makes the picture spin around',
      'Turns the webpage background blue'
    ],
    correctIndex: 0,
    explanation: 'The required alt attribute provides alternate text if the picture fails to load or when a screen reader reads the page!'
  },
  {
    id: 6105,
    curriculumTopic: 'The width and height Attributes',
    questionType: 'code-fill',
    text: 'Which pair of attributes sets an image size in pixels?',
    codeFillBefore: '<img src="img_girl.jpg" ',
    codeFillAfter: '>',
    options: [
      'width="500" height="600"',
      'big="500" tall="600"',
      'lang="500" title="600"'
    ],
    correctIndex: 0,
    explanation: 'The width and height attributes tell the browser how wide and tall the <img> should be in pixels!'
  },
  {
    id: 6106,
    curriculumTopic: 'The title Attribute Tooltip',
    questionType: 'code-write',
    text: 'Add title="I\'m a tooltip" inside the <p> start tag so hovering shows a tooltip!',
    scenario: 'Keep the paragraph text "This is a paragraph." and watch the Live Preview—hover over it to test your tooltip!',
    codeWrite: {
      requiredTokens: ['<p', 'title="', 'tooltip', '</p>'],
      orderedTokens: ['<p', 'title="', '</p>'],
      hint: '<p title="I\'m a tooltip">This is a paragraph.</p>',
      starterCode: '<p>This is a paragraph.</p>',
      expectedCode: '<p title="I\'m a tooltip">This is a paragraph.</p>',
      helperTags: ['title="I\'m a tooltip"']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Well done! The title attribute adds extra info that pops up as a browser tooltip when you mouse over the element.'
  },
  {
    id: 6107,
    curriculumTopic: 'The style Attribute',
    questionType: 'code-write',
    text: 'Use the style attribute to make this paragraph red: style="color:red;"!',
    codeWrite: {
      requiredTokens: ['<p', 'style="', 'color:red', '</p>'],
      orderedTokens: ['<p', 'style="', 'color:red', '</p>'],
      hint: '<p style="color:red;">This is a red paragraph.</p>',
      starterCode: '<p>This is a red paragraph.</p>',
      expectedCode: '<p style="color:red;">This is a red paragraph.</p>',
      helperTags: ['style="color:red;"']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Great attribute coding! The style attribute lets you add colors, fonts, sizes, and more right inside the start tag.'
  },
  {
    id: 6108,
    curriculumTopic: 'The lang Attribute (<html>)',
    questionType: 'code-write',
    text: 'Declare English as the webpage language by adding lang="en" to the <html> tag!',
    codeWrite: {
      requiredTokens: ['<!doctype html>', '<html', 'lang="en"', '<body>', '</body>', '</html>'],
      orderedTokens: ['<!doctype html>', '<html', 'lang="en"', '<body>', '</body>', '</html>'],
      hint: '<!DOCTYPE html>\n<html lang="en">\n<body>\n<h1>Hello!</h1>\n</body>\n</html>',
      starterCode: '<!DOCTYPE html>\n<html>\n<body>\n<h1>Hello!</h1>\n</body>\n</html>',
      expectedCode: '<!DOCTYPE html>\n<html lang="en">\n<body>\n<h1>Hello!</h1>\n</body>\n</html>',
      helperTags: ['lang="en"']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Awesome! Adding lang="en" inside <html> helps browsers and search engines know the language of your webpage.'
  }
];

export const QUIZ6_LEVEL_2_QUESTIONS: Question[] = [
  {
    id: 6201,
    curriculumTopic: 'All HTML Elements Can Have Attributes',
    questionType: 'multiple-choice',
    text: 'Which statement about HTML attributes is TRUE?',
    options: [
      'All HTML elements can have attributes, and they are always placed in the start tag',
      'Only <img> and <a> tags are allowed to have attributes',
      'Attributes must be written inside the closing tag after the slash',
      'Attributes never use an equals (=) sign'
    ],
    correctIndex: 0,
    explanation: 'Every HTML element can have attributes, they always belong in the start tag, and they usually come in name="value" pairs!'
  },
  {
    id: 6202,
    curriculumTopic: 'Relative vs Absolute URLs in src',
    questionType: 'multiple-choice',
    text: 'Which src attribute is a RELATIVE URL (hosted within your own website)?',
    options: [
      '<img src="img_girl.jpg">',
      '<img src="https://www.w3schools.com/images/img_girl.jpg">',
      '<img src="https://example.org/photo.png">',
      '<img src="http://another-site.com/pic.jpg">'
    ],
    correctIndex: 0,
    explanation: 'Relative URLs (like src="img_girl.jpg" or src="/images/img_girl.jpg") omit the domain name and stay safe even if you change domains!'
  },
  {
    id: 6203,
    curriculumTopic: 'Why Relative URLs Are Recommended',
    questionType: 'multiple-choice',
    text: 'Why is it almost always best to use relative URLs instead of linking to external images on another website?',
    options: [
      'External images may be under copyright, removed, or changed without warning, while relative URLs stay under your control',
      'Relative URLs automatically make images twice as bright',
      'External URLs cannot load in modern browsers',
      'Relative URLs do not need quotes'
    ],
    correctIndex: 0,
    explanation: 'Linking to another website\'s image risks copyright issues and broken pictures if the owner moves or deletes it!'
  },
  {
    id: 6204,
    curriculumTopic: 'Broken Image & alt Fallback',
    questionType: 'multiple-choice',
    text: 'If you write <img src="img_typo.jpg" alt="Girl with a jacket"> and img_typo.jpg does not exist, what happens?',
    codeSnippet: '<img src="img_typo.jpg" alt="Girl with a jacket">',
    options: [
      'The browser shows the broken image icon along with the alt text "Girl with a jacket"',
      'The entire webpage crashes and goes blank',
      'The browser hides the page title',
      'The browser automatically downloads a random photo'
    ],
    correctIndex: 0,
    explanation: 'When an image cannot load due to a typo in src or a slow connection, the browser displays the alt text instead!'
  },
  {
    id: 6205,
    curriculumTopic: 'The lang Attribute with Country Code',
    questionType: 'code-fill',
    text: 'Choose the correct lang attribute for English (language) and United States (country):',
    codeFillBefore: '<html ',
    codeFillAfter: '>',
    options: [
      'lang="en-US"',
      'lang="US-en"',
      'language="English"',
      'country="en-US"'
    ],
    correctIndex: 0,
    explanation: 'In lang="en-US", the first two characters (en) define the language and the last two (US) define the country!'
  },
  {
    id: 6206,
    curriculumTopic: 'Lowercase Attributes Best Practice',
    questionType: 'multiple-choice',
    text: 'Although HTML allows <p TITLE="Tip">, why do W3C and W3Schools always recommend lowercase attribute names like title=?',
    options: [
      'Lowercase is cleaner, recommended by W3C, and required by stricter document types like XHTML',
      'Uppercase attribute names cause a syntax crash in Chrome',
      'Lowercase attributes load faster because they use fewer pixels',
      'Uppercase letters cannot be used inside quotes'
    ],
    correctIndex: 0,
    explanation: 'W3C recommends lowercase attribute names (like href, src, alt, title) and demands them in stricter formats like XHTML.'
  },
  {
    id: 6207,
    curriculumTopic: 'Writing href Link Attributes',
    questionType: 'code-write',
    text: 'Turn "Visit W3Schools" into a working link to https://www.w3schools.com using the href attribute!',
    codeWrite: {
      requiredTokens: ['<a', 'href="https://www.w3schools.com"', 'visit w3schools', '</a>'],
      orderedTokens: ['<a', 'href="https://www.w3schools.com"', '</a>'],
      forbiddenTokens: ['url=', '<link', 'src='],
      hint: '<a href="https://www.w3schools.com">Visit W3Schools</a>',
      starterCode: '<a>Visit W3Schools</a>',
      expectedCode: '<a href="https://www.w3schools.com">Visit W3Schools</a>',
      helperTags: ['href="https://www.w3schools.com"']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Spot-on! The href attribute goes inside the opening <a> tag.'
  },
  {
    id: 6208,
    curriculumTopic: 'Image Attributes (src, alt, width, height)',
    questionType: 'code-write',
    text: 'Complete the <img> tag for "img_girl.jpg" with alt="Girl with a jacket", width="500", and height="600"!',
    codeWrite: {
      requiredTokens: ['<img', 'src="img_girl.jpg"', 'alt="girl with a jacket"', 'width="500"', 'height="600"', '>'],
      orderedTokens: ['<img', '>'],
      forbiddenTokens: ['</img>', 'source='],
      hint: '<img src="img_girl.jpg" alt="Girl with a jacket" width="500" height="600">',
      starterCode: '<img src="img_girl.jpg">',
      expectedCode: '<img src="img_girl.jpg" alt="Girl with a jacket" width="500" height="600">',
      helperTags: ['alt="Girl with a jacket"', 'width="500"', 'height="600"']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Awesome! Notice how all four attributes sit cleanly inside the single start tag of <img>.'
  },
  {
    id: 6209,
    curriculumTopic: 'Tooltip & Style Attributes Together',
    questionType: 'code-write',
    text: 'Give this <p> BOTH title="I\'m a tooltip" AND style="color:red;" in its start tag!',
    codeWrite: {
      requiredTokens: ['<p', 'title="', 'style="', 'color:red', '</p>'],
      orderedTokens: ['<p', '</p>'],
      hint: '<p title="I\'m a tooltip" style="color:red;">This is a red paragraph.</p>',
      starterCode: '<p>This is a red paragraph.</p>',
      expectedCode: '<p title="I\'m a tooltip" style="color:red;">This is a red paragraph.</p>',
      helperTags: ['title="I\'m a tooltip"', 'style="color:red;"']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Fantastic! One HTML element can carry multiple attributes in its start tag separated by spaces!'
  },
  {
    id: 6210,
    curriculumTopic: 'Mastery Finale: Broken Image Fallback Test',
    questionType: 'code-write',
    text: 'Write an <img> tag pointing to "img_typo.jpg" with alt="Girl with a jacket" and watch the Live Preview demonstrate the alt fallback!',
    codeWrite: {
      requiredTokens: ['<img', 'src="img_typo.jpg"', 'alt="girl with a jacket"', '>'],
      orderedTokens: ['<img', '>'],
      forbiddenTokens: ['</img>'],
      hint: '<img src="img_typo.jpg" alt="Girl with a jacket">',
      starterCode: '',
      expectedCode: '<img src="img_typo.jpg" alt="Girl with a jacket">',
      helperTags: ['<img', 'src="img_typo.jpg"', 'alt="Girl with a jacket"', '>']
    },
    options: [],
    correctIndex: 0,
    explanation: '100% Attribute Mastery! Even when img_typo.jpg fails to load, the alt text keeps the meaning clear!'
  }
];

export const QUIZ6_LEVEL_3_QUESTIONS: Question[] = [
  {
    id: 6301,
    curriculumTopic: 'Relative URL: Leading Slash vs No Slash',
    questionType: 'multiple-choice',
    text: 'What is the difference between src="img_girl.jpg" and src="/images/img_girl.jpg"?',
    codeSnippet: '<img src="img_girl.jpg">\n<img src="/images/img_girl.jpg">',
    options: [
      'Without a slash is relative to the current page; starting with / is relative to the website domain root',
      'Starting with / means it is an external absolute URL on another website',
      'Without a slash loads PNG files, while / loads JPG files',
      'There is no difference; the / is just decorative'
    ],
    correctIndex: 0,
    explanation: 'Both are relative URLs without a domain name: no leading slash resolves relative to the current page, while leading / resolves from the domain root!'
  },
  {
    id: 6302,
    curriculumTopic: 'Why Missing Quotes Break Multi-Word Values',
    questionType: 'multiple-choice',
    text: 'Why will <p title=Description of W3Schools> NOT display the full tooltip correctly?',
    codeSnippet: '<p title=Description of W3Schools>Hover me</p>',
    options: [
      'Because there are no quotes, the browser stops reading title at the first space and treats "of" and "W3Schools" as separate unknown attributes',
      'Because title attributes cannot contain uppercase letters like W3Schools',
      'Because <p> tags do not support the title attribute',
      'Because title must be placed inside </body>'
    ],
    correctIndex: 0,
    explanation: 'Spaces separate attributes inside a tag! Whenever an attribute value has spaces, quotes are mandatory so the whole phrase stays one value.'
  },
  {
    id: 6303,
    curriculumTopic: 'Single vs Double Quotes Inside Attributes',
    questionType: 'code-fill',
    text: 'If the attribute value itself contains double quotes (John "ShotGun" Nelson), how must you wrap the title attribute?',
    codeFillBefore: '<p ',
    codeFillAfter: '>Author Bio</p>',
    options: [
      'title=\'John "ShotGun" Nelson\'',
      'title="John "ShotGun" Nelson"',
      'title=John "ShotGun" Nelson',
      'title=(John "ShotGun" Nelson)'
    ],
    correctIndex: 0,
    explanation: 'When the value itself contains double quotes, wrap the attribute in single quotes (\'...\')—or vice versa!'
  },
  {
    id: 6304,
    curriculumTopic: 'Language & Country Code Structure',
    questionType: 'multiple-choice',
    text: 'In <html lang="en-US">, what do the first two characters and last two characters represent?',
    codeSnippet: '<!DOCTYPE html>\n<html lang="en-US">\n<body>...</body>\n</html>',
    options: [
      'First two characters ("en") declare the language; last two ("US") declare the country code',
      'First two declare the browser name; last two declare the CSS version',
      'First two declare the font size; last two declare the file type',
      'They are random tracking numbers for search engines'
    ],
    correctIndex: 0,
    explanation: 'In ISO language tags like en-US, the first two letters specify the language (English) and the last two specify the country (United States)!'
  },
  {
    id: 6305,
    curriculumTopic: 'Debugging Unquoted & Uppercase Attributes',
    questionType: 'code-write',
    text: 'Fix BOTH bad practices in this link: lowercase HREF and wrap the URL in double quotes!',
    scenario: 'Follow W3C best practices: lowercase attribute name and quoted value.',
    codeWrite: {
      requiredTokens: ['<a', 'href="https://www.w3schools.com/html/"', 'visit our html tutorial', '</a>'],
      orderedTokens: ['<a', 'href="https://www.w3schools.com/html/"', '</a>'],
      forbiddenTokens: ['href=https'],
      hint: '<a href="https://www.w3schools.com/html/">Visit our HTML tutorial</a>',
      starterCode: '<a HREF=https://www.w3schools.com/html/>Visit our HTML tutorial</a>',
      expectedCode: '<a href="https://www.w3schools.com/html/">Visit our HTML tutorial</a>',
      helperTags: ['href="https://www.w3schools.com/html/"']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Clean HTML! Always use lowercase attribute names and always quote attribute values.'
  },
  {
    id: 6306,
    curriculumTopic: 'Fixing Unquoted Multi-Word title Attribute',
    questionType: 'code-write',
    text: 'Fix the broken tooltip by quoting "Description of W3Schools" inside title="..."!',
    codeWrite: {
      requiredTokens: ['<p', 'title="description of w3schools"', '</p>'],
      orderedTokens: ['<p', 'title="description of w3schools"', '</p>'],
      forbiddenTokens: ['title=description'],
      hint: '<p title="Description of W3Schools">Hover to read the full tooltip!</p>',
      starterCode: '<p title=Description of W3Schools>Hover to read the full tooltip!</p>',
      expectedCode: '<p title="Description of W3Schools">Hover to read the full tooltip!</p>',
      helperTags: ['title="Description of W3Schools"']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Fixed! With double quotes around "Description of W3Schools", all three words remain inside the title tooltip.'
  },
  {
    id: 6307,
    curriculumTopic: 'Converting External URL to Safe Domain-Relative Path',
    questionType: 'code-write',
    text: 'Replace the external absolute URL with the domain-relative path "/images/img_girl.jpg" and keep alt="Girl with a jacket"!',
    codeWrite: {
      requiredTokens: ['<img', 'src="/images/img_girl.jpg"', 'alt="girl with a jacket"', '>'],
      orderedTokens: ['<img', '>'],
      forbiddenTokens: ['https://', '</img>'],
      hint: '<img src="/images/img_girl.jpg" alt="Girl with a jacket">',
      starterCode: '<img src="https://www.w3schools.com/images/img_girl.jpg" alt="Girl with a jacket">',
      expectedCode: '<img src="/images/img_girl.jpg" alt="Girl with a jacket">',
      helperTags: ['src="/images/img_girl.jpg"']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Smart move! Domain-relative paths beginning with / never break if your domain name changes.'
  },
  {
    id: 6308,
    curriculumTopic: 'Combining Image Dimension & Accessibility Attributes',
    questionType: 'code-write',
    text: 'Write a complete <img> tag for "img_girl.jpg" with alt="Girl with a jacket", width="500", and height="600"!',
    codeWrite: {
      requiredTokens: ['<img', 'src="img_girl.jpg"', 'alt="girl with a jacket"', 'width="500"', 'height="600"', '>'],
      orderedTokens: ['<img', '>'],
      forbiddenTokens: ['</img>', 'source='],
      hint: '<img src="img_girl.jpg" alt="Girl with a jacket" width="500" height="600">',
      starterCode: '',
      expectedCode: '<img src="img_girl.jpg" alt="Girl with a jacket" width="500" height="600">',
      helperTags: ['<img', 'src="img_girl.jpg"', 'alt="Girl with a jacket"', 'width="500"', 'height="600"', '>']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Excellent! Every <img> tag should declare src, alt, width, and height in its start tag.'
  },
  {
    id: 6309,
    curriculumTopic: 'Multi-Attribute HTML5 Document Setup',
    questionType: 'code-write',
    text: 'Add lang="en-US" to <html>, style="color:red;" to <p>, and title="I\'m a tooltip" to <p>!',
    codeWrite: {
      requiredTokens: ['<!doctype html>', '<html', 'lang="en-us"', '<body>', '<p', 'style="', 'color:red', 'title="', '</p>', '</body>', '</html>'],
      orderedTokens: ['<!doctype html>', '<html', 'lang="en-us"', '<body>', '<p', '</p>', '</body>', '</html>'],
      hint: '<!DOCTYPE html>\n<html lang="en-US">\n<body>\n<p style="color:red;" title="I\'m a tooltip">This is a red paragraph.</p>\n</body>\n</html>',
      starterCode: '<!DOCTYPE html>\n<html>\n<body>\n<p>This is a red paragraph.</p>\n</body>\n</html>',
      expectedCode: '<!DOCTYPE html>\n<html lang="en-US">\n<body>\n<p style="color:red;" title="I\'m a tooltip">This is a red paragraph.</p>\n</body>\n</html>',
      helperTags: ['lang="en-US"', 'style="color:red;"', 'title="I\'m a tooltip"']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Brilliant! Notice how lang lives on <html> while style and title live on <p>.'
  },
  {
    id: 6310,
    curriculumTopic: 'Ultimate Mastery: All 8 Chapter Attributes From Scratch',
    questionType: 'code-write',
    text: 'Ultimate Attributes Finale! From scratch, build an HTML5 page with <html lang="en">, a styled <p> with title tooltip, a link with href, and an <img> with src, alt, width, and height!',
    scenario: 'Include lang="en", <p style="color:red;" title="Tip">...</p>, <a href="https://www.w3schools.com">Visit W3Schools</a>, and <img src="img_girl.jpg" alt="Girl with a jacket" width="500" height="600">.',
    codeWrite: {
      requiredTokens: ['<!doctype html>', '<html', 'lang="en"', '<body>', '<p', 'style="', 'color:red', 'title="', '</p>', '<a', 'href="https://www.w3schools.com"', '</a>', '<img', 'src="img_girl.jpg"', 'alt="', 'width="500"', 'height="600"', '</body>', '</html>'],
      orderedTokens: ['<!doctype html>', '<html', 'lang="en"', '<body>', '</body>', '</html>'],
      forbiddenTokens: ['</img>', 'url='],
      hint: '<!DOCTYPE html>\n<html lang="en">\n<body>\n<p style="color:red;" title="Tip">Styled tooltip text</p>\n<a href="https://www.w3schools.com">Visit W3Schools</a>\n<img src="img_girl.jpg" alt="Girl with a jacket" width="500" height="600">\n</body>\n</html>',
      starterCode: '',
      expectedCode: '<!DOCTYPE html>\n<html lang="en">\n<body>\n<p style="color:red;" title="Tip">Styled tooltip text</p>\n<a href="https://www.w3schools.com">Visit W3Schools</a>\n<img src="img_girl.jpg" alt="Girl with a jacket" width="500" height="600">\n</body>\n</html>',
      helperTags: ['<!DOCTYPE html>', '<html lang="en">', '<body>', '<p style="color:red;" title="Tip">', '</p>', '<a href="https://www.w3schools.com">', '</a>', '<img src="img_girl.jpg" alt="Girl with a jacket" width="500" height="600">', '</body>', '</html>']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Grandmaster of HTML Attributes! You used lang, style, title, href, src, alt, width, and height cleanly in one complete HTML5 page!'
  }
];

// ============================================================================
// QUIZ 7: HTML STYLES - CSS (Inline, Internal <style>, External <link> & Box Model)
// ============================================================================

export const QUIZ7_LEVEL_1_QUESTIONS: Question[] = [
  {
    id: 7101,
    curriculumTopic: 'What is CSS?',
    text: 'What does CSS stand for?',
    scenario: 'CSS is the magic paintbox that formats colors, fonts, and spacing on a webpage!',
    options: [
      'Cascading Style Sheets',
      'Computer Super Screen',
      'Colorful Story Stickers'
    ],
    correctIndex: 0,
    explanation: 'CSS stands for Cascading Style Sheets! It controls colors, fonts, text sizes, borders, and layout across webpages.'
  },
  {
    id: 7102,
    curriculumTopic: 'What Does "Cascading" Mean?',
    text: 'If you set text color to "blue" on <body>, what happens to headings and paragraphs inside <body>?',
    options: [
      'They also turn blue unless you give them a different color',
      'They disappear from the screen',
      'Only the first letter turns blue'
    ],
    correctIndex: 0,
    explanation: 'Cascading means styles on a parent element (like <body>) pass down to child elements inside it, unless you specify another style!'
  },
  {
    id: 7103,
    curriculumTopic: '3 Ways to Add CSS',
    text: 'Which attribute lets you add Inline CSS directly inside one HTML start tag?',
    options: [
      'style',
      'paint',
      'font'
    ],
    correctIndex: 0,
    explanation: 'Inline CSS uses the style="..." attribute inside a single HTML start tag, like <h1 style="color:blue;">!'
  },
  {
    id: 7104,
    curriculumTopic: 'Internal CSS with <style>',
    questionType: 'code-fill',
    text: 'Choose the right tag to define Internal CSS inside the <head> section!',
    codeFillBefore: '<head>\n  ',
    codeFillAfter: '\n    body { background-color: powderblue; }\n  </style>\n</head>',
    options: [
      '<style>',
      '<css>',
      '<paint>'
    ],
    correctIndex: 0,
    explanation: 'Internal CSS lives inside a <style> element placed in the <head> section of an HTML page!'
  },
  {
    id: 7105,
    curriculumTopic: 'External CSS with <link>',
    questionType: 'code-fill',
    text: 'Which HTML tag connects your webpage to an external CSS file named styles.css?',
    codeFillBefore: '<head>\n  ',
    codeFillAfter: '\n</head>',
    options: [
      '<link rel="stylesheet" href="styles.css">',
      '<a href="styles.css">styles</a>',
      '<img src="styles.css">'
    ],
    correctIndex: 0,
    explanation: 'The <link rel="stylesheet" href="styles.css"> tag inside <head> connects an external .css stylesheet!'
  },
  {
    id: 7106,
    curriculumTopic: 'CSS Border Property',
    text: 'Which CSS property draws a box line around a paragraph or heading?',
    codeSnippet: 'p {\n  border: 2px solid powderblue;\n}',
    options: [
      'border',
      'frame-line',
      'box-paint'
    ],
    correctIndex: 0,
    explanation: 'The CSS border property draws a border (like 2px solid powderblue) around almost any HTML element!'
  },
  {
    id: 7107,
    curriculumTopic: 'CSS Padding vs Margin',
    text: 'Which CSS property adds breathing space INSIDE the border (between the text and the border)?',
    options: [
      'padding',
      'margin',
      'font-size'
    ],
    correctIndex: 0,
    explanation: 'Padding is the cushion of space INSIDE the border, keeping text from touching the border line!'
  },
  {
    id: 7108,
    curriculumTopic: 'CSS Margin Property',
    text: 'Which CSS property adds empty space OUTSIDE the border?',
    options: [
      'margin',
      'padding',
      'color'
    ],
    correctIndex: 0,
    explanation: 'Margin pushes other elements away by adding space OUTSIDE the border!'
  },
  {
    id: 7109,
    curriculumTopic: 'Writing Inline & Internal CSS',
    questionType: 'code-write',
    text: 'Make the <h1> blue and the <p> red using Internal CSS inside <head><style>...</style></head>!',
    scenario: 'Add h1 { color: blue; } and p { color: red; } inside the <style> block.',
    codeWrite: {
      requiredTokens: ['<head>', '<style>', 'h1', 'color:blue', 'p', 'color:red', '</style>', '</head>', '<h1>', '<p>'],
      orderedTokens: ['<head>', '<style>', '</style>', '</head>', '<body>', '</body>'],
      forbiddenTokens: ['text-color:', '<css>'],
      hint: '<head>\n<style>\nh1 { color: blue; }\np { color: red; }\n</style>\n</head>\n<body>\n<h1>This is a heading</h1>\n<p>This is a paragraph.</p>\n</body>',
      starterCode: '<!DOCTYPE html>\n<html>\n<head>\n<style>\n\n</style>\n</head>\n<body>\n<h1>This is a heading</h1>\n<p>This is a paragraph.</p>\n</body>\n</html>',
      expectedCode: '<!DOCTYPE html>\n<html>\n<head>\n<style>\nh1 { color: blue; }\np { color: red; }\n</style>\n</head>\n<body>\n<h1>This is a heading</h1>\n<p>This is a paragraph.</p>\n</body>\n</html>',
      helperTags: ['h1 { color: blue; }', 'p { color: red; }', 'body { background-color: powderblue; }']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Super job! Internal CSS inside <head><style> colors every <h1> and <p> on the page at once!'
  },
  {
    id: 7110,
    curriculumTopic: 'Dual-Tab External Stylesheet Lab',
    questionType: 'code-write',
    text: 'Link styles.css inside <head>, then open the styles.css tab to give body a powderblue background and h1 blue text!',
    scenario: 'Use <link rel="stylesheet" href="styles.css"> in index.html, and pure CSS (no HTML tags!) in styles.css.',
    codeWrite: {
      supportsExternalCss: true,
      requiredTokens: ['<head>', '<link', 'rel="stylesheet"', 'href="styles.css"', '</head>', '<h1>'],
      orderedTokens: ['<head>', '<link', '</head>', '<body>', '</body>'],
      forbiddenTokens: ['</link>'],
      hint: 'In index.html inside <head>: <link rel="stylesheet" href="styles.css">\nIn styles.css: body { background-color: powderblue; } h1 { color: blue; }',
      starterCode: '<!DOCTYPE html>\n<html>\n<head>\n  \n</head>\n<body>\n<h1>My CSS Page</h1>\n<p>Styles come from styles.css!</p>\n</body>\n</html>',
      expectedCode: '<!DOCTYPE html>\n<html>\n<head>\n  <link rel="stylesheet" href="styles.css">\n</head>\n<body>\n<h1>My CSS Page</h1>\n<p>Styles come from styles.css!</p>\n</body>\n</html>',
      helperTags: ['<link rel="stylesheet" href="styles.css">'],
      starterCss: 'body {\n  \n}\nh1 {\n  \n}',
      expectedCss: 'body {\n  background-color: powderblue;\n}\nh1 {\n  color: blue;\n}',
      helperCssTags: ['background-color: powderblue;', 'color: blue;', 'color: red;'],
      requiredCssTokens: ['body{', 'background-color:powderblue', 'h1{', 'color:blue'],
      forbiddenCssTokens: ['<style>', '<head>', '<h1>']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Awesome! Connecting index.html to styles.css with <link> styles your page cleanly from an external file!'
  }
];

export const QUIZ7_LEVEL_2_QUESTIONS: Question[] = [
  {
    id: 7201,
    curriculumTopic: 'Why Use CSS?',
    text: 'Why does CSS save web designers a lot of work on big websites?',
    options: [
      'One external CSS file can control the layout and colors of many HTML pages at once',
      'CSS automatically writes your school essays for you',
      'CSS replaces HTML tags so you never need <h1> or <p>'
    ],
    correctIndex: 0,
    explanation: 'With an external style sheet, changing one .css file updates the look of an entire multi-page website instantly!'
  },
  {
    id: 7202,
    curriculumTopic: 'Three Ways to Insert CSS',
    text: 'Which list correctly names the 3 ways CSS can be added to HTML documents?',
    options: [
      'Inline (style attribute), Internal (<style> in <head>), and External (<link> to a .css file)',
      'Header, Footer, and Body tags',
      'Font, Margin, and Border tags'
    ],
    correctIndex: 0,
    explanation: 'CSS is added via Inline style attributes, an Internal <style> element in <head>, or an External <link> to a .css stylesheet!'
  },
  {
    id: 7203,
    curriculumTopic: 'External .css File Rule',
    text: 'What should NEVER be placed inside an external "styles.css" file?',
    codeSnippet: 'body {\n  background-color: powderblue;\n}\nh1 {\n  color: blue;\n}',
    options: [
      'Any HTML code or tags like <style> or <h1>',
      'Curly braces { } and semicolons ;',
      'Color names like powderblue or red'
    ],
    correctIndex: 0,
    explanation: 'An external style sheet must NOT contain any HTML tags—only pure CSS selectors, properties, and values saved with a .css extension!'
  },
  {
    id: 7204,
    curriculumTopic: 'CSS Cascade Behavior',
    text: 'If body has color: blue; and p has color: red;, what color will a <p> paragraph be?',
    options: [
      'Red, because the more specific <p> rule overrides the inherited body color',
      'Blue, because body always blocks <p>',
      'Purple, because blue and red mix together'
    ],
    correctIndex: 0,
    explanation: 'Parent styles cascade down to children unless you specify something else—so p { color: red; } overrides body color for paragraphs!'
  },
  {
    id: 7205,
    curriculumTopic: 'Internal CSS Placement',
    questionType: 'code-fill',
    text: 'Where inside an HTML page should both <style> and <link> elements be stored?',
    codeFillBefore: '<!DOCTYPE html>\n<html>\n',
    codeFillAfter: '\n  <link rel="stylesheet" href="styles.css">\n</head>',
    options: [
      '<head>',
      '<footer>',
      '<img>'
    ],
    correctIndex: 0,
    explanation: 'Both internal <style> and external <link> elements belong inside the <head> section of an HTML document!'
  },
  {
    id: 7206,
    curriculumTopic: 'CSS Fonts & Sizes',
    questionType: 'code-fill',
    text: 'Fill in the CSS property that makes heading text 300% larger inside <style>:',
    codeFillBefore: 'h1 {\n  color: blue;\n  font-family: verdana;\n  ',
    codeFillAfter: ': 300%;\n}',
    options: [
      'font-size',
      'text-zoom',
      'letter-height'
    ],
    correctIndex: 0,
    explanation: 'The CSS font-size property sets text size (e.g. font-size: 300%;), while font-family sets the typeface!'
  },
  {
    id: 7207,
    curriculumTopic: 'CSS Padding vs Margin',
    text: 'Compare padding: 30px; and margin: 50px; on a paragraph with a border. What is the difference?',
    codeSnippet: 'p {\n  border: 2px solid powderblue;\n  padding: 30px;\n  margin: 50px;\n}',
    options: [
      'padding adds 30px inside the border; margin adds 50px outside the border',
      'margin makes text bigger; padding changes text color',
      'Both properties delete the border'
    ],
    correctIndex: 0,
    explanation: 'Padding creates space between the text and the border (inside), while margin creates space outside the border!'
  },
  {
    id: 7208,
    curriculumTopic: 'External CSS Folder Paths',
    text: 'Which <link> tag loads "styles.css" from the "/html/" folder on the current website?',
    options: [
      '<link rel="stylesheet" href="/html/styles.css">',
      '<link rel="stylesheet" href="https://styles.css">',
      '<style src="/html/styles.css">'
    ],
    correctIndex: 0,
    explanation: 'Starting href with "/html/styles.css" links to the stylesheet inside the html folder of your current website!'
  },
  {
    id: 7209,
    curriculumTopic: 'Internal CSS Practice',
    questionType: 'code-write',
    text: 'Inside <head><style>, style body with background-color: powderblue;, h1 with color: blue; and font-family: verdana;, and p with color: red;!',
    codeWrite: {
      requiredTokens: ['<head>', '<style>', 'body', 'background-color:powderblue', 'h1', 'color:blue', 'font-family:verdana', 'p', 'color:red', '</style>', '</head>'],
      orderedTokens: ['<head>', '<style>', '</style>', '</head>', '<body>', '</body>'],
      forbiddenTokens: ['text-color:', 'font:'],
      hint: '<head>\n<style>\nbody { background-color: powderblue; }\nh1 { color: blue; font-family: verdana; }\np { color: red; }\n</style>\n</head>',
      starterCode: '<!DOCTYPE html>\n<html>\n<head>\n<style>\n\n</style>\n</head>\n<body>\n<h1>Styled Heading</h1>\n<p>Styled paragraph.</p>\n</body>\n</html>',
      expectedCode: '<!DOCTYPE html>\n<html>\n<head>\n<style>\nbody { background-color: powderblue; }\nh1 { color: blue; font-family: verdana; }\np { color: red; }\n</style>\n</head>\n<body>\n<h1>Styled Heading</h1>\n<p>Styled paragraph.</p>\n</body>\n</html>',
      helperTags: ['body { background-color: powderblue; }', 'h1 { color: blue; font-family: verdana; }', 'p { color: red; }']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Clean internal CSS! You styled the whole page and multiple tags neatly inside <head><style>.'
  },
  {
    id: 7210,
    curriculumTopic: 'Dual-Tab External CSS & Box Model',
    questionType: 'code-write',
    text: 'Link styles.css in index.html, then switch to styles.css and give p a border of 2px solid powderblue, padding of 30px, and margin of 50px!',
    scenario: 'Observe how border, inner padding, and outer margin change the paragraph box in the live preview!',
    codeWrite: {
      supportsExternalCss: true,
      requiredTokens: ['<head>', '<link', 'rel="stylesheet"', 'href="styles.css"', '</head>', '<p>'],
      orderedTokens: ['<head>', '<link', '</head>', '<body>', '</body>'],
      forbiddenTokens: ['</link>'],
      hint: 'In index.html inside <head>: <link rel="stylesheet" href="styles.css">\nIn styles.css: p { border: 2px solid powderblue; padding: 30px; margin: 50px; }',
      starterCode: '<!DOCTYPE html>\n<html>\n<head>\n  \n</head>\n<body>\n<h1>Box Model Lesson</h1>\n<p>This paragraph has border, padding, and margin!</p>\n</body>\n</html>',
      expectedCode: '<!DOCTYPE html>\n<html>\n<head>\n  <link rel="stylesheet" href="styles.css">\n</head>\n<body>\n<h1>Box Model Lesson</h1>\n<p>This paragraph has border, padding, and margin!</p>\n</body>\n</html>',
      helperTags: ['<link rel="stylesheet" href="styles.css">'],
      starterCss: 'p {\n  \n}',
      expectedCss: 'p {\n  border: 2px solid powderblue;\n  padding: 30px;\n  margin: 50px;\n}',
      helperCssTags: ['border: 2px solid powderblue;', 'padding: 30px;', 'margin: 50px;'],
      requiredCssTokens: ['p{', 'border:2px solid powderblue', 'padding:30px', 'margin:50px'],
      forbiddenCssTokens: ['<style>', '<p>', '<head>']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Spot on! You linked styles.css and applied border, padding (inside), and margin (outside) using pure CSS!'
  }
];

export const QUIZ7_LEVEL_3_QUESTIONS: Question[] = [
  {
    id: 7301,
    curriculumTopic: 'CSS Inheritance & Cascading',
    text: 'Why is CSS called "Cascading" Style Sheets?',
    options: [
      'A style applied to a parent element cascades down to child elements unless overridden by a child rule',
      'CSS files must always scroll vertically like a waterfall',
      'Every element ignores its parent element styles completely'
    ],
    correctIndex: 0,
    explanation: 'Cascading means parent rules (like body { color: blue; }) flow down to child elements unless a more specific rule overrides them.'
  },
  {
    id: 7302,
    curriculumTopic: 'Inline vs Internal vs External Scope',
    text: 'Which CSS method defines styles for ONE whole HTML page inside its <head> section?',
    options: [
      'Internal CSS using the <style> element',
      'Inline CSS using the style attribute',
      'External CSS using an <a> anchor tag'
    ],
    correctIndex: 0,
    explanation: 'Inline styles one element, Internal <style> styles one HTML page, and External <link> styles many pages across an entire website.'
  },
  {
    id: 7303,
    curriculumTopic: 'Debugging an External .css File',
    text: 'A student saved "styles.css" containing <style> h1 {color: blue;} </style>, and the styles broke. Why?',
    options: [
      'An external .css file must NOT contain any HTML tags like <style>',
      'CSS files cannot use curly braces { }',
      'Blue is not a valid CSS color'
    ],
    correctIndex: 0,
    explanation: 'External .css files must contain pure CSS rules only—never HTML tags such as <style>, <head>, or <h1>!'
  },
  {
    id: 7304,
    curriculumTopic: 'Full URL vs Relative Stylesheet Paths',
    text: 'Which <link> correctly uses an absolute full URL to load an external stylesheet?',
    options: [
      '<link rel="stylesheet" href="https://www.w3schools.com/html/styles.css">',
      '<link rel="stylesheet" href="/html/styles.css">',
      '<link rel="stylesheet" href="styles.css">'
    ],
    correctIndex: 0,
    explanation: 'A full URL starts with https:// and includes the domain name; /html/styles.css and styles.css are relative paths!'
  },
  {
    id: 7305,
    curriculumTopic: 'Style Tag Reference (<style> vs <link>)',
    questionType: 'code-fill',
    text: 'Complete the <head> section to link an external stylesheet located in the same folder:',
    codeFillBefore: '<head>\n  <link ',
    codeFillAfter: ' href="styles.css">\n</head>',
    options: [
      'rel="stylesheet"',
      'type="html"',
      'src="stylesheet"'
    ],
    correctIndex: 0,
    explanation: '<link> needs rel="stylesheet" to tell the browser the linked href file is a CSS style sheet!'
  },
  {
    id: 7306,
    curriculumTopic: 'CSS Font-Family & Sizing',
    questionType: 'code-fill',
    text: 'Complete the CSS rule so all paragraphs use the courier font at 160% size:',
    codeFillBefore: 'p {\n  color: red;\n  ',
    codeFillAfter: '\n  font-size: 160%;\n}',
    options: [
      'font-family: courier;',
      'font: courier;',
      'text-font: courier;'
    ],
    correctIndex: 0,
    explanation: 'CSS uses font-family: (not font: or text-font:) to set font faces like verdana or courier!'
  },
  {
    id: 7307,
    curriculumTopic: 'Box Model Spacing Order',
    text: 'In CSS, if you start at the paragraph text and move outward, what order do you cross?',
    codeSnippet: 'p {\n  border: 2px solid powderblue;\n  padding: 30px;\n  margin: 50px;\n}',
    options: [
      'Text -> Padding (inside) -> Border -> Margin (outside)',
      'Text -> Margin -> Padding -> Border',
      'Border -> Text -> Margin -> Padding'
    ],
    correctIndex: 0,
    explanation: 'Padding sits inside the border around the text; the border wraps the padding; margin sits outside the border!'
  },
  {
    id: 7308,
    curriculumTopic: 'Internal CSS Document Build',
    questionType: 'code-write',
    text: 'Write an HTML5 page with Internal <style> in <head> setting body background-color: powderblue;, h1 to color: blue; font-family: verdana; font-size: 300%;, and p to color: red; font-family: courier; font-size: 160%;!',
    codeWrite: {
      requiredTokens: ['<!doctype html>', '<head>', '<style>', 'background-color:powderblue', 'color:blue', 'font-family:verdana', 'font-size:300%', 'color:red', 'font-family:courier', 'font-size:160%', '</style>', '</head>', '<h1>', '<p>'],
      orderedTokens: ['<!doctype html>', '<html>', '<head>', '<style>', '</style>', '</head>', '<body>', '</body>', '</html>'],
      forbiddenTokens: ['font:', 'text-color:'],
      hint: '<!DOCTYPE html>\n<html>\n<head>\n<style>\nbody { background-color: powderblue; }\nh1 { color: blue; font-family: verdana; font-size: 300%; }\np { color: red; font-family: courier; font-size: 160%; }\n</style>\n</head>\n<body>\n<h1>This is a heading</h1>\n<p>This is a paragraph.</p>\n</body>\n</html>',
      starterCode: '<!DOCTYPE html>\n<html>\n<head>\n<style>\n\n</style>\n</head>\n<body>\n<h1>This is a heading</h1>\n<p>This is a paragraph.</p>\n</body>\n</html>',
      expectedCode: '<!DOCTYPE html>\n<html>\n<head>\n<style>\nbody { background-color: powderblue; }\nh1 { color: blue; font-family: verdana; font-size: 300%; }\np { color: red; font-family: courier; font-size: 160%; }\n</style>\n</head>\n<body>\n<h1>This is a heading</h1>\n<p>This is a paragraph.</p>\n</body>\n</html>',
      helperTags: ['body { background-color: powderblue; }', 'h1 { color: blue; font-family: verdana; font-size: 300%; }', 'p { color: red; font-family: courier; font-size: 160%; }']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Master-level internal CSS! Every rule lives cleanly inside <head><style> and styles the page consistently.'
  },
  {
    id: 7309,
    curriculumTopic: 'Dual-Tab External CSS: Folder Path & Box Model',
    questionType: 'code-write',
    text: 'In index.html, link "/html/styles.css" inside <head>. Then in styles.css, give p a border: 2px solid powderblue;, padding: 30px;, and margin: 50px;!',
    codeWrite: {
      supportsExternalCss: true,
      requiredTokens: ['<head>', '<link', 'rel="stylesheet"', 'href="/html/styles.css"', '</head>', '<body>', '<p>', '</p>', '</body>'],
      orderedTokens: ['<head>', '<link', '</head>', '<body>', '</body>'],
      forbiddenTokens: ['</link>'],
      hint: 'In index.html inside <head>: <link rel="stylesheet" href="/html/styles.css">\nIn styles.css: p { border: 2px solid powderblue; padding: 30px; margin: 50px; }',
      starterCode: '<!DOCTYPE html>\n<html>\n<head>\n  \n</head>\n<body>\n<h1>CSS Box Model</h1>\n<p>Notice the space inside and outside my border.</p>\n</body>\n</html>',
      expectedCode: '<!DOCTYPE html>\n<html>\n<head>\n  <link rel="stylesheet" href="/html/styles.css">\n</head>\n<body>\n<h1>CSS Box Model</h1>\n<p>Notice the space inside and outside my border.</p>\n</body>\n</html>',
      helperTags: ['<link rel="stylesheet" href="/html/styles.css">'],
      starterCss: 'p {\n  \n}',
      expectedCss: 'p {\n  border: 2px solid powderblue;\n  padding: 30px;\n  margin: 50px;\n}',
      helperCssTags: ['border: 2px solid powderblue;', 'padding: 30px;', 'margin: 50px;'],
      requiredCssTokens: ['p{', 'border:2px solid powderblue', 'padding:30px', 'margin:50px'],
      forbiddenCssTokens: ['<style>', '<p>', '<head>']
    },
    options: [],
    correctIndex: 0,
    explanation: 'Flawless folder-relative CSS linking and Box Model spacing!'
  },
  {
    id: 7310,
    curriculumTopic: 'Dual-Tab Capstone: Full External Stylesheet & Cascade',
    questionType: 'code-write',
    text: 'Final CSS Challenge! From scratch in index.html, build a full HTML5 page linked to "styles.css" with an <h1>, a <p>, and an inline red-colored <p>. In styles.css, give body background-color: powderblue; and color: blue;, h1 font-family: verdana;, and p border: 2px solid powderblue; padding: 30px;!',
    scenario: 'Prove you understand External CSS linking, Cascading inheritance from body, inline override, and Box Model spacing!',
    codeWrite: {
      supportsExternalCss: true,
      requiredTokens: ['<!doctype html>', '<html>', '<head>', '<link', 'rel="stylesheet"', 'href="styles.css"', '</head>', '<body>', '<h1>', '<p', 'style="', 'color:red', '</p>', '</body>', '</html>'],
      orderedTokens: ['<!doctype html>', '<html>', '<head>', '<link', '</head>', '<body>', '</body>', '</html>'],
      forbiddenTokens: ['</link>', 'text-color:'],
      hint: 'index.html:\n<!DOCTYPE html>\n<html>\n<head>\n  <link rel="stylesheet" href="styles.css">\n</head>\n<body>\n  <h1>CSS Champion</h1>\n  <p style="color:red;">Inline override wins here!</p>\n</body>\n</html>\n\nstyles.css:\nbody { background-color: powderblue; color: blue; }\nh1 { font-family: verdana; }\np { border: 2px solid powderblue; padding: 30px; }',
      starterCode: '',
      expectedCode: '<!DOCTYPE html>\n<html>\n<head>\n  <link rel="stylesheet" href="styles.css">\n</head>\n<body>\n  <h1>CSS Champion</h1>\n  <p style="color:red;">Inline override wins here!</p>\n</body>\n</html>',
      helperTags: ['<!DOCTYPE html>', '<html>', '<head>', '<link rel="stylesheet" href="styles.css">', '</head>', '<body>', '<h1>CSS Champion</h1>', '<p style="color:red;">Inline override</p>', '</body>', '</html>'],
      starterCss: '',
      expectedCss: 'body {\n  background-color: powderblue;\n  color: blue;\n}\nh1 {\n  font-family: verdana;\n}\np {\n  border: 2px solid powderblue;\n  padding: 30px;\n}',
      helperCssTags: ['body { background-color: powderblue; color: blue; }', 'h1 { font-family: verdana; }', 'p { border: 2px solid powderblue; padding: 30px; }'],
      requiredCssTokens: ['body{', 'background-color:powderblue', 'color:blue', 'h1{', 'font-family:verdana', 'p{', 'border:2px solid powderblue', 'padding:30px'],
      forbiddenCssTokens: ['<style>', '<head>', '<h1>']
    },
    options: [],
    correctIndex: 0,
    explanation: 'CSS Grandmaster! Notice how body color cascades to <h1> while inline style="color:red;" overrides the paragraph, and styles.css handles layout cleanly!'
  }
];




