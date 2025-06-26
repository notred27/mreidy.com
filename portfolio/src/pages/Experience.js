import Layout from '../components/Layout.js';

import './Experience.css'

function Experience() {

    const data = [
        {
            start: "June 2025",
            end: "PRESENT",
            jobTitle: "Agency Lending Team Associate",
            company: "Goldman Sachs",
            description: "Migrating legacy systems to modern frameworks.",
            links: [],
            tags: ["Java", "SQL", "Full-Stack Dev"],
        },
        {
            start: "Jan 2025",
            end: "June 2025",
            jobTitle: "Undergraduate Research Assistant II",
            company: "NSF REU",
            summary: "Analyzed complexity of computational voting problems and contributed to REU research.",
            description: "",
            links: ["https://arxiv.org/abs/2505.05658"],
            tags: ["Problem Solving", "Research", "Algorithm Analysis", "Computational Complexity"],
        },
        {
            start: "May 2024",
            end: "June 2024",
            jobTitle: "Conference Reviewer",
            company: "MFCS",
            summary: "Reviewed submissions for MFCS 2024, providing technical feedback and acceptance decisions.",
            description: "Worked as a conference reviewer for the 49th International Symposium on Mathematical Foundations of Computer Science. Provided detailed feedback and acceptance recommendations regarding two papers that were submitted to the conference.",
            links: ["http://www.mfcs.sk/"],
            tags: ["Research", "Communication", "Formal Writing", "Computational Complexity"],
        },

        {
            start: "Sept 2023",
            end: "June 2024",
            jobTitle: "Undergraduate Research Assistant",
            company: "NSF REU",
            summary: "Developed polynomial-time algorithms and NP-completeness proofs for electoral control models.",
            description: "Formalized 11 polynomial-time algorithms and 3 NP-completeness proofs, expanding research into a more natural representation of modeling electoral control by partitioning with fixed set limitations. Analyzed the algorithmic accuracy and Big-Oh complexity of 2 papers that claimed to resolve the P vs NP problem, resulting in 2 critiques that were reviewed and uploaded to arXiv.org. \nAdvised by Professor Lane Hemaspaandra",
            links: ["https://arxiv.org/abs/2312.04395", "https://arxiv.org/abs/2404.00006"],
            tags: ["Problem Solving", "Research", "Algorithm Analysis", "Computational Complexity"],
        },

        {
            start: "May 2023",
            end: "Dec 2023",
            jobTitle: "Undergraduate Researcher",
            company: "University of Rochester",
            summary: "Created novel AI classifiers that outperform humans at detecting AI-generated images.",
            description: "Designed and implemented 5 deep-learning classifiers to detected AI-generated images, including 3 fine-tuned Convolutional Neural Networks (CNNs) and 2 feature extractors based on Bayer arrays artifacts. Achieved above-human performance (ranging from 73% to 86% accuracy) on a composite dataset containing 1,460 genuinely captured images and 1,340 AI-generated images. Primary author of a paper published in the IEEE International Conference on Big Data 2023, which includes the findings of these models.\nAdvised by Professor Jiebo Luo",
            links: ["https://ieeexplore.ieee.org/document/10386096", "https://github.com/notred27/CFA-Interpolation-Classifiers-on-Identifying-AIGC"],
            tags: ["Deep Learning", "Computer Vision", "Formal Writing", "Research"],
        },
        {
            start: "Jan 2023",
            end: "May 2023",
            jobTitle: "Teaching Assistant",
            company: "University of Rochester",
            summary: "Led workshops and supported students in implementing data structures in Java.",
            description: "Data structures and algorithms TA. Led a workshop twice a week which helped students transition from a theoretical understanding of data structures to their practical implementations in Java. Assisted students in understanding both core course concepts and effective coding practices. Performed various organizational tasks such as grading and proctoring.",
            links: [],
            tags: ["Teaching", "Organization", "Practical Implementation"],
        },
        {
            start: "Sept 2022",
            end: "Dec 2022",
            jobTitle: "Teaching Assistant",
            company: "University of Rochester",
            summary: "Taught 17 students core data structures and improved engagement using recall-based strategies.",
            description: "Data structures and algorithms WL. Taught 17 undergraduates both theoretical concepts of data structures, including their benefits and drawbacks. Developed and led 11 lesson plans on core data structures, including linked-lists, stacks, queues, trees, heaps, graphs. Investigated the effect of recall questions on students' academic performance to inform teaching strategies, resulting in over 64.7% of students reporting higher engagement during lessons.",
            links: [],
            tags: ["Teaching", "Communication", "Organization"],
        },
    ]


    // Helper: get year from date string "May 2023" -> "2023"
    function getGroupingYear(item) {
        const extractYear = (str) => {
            const match = str.match(/\b\d{4}\b/);
            return match ? match[0] : null;
        };

        // Use end year unless it's "PRESENT" or missing
        const endYear = extractYear(item.end);
        const startYear = extractYear(item.start);
        return endYear && endYear !== "PRESENT" ? endYear : startYear;
    }

    // Group data by year
    function groupByYear(data) {
        return data.reduce((acc, item) => {
            const year = getGroupingYear(item);
            if (!acc[year]) acc[year] = [];
            acc[year].push(item);
            return acc;
        }, {});
    }

    const groupedData = groupByYear(data);

    function TimelineEntry({ data }) {
        return (
            <div className="timeline-entry">
                <div className="timeline-content">
                    <span className="timeline-date">{data.start} — {data.end}</span>
                    <h3 className="timeline-title">
                        {data.jobTitle} • <span className="company">{data.company}</span>
                    </h3>

                    {data.summary && (
                        <p className="timeline-summary" style={{
                            fontWeight: 600,
                            color: "#f48fb1",
                            marginTop: "10px",
                            marginBottom: "8px"
                        }}>
                            {data.summary}
                        </p>
                    )}


                    <p className="timeline-description" style={{ whiteSpace: 'pre-line' }}>{data.description}</p>

                    <div style={{ marginTop: "10px" }}>
                        {data.links.map((link, i) => (
                            <a
                                key={i}
                                href={link}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    display: "inline-flex",
                                    alignItems: "center",
                                    fontSize: "13px",
                                    color: "#E91E63",
                                    marginRight: "16px",
                                    textDecoration: "none"
                                }}
                            >
                                <ion-icon name='link-outline' style={{ fontSize: '16px', marginRight: '4px' }} />
                                {link.replace(/^https?:\/\//, '')}
                            </a>
                        ))}
                    </div>

                    <div style={{ marginTop: "12px", display: "flex", flexWrap: "wrap", gap: "8px" }}>
                        {data.tags.map((tag, i) => (
                            <span
                                key={i}
                                style={{
                                    padding: "4px 10px",
                                    borderRadius: "999px",
                                    backgroundColor: "rgba(255, 255, 255, 0.08)",
                                    fontSize: "12px",
                                    fontWeight: 500,
                                    color: "#ccc",
                                    border: "1px solid rgba(255, 255, 255, 0.15)"
                                }}
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <Layout pageIndex={2}>
            <div className="timeline-container">
                {Object.entries(groupedData)
                    .sort((a, b) => b[0] - a[0])  // Sort descending by year (newest first)
                    .map(([year, jobs]) => (
                        <div key={year} className="year-group">
                            <h2 className="year-heading" style={{
                                borderBottom: '2px solid #E91E63',
                                paddingBottom: '8px',
                                marginTop: '40px',
                                marginBottom: '20px',
                                fontWeight: 700,
                                fontSize: '24px',
                                fontFamily: 'Montserrat, sans-serif',
                                color: '#E91E63'
                            }}>{year}</h2>
                            {jobs.map((job, i) => (
                                <TimelineEntry key={i} data={job} />
                            ))}
                        </div>
                    ))}
            </div>

            <div style={{ textAlign: 'center', marginTop: '40px' }}>
                <a
                    href="/projects"
                    className="view-more-btn"
                    style={{
                        color: '#E91E63',
                        border: '1px solid #E91E63',
                        padding: '10px 20px',
                        borderRadius: '8px',
                        textDecoration: 'none',
                        fontWeight: 600,
                        fontSize: '14px',
                        transition: 'all 0.3s ease'
                    }}
                    onMouseOver={(e) => {
                        e.currentTarget.style.backgroundColor = '#E91E63';
                        e.currentTarget.style.color = '#000';
                    }}
                    onMouseOut={(e) => {
                        e.currentTarget.style.backgroundColor = 'transparent';
                        e.currentTarget.style.color = '#E91E63';
                    }}
                >
                    View Related Projects →
                </a>
            </div>
        </Layout>
    );
}

export default Experience;