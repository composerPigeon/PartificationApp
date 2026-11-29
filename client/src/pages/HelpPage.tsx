import {Box, Container, Paper, Stack, Typography} from '@mui/material'
import NavPage from '../components/NavPage'

export default function HelpPage() {
    return (
        <NavPage title="Help">
            <Container maxWidth="md" sx={{py: {xs: 4, sm: 8}}}>
                <Paper sx={{p: {xs: 3, sm: 4}}}>
                    <Stack spacing={2}>
                        <Typography component="h1" variant="h5">Getting started with Partification</Typography>
                        <Box component="ol" sx={{m: 0, pl: 3}}>
                            <Typography component="li">Create a project or open an existing one from Projects.</Typography>
                            <Typography component="li">Use the workspace to mark the staves you want to include in each part.</Typography>
                            <Typography component="li">Open Export to preview and download the parts as PDFs.</Typography>
                        </Box>
                    </Stack>
                </Paper>
            </Container>
        </NavPage>
    )
}
