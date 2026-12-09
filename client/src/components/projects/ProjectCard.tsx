import {alpha, Box, CircularProgress, IconButton, Paper, Stack, Typography} from '@mui/material';
import {Link} from '@tanstack/react-router';
import type {ProjectMetadata} from '../../domain/metadata';
import {useAuthState} from '../../hooks/auth';
import {PagesBadge} from './PagesBadge';
import {DeleteIcon} from '../icons/button/DeleteIcon'

interface ProjectCardProps {
    project: ProjectMetadata;
    deleting: boolean;
    onDelete: (project: ProjectMetadata) => void;
}

export default function ProjectCard({project, deleting, onDelete}: ProjectCardProps) {
    const {currentAccount} = useAuthState();
    if (!currentAccount) return null;

    const {projectName, pageCount} = project;
    const scoreTitle = project.title?.trim();
    const composer = project.author?.trim();

    return (
        <Paper component="li" variant="outlined" sx={theme => ({
            display: 'flex', alignItems: 'center', pr: 2,
            bgcolor: alpha(theme.palette.primary.main, 0.03),
            borderColor: alpha(theme.palette.primary.main, 0.25),
        })}>
            <Link to="/$userId/$projectName" params={{userId: currentAccount.userId, projectName}}
                  style={{flex: 1, minWidth: 0, color: 'inherit', textDecoration: 'none'}}>
                <Box sx={theme => ({
                    px: {xs: 1.5, sm: 3}, py: 2,
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0, 1fr) auto',
                    alignItems: 'center',
                    columnGap: {xs: 1, sm: 2},
                    borderRadius: 3,
                    '&:hover': {bgcolor: alpha(theme.palette.primary.main, 0.05)},
                })}>
                    <Stack spacing={0.5}>
                        <Typography variant="h6" noWrap title={projectName} sx={{color: 'primary.dark'}}>
                            {projectName}
                        </Typography>
                        {(scoreTitle || composer) && (
                            <Stack direction="row" sx={{gap: {xs: 1, sm: 2}}}>
                                {scoreTitle && (
                                    <Typography component="span" variant="subtitle1" noWrap title={scoreTitle}
                                                sx={{flex: 3, minWidth: 0, fontWeight: 600}}>
                                        {scoreTitle}
                                    </Typography>
                                )}
                                {composer && (
                                    <Typography component="span" variant="subtitle1" noWrap title={composer} color="text.secondary"
                                                sx={{flex: 2, minWidth: 0}}>
                                        {composer}
                                    </Typography>
                                )}
                            </Stack>
                        )}
                    </Stack>
                    <PagesBadge pageCount={pageCount}/>
                </Box>
            </Link>
            <IconButton color="primary" aria-label={`Delete ${projectName}`} disabled={deleting}
                        onClick={() => onDelete(project)}>
                {deleting ? <CircularProgress size={24} color="inherit"/> : (
                    <DeleteIcon aria-hidden="true"/>
                )}
            </IconButton>
        </Paper>
    );
}
