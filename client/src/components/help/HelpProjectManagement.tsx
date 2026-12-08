import {Stack, Typography} from '@mui/material'
import {ButtonReference} from '../buttons/ButtonReference'
import {AddIcon} from '../icons/button/AddIcon'
import {ProjectsIcon} from '../icons/button/ProjectsIcon'
import {SettingsIcon} from '../icons/button/SettingsIcon'

export function HelpProjectManagement() {
    return (
        <Stack component="section" aria-labelledby="help-projects" spacing={1.5}>
            <Typography id="help-projects" component="h2" variant="h5">Project management</Typography>
            <Typography component="h3" variant="h6">Create</Typography>
            <Stack component="ul" spacing={0.75} sx={{m: 0, pl: 3}}>
                <Typography component="li">
                    Open <ButtonReference icon={ProjectsIcon} label="Projects"/>
                    {' '}and select <ButtonReference icon={AddIcon} label="Create project"/>.
                </Typography>
                <Typography component="li">Enter a project name and score title.</Typography>
                <Typography component="li">Choose your score PDF and select <strong>Create project</strong>.</Typography>
            </Stack>
            <Typography component="h3" variant="h6">Edit</Typography>
            <Stack component="ul" spacing={0.75} sx={{m: 0, pl: 3}}>
                <Typography component="li">
                    Open <ButtonReference icon={SettingsIcon} label="Project settings" color="secondary"/>.
                </Typography>
                <Typography component="li">Update the project name or score details.</Typography>
                <Typography component="li">Select <strong>Save settings</strong>.</Typography>
            </Stack>
        </Stack>
    )
}
