import {alpha, Box, useScrollTrigger} from '@mui/material';
import type {SxProps, Theme} from '@mui/material';
import {Link} from '@tanstack/react-router';
import type {ReactNode} from 'react';
import {AppIcon} from './icons/AppIcon';
import {NavButtonGroup} from './buttons/NavButtonGroup';
import {NavButton} from './buttons/NavButton';
import {ProjectsIcon} from './icons/button/ProjectsIcon'

interface NavBarProps {
    color: 'primary' | 'secondary';
    label: string;
    buttons: ReactNode;
    children: ReactNode;
    sx: SxProps<Theme>;
}

export function NavBar({color, label, buttons, children, sx}: NavBarProps) {
    const scrolled = useScrollTrigger({disableHysteresis: true, threshold: 80});
    const accent = color === 'primary' ? 'secondary' : 'primary';

    return (
        <Box component="header" aria-label={label} sx={[
            theme => ({
                position: 'sticky', top: 0, zIndex: theme.zIndex.appBar,
                alignSelf: 'center', width: '100%',
                transition: theme.transitions.create(['top', 'width', 'border-radius', 'box-shadow'], {duration: 240}),
                '@media (prefers-reduced-motion: reduce)': {transition: 'none'},
                display: 'grid', alignItems: 'center', minHeight: 64,
                px: {xs: 2, sm: 3}, py: 1.5,
                bgcolor: 'background.paper',
                backgroundImage: `linear-gradient(135deg, ${alpha(theme.palette[color].main, 0.12)}, ${alpha(theme.palette[accent].main, 0.08)})`,
            }),
            ...(Array.isArray(sx) ? sx : [sx]),
            scrolled && {top: 12, width: 'calc(100% - 24px)', borderRadius: '24px', boxShadow: 4},
        ]}>
            <Box sx={{gridArea: '1 / 1', justifySelf: 'start', display: 'flex', alignItems: 'center', gap: 1.5}}>
                <Link to="/" aria-label="Partification home" style={{display: 'flex', flexShrink: 0}}>
                    <AppIcon color={color} sx={{width: 40, height: 40}}/>
                </Link>
                <NavButtonGroup label={label} color={color}>
                    <NavButton to="/project" label="Projects" icon={ProjectsIcon} color={color}/>
                    {buttons}
                </NavButtonGroup>
            </Box>
            {children}
        </Box>
    );
}
