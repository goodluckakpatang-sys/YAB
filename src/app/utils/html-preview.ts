export interface PreviewImage {
  src: string;
  alt: string;
  width: number | null;
  height: number | null;
  displayWidth: number;
  displayHeight: number;
  resolvedLocalSrc: string | null;
  isBrokenDemo: boolean;
}

export interface PreviewLink {
  href: string;
  text: string;
  title?: string;
}

export interface SafeInlineStyle {
  backgroundColor?: string;
  color?: string;
  fontFamily?: string;
  fontSize?: string;
  textAlign?: string;
  padding?: string;
  margin?: string;
  borderRadius?: string;
  border?: string;
}

export interface StyledTextItem {
  text: string;
  style: SafeInlineStyle;
  title?: string;
}

export interface BrowserPreview {
  htmlLang: string | null;
  stylesheetHref: string | null;
  isExternalCssApplied: boolean;
  hasInternalStyleBlock: boolean;
  bodyStyle: SafeInlineStyle;
  h1Items: StyledTextItem[];
  h2Items: StyledTextItem[];
  pItems: StyledTextItem[];
  images: PreviewImage[];
  links: PreviewLink[];
  hasOutput: boolean;
}

export type PortfolioBlockKind =
  | 'header'
  | 'section'
  | 'div'
  | 'footer'
  | 'ul'
  | 'li'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'p'
  | 'a'
  | 'img';

export interface PortfolioNode {
  kind: PortfolioBlockKind;
  id?: string;
  style: SafeInlineStyle;
  text?: string;
  title?: string;
  href?: string;
  image?: PreviewImage;
  children: PortfolioNode[];
}

export interface PortfolioDocumentPreview {
  htmlLang: string | null;
  bodyStyle: SafeInlineStyle;
  nodes: PortfolioNode[];
  hasOutput: boolean;
}

export function parseStyleDeclarations(rawStyle: string): SafeInlineStyle {
  const style: SafeInlineStyle = {};
  if (!rawStyle) return style;

  const safeValRegex = /^[a-zA-Z0-9\s,%#.-]+$/;
  const declarations = rawStyle.split(';');
  for (const decl of declarations) {
    const colonIdx = decl.indexOf(':');
    if (colonIdx === -1) continue;
    const prop = decl.slice(0, colonIdx).trim().toLowerCase();
    const val = decl.slice(colonIdx + 1).trim();
    if (!val || !safeValRegex.test(val)) continue;

    if (prop === 'background-color') {
      style.backgroundColor = val;
    } else if (prop === 'color') {
      style.color = val;
    } else if (prop === 'font-family') {
      style.fontFamily = val;
    } else if (prop === 'font-size') {
      style.fontSize = val;
    } else if (prop === 'text-align') {
      style.textAlign = val;
    } else if (prop === 'padding') {
      style.padding = val;
    } else if (prop === 'margin') {
      style.margin = val;
    } else if (prop === 'border-radius') {
      style.borderRadius = val;
    } else if (prop === 'border') {
      style.border = val;
    }
  }
  return style;
}

export function parseInlineStyle(attrs: string): SafeInlineStyle {
  const styleAttrMatch = /\bstyle\s*=\s*(?:"([^"]*)"|'([^']*)')/i.exec(attrs);
  const rawStyle = styleAttrMatch ? (styleAttrMatch[1] ?? styleAttrMatch[2] ?? '') : '';
  return parseStyleDeclarations(rawStyle);
}

interface ParsedStylesheetRules {
  body: SafeInlineStyle;
  h1: SafeInlineStyle;
  h2: SafeInlineStyle;
  p: SafeInlineStyle;
  a: SafeInlineStyle;
}

function createEmptyRules(): ParsedStylesheetRules {
  return { body: {}, h1: {}, h2: {}, p: {}, a: {} };
}

function mergeStyleRules(target: ParsedStylesheetRules, cssText: string): void {
  const withoutComments = cssText.replace(/\/\*[\s\S]*?\*\//g, ' ');
  const ruleRegex = /([^{}]+)\{([^}]*)\}/g;
  let match = ruleRegex.exec(withoutComments);
  while (match !== null) {
    const rawSelector = (match[1] || '').trim().toLowerCase();
    const declarations = parseStyleDeclarations(match[2] || '');
    const selectors = rawSelector.split(',').map((s) => s.trim());
    for (const sel of selectors) {
      if (sel === 'body') {
        target.body = { ...target.body, ...declarations };
      } else if (sel === 'h1') {
        target.h1 = { ...target.h1, ...declarations };
      } else if (sel === 'h2') {
        target.h2 = { ...target.h2, ...declarations };
      } else if (sel === 'p') {
        target.p = { ...target.p, ...declarations };
      } else if (sel === 'a') {
        target.a = { ...target.a, ...declarations };
      }
    }
    match = ruleRegex.exec(withoutComments);
  }
}

