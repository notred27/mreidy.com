import { useParams, Link } from "react-router-dom";

import Layout from '../../components/Layout.js';
import ErrorPage from "../errors/ErrorPage.js";

import { applications, websites, games } from './ProjectData.js';

function ProjectPage() {
  const { slug } = useParams();
  const allProjects = [...applications, ...websites, ...games];
  const project = allProjects.find(p => p.path === slug);

  if (!project) {
    return <ErrorPage />;
  }

  return (
    <Layout pageIndex={3}>
 
      <h1>{project.title}</h1>
      <img src={project.image} alt={project.title} />
      <p>{project.description}</p> 


      <Link to="/projects">
            <button>Back to Projects</button>
        </Link>
    </Layout>
  );
}
export default ProjectPage;