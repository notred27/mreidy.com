import riftingWrappedImg from '../../assets/featured/rifting-wrapped.webp';
import urabotImg from '../../assets/featured/urabot.webp';
import aigcImg from '../../assets/featured/aigc.webp';
import outOfSignalImg from '../../assets/featured/out-of-signal.webp';

import { applications, websites, games } from './ProjectData.js';

// Shown with images on the home page and at the top of the projects page
export const FEATURED_PROJECTS = [
    {
        tag: 'Web · React',
        slug: 'rifting-wrapped',
        title: 'Rifting Wrapped',
        image: riftingWrappedImg,
        imageAlt: 'Rifting Wrapped home page with a Riot ID search form',
        desc: 'See your League of Legends stats and trends. Riot-approved, with 6.2k+ sign-ups.',
        techs: ['React', 'MongoDB', 'Render'],
        github: 'https://github.com/notred27/RiftingWrapped',
        live: 'https://www.riftingwrapped.com',
    },
    {
        tag: 'Game · Unity',
        slug: 'out-of-signal',
        title: 'Out of Signal',
        image: outOfSignalImg,
        imageAlt: 'A swarm of glowing fireflies in a dark cave',
        desc: 'Follow the fireflies to find your way out of a cave. Made for thatgamejam #02, as lead programmer on a team of five.',
        techs: ['Unity', 'C#'],
        live: 'https://notred27.itch.io/out-of-signal',
        liveLabel: 'itch.io',
    },
    {
        tag: 'ML · Research',
        slug: 'aigc',
        title: 'AI-Generated Image Classifiers',
        image: aigcImg,
        imageAlt: 'A face shown half as a photo and half as a camera sensor mosaic',
        desc: 'Spots AI-generated images using deep learning and camera-sensor artifacts. Published at IEEE BigData.',
        techs: ['Python', 'MATLAB', 'IEEE'],
        github: 'https://github.com/notred27/AI-Generated-Image-Classifiers',
        live: 'https://ieeexplore.ieee.org/document/10386096',
        liveLabel: 'Paper',
    },
    {
        tag: 'Chrome · ML',
        slug: 'urabot',
        title: 'URaBOT',
        image: urabotImg,
        imageAlt: 'URaBOT extension settings for showing and hiding likely bot posts',
        desc: 'Flags likely bot posts on Twitter and Bluesky using a fine-tuned DeBERTa V3. 85% accuracy, 0.79 F1.',
        techs: ['JavaScript', 'Transformers'],
        github: 'https://github.com/notred27/URaBOT',
        live: 'https://huggingface.co/spaces/mreidy3/URaBot',
    },
];

const FEATURED_SLUGS = FEATURED_PROJECTS.map(p => p.slug);
const newestFirst = list => [...list].sort((a, b) => b.year - a.year);

// The compact lists under the featured projects, which they don't repeat
export const CATEGORIES = [
    { id: 'applications', title: 'Applications', all: applications },
    { id: 'websites', title: 'Websites', all: websites },
    { id: 'games', title: 'Games', all: games },
].map(c => ({ ...c, projects: newestFirst(c.all.filter(p => !FEATURED_SLUGS.includes(p.path))) }));

export const ALL_PROJECTS = [...applications, ...websites, ...games];

// The order projects appear on the list page, followed by previous/next
export const LIST_ORDER = [
    ...FEATURED_SLUGS.map(slug => ALL_PROJECTS.find(p => p.path === slug)),
    ...CATEGORIES.flatMap(c => c.projects),
];
