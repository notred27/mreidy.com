import { applications } from '../projects/ProjectData';
import chenLayeredGraph from '../../assets/caseStudy/chenLayeredGraph.webp';

// Two papers came out of projects, so their pages tell the same story as the project pages
const projectCaseStudy = path => applications.find(p => p.path === path).caseStudy;

// A paper has its own page at /papers/<slug> once it has a description or a caseStudy.
// caseStudy is optional and takes the same fields as a project's (see pages/projects/CaseStudy.jsx):
// glance, goal, contributionsTitle, contributions, outcome, reflection. It replaces the description points.
export const PaperData = [
    {
        title:"Effectiveness of Deep Learning and CFA Interpolation Classifiers on Identifying AIGC",
        image:"paper1.webp",
        authors:["Michael\xA0Reidy", "Henry\xA0Mallon", "Jiebo\xA0Luo"],
        link:"https://ieeexplore.ieee.org/document/10386096",
        description:["Proposed two novel shallow classifiers for identifying AI-generated content (AIGC) based on the structure of Bayer arrays found in physical cameras.",
                     "Tested our models on a sparse dataset of human faces and a diverse dataset of faces, cats, and dogs to test model generalizability.",
                     "When tested on our diverse dataset, our CNN's achieved an accuracy of 83.15%, and our shallow CFA thresholding models achieved an accuracy of 73.55%."],
        appearsIn:"Published in",
        location:"ieee",
        slug:"identifying-aigc-with-cfa",
        caseStudy: projectCaseStudy('aigc'),
    },

    {
        title:"BotOrNot: A Real-Time Bot Detector for X (Formerly Twitter)",
        image:"paper_placeholder.webp",
        authors:["Michael\xA0Reidy", "Daniel\xA0Reilly"],
        link:"",
        description:["Created a real-time bot detector for social media using machine learning and html injection.",],
        appearsIn:"Currently in progress",
        location:"",
        slug:"urabot",
        caseStudy: projectCaseStudy('urabot'),
    },
    {
        title:"The Mind in the Machine: Imitating the Brain's Functions to Approach AGI",
        image:"paper_placeholder.webp",
        authors:["Michael\xA0Reidy"],
        link:"",
        description:[],
        appearsIn:"Currently in progress",
        location:"",
        slug:"mind-in-the-machine"

    },
    {
        title:"Expansions on AIGC Detection",
        image:"paper_placeholder.webp",
        authors:["Michael\xA0Reidy"],
        link:"",
        description:[],
        appearsIn:"Currently in progress",
        location:"",
        slug:"zero-shot-aigc"

    },

    {
        title:"More Natural Models of Electoral Control by Partition",
        image:"paper_placeholder.webp",
        authors:["M.\xA0Chavrimootoo", "G.\xA0Erdélyi", "E.\xA0Hemaspaandra", "L.\xA0Hemaspaandra", "M.\xA0Kotler-Berkowitz", "Z.\xA0Nie", "M.\xA0Reidy", "E.\xA0Smith"],
        link:"",
        description:["Explores the computational complexity of partitioning candidates and voters to address current gaps in the literature.",],
        appearsIn:"Currently in progress",
        location:"",
        slug:"natural-partition-models"

    },

    {
        title:"On Czerwinski's \"P≠NP relative to a P‑complete oracle\"",
        image:"paper2.webp",
        authors:["Michael\xA0C.\xA0Chavrimootoo", "Tran\xA0Duy\xA0Anh\xA0Le", "Michael\xA0Reidy", "Eliot\xA0J.\xA0Smith"],
        link:"https://arxiv.org/abs/2312.04395",
        description:["A critique of a paper by Reiner Czerwinski that (perhaps unknowingly) claims to give an oracle where P=NP.",
                    "We argue that Czerwinski's Corollary 1 is false through Turing reductions, and thus disprove the author's separation argument.",
                    "We rework some of Czerwinski's original proofs to show that despite their technical flaws, the author's underlying idea cannot prove the separation."],
        appearsIn:"Located in",
        location:"arxiv",
        slug:"czerwinski-critique",
        caseStudy: {
            glance: [
                { label: 'Authors', value: 'With Michael C. Chavrimootoo, Tran Duy Anh Le and Eliot J. Smith' },
                { label: 'School', value: 'University of Rochester' },
                { label: 'Field', value: 'Computational complexity theory' },
                { label: 'Status', value: 'Peer-reviewed, and on arXiv since December 2023' },
                { label: 'Funding', value: 'Supported in part by NSF grant CCF-2006496' },
            ],
            goal: 'Czerwinski’s paper claims to give a P-complete oracle relative to which P and NP differ, without settling the P versus NP problem itself. But an oracle from P adds no power to either class, so the claim, if proved, would show outright that P ≠ NP. We set out to check whether the proof holds.',
            contributionsTitle: 'The argument',
            contributions: [
                {
                    title: 'An unclear lemma',
                    text: 'The paper’s first lemma can be read two ways, so we examined both. If it says no computable function can find a string the machine accepts when one is known to exist, it is wrong: running the machine on every string of that length, a few more steps each round, finds one. If it says the underlying language is undecidable, the paper does not properly show it, so we gave our own proof by reduction from the halting problem.',
                },
                {
                    title: 'The central corollary',
                    text: 'The main theorem leans on a claim that deciding one of its languages takes on the order of 2ⁿ queries to the other as an oracle. We showed that a single query is enough: the first language is recursively enumerable, and the oracle is complete for that class, so any question about the first can be translated into one question for the oracle.',
                },
                {
                    title: 'The main theorem',
                    text: 'With the corollary gone, the theorem loses its main support. Its argument also treats the paper’s undefined “black-box complexity” as if it were running time. The number of oracle queries a machine makes says little about how many steps it takes.',
                },
            ],
            outcome: 'The corollary at the center of the proof is false, and the paper does not show that P ≠ NP.',
        },
    },
    {
        title:"A Critique of Chen's \"The 2‑MAXSAT Problem Can Be Solved in Polynomial Time\"",
        image:"paper3.webp",
        authors:["Tran\xA0Duy\xA0Anh\xA0Le", "Michael\xA0Reidy", "Eliot\xA0J.\xA0Smith"],
        link:"https://arxiv.org/abs/2404.00006",
        description:["A critique of a paper by Yangjun Chen that claims to give an algorithm to solve an NP‑complete problem (2-MAXSAT) in polynomially-bounded time.",
                    "Provide three counterexamples where the author's algorithm fails to give proper solutions, thus proving that their algorithm is invalid.",
                    "Point out concerns that the author's definitions are ambiguous and inconsistent."],
        appearsIn:"Located in",
        location:"arxiv",
        slug:"chen-critique",
        caseStudy: {
            glance: [
                { label: 'Authors', value: 'With Tran Duy Anh Le and Eliot J. Smith' },
                { label: 'School', value: 'University of Rochester' },
                { label: 'Field', value: 'Computational complexity theory' },
                { label: 'Status', value: 'Peer-reviewed, and on arXiv since February 2024' },
                { label: 'Funding', value: 'Supported in part by NSF grant CCF-2006496' },
            ],
            goal: '2-MAXSAT asks for the most clauses of a two-literal formula that can be true at once. It is NP-complete, so Chen’s claim to solve it in polynomial time amounts to a claim that P = NP. We set out to test the algorithm behind it.',
            contributionsTitle: 'The argument',
            contributions: [
                {
                    title: 'Following the construction',
                    text: 'Chen rewrites the formula, turns it into sequences of variables, merges those into a tree-like graph and then searches a layered graph built from it. We worked through each stage and the algorithms that run on the result.',
                },
                {
                    title: 'Counterexamples',
                    text: 'We gave three small formulas on which the main algorithm answers wrongly. On a formula with two clauses, it can report that three are satisfied. On another that cannot be fully satisfied, it reports that both clauses are. The shortcuts in the graph skip over variables that still matter. The improved version of the algorithm also fails on the first example.',
                    image: chenLayeredGraph,
                    imageAlt: 'A three-layer graph in which a shaded subgraph leads the algorithm to count three satisfied clauses',
                    caption: 'The layered graph for the first counterexample. The shaded part makes the algorithm count three clauses in a two-clause formula. Figure from our paper',
                },
                {
                    title: 'The complexity analysis',
                    text: 'The paper’s running time argument has problems of its own. It mixes average and worst case, uses constants it never defines and gives bounds that differ between versions. In several places, examples stand in for proofs.',
                },
            ],
            outcome: 'Chen’s algorithm does not correctly solve 2-MAXSAT, so the paper does not prove that P = NP.',
        },
    },
    {
        title:"A Critique of Lin's \"On NP versus coNP and Frege Systems\"",
        image:"lin_critique.webp",
        authors:["Nicholas\xA0DeJesse", "Spencer\xA0Lyudovyk", "Dhruv\xA0Pai", "Michael\xA0Reidy"],
        link:"https://arxiv.org/abs/2505.05658",
        description:["A critique of a paper by Yanjun Lin that inaccurately claims that NP is closed under infinite union.",],
        appearsIn:"Located in",
        location:"arxiv",
        slug:"lin-critique",
        caseStudy: {
            glance: [
                { label: 'Authors', value: 'With Nicholas DeJesse, Spencer Lyudovyk and Dhruv Pai' },
                { label: 'School', value: 'University of Rochester' },
                { label: 'Field', value: 'Computational complexity theory' },
                { label: 'Status', value: 'Peer-reviewed, and on arXiv since May 2025' },
                { label: 'Funding', value: 'Supported in part by NSF grant CCF-2006496' },
            ],
            goal: 'Lin claims to prove that NP and coNP differ, which would also mean that P ≠ NP. The proof builds one language and argues that it is in NP but not in coNP. We examined version 13 of the paper to see whether both halves hold.',
            contributionsTitle: 'The argument',
            contributions: [
                {
                    title: 'What holds up',
                    text: 'We found no errors in how Lin lists the machines, builds the language or argues that it is not in coNP.',
                },
                {
                    title: 'The flaw',
                    text: 'The argument that the language is in NP relies on NP being closed under infinite union. It is not. Every language is a union of one-string sets, each of which is in NP, so that rule would put every language in NP.',
                },
                {
                    title: 'The opposite result',
                    text: 'We went further than pointing out the gap and proved that the language is not in NP at all.',
                },
            ],
            outcome: 'The paper does not establish that NP ≠ coNP. Its further claims, about relativization, languages between the classes and Frege proof systems, rest on that result, so they are not established either.',
        },
    },

    
]
