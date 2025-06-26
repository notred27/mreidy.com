import { Link } from 'react-router-dom';

import Layout from '../../components/Layout.js';
import Carousel from '../../hooks/Carousel.js';

import { PaperData } from './data';

import './Paper.css'


import ieee from '../../assets/logos/ieee.png';
import arxiv from '../../assets/logos/arxiv.png';


function Papers() {

    /** * Creates a paper card with the given details.
     * @param {number} key - Unique key for the paper.  
     * @param {string} image - Image filename for the paper preview.
     * @param {string} title - Title of the paper.
     *  @param {Array<string>} authors - List of authors of the paper.
     * @param {string} link - Link to the paper.
     * @param {string} located_text - Text indicating where the paper is located.
     * @param {string} location - Location of the paper (e.g., journal, conference).
     * * @returns {JSX.Element} A JSX element representing the paper card.
     * */
    function makePaper(key, image, title, authors, link, located_text, location, slug) {

        return (
            <div className='Paper ' key={key}>
                <img className='PaperImg' alt='paper_preview' src={require('../../assets/paper_images/' + image)} />

                <div className='PaperInfo text-overlay'>
                    <h1>{title}</h1>

                    <h4>
                        <span className='author'>Authors:</span>&nbsp;
                        {authors.map((name, idx) => {
                            return <span key={`${key}_${idx}`} style={{ fontWeight: `${name.includes('Reidy') ? 'bold' : 'normal'}` }}>
                                {(idx ? ', ' : '')}{name}
                            </span>
                        })}
                    </h4>

                    <span className='paperBtnContainer' >
                        {/* {located_text} <a href={link}>{location}</a> */}

                        <Link className='routerLink learnMoreBtn' to={`/papers/${slug}`}>
                            <button>Learn More</button>
                        </Link>


                        {location == "arxiv" &&
                            <span className='routerLink learnMoreBtn' >
                                <a href={link}> Read at <img src={arxiv} style={{ height: "12px" }} /></a>
                            </span>
                        }

                        {location == "ieee" &&
                            <span className='routerLink learnMoreBtn' >
                                <a href={link}> Read at <img src={ieee} style={{ height: "12px" }} /></a>
                            </span>
                        }

                        {location == "" &&
                            <div className='inProgress'>

                                In Progress

                            </div>
                        }


                    </span>

                </div>


            </div>
        )
    };

    const data = PaperData.map((p, idx) => makePaper(idx, p.image, p.title, p.authors, p.link, p.appearsIn, p.location, p.slug))

    return (
        <Layout pageIndex={4}>


            <div className='paperSectionContainer' >
                <div className='paperSubsection'>
                    <h1>Deep-Learning Papers</h1>

                    <p>
                        My primary research in deep learning focuses on <strong>AI-generated content (AIGC) detection</strong>. I have:
                    </p>
                    <ul>
                        <li>
                            Developed novel techniques to identify AIGC images by detecting the <em>absence of camera-based artifacts</em>, which are typically present in real photos.
                        </li>
                        <li>
                            Published this work in an <strong>IEEE journal</strong> and presented our results at the international <strong>BigData 2025</strong> conference.
                        </li>
                        <li>
                            Built practical tools such as a <strong>social media bot detector</strong> that uses a fine-tuned transformer encoder to evaluate how likely a piece of text is human-written.
                        </li>
                    </ul>
                </div>

                <div className='noise paperContainer' >
                    <Carousel items={data.slice(0, 3)} />

                </div>
            </div>

            <div className='paperSectionContainer' >
                <div className='paperSubsection'>
                    <h1>
                        Computational Social Choice Research
                    </h1>

                    <p>
                        I also specialize in <strong>computational social choice (COMSOC)</strong>, with a focus on the complexity of manipulating election systems. My work includes:
                    </p>

                    <ul>
                        <li>
                            Analyzing control strategies such as <em>adding, deleting, or partitioning</em> candidates or voters to determine their impact on election outcomes.
                        </li>
                        <li>
                            Studying whether it's <strong>computationally feasible</strong> for a chair to rig an election by:
                            <ul>
                                <li>Designing <strong>polynomial-time algorithms</strong> for manipulation</li>
                                <li>Proving <strong>NP-completeness</strong> to show resistance to control</li>
                            </ul>
                        </li>
                        <li>
                            Publishing critical evaluations of proposed solutions to the <strong>P vs. NP</strong> problem by:
                            <ul>
                                <li>Assessing the validity and soundness of their proofs</li>
                                <li>Formally refuting flawed arguments made by original authors</li>
                            </ul>
                        </li>
                    </ul>
                </div>

                <div className='noise paperContainer' >

                    <Carousel items={data.slice(4)} />
                </div>
            </div>


        </Layout>


    )
}

export default Papers;