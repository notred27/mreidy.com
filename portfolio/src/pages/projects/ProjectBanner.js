import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function ProjectBanner({ image, title, path }) {
    const navigate = useNavigate();
    const [loaded, setLoaded] = useState(false);

    return (
        <article className='project' onClick={() => navigate(`/projects/${path}`)}>
            {!loaded && (
                <div className='imageLoader'>
                    <div className='spinner' />
                </div>
            )}
            <img
                className='projectImg'
                alt='project_preview'
                src={image}
                draggable='false'
                style={{ display: loaded ? 'block' : 'none' }}
                onLoad={() => setLoaded(true)}
            />
            <div style={{backgroundColor:"#f2f5ea", width:"100%"}}>
                <h1>{title}</h1>

            </div>
        </article>
    );
}


export default ProjectBanner;
