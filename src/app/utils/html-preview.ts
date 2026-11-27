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
}

export interface StyledTextItem {
  text: string;
  style: SafeInlineStyle;
  title?: string;
}

export interface BrowserPreview {
  htmlLang: string | null;
  bodyStyle: SafeInlineStyle;
  h1Items: StyledTextItem[];
  h2Items: StyledTextItem[];
  pItems: StyledTextItem[];
  images: PreviewImage[];
  links: PreviewLink[];
  hasOutput: boolean;
}

export function parseInlineStyle(attrs: string): SafeInlineStyle {
  const style: SafeInlineStyle = {};
  const styleAttrMatch = /\bstyle\s*=\s*(?:"([^"]*)"|'([^']*)')/i.exec(attrs);
  const rawStyle = styleAttrMatch ? (styleAttrMatch[1] ?? styleAttrMatch[2] ?? '') : '';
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
    }
  }
  return style;
}

function parseAttrValue(attrs: string, attrName: string): string {
  const regex = new RegExp(`\\b${attrName}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'i');
  const match = regex.exec(attrs);
  if (!match) return '';
  return (match[1] ?? match[2] ?? '').trim();
}

export function parseHtmlPreview(rawHtml: string): BrowserPreview {
  const h1Items: StyledTextItem[] = [];
  const h2Items: StyledTextItem[] = [];
  const pItems: StyledTextItem[] = [];
  const images: PreviewImage[] = [];
  const links: PreviewLink[] = [];

  const htmlMatch = /<html\b([^>]*)>/i.exec(rawHtml);
  const htmlLang = htmlMatch ? (parseAttrValue(htmlMatch[1] || '', 'lang') || null) : null;

  const bodyMatch = /<body\b([^>]*)>/i.exec(rawHtml);
  const bodyStyle = bodyMatch ? parseInlineStyle(bodyMatch[1] || '') : {};

  const h1Regex = /<h1\b([^>]*)>([\s\S]*?)<\/h1>/gi;
  let match = h1Regex.exec(rawHtml);
  while (match !== null) {
    const text = (match[2] || '').replace(/<[^>]+>/g, '').trim();
    if (text) {
      const attrs = match[1] || '';
      h1Items.push({
        text,
        style: parseInlineStyle(attrs),
        title: parseAttrValue(attrs, 'title') || undefined
      });
    }
    match = h1Regex.exec(rawHtml);
  }

  const h2Regex = /<h2\b([^>]*)>([\s\S]*?)<\/h2>/gi;
  let h2Match = h2Regex.exec(rawHtml);
  while (h2Match !== null) {
    const text = (h2Match[2] || '').replace(/<[^>]+>/g, '').trim();
    if (text) {
      const attrs = h2Match[1] || '';
      h2Items.push({
        text,
        style: parseInlineStyle(attrs),
        title: parseAttrValue(attrs, 'title') || undefined
      });
    }
    h2Match = h2Regex.exec(rawHtml);
  }

  const pRegex = /<p\b([^>]*)>([\s\S]*?)<\/p>/gi;
  let pMatch = pRegex.exec(rawHtml);
  while (pMatch !== null) {
    const text = (pMatch[2] || '').replace(/<[^>]+>/g, '').trim();
    if (text) {
      const attrs = pMatch[1] || '';
      pItems.push({
        text,
        style: parseInlineStyle(attrs),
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
    const text = (aMatch[2] || '').replace(/<[^>]+>/g, '').trim();
    if (text || href) {
      links.push({ href, text, title });
    }
    aMatch = aRegex.exec(rawHtml);
  }

  const imgRegex = /<img\b([^>]*)>/gi;
  let imgMatch = imgRegex.exec(rawHtml);
  while (imgMatch !== null) {
    const attrs = imgMatch[1] || '';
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
      }
    }

    images.push({
      src,
      alt,
      width: parsedW,
      height: parsedH,
      displayWidth,
      displayHeight,
      resolvedLocalSrc,
      isBrokenDemo
    });
    imgMatch = imgRegex.exec(rawHtml);
  }

  const hasBodyStyle = Object.keys(bodyStyle).length > 0;
  return {
    htmlLang,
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
