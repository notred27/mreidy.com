import urabot from '../../assets/projectPreview/urabot.png';
import urabotArch from '../../assets/caseStudy/urabot-arch.webp';
import urabotFlag from '../../assets/caseStudy/urabot-flag.webp';
import urabotCalibration from '../../assets/caseStudy/urabot-calibration.webp';
import aigc from '../../assets/projectPreview/AIGC.png';
import aigcBayer from '../../assets/caseStudy/aigc-bayer.webp';
import aigcFeatures from '../../assets/caseStudy/aigc-features.webp';
import aigcRoc from '../../assets/caseStudy/aigc-roc.webp';
import urready from '../../assets/projectPreview/urready.png';
import fileshare from '../../assets/projectPreview/fileshare.PNG';
import graph from '../../assets/projectPreview/graph.png';
import percPhases from '../../assets/caseStudy/perc-phases.webp';
import percEstimates from '../../assets/caseStudy/perc-estimates.webp';
import percCube from '../../assets/caseStudy/perc-cube.webp';

import fone from '../../assets/projectPreview/fone.png';
import maggle from '../../assets/projectPreview/maggle.png';
import wrapped from '../../assets/projectPreview/wrapped.png';
import mreidy from '../../assets/projectPreview/mreidy.png';

import coremera from '../../assets/projectPreview/coremera.png';
import flame from '../../assets/stills/flame.webp';
import flameClip from '../../assets/clips/flame.mp4';
import flameEnemies from '../../assets/caseStudy/flame-enemies.webp';
import flameDragon from '../../assets/caseStudy/flame-dragon.webp';
import flameThumb from '../../assets/thumbs/flame.webp';
import underPressureThumb from '../../assets/thumbs/under-pressure.webp';
import mreidyThumb from '../../assets/thumbs/mreidy.webp';
import rwSummary from '../../assets/caseStudy/rw-summary.webp';
import rwKills from '../../assets/caseStudy/rw-kills.webp';
import rwShare from '../../assets/caseStudy/rw-share.webp';
import outOfSignal from '../../assets/projectPreview/out-of-signal.webp';
import oosFireflies from '../../assets/caseStudy/oos-fireflies.webp';
import oosWater from '../../assets/caseStudy/oos-water.webp';
import oosSky from '../../assets/caseStudy/oos-sky.webp';
import outOfSignalThumb from '../../assets/thumbs/out-of-signal.webp';
import revolution from '../../assets/projectPreview/revolution.png';
import revolutionThumb from '../../assets/thumbs/revolution.webp';
import underPressure from '../../assets/stills/under-pressure.webp';
import underPressureClip from '../../assets/clips/under-pressure.mp4';
import upCockpit from '../../assets/caseStudy/up-cockpit.webp';
import upMeter from '../../assets/caseStudy/up-meter.webp';
import upTv from '../../assets/caseStudy/up-tv.webp';
import turingTrouble from '../../assets/projectPreview/tt.png';
import ttScreens from '../../assets/caseStudy/tt-screens.webp';
import twoTris from '../../assets/projectPreview/tris-logo.png';
import trisScreens from '../../assets/caseStudy/tris-screens.webp';
import catan from '../../assets/projectPreview/catan.png';

import mmash from '../../assets/projectPreview/movie-mash.png'
import nw from '../../assets/projectPreview/nw.png'
import nwWelcome from '../../assets/caseStudy/nw-welcome.webp'
import nwChoices from '../../assets/caseStudy/nw-choices.webp'
import nwInterior from '../../assets/caseStudy/nw-interior.webp'
import tir from '../../assets/projectPreview/tir.png'
import sts2 from '../../assets/projectPreview/sts2.png'
import mtg from '../../assets/projectPreview/mtg-bot.png'
import invoice from '../../assets/projectPreview/invoice.png'
import mandel from '../../assets/projectPreview/mandel.png'
import notes from '../../assets/projectPreview/notes.png'


