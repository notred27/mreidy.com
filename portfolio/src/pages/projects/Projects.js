import { useState } from "react";

import { applications, websites, games } from './ProjectData.js';
import TagFilter from "./TagFilter";
import ProjectBanner from "./ProjectBanner.js";
import Layout from '../../components/Layout.js'; 

import "./Projects.css";

// Get all unique tags
function getAllTags() {
    const tagSet = new Set();
    [...applications, ...websites, ...games].forEach((project) =>
        project.tags.forEach((tag) => tagSet.add(tag))
    );
    return Array.from(tagSet).sort();
}



function Projects() {
    const [selectedTags, setSelectedTags] = useState([]);
    const allTags = getAllTags();

    




    const filterAndSortProjects = (projects, selectedTags) => {
        if (selectedTags.length === 0) return projects;

        const filtered = projects.filter((p) =>
            selectedTags.some((tag) => p.tags.includes(tag))
        );

        filtered.sort((a, b) => {
            const aMatches = a.tags.filter(tag => selectedTags.includes(tag)).length;
            const bMatches = b.tags.filter(tag => selectedTags.includes(tag)).length;
            return bMatches - aMatches;
        });

        return filtered;
    };



    // Combined filtered projects for when tags are selected
    const allProjects = [...applications, ...websites, ...games];
    const filteredAllProjects = filterAndSortProjects(allProjects, selectedTags);


    return (
        <Layout pageIndex={3}>

            <TagFilter allTags={allTags} selectedTags={selectedTags} setSelectedTags={setSelectedTags} />

            {selectedTags.length > 0 ? (
                <>
                    <h1 className="projectTitle">Matches ({filteredAllProjects.length})</h1>
                    <div className="projectSectionContainer">
                        {filteredAllProjects.map(project => <ProjectBanner {...project} />)}
                    </div>
                </>
            ) : (
                <>
                    <h1 className="projectTitle">My Applications</h1>
                    <div className="projectSectionContainer gradient-purple">
                        {applications.map(project => <ProjectBanner {...project} />)}
                    </div>

                    <h1 className="projectTitle">My Websites</h1>
                    <div className="projectSectionContainer gradient-lime">
                        {websites.map(project => <ProjectBanner {...project} />)}
                    </div>

                    <h1 className="projectTitle">My Games</h1>
                    <div className="projectSectionContainer gradient-green">
                        {games.map(project => <ProjectBanner {...project} />)}
                    </div>
                </>
            )}

        </Layout>
    );
}

export default Projects;
