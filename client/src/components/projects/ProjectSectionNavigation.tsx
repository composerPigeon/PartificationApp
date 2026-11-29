import {Box} from '@mui/material';
import {useNavigate, useParams} from '@tanstack/react-router';
import {ButtonIcon} from '../buttons/ButtonIcon';
import {ProjectNavButton} from '../buttons/ProjectNavButton';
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
    return <ProjectSectionNavigation onExport={onExport} onSettings={onSettings}/>;
}

export function ExportSectionNavigation() {
    const onWorkspace = useGoToWorkspace();
    return <ProjectSectionNavigation onWorkspace={onWorkspace}/>;
}

export function ProjectSectionNavigation({onWorkspace, onExport, onSettings}: {
    onWorkspace?(): Promise<void>;
    onExport?(): Promise<void>;
    onSettings?(): Promise<void>;
} = {}) {
    return <Box component="nav" aria-label="Project sections" sx={{display: 'flex', gap: 0.5}}>
        <ProjectNavButton to="/$userId/$projectName" label="Workspace" onNavigate={onWorkspace}>
            <ButtonIcon name="workspace"/>
        </ProjectNavButton>
        <ProjectNavButton to="/$userId/$projectName/export" label="Export" onNavigate={onExport}>
            <ButtonIcon name="export-score"/>
        </ProjectNavButton>
        <ProjectNavButton to="/$userId/$projectName/settings" label="Project settings" onNavigate={onSettings}>
            <ButtonIcon name="settings"/>
        </ProjectNavButton>
    </Box>;
}