function applyCascadeWithInheritance(
  bodyStyle: SafeInlineStyle,
  elementCssRule: SafeInlineStyle,
  inlineStyle: SafeInlineStyle
): SafeInlineStyle {
  const inherited: SafeInlineStyle = {};
  if (bodyStyle.color) inherited.color = bodyStyle.color;
  if (bodyStyle.fontFamily) inherited.fontFamily = bodyStyle.fontFamily;
  if (bodyStyle.textAlign) inherited.textAlign = bodyStyle.textAlign;
  return {
    ...inherited,
    ...elementCssRule,
    ...inlineStyle
  };
}

function parseAttrValue(attrs: string, attrName: string): string {
  const regex = new RegExp(`\\b${attrName}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'i');
  const match = regex.exec(attrs);
  if (!match) return '';
  return (match[1] ?? match[2] ?? '').trim();
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'");
}

function buildPreviewImage(attrs: string): PreviewImage {
  const src = parseAttrValue(attrs, 'src');
  const alt = parseAttrValue(attrs, 'alt');
  const widthMatch = /\bwidth\s*=\s*["']?(\d+)["']?/i.exec(attrs);
  const heightMatch = /\bheight\s*=\s*["']?(\d+)["']?/i.exec(attrs);

  const parsedW = widthMatch ? Number(widthMatch[1]) : null;
  const parsedH = heightMatch ? Number(heightMatch[1]) : null;

  const displayWidth = parsedW ? Math.min(Math.max(parsedW, 72), 250) : 140;
  const displayHeight = parsedH ? Math.min(Math.max(parsedH, 72), 185) : 130;

  let resolvedLocalSrc: string | null = null;
  const lowerSrc = src.toLowerCase();
  const isBrokenDemo = lowerSrc.includes('typo') || lowerSrc.includes('missing') || lowerSrc.includes('broken');
  if (!isBrokenDemo) {
    if (lowerSrc.includes('trophy')) {
      resolvedLocalSrc = '/images/champion_trophy_gold.jpg';
    } else if (lowerSrc.includes('hero')) {
      resolvedLocalSrc = '/images/hero_kids_coding.jpg';
    } else if (lowerSrc.includes('avatar') || lowerSrc.includes('student')) {
      resolvedLocalSrc = '/images/portfolio_student_avatar.jpg';
    } else if (lowerSrc.includes('showcase') || lowerSrc.includes('desk')) {
      resolvedLocalSrc = '/images/portfolio_project_showcase.jpg';
    }
  }

  return {
    src,
    alt,
    width: parsedW,
    height: parsedH,
    displayWidth,
    displayHeight,
    resolvedLocalSrc,
    isBrokenDemo
  };
}

export function parseHtmlPreview(rawHtml: string, externalCss = ''): BrowserPreview {
  const h1Items: StyledTextItem[] = [];
  const h2Items: StyledTextItem[] = [];
  const pItems: StyledTextItem[] = [];
  const images: PreviewImage[] = [];
  const links: PreviewLink[] = [];

  const htmlMatch = /<html\b([^>]*)>/i.exec(rawHtml);
  const htmlLang = htmlMatch ? (parseAttrValue(htmlMatch[1] || '', 'lang') || null) : null;

  // Detect <link rel="stylesheet" href="...">
  let stylesheetHref: string | null = null;
  let isExternalCssApplied = false;
  const linkRegex = /<link\b([^>]*)>/gi;
  let linkMatch = linkRegex.exec(rawHtml);
  while (linkMatch !== null) {
    const attrs = linkMatch[1] || '';
    const rel = parseAttrValue(attrs, 'rel').toLowerCase();
    const href = parseAttrValue(attrs, 'href');
    if (rel === 'stylesheet' && href) {
      stylesheetHref = href;
      const lowerHref = href.toLowerCase();
      if (lowerHref.endsWith('.css') && externalCss.trim().length > 0) {
        isExternalCssApplied = true;
      }
    }
    linkMatch = linkRegex.exec(rawHtml);
  }

  // Parse internal <style>...</style> blocks and external CSS in document order
  const cssRules = createEmptyRules();
  let hasInternalStyleBlock = false;

  const headTokenRegex = /<style\b[^>]*>([\s\S]*?)<\/style>|<link\b([^>]*)>/gi;
  let headToken = headTokenRegex.exec(rawHtml);
  while (headToken !== null) {
    if (headToken[1] !== undefined) {
      hasInternalStyleBlock = true;
      mergeStyleRules(cssRules, headToken[1]);
    } else if (headToken[2] !== undefined && isExternalCssApplied) {
      const attrs = headToken[2] || '';
      const rel = parseAttrValue(attrs, 'rel').toLowerCase();
      const href = parseAttrValue(attrs, 'href').toLowerCase();
      if (rel === 'stylesheet' && href.endsWith('.css')) {
        // Ignore accidental HTML tags if student typed HTML into styles.css
        const cleanedCss = externalCss.replace(/<[^>]+>/g, '');
        mergeStyleRules(cssRules, cleanedCss);
      }
    }
    headToken = headTokenRegex.exec(rawHtml);
  }

  const bodyMatch = /<body\b([^>]*)>/i.exec(rawHtml);
  const inlineBodyStyle = bodyMatch ? parseInlineStyle(bodyMatch[1] || '') : {};
  const bodyStyle: SafeInlineStyle = { ...cssRules.body, ...inlineBodyStyle };

  const h1Regex = /<h1\b([^>]*)>([\s\S]*?)<\/h1>/gi;
  let match = h1Regex.exec(rawHtml);
  while (match !== null) {
    const text = decodeHtmlEntities((match[2] || '').replace(/<[^>]+>/g, '').trim());
    if (text) {
      const attrs = match[1] || '';
      h1Items.push({
        text,
        style: applyCascadeWithInheritance(bodyStyle, cssRules.h1, parseInlineStyle(attrs)),
        title: parseAttrValue(attrs, 'title') || undefined
      });
    }
    match = h1Regex.exec(rawHtml);
  }

  const h2Regex = /<h2\b([^>]*)>([\s\S]*?)<\/h2>/gi;
  let h2Match = h2Regex.exec(rawHtml);
  while (h2Match !== null) {
    const text = decodeHtmlEntities((h2Match[2] || '').replace(/<[^>]+>/g, '').trim());
    if (text) {
      const attrs = h2Match[1] || '';
      h2Items.push({
        text,
        style: applyCascadeWithInheritance(bodyStyle, cssRules.h2, parseInlineStyle(attrs)),
        title: parseAttrValue(attrs, 'title') || undefined
      });
    }
    h2Match = h2Regex.exec(rawHtml);
  }

  const pRegex = /<p\b([^>]*)>([\s\S]*?)<\/p>/gi;
  let pMatch = pRegex.exec(rawHtml);
  while (pMatch !== null) {
    const text = decodeHtmlEntities((pMatch[2] || '').replace(/<[^>]+>/g, '').trim());
    if (text) {
      const attrs = pMatch[1] || '';
      pItems.push({
        text,
        style: applyCascadeWithInheritance(bodyStyle, cssRules.p, parseInlineStyle(attrs)),
        title: parseAttrValue(attrs, 'title') || undefined
      });
    }
    pMatch = pRegex.exec(rawHtml);
  }

  const aRegex = /<a\b([^>]*)>([\s\S]*?)<\/a>/gi;
  let aMatch = aRegex.exec(rawHtml);
  while (aMatch !== null) {
    const attrs = aMatch[1] || '';
    const href = parseAttrValue(attrs, 'href');
    const title = parseAttrValue(attrs, 'title') || undefined;
    const text = decodeHtmlEntities((aMatch[2] || '').replace(/<[^>]+>/g, '').trim());
    if (text || href) {
      links.push({ href, text, title });
    }
    aMatch = aRegex.exec(rawHtml);
  }

  const imgRegex = /<img\b([^>]*)>/gi;
  let imgMatch = imgRegex.exec(rawHtml);
  while (imgMatch !== null) {
    images.push(buildPreviewImage(imgMatch[1] || ''));
    imgMatch = imgRegex.exec(rawHtml);
  }

  const hasBodyStyle = Object.keys(bodyStyle).length > 0;
  return {
    htmlLang,
    stylesheetHref,
    isExternalCssApplied,
    hasInternalStyleBlock,
    bodyStyle,
    h1Items,
    h2Items,
    pItems,
    images,
    links,
    hasOutput:
      !!htmlLang ||
      hasBodyStyle ||
      h1Items.length > 0 ||
      h2Items.length > 0 ||
      pItems.length > 0 ||
      images.length > 0 ||
      links.length > 0
  };
}

const ALLOWED_PORTFOLIO_TAGS = new Set<string>([
  'header',
  'section',
  'div',
  'footer',
  'ul',
  'li',
  'h1',
  'h2',
  'h3',
  'p',
  'a',
  'img'
]);

const CONTAINER_TAGS = new Set<string>(['header', 'section', 'div', 'footer', 'ul']);

export function parsePortfolioDocument(rawHtml: string): PortfolioDocumentPreview {
  const htmlMatch = /<html\b([^>]*)>/i.exec(rawHtml);
  const htmlLang = htmlMatch ? (parseAttrValue(htmlMatch[1] || '', 'lang') || null) : null;

  const bodyMatch = /<body\b([^>]*)>/i.exec(rawHtml);
  const bodyStyle = bodyMatch ? parseInlineStyle(bodyMatch[1] || '') : {};

  // Strip <!DOCTYPE>, <html>, </html>, <body>, </body>, <head>...</head>, <script>...</script>
  const cleaned = rawHtml
    .replace(/<!DOCTYPE[^>]*>/gi, '')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<head[\s\S]*?<\/head>/gi, '')
    .replace(/<\/?(?:html|body)\b[^>]*>/gi, '');

  const rootNodes: PortfolioNode[] = [];
  const stack: PortfolioNode[] = [];

  const tokenRegex = /<\/?([a-zA-Z0-9]+)\b([^>]*)>/g;
  let lastIndex = 0;
  let m = tokenRegex.exec(cleaned);

  while (m !== null) {
    const fullMatch = m[0];
    const tagName = (m[1] || '').toLowerCase();
    const attrs = m[2] || '';
    const isClosing = fullMatch.startsWith('</');

    if (m.index > lastIndex && stack.length > 0) {
      const textChunk = decodeHtmlEntities(cleaned.slice(lastIndex, m.index).replace(/\s+/g, ' ').trim());
      if (textChunk) {
        const top = stack[stack.length - 1];
        top.text = top.text ? `${top.text} ${textChunk}` : textChunk;
      }
    }
    lastIndex = tokenRegex.lastIndex;

    if (ALLOWED_PORTFOLIO_TAGS.has(tagName)) {
      if (isClosing) {
        for (let i = stack.length - 1; i >= 0; i--) {
          if (stack[i].kind === tagName) {
            stack.splice(i);
            break;
          }
        }
      } else if (tagName === 'img') {
        const imgNode: PortfolioNode = {
          kind: 'img',
          style: parseInlineStyle(attrs),
          image: buildPreviewImage(attrs),
          children: []
        };
        if (stack.length > 0) {
          stack[stack.length - 1].children.push(imgNode);
        } else {
          rootNodes.push(imgNode);
        }
      } else {
        const node: PortfolioNode = {
          kind: tagName as PortfolioBlockKind,
          id: parseAttrValue(attrs, 'id') || undefined,
          style: parseInlineStyle(attrs),
          title: parseAttrValue(attrs, 'title') || undefined,
          href: tagName === 'a' ? parseAttrValue(attrs, 'href') : undefined,
          children: []
        };
        if (stack.length > 0) {
          stack[stack.length - 1].children.push(node);
        } else {
          rootNodes.push(node);
        }
        // Only keep container & text elements on stack until their closing tag
        if (!fullMatch.endsWith('/>')) {
          stack.push(node);
        }
      }
    }
    m = tokenRegex.exec(cleaned);
  }

  // Handle unclosed text if user is mid-typing a tag
  if (lastIndex < cleaned.length && stack.length > 0) {
    const trailing = decodeHtmlEntities(cleaned.slice(lastIndex).replace(/<[^>]*$/g, '').trim());
    if (trailing && !CONTAINER_TAGS.has(stack[stack.length - 1].kind)) {
      const top = stack[stack.length - 1];
      top.text = top.text ? `${top.text} ${trailing}` : trailing;
    }
  }

  const hasBodyStyle = Object.keys(bodyStyle).length > 0;
  return {
    htmlLang,
    bodyStyle,
    nodes: rootNodes,
    hasOutput: !!htmlLang || hasBodyStyle || rootNodes.length > 0
  };
}
