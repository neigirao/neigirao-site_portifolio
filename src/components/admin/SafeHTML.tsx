/**
 * SafeHTML Component
 * 
 * Renderiza HTML de forma segura usando DOMPurify.
 */

import DOMPurify from 'dompurify';

interface SafeHTMLProps {
  html: string;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
  /** Level of the surrounding heading; article bodies start beneath the H1. */
  headingBase?: number;
}

export function SafeHTML({ html, className, as: Component = 'div', headingBase = 2 }: SafeHTMLProps) {
  const inlineOnly = /^(h[1-6]|p|span)$/.test(Component);
  const fragment = DOMPurify.sanitize(html, {
    ALLOWED_TAGS: inlineOnly
      ? ['b', 'i', 'em', 'strong', 'a', 'br']
      : ['b', 'i', 'em', 'strong', 'a', 'p', 'br', 'ul', 'ol', 'li', 'blockquote', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6'],
    ALLOWED_ATTR: ['href', 'target', 'rel', 'class'],
    RETURN_DOM_FRAGMENT: true,
  });

  // Preserve relative nesting while removing skipped levels and extra page H1s.
  const ancestors: number[] = [];
  const base = Math.max(1, Math.min(5, headingBase));
  fragment.querySelectorAll('h1,h2,h3,h4,h5,h6').forEach(heading => {
    const originalLevel = Number(heading.tagName.slice(1));
    while (ancestors.length && ancestors[ancestors.length - 1] >= originalLevel) ancestors.pop();
    ancestors.push(originalLevel);
    const replacement = document.createElement(heading.textContent?.trim() ? `h${Math.min(6, base + ancestors.length)}` : 'p');
    replacement.innerHTML = heading.innerHTML;
    heading.replaceWith(replacement);
  });
  const container = document.createElement('div');
  container.append(fragment);

  return (
    <Component
      className={className}
      dangerouslySetInnerHTML={{ __html: container.innerHTML }}
    />
  );
}
