import {IconButton, Paper, Tooltip} from '@mui/material';
import {CancelIcon} from '../icons/button/CancelIcon'
import {ConfirmIcon} from '../icons/button/ConfirmIcon'

export function PreviewBar({label, onConfirm, onCancel}: {
    label: string;
    onConfirm: () => void;
    onCancel: () => void;
}) {
    return <Paper role="region" aria-label={label} elevation={8}
                  sx={{position: 'fixed', bottom: 24, left: '50%', transform: 'translateX(-50%)',
                      zIndex: 1300, p: 1, borderRadius: 3, display: 'flex', alignItems: 'center',
                      gap: 1, maxWidth: 'calc(100vw - 32px)'}}>
        <Tooltip title="Cancel preview">
            <IconButton aria-label="Cancel preview" onClick={onCancel}>
                <CancelIcon/>
            </IconButton>
        </Tooltip>
        <Tooltip title="Confirm preview">
            <IconButton aria-label="Confirm preview" color="secondary" onClick={onConfirm}>
                <ConfirmIcon/>
            </IconButton>
        </Tooltip>
    </Paper>;
}
