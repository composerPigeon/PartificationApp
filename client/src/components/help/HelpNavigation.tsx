import {Stack, Typography} from '@mui/material'
import {ButtonReference} from '../buttons/ButtonReference'

export function HelpNavigation() {
    return (
        <Stack component="section" aria-labelledby="help-navigation" spacing={1.5}>
            <Typography id="help-navigation" component="h2" variant="h5">Navigation</Typography>
            <Typography component="h3" variant="h6">Main navigation</Typography>
            <Stack component="ul" spacing={0.75} sx={{m: 0, pl: 3}}>
                <Typography component="li">Select the <ButtonReference icon="home" label="Partification logo"/> to return to the home page.</Typography>
                <Typography component="li">Open <ButtonReference icon="projects" label="Projects"/> to view your saved projects.</Typography>
                <Typography component="li">Choose <ButtonReference icon="help" label="Help"/> to return to this guide.</Typography>
            </Stack>
            <Typography component="h3" variant="h6">Project navigation</Typography>
            <Typography>These tiles are available when a project is open.</Typography>
            <Stack component="ul" spacing={0.75} sx={{m: 0, pl: 3}}>
                <Typography component="li"><ButtonReference icon="projects" label="Projects" color="secondary"/> takes you back to your saved projects.</Typography>
                <Typography component="li"><ButtonReference icon="workspace" label="Workspace" color="secondary"/> lets you mark staves and assign instruments on the score.</Typography>
                <Typography component="li"><ButtonReference icon="export-score" label="Export" color="secondary"/> lets you prepare, preview, and download parts.</Typography>
                <Typography component="li"><ButtonReference icon="settings" label="Project settings" color="secondary"/> lets you edit the project name and score details.</Typography>
                <Typography component="li">
                    <ButtonReference icon="help" label="Help" color="secondary"/> opens the cheat sheet in Workspace or Export.
                    Select <ButtonReference icon="next-page" label="More details" color="secondary"/> for the full guide.
                    From Project settings, Help opens Project management directly.
                </Typography>
            </Stack>
        </Stack>
    )
}
