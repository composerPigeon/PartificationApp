import {alpha, Alert, AlertTitle, Stack, Typography} from '@mui/material'
import {ButtonReference} from '../buttons/ButtonReference'
import {AddStaffIcon} from '../icons/button/AddStaffIcon'
import {CancelIcon} from '../icons/button/CancelIcon'
import {ConfirmIcon} from '../icons/button/ConfirmIcon'
import {CopyStavesIcon} from '../icons/button/CopyStavesIcon'
import {DeleteIcon} from '../icons/button/DeleteIcon'
import {EditStaffIcon} from '../icons/button/EditStaffIcon'
import {PreviewIcon} from '../icons/button/PreviewIcon'
import {SelectIcon} from '../icons/button/SelectIcon'

export function HelpWorkspace() {
    return (
        <Stack component="section" aria-labelledby="help-workspace" spacing={1.5}>
            <Typography id="help-workspace" component="h2" variant="h5">Workspace</Typography>
            <Typography component="h3" variant="h6"><ButtonReference icon={AddStaffIcon} label="Add staff"/></Typography>
            <Stack component="ul" spacing={0.75} sx={{m: 0, pl: 3}}>
                <Typography component="li">Click an empty area of the score to start a preview.</Typography>
                <Typography component="li">Drag to set the staff height.</Typography>
                <Typography component="li">Enter the instrument name and shortcut for the first staff</Typography>
            </Stack>
            <Typography component="h3" variant="h6">Instruments</Typography>
            <Stack component="ul" spacing={0.75} sx={{m: 0, pl: 3}}>
                <Typography component="li">
                    As you add more staves, Partification suggests instruments that you can later change.
                </Typography>
                <Typography component="li">
                    Select the instrument label beside a staff to change its assignment. Choose an existing
                    instrument or enter a new name and shortcut to create one.
                </Typography>
                <Typography component="li">
                    Partification identifies instruments by name. Give separate parts distinct names such as
                    <strong>Violin 1</strong> and <strong>Violin 2</strong>.
                </Typography>
            </Stack>
            <Typography component="h3" variant="h6"><ButtonReference icon={EditStaffIcon} label="Edit staff"/></Typography>
            <Stack component="ul" spacing={0.75} sx={{m: 0, pl: 3}}>
                <Typography component="li">Drag the top or bottom border up or down to adjust the height.</Typography>
                <Typography component="li">Drag the vertical dividers, which start at the page edges, to adjust the width.</Typography>
            </Stack>
            <Typography component="h3" variant="h6">Move a staff</Typography>
            <Stack component="ul" spacing={0.75} sx={{m: 0, pl: 3}}>
                <Typography component="li">
                    Point inside a staff to activate <ButtonReference icon={SelectIcon} label="Select"/>.
                </Typography>
                <Typography component="li">
                    Grab it there and drag up or down. The toolbar switches to
                    {' '}<ButtonReference icon={EditStaffIcon} label="Edit staff"/> as you drag.
                </Typography>
            </Stack>
            <Alert severity="warning" role="note" sx={theme => ({
                bgcolor: alpha(theme.palette.secondary.light, 0.2),
                color: 'secondary.main',
                '& .MuiAlert-icon': {color: 'inherit'},
            })}>
                <AlertTitle>Leave a gap between staves</AlertTitle>
                If two staves touch or overlap, the app undoes the change.
            </Alert>
            <Typography component="h3" variant="h6"><ButtonReference icon={DeleteIcon} label="Delete staff"/></Typography>
            <Stack component="ul" spacing={0.75} sx={{m: 0, pl: 3}}>
                <Typography component="li">
                    Select the trash icon next to the instrument name beside the staff you want to delete.
                </Typography>
            </Stack>
            <Typography component="h3" variant="h6">Toolbar</Typography>
            <Typography component="h4" variant="subtitle1" sx={{fontWeight: 700}}>Mode buttons</Typography>
            <Typography>
                The mode buttons at the top of the toolbar highlight the current mode automatically as you
                move the pointer over the score or drag. You can work directly on the score without clicking them.
            </Typography>
            <Stack component="ul" spacing={0.75} sx={{m: 0, pl: 3}}>
                <Typography component="li"><ButtonReference icon={SelectIcon} label="Select"/> highlights when you point inside a staff.</Typography>
                <Typography component="li"><ButtonReference icon={AddStaffIcon} label="Add staff"/> highlights when you point at empty score space.</Typography>
                <Typography component="li"><ButtonReference icon={EditStaffIcon} label="Edit staff"/> highlights when you point at a border or divider, or drag a staff.</Typography>
                <Typography component="li"><ButtonReference icon={PreviewIcon} label="Preview mode"/> highlights while you review a copied layout.</Typography>
            </Stack>
            <Typography component="h4" variant="subtitle1" sx={{fontWeight: 700}}>Action buttons</Typography>
            <Typography>Action buttons are below the toolbar divider.</Typography>
            <Stack component="ul" spacing={0.75} sx={{m: 0, pl: 3}}>
                <Typography component="li">
                    Select <ButtonReference icon={CopyStavesIcon} label="Copy from previous page"/> to preview the
                    previous page’s staff layout on the current page.
                </Typography>
                <Typography component="li">
                    In the preview, select <ButtonReference icon={ConfirmIcon} label="Confirm preview"/> to apply the layout
                    or <ButtonReference icon={CancelIcon} label="Cancel preview"/> to dismiss it.
                </Typography>
            </Stack>
        </Stack>
    )
}