export const applications = [
    {
        path: 'urabot',
        title: 'URaBOT',
        summary: 'Chrome extension that flags likely bot posts on Twitter and Bluesky',
        image: urabot,
        year: 2025,
        github: 'https://github.com/notred27/URaBOT',
        live: 'https://huggingface.co/spaces/mreidy3/URaBot',
        description:
            'Chrome extension for real-time bot detection on Twitter and Bluesky. Uses a fine-tuned DeBERTa V3 model trained on 37k+ tweets, achieving 85% accuracy and a 0.79 F1 score. Supports both a remote Gradio API and a locally-hosted Docker backend for privacy.',
        highlights: [
            'Fine-tuned DeBERTa V3 on 37k+ tweets — 85% accuracy, 0.79 F1',
            'Supports local Docker deployment or remote Hugging Face Spaces API',
            'Manifest V3 Chrome extension with seamless in-page UI',
        ],
        caseStudy: {
            glance: [
                { label: 'Role', value: 'Chrome extension, model fine-tuning, calibration and evaluation' },
                { label: 'Team', value: 'Built with Daniel Reilly, who prepared the data, defined the efficiency metric and trained the neural network' },
                { label: 'School', value: 'University of Rochester' },
                { label: 'Models', value: 'DeBERTa V3 (base and xsmall), DistilBERT and a small neural network' },
                { label: 'Data', value: 'Over 37,000 tweets labeled as bot or human' },
            ],
            goal: 'Built-in bot detectors still let a lot of generated content through, and many third-party tools only check the accounts that follow you. We wanted to judge individual tweets as they appear in a feed, fast enough to decide before someone finishes reading, with a model small enough to run on a laptop.',
            contributions: [
                {
                    title: 'Chrome extension',
                    text: 'The extension reads tweets from the page as they appear, sends them to the classifier behind an API, and writes the result back into the feed. Users can show a bot likelihood score on each tweet, or hide anything above a threshold they choose.',
                    image: urabotArch,
                    imageAlt: 'Tweet text moves from Twitter through the browser extension to the classifier, and the result returns to the page',
                    caption: 'How a tweet travels through URaBOT. Figure from the project report',
                },
                {
                    title: 'Model fine-tuning',
                    text: 'Without paid API access, the models could only use what is visible on the page: the tweet text, handle, verification status and like count, joined with separator tokens. I fine-tuned three transformer encoders on this input, tuning learning rates and tracking runs in Weights & Biases.',
                    image: urabotFlag,
                    imageAlt: 'A hidden tweet replaced by a bot warning, with a 96% score in the corner',
                    caption: 'A tweet hidden as likely bot content. Figure from the project report',
                },
                {
                    title: 'Calibration',
                    text: 'Because the score is shown to users, it needed to behave like a real probability. I plotted calibration curves and applied Platt scaling, which reduced how much the model undersold its high scores, though it became more overconfident near the middle of the range.',
                    image: urabotCalibration,
                    imageAlt: 'Calibration curves for the model before and after Platt scaling, compared with the ideal diagonal',
                    caption: 'Calibration of DeBERTa V3 before and after Platt scaling. Figure from the project report',
                },
                {
                    title: 'Evaluation',
                    text: 'I compared accuracy, F1 score and decision speed across the models, then tested them on outside datasets from 2019. They held up on one, where DeBERTa V3 reached 91% accuracy, and failed on the other, where no model passed 60%. One likely reason is that bot behavior differs between those years and the training data.',
                },
            ],
            outcome: 'DeBERTa V3 Base did best, with 85.3% test accuracy, a 0.79 F1 score and about 0.22 seconds per decision. Nine people tried the extension, and seven said it identified bot content with decent accuracy. They also wanted to know why a tweet was flagged. After the project report, URaBOT gained Bluesky support, a hosted API on Hugging Face Spaces and a Docker image for running it locally.',
        },
        tags: ['JavaScript', 'Python', 'Flask', 'PyTorch', 'HuggingFace', 'Docker', 'ManifestV3', 'Web Scraping', 'Deep Learning'],
    },
    {
        path: 'aigc',
        title: 'AI Image Classifier',
        summary: 'Classifiers that detect AI-generated images, published at IEEE BigData 2023',
        image: aigc,
        year: 2023,
        github: 'https://github.com/notred27/AI-Generated-Image-Classifiers',
        live: 'https://ieeexplore.ieee.org/document/10386096',
        liveLabel: 'Paper',
        description: 'Research into telling AI-generated images apart from camera photos, comparing three fine-tuned CNNs with classifiers built on the traces of Color Filter Array (CFA) interpolation. Published at the IEEE International Conference on Big Data 2023.',
        highlights: ['Published at IEEE BigData 2023','Fine-tuned CNNs reached up to 86% accuracy on a diverse 2,800-image dataset','CFA-based feature extraction that classifies without deep learning'],
        caseStudy: {
            glance: [
                { label: 'Role', value: 'Project lead and lead author' },
                { label: 'Lab', value: 'University of Rochester' },
                { label: 'Team', value: 'Co-authored with Henry Mallon and Dr. Jiebo Luo (advisor)' },
                { label: 'Methods', value: 'Three CNNs and two CFA-based classifiers' },
                { label: 'Published', value: 'IEEE International Conference on Big Data 2023' },
            ],
            goal: 'AI-generated images are getting hard to tell apart from real photos by eye, which makes them an easy tool for misinformation and false evidence. We set out to test whether deep learning, or the way digital cameras build an image, could tell the two apart.',
            contributionsTitle: 'The approach',
            contributions: [
                {
                    title: 'The camera fingerprint',
                    text: 'Most digital cameras record only one color per pixel, through a color filter array such as the 2x2 Bayer pattern, and estimate the other two from neighboring pixels. That interpolation links nearby pixels in a predictable way. Images from GANs and diffusion models never pass through a sensor, so they should not carry the same relationships.',
                    image: aigcBayer,
                    imageAlt: 'A 2x2 Bayer array and the red, green and blue sampling patterns it produces',
                    caption: 'A Bayer array and the patterns it samples. Figure from the paper, © 2023 IEEE',
                },
                {
                    title: 'Re-interpolation features',
                    text: 'Each image is reduced to an approximation of its raw sensor data, then rebuilt with four interpolation algorithms: bilinear, bicubic, smooth hue and gradient-corrected linear. The percent error between the original and the rebuilt image gives two features. A single score is classified with a threshold, and the red, green and blue errors from the closest algorithm feed a small neural network.',
                    image: aigcFeatures,
                    imageAlt: 'Pipeline from an input image through four interpolation algorithms to error scores',
                    caption: 'Building the two features from one image. Figure from the paper, © 2023 IEEE',
                },
                {
                    title: 'Deep learning comparison',
                    text: 'ResNet50, DenseNet121 and InceptionV3 were adapted to give a real or generated answer. We built two datasets from Kaggle sources: a sparse one with faces only, and a diverse one of about 2,800 images that adds more faces, cats and dogs, and more generators. Training on one and testing on both showed how well each method carried over to unfamiliar images.',
                },
                {
                    title: 'Evaluating the thresholds',
                    text: 'We compared every interpolation algorithm across the arrangements of the Bayer array. Bicubic interpolation worked best for thresholding, while the arrangement made little difference.',
                    image: aigcRoc,
                    imageAlt: 'ROC curves for thresholding classifiers using the four interpolation algorithms',
                    caption: 'ROC curves for the four algorithms. Figure from the paper, © 2023 IEEE',
                },
            ],
            outcome: 'Trained on the diverse dataset, the CNNs reached 84.6% to 86.1% accuracy, with InceptionV3 highest. The CFA threshold, which uses no deep learning, reached 76.4% on the sparse dataset and 73.6% on the diverse one, and the CFA neural network reached 86.8% on the sparse dataset. The CNNs scored 100% on sparse test data after training on it, a sign of overfitting, and fell to 82% to 83% on the diverse set. The study was limited by dataset size, the four algorithms tested and the unpublished details of real camera pipelines. It was published at IEEE BigData 2023.',
        },
        tags: ['Python', 'MATLAB', 'PyTorch', 'ResNet-50', 'Deep Learning', 'Computer Vision'],
    },
    {
        path: 'mtg-bot',
        title: 'MTG Ranking Bot',
        summary: 'Discord bot that tracks Commander match history and player rankings',
        image: mtg,
        year: 2026,
        github: 'https://github.com/notred27/MTG-Ranking-Bot',
        live: null,
        description:
            'Discord bot for tracking Commander (Magic: The Gathering) match history, player placements, and ELO-style rankings. Backed by a persistent SQLite database and containerized with Docker for easy self-hosting.',
        highlights: [
            'Tracks full Commander match history and player rankings',
            'Persistent SQLite backend with Docker deployment',
            'Discord slash command interface',
        ],
        tags: ['Python', 'Discord', 'SQLite', 'Docker'],
    },
    {
        path: 'fileshare',
        title: 'Simple Fileshare',
        summary: 'File sharing over a local network, built on Python sockets',
        image: fileshare,
        year: 2024,
        github: "https://github.com/notred27/SimpleFileshare",
        live: null,
        description:
            'Lightweight peer-to-peer file sharing tool built with Python TCP/IP sockets and a browser-based frontend. Designed for local network transfers without third-party services.',
        highlights: [
            'Raw TCP/IP socket implementation — no third-party transfer libraries',
            'Browser-based UI served from a local Python server',
            'Designed in Figma before implementation',
        ],
        tags: ['Python', 'HTML/CSS', 'TCP/IP Sockets', 'Figma'],
    },
    {
        path: 'invoice',
        title: 'Invoice Constructor',
        summary: 'Builds and exports invoices from a simple form',
        image: invoice,
        year: 2026,
        github: "https://github.com/notred27/Invoice-Constructor",
        live: null,
        description:
            'React + TypeScript tool for generating and exporting professional invoices. Built with Vite for fast local development, with a clean UI for adding line items, client details, and totals.',
        highlights: [
            'Generates printable/exportable invoices from a form UI',
            'TypeScript for type-safe form state management',
            'Built with Vite for fast dev and optimized builds',
        ],
        tags: ['TypeScript', 'React', 'Vite', 'HTML/CSS'],
    },
    {
        path: 'graph',
        title: 'Bond Percolation Visualizer',
        summary: 'Simulates where large clusters suddenly appear in random graphs',
        image: graph,
        year: 2025,
        github: "https://github.com/notred27/BondPercolationSimulator",
        live: "https://github.com/notred27/BondPercolationSimulator/blob/main/Math_Final_Report.pdf",
        liveLabel: 'Report',
        description:
            'Python simulations and interactive viewers for bond percolation: keep each edge of a graph with probability p and watch for the point where a large connected cluster suddenly appears. Written up with estimates of that critical probability for square, triangle, cube and complete graphs.',
        highlights: [
            'Estimated critical probabilities for six lattices and complete graphs',
            'Interactive viewers with a probability slider, lattice choice and random seeds',
        ],
        caseStudy: {
            glance: [
                { label: 'Role', value: 'Solo project: report, simulations and interactive viewers' },
                { label: 'Subject', value: 'Graph theory and probability' },
                { label: 'Graphs', value: 'Square, triangle and cube lattices, and complete graphs of 50, 100 and 150 vertices' },
                { label: 'Written', value: 'Final report, May 2025' },
            ],
            goal: 'In bond percolation, every edge of a graph is kept with probability p. Below a critical value the open edges form small scattered clusters, and above it a giant one is likely. That value has been proven for some flat lattices but is still unknown for the cube lattice, so I set out to study the theory and estimate it by simulation.',
            contributionsTitle: 'The approach',
            contributions: [
                {
                    title: 'The theory',
                    text: 'The report works through why the critical probability of the square lattice must fall strictly between 0 and 1, by counting open paths from the origin and closed circuits in the dual lattice. It then outlines how duality arguments led to the proof that the exact value is one half.',
                    image: percPhases,
                    imageAlt: 'Four square lattices at p of 0.10, 0.37, 0.48 and 0.50, where the highlighted cluster grows from nothing to most of the grid',
                    caption: 'The cluster around the origin in a 100x100 lattice as p rises',
                },
                {
                    title: 'Simulations',
                    text: 'For the lattices, I measured the size of the cluster containing the center point across a range of p, averaged over 30 trials, on 200x200 square and triangle grids and a 35x35x35 cube. For complete graphs, which match Erdős–Rényi random graphs, I tracked the largest component over 100 trials. Each estimate comes from where the curve starts to climb steeply.',
                    image: percEstimates,
                    imageAlt: 'Mean cluster size against p for the cube, triangle and square lattices, each rising sharply near its known critical value',
                    caption: 'Cluster size against p, with known critical values dashed',
                },
                {
                    title: 'Interactive viewers',
                    text: 'A Matplotlib viewer lets you move p with a slider and switch between square, triangle and cube lattices. A breadth-first search highlights the connected cluster, starting from the center or from one side, and a new seed redraws the experiment. A second viewer colors the components of a complete graph.',
                    image: percCube,
                    imageAlt: 'Interactive viewer showing a cube lattice with one highlighted cluster, a p slider and lattice options',
                    caption: 'The cube lattice in the interactive viewer',
                },
            ],
            outcome: 'The estimates landed close to the known or accepted values: 0.485 for the square lattice (exact value 0.5), 0.329 for the triangle lattice (0.347) and 0.255 for the cube (about 0.249). For complete graphs of 50, 100 and 150 vertices they were 0.027, 0.013 and 0.0076, against the expected 0.020, 0.010 and 0.0067. Much more precise estimates would need far larger simulations.',
        },
        tags: ['Python', 'NumPy', 'NetworkX', 'Matplotlib'],
    },
    {
        path: 'urready',
        title: 'You\'re Ready',
        summary: 'Alerts University of Rochester students when a closed course opens up',
        image: urready,
        year: 2023,
        github: "https://github.com/notred27/YoureReady",
        live: null,
        description:
            'Desktop app that scrapes the University of Rochester course registration system and notifies users when a closed course opens up. Built with Selenium for scraping and Tkinter for the GUI.',
        highlights: [
            'Polls UR\'s course system and alerts on seat availability',
            'Selenium-based scraper with configurable poll intervals',
            'Tkinter GUI for managing watched courses',
        ],
        tags: ['Python', 'Selenium', 'Tkinter', 'Web Scraping'],
    },
    {
        path: 'mandelbrot',
        title: 'Mandelbrot Visualizer',
        summary: 'Pan and zoom explorer for the Mandelbrot set, in Java Swing',
        image: mandel,
        year: 2022,
        github: "https://github.com/notred27/mandel",
        live: null,
        description:
            'Interactive Mandelbrot set explorer built with Java Swing. Supports panning and zooming into the fractal with real-time rendering.',
        highlights: [
            'Real-time Mandelbrot rendering with configurable iteration depth',
            'Pan and zoom navigation via slider inputs',
        ],
        tags: ['Java', 'Swing'],
    },
    {
        path: 'notes-app',
        title: 'Notes App',
        summary: 'Desktop notes app with local storage and connections between notes',
        image: notes,
        year: 2022,
        github: "https://github.com/notred27/NotesApp",
        live: null,
        description:
            'Simple desktop notes application built with Java Swing. Supports creating, editing, saving, and deleting notes with persistent local storage.',
        highlights: [
            'CRUD note management with local file persistence',
            'Create connections between nodes, store information, and view node relations',
        ],
        tags: ['Java', 'Swing'],
    },
];


