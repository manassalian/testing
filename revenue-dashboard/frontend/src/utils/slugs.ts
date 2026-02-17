/**
 * Slugify a string for URL usage
 * Example: "EG Construction Site (Main)" -> "eg-construction-site-main"
 */
export function slugify(text: string): string {
    if (!text) return '';
    return text
        .toString()
        .toLowerCase()
        .trim()
        .replace(/[\s\W-]+/g, '-') // Replace spaces, non-word chars and dashes with a single dash
        .replace(/^-+|-+$/g, ''); // Remove leading/trailing dashes
}

/**
 * Deslugify a string for display (approximate)
 * Example: "eg-construction-site" -> "Eg Construction Site"
 */
export function deslugify(slug: string): string {
    if (!slug) return '';
    return slug
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}
