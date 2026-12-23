// Blog utility functions

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  featured_image: string | null;
  category_id: string | null; // Keep for backwards compatibility
  category?: {
    id: string;
    name: string;
    slug: string;
  };
  categories?: {
    id: string;
    name: string;
    slug: string;
  }[]; // New: support multiple categories
  tags: string[] | null;
  meta_title: string | null;
  meta_description: string | null;
  focus_keyword: string | null;
  status: 'draft' | 'published';
  published_at: string | null;
  view_count: number;
  reading_time_minutes: number | null;
  created_at: string;
  updated_at: string;
}

export interface BlogCategory {
  id: string;
  name: string;
  slug: string;
  description: string | null;
}

/**
 * Calculate reading time based on word count
 * Average reading speed: 200 words per minute
 */
export function calculateReadingTime(content: string): number {
  const wordsPerMinute = 200;
  const wordCount = content.trim().split(/\s+/).length;
  return Math.ceil(wordCount / wordsPerMinute);
}

/**
 * Format date for display
 */
export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    // Preserve the published UTC calendar day on both server and browser.
    timeZone: 'UTC',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

/**
 * Generate excerpt from content if not provided
 */
export function generateExcerpt(content: string, maxLength: number = 160): string {
  // Remove markdown formatting for excerpt
  const plainText = content
    .replace(/#{1,6}\s/g, '') // Remove headers
    .replace(/\*\*?(.*?)\*\*?/g, '$1') // Remove bold/italic
    .replace(/\[(.*?)\]\(.*?\)/g, '$1') // Remove links
    .replace(/!\[.*?\]\(.*?\)/g, '') // Remove images
    .trim();
  
  if (plainText.length <= maxLength) {
    return plainText;
  }
  
  return plainText.substring(0, maxLength).trim() + '...';
}

/**
 * Extract first image URL from markdown content
 */
export function extractFirstImage(content: string): string | null {
  // Match markdown image syntax: ![alt](url)
  const imageMatch = content.match(/!\[.*?\]\((.*?)\)/);
  return imageMatch ? imageMatch[1] : null;
}

const EMPLOYER_EDITORIAL_COVERS = new Set([
  'employee-work-visa-poland-hr-prearrival-2027',
  'foreign-employee-job-changes-poland-2027',
  'work-permit-vs-trc-poland-employer-guide-2027',
  'employer-documents-foreign-workers-poland-2027',
  'foreign-employee-permit-renewal-calendar-hr-2027',
  'hiring-foreign-employees-poland-2027-hr-checklist',
]);

// Opt-in by exact slug so existing articles keep their original images.
export function employerEditorialCover(slug: string): string | null {
  return EMPLOYER_EDITORIAL_COVERS.has(slug) ? `/blog-covers/${slug}.webp` : null;
}
