/* eslint-disable react-hooks/immutability -- interactionMode.mode delegates to React state setters. */
import {Divider, Paper} from '@mui/material'
import {ToolButton} from '../buttons/ToolButton'
import {ToolActionButton} from '../buttons/ToolActionButton'
import {AddStaffIcon} from '../icons/button/AddStaffIcon'
import {CopyStavesIcon} from '../icons/button/CopyStavesIcon'
import {EditStaffIcon} from '../icons/button/EditStaffIcon'
import {PreviewIcon} from '../icons/button/PreviewIcon'
import {SelectIcon} from '../icons/button/SelectIcon'

import {useInteractionMode, useScorePageDomain} from '../../hooks/project/workspace/scorePage';
import {usePermissions} from '../../hooks/project/workspace';

export function ToolBar({onCopy}: {onCopy: () => void}) {
    const permissions = usePermissions();
    const interactionMode = useInteractionMode();
    const domain = useScorePageDomain();
    const disabled = interactionMode.mode === 'preview' || !permissions.canChangeTool;
    return (
        <Paper component="aside" aria-label="Project tools" elevation={5}
               sx={{
                   position: 'fixed',
                   left: {xs: 8, sm: 16},
                   top: '50%',
                   transform: 'translateY(-50%)',
                   width: {xs: 40, sm: 56},
                   display: 'flex',
                   flexDirection: 'column',
                   alignItems: 'center',
                   gap: 1,
                   py: 1,
                   borderRadius: 3,
                   zIndex: 10
               }}>
            <ToolButton label="Select" selected={interactionMode.mode === 'select'}
                        onSelect={() => { interactionMode.mode = 'select'; }} disabled={disabled}
                        icon={<SelectIcon/>}/>
            <ToolButton label="Add staff" selected={interactionMode.mode === 'add-staff'}
                        onSelect={() => { interactionMode.mode = 'add-staff'; }} disabled={disabled}
                        icon={<AddStaffIcon viewBox="0 0 24 24" fill="none"/>}/>
            <ToolButton label="Edit staff" selected={interactionMode.mode === 'edit-staff'}
                        onSelect={() => { interactionMode.mode = 'edit-staff'; }} disabled={disabled}
                        icon={<EditStaffIcon viewBox="0 0 24 24"/>}/>
            <ToolButton label="Preview mode" selected={interactionMode.mode === 'preview'}
                        onSelect={() => {}}
                        icon={<PreviewIcon/>}/>
            <Divider sx={{width: '70%', borderColor: 'primary.main', borderBottomWidth: 2, my: 0.5}}/>
            <ToolActionButton label="Copy from previous page" disabled={disabled || !domain.canCopyStavesLayout}
                              onClick={onCopy}
                              icon={<CopyStavesIcon/>}/>
        </Paper>
    )
}