// ─── WEBSITES ────────────────────────────────────────────────────────────────

export const websites = [
    {
        path: 'rifting-wrapped',
        title: 'Rifting Wrapped',
        summary: 'League of Legends stats and trends, with 6.2k+ sign-ups',
        image: wrapped,
        year: 2024,
        yearLabel: '2024 – present',
        github: 'https://github.com/notred27/RiftingWrapped',
        live: 'https://www.riftingwrapped.com',
        description:
            'A League of Legends year in review. Enter a Riot ID to see your champions, hours played, best and worst games and where you got kills and died, for the whole year or just this week.',
        highlights: [
            '6.2k+ sign-ups — Riot Games approved',
            'Automated match scraping pipeline via GitHub Actions cron jobs',
            'Interactive heatmaps, champion stats, and performance breakdowns',
        ],
        tags: ['React', 'Flask', 'MongoDB', 'Riot API', 'AWS Amplify', 'Render', 'GitHub Actions', 'JavaScript', 'HTML/CSS'],
        caseStudy: {
            glance: [
                { label: 'Role', value: 'Solo developer' },
                { label: 'Timeline', value: '2024 – present' },
                { label: 'Players', value: '6.2k+ sign-ups' },
                { label: 'Hosting', value: 'React on AWS Amplify, a Flask API on Render and MongoDB Atlas' },
                { label: 'Riot API', value: 'Site reviewed and approved for a key, with a production key pending' },
            ],
            goal: 'Inspired by Spotify Wrapped, I wanted a way for my friends and me to compete against each other. I also wanted to learn React, reverse proxies, cron jobs, API management and SEO by building something real.',
            contributions: [
                {
                    title: 'The recap',
                    text: 'A slideshow walks each player through their year one stat at a time and ends on a summary they can share.',
                    image: rwSummary,
                    imageAlt: 'Summary card showing champion, hours played, objectives, favorite role and kill and death maps',
                    caption: 'My own 2026 summary card',
                },
                {
                    title: 'Database design',
                    text: 'This was the hardest problem: balancing how much match data to collect against what was worth keeping. Only the stats a Wrapped needs are saved.',
                    image: rwKills,
                    imageAlt: 'Kill statistics beside a heatmap of kill locations on the game map',
                    caption: 'Stored kill positions become a heatmap',
                },
                {
                    title: 'New players and rate limits',
                    text: "My API key limits how quickly I can fetch matches. New players join a queue that a scheduled GitHub Actions job works through every 10 minutes, taking them first. While traffic is high, a new Wrapped starts from the player's newest 50 games.",
                },
                {
                    title: 'Monitoring and uptime',
                    text: 'This was my first full-stack project on my own, so setting up end-to-end monitoring and keeping the site consistently up were hard at the start.',
                },
                {
                    title: 'Sharing and SEO',
                    text: "Share links come with a preview image made from the player's own highlights, so a recap is easy to pass to friends.",
                    image: rwShare,
                    imageAlt: 'Final slide with share buttons beside the link preview for a recap',
                    caption: 'The last slide and its link preview',
                },
            ],
            outcome: 'Rifting Wrapped grew slowly to 2,000 users, then went viral and gained more than 4,000 overnight. It is still growing.',
        },
    },
	  {
        path: 'movie-mash',
        title: 'Movie Mash',
        summary: 'Search for films, view details and save ratings',
        image: mmash,
        year: 2025,
        github: "https://github.com/notred27/MovieMash",
        live: null,
        description:
            'Movie browsing and rating web app built with PHP and MySQL. Users can search for films, view details, and save ratings to a persistent database.',
        highlights: [
            'Server-side rendering with PHP and a MySQL relational database',
            'Designed in Figma with a cinematic visual style',
        ],
        tags: ['PHP', 'MySQL', 'JavaScript', 'HTML/CSS', 'Figma', 'Docker'],
    },
    {
        path: 'fone',
        title: 'Fone',
        summary: "Social music feed where friends post what they're listening to",
        image: fone,
        year: 2023,
        github: "https://github.com/notred27/Fone",
        live: "https://main.dtrjhr0w2mwu1.amplifyapp.com/",
        description:
            'Social music sharing app built with React and Firebase. Users can sign in with Google, post what they\'re listening to, and browse friends\' recent tracks in a real-time feed.',
        highlights: [
            'Real-time feed with Google Auth and Firebase backend',
            'Designed end-to-end in Figma before implementation',
        ],
        tags: ['React', 'Firebase', 'Google Auth', 'JavaScript', 'HTML/CSS', 'Figma'],
    },
    {
        path: 'maggle',
        title: 'Maggle',
        summary: 'A Heardle-style guessing game built from your Spotify playlists',
        image: maggle,
        year: 2023,
        github: "https://github.com/notred27/Maggle",
        live: "https://aws-deployment.dhqsr5m8z3m6j.amplifyapp.com/login",
        description:
            'A Heardle-like game based on your Spotify playlists! Users guess songs from their Spotify playlists by listening to progressively longer segments of a track.  ',
        highlights: [
            'OAuth Spotify integration for personalized experiences',
            'Designed in Figma with a music-forward visual style',
        ],
        tags: ['React', 'Spotify API', 'JavaScript', 'HTML/CSS', 'Figma'],
    },

    {
        path: 'mreidy',
        title: 'mreidy.com',
        summary: 'This portfolio site, built with React on AWS Amplify',
        image: mreidy,
        thumb: mreidyThumb,
        year: 2024,
        github: null,
        live: 'https://www.mreidy.com',
        description:
            'This portfolio site! Built with React and deployed on AWS Amplify. Designed in Figma with a focus on clean typography, dark-mode aesthetics, and smooth navigation.',
        highlights: [
            'Designed in Figma before implementation',
            'Deployed on AWS Amplify with CI/CD from GitHub',
            'Custom lazy-loading image system and responsive layout',
        ],
        tags: ['React', 'AWS Amplify', 'JavaScript', 'HTML/CSS', 'Figma'],
    },
];


