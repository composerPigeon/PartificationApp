import {alpha, Box, Typography} from '@mui/material';
import {NavBar} from '../NavBar';
import ProfileMenu from '../ProfileMenu';
import type {ReactNode} from 'react';

export interface PreviewInsets {
    left: {xs: string; sm: string; md?: string};
    right: {xs: string; sm: string; md?: string};
}

interface ProjectNavBarProps {
    title: string;
    navigation?: ReactNode;
    sectionNavigation?: ReactNode;
    previewInsets?: PreviewInsets;
}

export function ProjectNavBar({title, navigation, sectionNavigation, previewInsets}: ProjectNavBarProps) {
    return (
        <NavBar color="secondary" label="Project navigation" sx={theme => ({
            gridTemplateColumns: 'minmax(0, 1fr)', rowGap: {xs: 1.5, sm: 0},
            borderTop: `1px solid ${alpha(theme.palette.primary.main, 0.18)}`,
            borderBottom: `1px solid ${alpha(theme.palette.secondary.main, 0.2)}`,
        })} buttons={sectionNavigation}>
            <Box sx={{
                gridArea: {xs: '2 / 1', sm: '1 / 1'}, minWidth: 0,
                ml: previewInsets?.left ?? 0, mr: previewInsets?.right ?? 0,
                display: 'flex', justifyContent: 'center', pointerEvents: 'none',
                '& > nav': {pointerEvents: 'auto'},
            }}>
                {navigation}
            </Box>
            <Box sx={{
                gridArea: '1 / 1', justifySelf: 'end', minWidth: 0,
                maxWidth: {xs: 'max(34px, 100% - 284px)', sm: 'calc(50% - 104px)'},
                display: 'flex', alignItems: 'center', gap: 1,
            }}>
                <Typography component="h1" variant="h6" noWrap title={title}
                            sx={{minWidth: 0, color: 'primary.main', fontWeight: 800}}>
                    {title}
                </Typography>
                <ProfileMenu readOnly/>
            </Box>
        </NavBar>
    );
}
