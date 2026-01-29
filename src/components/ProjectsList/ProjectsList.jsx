import { useState, useEffect, useContext } from 'react';
import './ProjectsList.css';

//ASSETS
import LikeFilled from '../../assets/like-filled.svg'
import LikeOutline from '../../assets/like.svg'
import Levi from '../../assets/photo-levi.svg'
import Gianna from '../../assets/photo-gianna.svg'
import Luana from '../../assets/photo-luana.svg'
import Pedro from '../../assets/photo-pedro.svg'
import Sofia from '../../assets/photo-sofia.svg'
import Nora from '../../assets/photo-nora.svg'
import Joao from '../../assets/photo-joao.svg'
import Julia from '../../assets/photo-julia.svg'

// SERVICES
import { getApiData } from '../../services/apiServices';

//  COMPONENTS 
import Button from '../Button/Button'

// CONTEXT
import { AppContext } from '../../contexts/AppContext';

//PROJECT LIST COMPONENT
function ProjectsList() {
    const appContext = useContext(AppContext)
    const [favProjects, setFavProjects] = useState([])
    const [projects, setProjects] = useState([])
    const handleSavedProjects = (id) => {
            setFavProjects((prevFavProjects) => {
                if (prevFavProjects.includes(id)) {
                    const filterArray = prevFavProjects.filter((projectId) => projectId !== id)
                    sessionStorage.setItem('favProjects',  JSON.stringify(filterArray))
                    return prevFavProjects.filter((projectId) => projectId !== id)
                } else {
                    sessionStorage.setItem('favProjects', JSON.stringify([...prevFavProjects, id]))
                    return [...prevFavProjects, id]
                }
            })
        }

    useEffect(() => {
        const fetchData = async () => {
            try {
                const projectsResponse = await getApiData('projects')
                setProjects(projectsResponse)
            } catch {
                setProjects([])
            }
        }
        fetchData()
    }, [])
    
    useEffect(() => {
        const savedFavProjects = JSON.parse(sessionStorage.getItem('favProjects'))        
        if (savedFavProjects) {
            setFavProjects(savedFavProjects)
        }
    }, [])

    const localThumbs = {
        "f9ac5c19-3c2b-4a9b-b964-5dc466c6e9c6": Levi,
        "00241a6d-6303-4692-ac77-c93c7bd81c0c": Gianna,
        "d464abd7-e2e5-43c2-81cd-3483506ad84d": Luana,
        "b9e2a940-a33b-4431-be7d-c1a982ee0593": Pedro,
        "efd4e327-0858-402f-84b1-76c4f4b8aada": Sofia,
        "5c94a235-c8c9-4511-98f1-ca2d4328e53b": Nora,
        "9439cdde-54bf-4ae5-b0b4-be1253570ea3": Joao,
        "0474fa36-28bc-4f88-ab60-094f7177d7e8": Julia
    }

    return (
    <div className="projects-section">
        <div className="projects-hero">
            <h2>{appContext.languages[appContext.language].projects.title}</h2>
            <p>{appContext.languages[appContext.language].projects.subtitle}</p>
        </div>
        <div className="projects-grid">
            {
                projects ?
                projects.map((project) => (
                    <div className="project-card d-flex jc-center al-center fd-column" key={project.id}>
                        <div 
                            className="thumb tertiary-background"
                            style={{backgroundImage: `url(${localThumbs[project.id] || project.thumb})`}}
                        />
                        <h3>{project.title}</h3>
                        <p>{project.subtitle}</p>
                        <Button buttonStyle="unstyled" onClick={() => handleSavedProjects(project.id)}>
                            <img src={favProjects.includes(project.id) ? LikeFilled : LikeOutline} height="20px" />
                        </Button>
                    </div>
                ))
                : null
            }
        </div>
    </div>
    );
};
export default ProjectsList;