// ─── GAMES ───────────────────────────────────────────────────────────────────

export const games = [
    {
        path: 'out-of-signal',
        title: 'No Signal',
        summary: '3D exploration game about following fireflies out of a cave, made for thatgamejam #02',
        image: outOfSignal,
        thumb: outOfSignalThumb,
        year: 2026,
        github: null,
        live: 'https://notred27.itch.io/out-of-signal',
        liveLabel: 'itch.io',
        video: 'https://www.youtube.com/watch?v=GJRTwJ6wiew',
        description:
            'An exploration game by Waffle Works Games. Lost in the woods and focused on technology, you fall into a cave, then follow the fireflies and explore nature to find your way back out.',
        highlights: [
            'Lead programmer on a team of five, made in one week',
            'Boids flocking for the fireflies, plus water and sky shaders',
            'Theme music composed by Jason Grace',
        ],
        tags: ['Unity', 'C#'],
        caseStudy: {
            glance: [
                { label: 'Role', value: 'Lead programmer' },
                { label: 'Studio', value: 'Waffle Works Games' },
                { label: 'Team', value: '1 level designer and producer, 2 programmers and 2 artists' },
                { label: 'Engine', value: 'Unity, with C#' },
                { label: 'Timeline', value: 'One week' },
                { label: 'Music', value: 'Theme composed by Jason Grace' },
                { label: 'Jam', value: "thatgamejam #02, thatgamecompany's game jam" },
            ],
            goal: 'Turn a player focused on technology back toward nature: lost in a cave, they find the way out by exploring and following the fireflies.',
            contributions: [
                {
                    title: 'Firefly flocking',
                    text: 'I implemented a Boids system for the fireflies, with each one steering by its neighbors. They have two states: hovering around a marker while still keeping their spacing, or flocking freely anywhere inside a set boundary. To save performance, the same fireflies are reused between sections instead of spawning more.',
                    image: oosFireflies,
                    imageAlt: 'A loose swarm of glowing fireflies in a dark cave',
                    caption: 'The swarm in flight',
                },
                {
                    title: 'Water shader',
                    text: 'I wrote the shaders for the water that runs through the cave. It fakes shoreline foam by calculating where the water intersects the surrounding meshes, and uses noise for surface texture and the look of movement.',
                    image: oosWater,
                    imageAlt: 'A channel of water running between cave rocks, with fireflies ahead',
                    caption: 'Water below the path',
                },
                {
                    title: 'Sky shader',
                    text: 'I wrote the shader for the starry sky seen through the openings above the cave. The stars stay in fixed positions and twinkle over time.',
                    image: oosSky,
                    imageAlt: 'A purple night sky full of stars through an opening in the rocks',
                    caption: 'The sky near the way out',
                },
            ],
            outcome: 'We submitted the game to thatgamejam #02. It is free to download for Windows on itch.io.',
        },
    },
    {
        path: 'revolution',
        title: 'Revolution',
        summary: 'Puzzle game about restoring the world’s light before your energy runs out, made for GMTK Game Jam 2026',
        image: revolution,
        thumb: revolutionThumb,
        year: 2026,
        github: null,
        live: 'https://notred27.itch.io/revolution',
        liveLabel: 'itch.io',
        description:
            'A 3D game built in Godot for GMTK Game Jam 2026. You are responsible for all the light in the world, and have to complete the mini-games in four gears to restore energy before yours runs out. I was the lead programmer on a team of five.',
        highlights: [
            'Lead programmer on a team of five',
            'Four mini-games that restore energy, with one harder hidden puzzle',
            'Made for GMTK Game Jam 2026, playable on Windows and macOS',
        ],
        tags: ['Godot'],
    },
  
    
    {
        path: 'trauma-informed-responses',
        title: 'Trauma Informed Responses',
        summary: 'Training simulation for social work education, submitted for an Epic MegaGrant',
        image: tir,
        year: 2025,
        github: null,
        live: null,
        description:
            'A training simulation for social work education, built by Waffle Works Games in Unreal Engine 5. Players work through difficult conversations and learn how to respond.',
        highlights: [
            'Lead programmer on the NPC systems, dialogue engine and levels',
            'Built in Unreal Engine 5 with visual scripting',
            'Submitted for an Epic MegaGrant, with a funding decision pending',
        ],
        tags: ['Unreal Engine 5', 'Blueprints', 'Blender'],
        caseStudy: {
            glance: [
                { label: 'Role', value: 'Lead programmer' },
                { label: 'Studio', value: 'Waffle Works Games' },
                { label: 'Team', value: '2 coders, 2 advisors, 1 artist and 1 producer' },
                { label: 'Engine', value: 'Unreal Engine 5, with visual scripting' },
                { label: 'Status', value: 'Submitted for an Epic MegaGrant' },
            ],
            goal: 'Give social workers a place to practice difficult conversations and learn the appropriate responses.',
            // Each contribution can also take image, imageAlt and caption
            contributions: [
                { title: 'NPC systems', text: 'I created the main systems behind the characters players talk to.' },
                { title: 'Dialogue engine', text: 'I built the engine that runs the conversations in the simulation.' },
                { title: 'Level implementation', text: 'I implemented the levels in Unreal Engine 5.' },
            ],
            outcome: 'The project has been submitted for an Epic MegaGrant, and we are waiting to hear whether it will be funded.',
        },
    },
{
        path: 'neighborhood-watch',
        title: 'Neighborhood Watch',
        summary: 'Pixel-art narrative RPG about surveillance and agency',
        image: nw,
        year: 2025,
        yearLabel: '2025 – 2026',
        github: null,
        live: null,
        video: 'https://www.youtube.com/watch?v=RGmVB_68H9k',
        description:
            'A pixel-art narrative RPG about surveillance and agency, made in Godot by Waffle Works Games in collaboration with Stephen Schottenfield, an English professor at the University of Rochester, and based on his story and characters. You play a newcomer getting to know the neighbors, and your choices matter.',
        highlights: [
            'State machines for the player character and NPCs',
            'Dialogue events for camera pans, quests and character animations',
            'Scene loading and transitions',
        ],
        caseStudy: {
            glance: [
                { label: 'Role', value: 'Lead programmer' },
                { label: 'Studio', value: 'Waffle Works Games' },
                { label: 'Team', value: '2 programmers, 2 artists and 1 narrative designer' },
                { label: 'Engine', value: 'Godot, with the Dialogic dialogue system' },
                { label: 'Timeline', value: 'June 2025 – May 2026' },
                { label: 'Status', value: 'Demo release pending, alongside the book' },
            ],
            goal: 'Bring a University of Rochester English professor’s story and characters, which explore surveillance and agency, into a game where the player’s choices matter.',
            contributions: [
                {
                    title: 'Character state machines',
                    text: 'I built the state machine that drives the main character and the NPCs.',
                    image: nwWelcome,
                    imageAlt: 'A hooded character outside a purple house while a neighbor named Martha explains a housewarming custom',
                    caption: 'A welcome from Martha, from an earlier build',
                },
                {
                    title: 'Dialogue events',
                    text: 'I added interaction hooks into Dialogic, so that conversations can trigger custom events. These drive a camera panning system, the quest system and character animations, and open the way to other kinds of interaction.',
                    image: nwChoices,
                    imageAlt: 'Two dialogue choices while talking to a neighbor named Molla outside her house',
                    caption: 'Choosing a reply to Molla, from an earlier build',
                },
                {
                    title: 'Scene loading and transitions',
                    text: 'I implemented how scenes load and how the game moves between them, such as from the street into a house.',
                    image: nwInterior,
                    imageAlt: 'A cosy room with bookshelves and a chandelier, with a prompt asking whether to leave an invitation',
                    caption: 'Inside a house, from an earlier build',
                },
            ],
            outcome: 'A demo is waiting to be released alongside the corresponding book, once it is published.',
        },
        tags: ['Godot', 'Dialogic', 'C#', 'GDScript'],
    },
	  {
        path: 'sts2-mod',
        title: 'Slay The Spire 2 Mod',
        summary: 'Live damage tracker for you and your teammates',
        image: sts2,
        year: 2025,
        github: "https://github.com/notred27/sts2_damage_tracker",
        live: null,
        description:
            'A mod for Slay The Spire 2 built with Godot and Harmony patching. Adds a live tracker to view how much damage you and your teammates do.',
        highlights: [
            'Runtime patching via Harmony (.NET) to modify base game behavior',
            'Compatible with multiplayer (as of v0.101.0-beta).',
        ],
        tags: ['Godot', 'C#', 'Harmony', '.NET'],
    },
    {
        path: 'coremera',
        title: 'Coremera',
        summary: '3D auto-battler with custom C# systems and original models',
        image: coremera,
        year: 2024,
        github: null,
        live: null,
        description:
            'A 3D auto-battler game built in Godot with custom C# gameplay systems and original 3D assets modeled in Blender.',
        highlights: [
            'Custom gameplay systems built in C# with Godot',
            'Original 3D models and animations from Blender',
        ],
        tags: ['Godot', 'C#', 'Blender', "GDScript"],
    },
    {
        path: 'flames-legacy',
        title: "Flame's Legacy",
        summary: '3D combat game that won 1st place overall at the Xcalibur’25 game jam',
        image: flame,
        clip: flameClip,
        thumb: flameThumb,
        year: 2025,
        github: "https://github.com/YAGOTAGO/Flames-Legacy",
        live: "https://tdavies.itch.io/flames-legacy",
        liveLabel: 'itch.io',
        video: 'https://www.youtube.com/watch?v=CGpzrqKR2Yg',
        description:
            "A first-person boss fight made in Godot in 32 hours for the Xcalibur’25 game jam, where it won 1st place overall. Armed with a sword and shield, you take on the dragon Sir Flaps-a-lot.",
        highlights: [
            '1st Place Overall — Xcalibur’25 Game Jam',
            'Dragon animations and state machine',
            'Health, hitbox, hurtbox, blocking and stamina systems',
        ],
        caseStudy: {
            glance: [
                { label: 'Role', value: 'Programmer' },
                { label: 'Team', value: '2 programmers and 2 artists' },
                { label: 'Engine', value: 'Godot, with GDScript' },
                { label: 'Timeline', value: '32 hours' },
                { label: 'Award', value: '1st place overall, Xcalibur’25 Game Jam' },
            ],
            goal: 'The kingdom has relied on a dragon for protection for a thousand years, at the price of a princess every hundred. Now the dragon has turned, and the player has to defeat it.',
            contributions: [
                {
                    title: 'The dragon',
                    text: 'I programmed the animations and state machine for the dragon, Sir Flaps-a-lot. On the ground it picks at random between idling, tail attacks, swipes and fireballs, and after a run of moves it takes off, circles the arena and lands again.',
                    image: flameDragon,
                    imageAlt: 'A large red dragon in front of the player, under its health bar',
                    caption: 'Sir Flaps-a-lot on the ground',
                },
                {
                    title: 'Health, hitboxes and hurtboxes',
                    text: 'I implemented the health system along with the hitboxes and hurtboxes that decide when an attack connects, for the player, the cloaked enemies and the dragon.',
                    image: flameEnemies,
                    imageAlt: 'First-person view with a shield and sword, facing two cloaked swordsmen in a ruined arena',
                    caption: 'Facing the cloaked enemies',
                },
                {
                    title: 'Blocking and stamina',
                    text: 'I built blocking, so a well-timed raise of the shield stops incoming damage, and the stamina system that limits how long you can dash.',
                },
            ],
        },
        tags: ['Godot', 'GDScript', 'Blender'],
    },
    {
        path: 'under-pressure',
        title: 'Under Pressure',
        summary: 'Keep a failing submarine alive, a double award winner at DandyHacks 2024',
        image: underPressure,
        clip: underPressureClip,
        thumb: underPressureThumb,
        year: 2024,
        github: 'https://github.com/YAGOTAGO/UnderPressure',
        live: "https://tdavies.itch.io/under-pressure",
        liveLabel: 'itch.io',
        video: 'https://www.youtube.com/watch?v=Bf4K-OTwks8',
        description:
            'A 3D task-management game built in Godot in 42 hours for DandyHacks 2024. You run a malfunctioning submarine, fixing parts as they break while you race to the surface.',
        highlights: [
            '1st Place Entertainment Track and People’s Choice at DandyHacks 2024',
            'Timing and state systems that break parts semi-randomly',
            'Pressure meter, steering wheel and switch tasks',
        ],
        caseStudy: {
            glance: [
                { label: 'Role', value: 'Programmer' },
                { label: 'Team', value: '2 programmers and 2 artists' },
                { label: 'Engine', value: 'Godot, with GDScript' },
                { label: 'Timeline', value: '42 hours' },
                { label: 'Awards', value: '1st place, Entertainment Track, and Most Dandy Hack (People’s Choice), DandyHacks 2024' },
            ],
            goal: 'Bring a failing submarine from 5,000 meters to the surface while its parts keep breaking. If too many fail at once, you sink.',
            contributions: [
                {
                    title: 'Breaking and fixing',
                    text: 'I created the timing system that semi-randomly triggers objects to break, the states behind each object, and the game over and win conditions.',
                    image: upTv,
                    imageAlt: 'The submarine television showing an icon, lit by warm lamps against deep blue water',
                    caption: 'A warning on the television',
                },
                {
                    title: 'Tasks',
                    text: 'I built three of the tasks that keep the submarine running: the pressure meter, the steering wheel and the switches.',
                    image: upMeter,
                    imageAlt: 'The pressure meter beside the radio, radar screen and television in the submarine',
                    caption: 'The pressure meter, radio and television',
                },
                {
                    title: 'Animation and controls',
                    text: 'I created the animations for the 3D models, and the mouse controller the player uses to look around the cockpit and work its parts.',
                    image: upCockpit,
                    imageAlt: 'A dim submarine cockpit with a radar screen, a lamp, a television, a wheel, switches and a depth sign',
                    caption: 'The cockpit near the start of a run',
                },
            ],
        },
        tags: ['Godot', 'GDScript', 'Blender'],
    },
    {
        path: 'turing-trouble',
        title: 'Turing Trouble',
        summary: 'Puzzle game that teaches Turing machines, a double award winner at DandyHacks 2023',
        image: turingTrouble,
        year: 2023,
        github: "https://github.com/notred27/Turing-Trouble",
        live: "https://tdavies.itch.io/turing-trouble",
        liveLabel: 'Play on itch.io',
        description:
            'A puzzle game that teaches the basics of Turing machines, built in Unity for DandyHacks 2023. You write the transition functions that guide Alan along a multi-tape machine, then press run and see if they work.',
        highlights: [
            '1st Place Entertainment Track and Most Creative Use of GitHub, DandyHacks 2023',
            '10 multi-tape puzzle levels',
            'Modular level design with Unity Scriptable Objects',
        ],
        caseStudy: {
            glance: [
                { label: 'Role', value: 'Back-end programmer' },
                { label: 'Team', value: '2 programmers, with art, music and game design by a third teammate' },
                { label: 'Engine', value: 'Unity, with C#' },
                { label: 'Timeline', value: '43 hours' },
                { label: 'Awards', value: '1st place, Entertainment Track, and Most Creative Use of GitHub, DandyHacks 2023' },
            ],
            goal: 'Find a fun way to teach a computer science idea. Players drag blocks from a shop to define transition functions, run their table and watch Alan move along the tape toward the crown, avoiding obstacles on the way.',
            contributions: [
                {
                    title: 'Back end',
                    text: 'I worked on the back end in C# using the Unity engine. It was my first time using either.',
                    image: ttScreens,
                    imageAlt: 'Turing Trouble screens: a level with three tapes and a block shop, the how to play page and the selection of 10 levels',
                    caption: 'A level, the instructions and level selection',
                },
            ],
            outcome: 'The team finished a working game with menus, music and 10 levels, and won both awards. Levels are defined in Scriptable Objects and loaded into the scene as the game runs, so adding one means filling in a few fields in the Unity editor.',
            reflection: 'We learned to code in C#, to delegate work as a team and to handle the quirks of Unity. Keeping the code manageable as it grew, including merging complex files, was one of the main challenges.',
        },
        tags: ['Unity', 'C#'],
    },
    {
        path: 'two-tris',
        title: '2-Tris',
        summary: 'Co-op Tetris where two players shoot the pieces, a double award winner at DandyHacks 2022',
        image: twoTris,
        year: 2022,
        github: "https://github.com/notred27/2-TRIS",
        live: 'https://tdavies.itch.io/2-tris',
        liveLabel: 'itch.io',
        description:
            'A co-op take on Tetris built with Pygame in 42 hours for DandyHacks 2022. Two players shoot at the falling blocks: one to rotate them and the other to shift them into place.',
        highlights: [
            '1st Place Video Game Track and Best UI/UX, DandyHacks 2022',
            'Tetris engine with bullet collision that moves the pieces',
            'Original soundtrack composed for the game',
        ],
        caseStudy: {
            glance: [
                { label: 'Role', value: 'Back-end programmer, Tetris engine' },
                { label: 'Team', value: '2 programmers, 1 UI developer and 1 composer' },
                { label: 'Built with', value: 'Python and Pygame' },
                { label: 'Timeline', value: '42 hours' },
                { label: 'Awards', value: '1st place, Video Game Track, and Best UI/UX, DandyHacks 2022' },
            ],
            goal: 'The team had been joking about the endless sequels in video games, shooters especially. When someone suggested a twist on Tetris, it became a co-op shooter version of the classic.',
            contributions: [
                {
                    title: 'Tetris engine',
                    text: 'I worked on the back end and implemented the Tetris engine. It was my first time using Python and Pygame.',
                    image: trisScreens,
                    imageAlt: 'Three 2-Tris screens: the main menu, the how to play controls and a game with stacked blocks',
                    caption: 'The menu, controls and a game in progress',
                },
                {
                    title: 'Shooting the blocks',
                    text: 'I created the hook that detects when a bullet collides with a piece, which is what lets the players move the falling blocks by shooting them.',
                },
            ],
            outcome: 'The game won 1st place in the Video Game Track and Best UI/UX. Its code leans on object-oriented design, with classes for each block and for the pieces built from them. The soundtrack includes original pieces for the menu and game over screens, and the Tetris theme arranged as a Viennese waltz for play.',
            reflection: 'Working as a team while very tired took some adjusting. We settled into building elements of the game in pairs and then piecing them together.',
        },
        tags: ['Python', 'PyGame'],
    },
    {
        path: 'catan',
        title: 'Catan',
        summary: 'Settlers of Catan for up to four players over a local network',
        image: catan,
        year: 2023,
        github: "https://github.com/notred27/Catan",
        live: null,
        description:
            'Networked multiplayer implementation of Settlers of Catan built with PyGame and TCP/IP sockets. Supports up to 4 players over a local network with a full game rules engine and custom UI designed in Figma.',
        highlights: [
            'Full Catan rules engine with resource trading and victory points',
            'LAN multiplayer via raw TCP/IP sockets',
            'Custom UI and board design in Figma',
        ],
        tags: ['Python', 'PyGame', 'TCP/IP Sockets', 'Figma'],
    },
];