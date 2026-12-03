import {alpha, Box, Stack, Typography} from '@mui/material'
import {ButtonReference} from '../buttons/ButtonReference'

export function HelpCheatSheet({headingId = 'help-cheat-sheet', section}: {
    headingId?: string
    section?: 'workspace' | 'export'
}) {
    return (
        <Stack component="section" aria-labelledby={headingId} spacing={2} sx={theme => ({
            bgcolor: alpha(theme.palette.secondary.light, 0.14),
            border: '1px solid', borderColor: alpha(theme.palette.secondary.main, 0.35),
            borderLeft: '4px solid', borderLeftColor: 'secondary.main',
            borderRadius: 2, p: {xs: 2, sm: 3},
        })}>
            <Typography id={headingId} component="h2" variant="h5" color="secondary.dark">Cheat sheet</Typography>
            <Box sx={{
                display: 'grid', gridTemplateColumns: {xs: '1fr', sm: section ? '1fr' : 'repeat(2, minmax(0, 1fr))'},
                gap: 2,
            }}>
                {section !== 'export' && <Stack component="section" aria-labelledby={`${headingId}-workspace`} spacing={1}
                       sx={{bgcolor: 'background.paper', borderRadius: 1, p: 2}}>
                    <Typography id={`${headingId}-workspace`} component="h3" variant="h6">
                        <ButtonReference icon="workspace" label="Workspace" color="secondary"/>
                    </Typography>
                    <Stack component="ul" spacing={0.75} sx={{m: 0, pl: 2.5}}>
                        <Typography component="li"><strong>Add staff</strong> → Drag in empty space → Assign an instrument.</Typography>
                        <Typography component="li"><strong>Move or resize</strong> → Drag inside to move up or down. Drag a border or divider to resize.</Typography>
                        <Typography component="li"><strong>Change or add an instrument</strong> → Click the staff tag → Pick an instrument or enter a new name and shortcut.</Typography>
                        <Typography component="li"><strong>Edit undone?</strong> → Leave a gap between staves.</Typography>
                    </Stack>
                </Stack>}
                {section !== 'workspace' && <Stack component="section" aria-labelledby={`${headingId}-export`} spacing={1}
                       sx={{bgcolor: 'background.paper', borderRadius: 1, p: 2}}>
                    <Typography id={`${headingId}-export`} component="h3" variant="h6">
                        <ButtonReference icon="export-score" label="Export" color="secondary"/> page
                    </Typography>
                    <Stack component="ul" spacing={0.75} sx={{m: 0, pl: 2.5}}>
                        <Typography component="li">
                            <strong>Create an export</strong> → Select instruments →
                            {' '}<ButtonReference icon="confirm" label="Confirm preview" color="secondary"/>.
                        </Typography>
                        <Typography component="li">
                            <strong>Edit an export</strong> → Select its instruments →
                            {' '}<ButtonReference icon="settings" label="Settings" color="secondary"/> → Adjust spacing or shortcuts.
                        </Typography>
                        <Typography component="li">
                            <strong>Download parts</strong> → <ButtonReference icon="export" label="Exports" color="secondary"/> →
                            Check exports → <ButtonReference icon="download" label="Download selected exports" color="secondary"/>.
                        </Typography>
                    </Stack>
                </Stack>}
            </Box>
        </Stack>
    )
}
