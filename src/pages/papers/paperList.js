import { PaperData } from './data';

// Every thumbnail's URL, so a paper only has to name its file
const thumbs = import.meta.glob('../../assets/paper_thumbs/*', { eager: true, import: 'default' });
export const thumbFor = paper => thumbs['../../assets/paper_thumbs/' + paper.image];

export const venueOf = paper => ({ ieee: 'IEEE', arxiv: 'arXiv' })[paper.location];
export const isPublished = paper => paper.location !== '';

// A paper gets its own page once there is something to put on it
export const hasPage = paper => Boolean(paper.caseStudy) || paper.description.length > 0;

// In the order the publications page lists them, followed by previous/next
export const PAPER_PAGES = [
    ...PaperData.filter(isPublished),
    ...PaperData.filter(p => !isPublished(p)),
].filter(hasPage);
