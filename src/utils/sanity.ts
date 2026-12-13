const BULLET_MARKER = /^\s*(?:[-*•–]\s+)/;

// Turns portable text into bullet points: one bullet per block, and one more
// per line break inside a block, so pasted multi-paragraph text still renders as a list.
export const portableTextToBulletPoints = (portableText: any[]): string[] => {
    if (!Array.isArray(portableText)) return [];

    return portableText
        .flatMap((block) => {
            if (block._type !== 'block' || !block.children) return [];
            const text = block.children.map((child: any) => child.text).join('');
            return text.split(/\r?\n+/);
        })
        .map((line: string) => line.replace(BULLET_MARKER, '').trim())
        .filter(Boolean);
};

// Sanity date fields are date-only strings (YYYY-MM-DD). Parse and format them in UTC,
// otherwise the month moves back by one in time zones west of UTC (for example 2024-01-01 in Brazil).
export const dateStringToLocaleDate = (dateString: string, locale: string): string => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', timeZone: 'UTC' };

    if (!dateString) return '';

    return new Date(dateString).toLocaleDateString(locale, options);
};
