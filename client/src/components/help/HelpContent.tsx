import {Container, Divider, Paper, Stack, Typography} from '@mui/material'
import {HelpCheatSheet} from './HelpCheatSheet'
import {HelpNavigation} from './HelpNavigation'
import {HelpProjectManagement} from './HelpProjectManagement'
import {HelpWorkspace} from './HelpWorkspace'
import {HelpExport} from './HelpExport'
import {HelpDemo} from './HelpDemo'

export function HelpContent() {
    return (
        <Container maxWidth="md" sx={{py: {xs: 4, sm: 8}, '& h2[id]': {scrollMarginTop: '96px'}}}>
            <Paper sx={{p: {xs: 3, sm: 4}}}>
                <Stack spacing={3} divider={<Divider/>}>
                    <Typography component="h1" variant="h4">Getting started with Partification</Typography>
                    <HelpCheatSheet/>
                    <HelpNavigation/>
                    <HelpProjectManagement/>
                    <HelpWorkspace/>
                    <HelpExport/>
                    <HelpDemo/>
                </Stack>
            </Paper>
        </Container>
    )
}
