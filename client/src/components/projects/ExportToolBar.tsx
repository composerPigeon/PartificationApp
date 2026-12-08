/* eslint-disable react-hooks/immutability -- interactionMode.mode delegates to React state setters. */
import {Box, Divider, Paper} from '@mui/material'
import {ToolButton} from '../buttons/ToolButton'
import {ExportToolPopup} from './ExportToolPopup';
import {ToolActionButton} from '../buttons/ToolActionButton';
import {useBrowserPreview, useExportPreview, useExportInteractionMode} from '../../hooks/project/export';
import {ExportIcon} from '../icons/button/ExportIcon'
import {OpenInNewIcon} from '../icons/button/OpenInNewIcon'
import {PreviewIcon} from '../icons/button/PreviewIcon'
import {SelectIcon} from '../icons/button/SelectIcon'
import {SettingsIcon} from '../icons/button/SettingsIcon'

export function ExportToolBar() {
    const {generating} = useExportPreview();
    const {available, open} = useBrowserPreview();
    const interactionMode = useExportInteractionMode();
    return (
        <Box sx={{
            position: 'fixed', left: {xs: 8, sm: 16}, top: '50%', transform: 'translateY(-50%)',
            width: {xs: 40, sm: 56}, zIndex: 11,
        }}>
            <ExportToolPopup/>
            <Paper component="aside" aria-label="Export tools" elevation={5}
                   sx={{
                       position: 'relative', width: '100%', display: 'flex', flexDirection: 'column',
                       alignItems: 'center', gap: 1, py: 1, borderRadius: 3, zIndex: 1,
                   }}>
                <ToolButton label="Select" selected={interactionMode.isSelected('select')}
                            onSelect={() => {interactionMode.mode = 'select';}}
                            icon={<SelectIcon/>}/>
                <Box sx={{display: 'flex'}}>
                    <ToolButton label="Settings" selected={interactionMode.isSelected('settings')}
                                onSelect={() => {interactionMode.mode = 'settings';}}
                                icon={<SettingsIcon/>}/>
                </Box>
                <Box sx={{display: 'flex'}}>
                    <ToolButton label="Exports" selected={interactionMode.isSelected('exports')}
                                onSelect={() => {interactionMode.mode = 'exports';}}
                                icon={<ExportIcon/>}/>
                </Box>
                <ToolButton label="Preview mode" selected={interactionMode.isSelected('preview')}
                            onSelect={() => {}} icon={<PreviewIcon/>}/>
                <Divider sx={{width: '70%', borderColor: 'primary.main', borderBottomWidth: 2, my: 0.5}}/>
                <ToolActionButton label={generating ? 'Generating preview…' : 'Browser preview'}
                                  disabled={!available || generating} onClick={open}
                                  icon={<OpenInNewIcon/>}/>
            </Paper>
        </Box>
    )
}
