import { Question, DifficultyLevel } from '../models/quiz.model';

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
