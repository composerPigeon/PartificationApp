import {useEffect} from 'react'
import {useLocation} from '@tanstack/react-router'
import {HelpContent} from '../../components/help/HelpContent'
import {ProjectPage} from '../../components/projects/ProjectPage'
import {ProjectSectionNavigation} from '../../components/projects/ProjectSectionNavigation'
import {useProject} from '../../hooks/project'

export default function ProjectHelpPage() {
    const {project} = useProject()
    const hash = useLocation({select: location => location.hash})

    useEffect(() => {
        // A direct link can finish loading the project after the router first tries to scroll.
        if (hash) document.getElementById(hash)?.scrollIntoView()
    }, [hash])

    return (
        <ProjectPage title="Help" projectTitle={project.projectName}
                     sectionNavigation={<ProjectSectionNavigation/>}>
            <HelpContent/>
        </ProjectPage>
    )
}
