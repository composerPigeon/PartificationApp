import {useNavigate, useParams} from '@tanstack/react-router';
import {ProjectNavButton} from '../buttons/ProjectNavButton';
import {ProjectHelpMenu} from './ProjectHelpMenu';
import {useWorkspaceSave} from '../../hooks/project/workspace/useWorkspaceSave';
import {useGoToExport} from '../../hooks/project/workspace/useGoToExport';
import {useGoToWorkspace} from '../../hooks/project/export';

export function WorkspaceSectionNavigation() {
    const onExport = useGoToExport();
    const save = useWorkspaceSave();
    const navigate = useNavigate();
    const params = useParams({from: '/$userId/$projectName'});
    const onSettings = async () => {
        if (await save.save()) await navigate({to: '/$userId/$projectName/settings', params});
    };
    return <ProjectSectionNavigation helpSection="help-workspace" onExport={onExport} onSettings={onSettings}/>;
}

export function ExportSectionNavigation() {
    const onWorkspace = useGoToWorkspace();
    return <ProjectSectionNavigation helpSection="help-export" onWorkspace={onWorkspace}/>;
}

export function ProjectSectionNavigation({helpSection, onWorkspace, onExport, onSettings}: {
    helpSection?: 'help-workspace' | 'help-export' | 'help-projects';
    onWorkspace?(): Promise<void>;
    onExport?(): Promise<void>;
    onSettings?(): Promise<void>;
}) {
    return <>
        <ProjectNavButton to="/$userId/$projectName" label="Workspace" icon="workspace" onNavigate={onWorkspace}/>
        <ProjectNavButton to="/$userId/$projectName/export" label="Export" icon="export-score" onNavigate={onExport}/>
        <ProjectNavButton to="/$userId/$projectName/settings" label="Project settings" icon="settings" onNavigate={onSettings}/>
        {helpSection === 'help-workspace' || helpSection === 'help-export'
            ? <ProjectHelpMenu section={helpSection === 'help-workspace' ? 'workspace' : 'export'}/>
            : <ProjectNavButton to="/$userId/$projectName/help" hash={helpSection} label="Help" icon="help"/>}
    </>;
}
