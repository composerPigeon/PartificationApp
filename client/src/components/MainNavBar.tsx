import {Box, Typography} from '@mui/material';
import {MainNavButton} from './buttons/MainNavButton';
import {NavBar} from './NavBar';
import ProfileMenu from './ProfileMenu';
import {HelpIcon} from './icons/button/HelpIcon'

interface MainNavBarProps {
    title: string;
    hideProfile?: boolean;
}

export default function MainNavBar({title, hideProfile = false}: MainNavBarProps) {
    return (
        <NavBar color="primary" label="Main navigation" sx={{
            boxShadow: 1, gap: {xs: 1.5, sm: 2},
            gridTemplateColumns: {
                xs: '136px minmax(0, 1fr) auto',
                sm: 'minmax(136px, 1fr) minmax(0, 2fr) minmax(136px, 1fr)',
            },
        }} buttons={<MainNavButton to="/help" label="Help" icon={HelpIcon}/>}>
            <Typography component="div" variant="h6" align="center" noWrap title={title} sx={{
                color: 'primary.main', fontWeight: 800, fontSize: {xs: '1.125rem', sm: '1.5rem'},
                minWidth: 0, py: 1, letterSpacing: '-0.025em', lineHeight: 1.2,
            }}>
                {title}
            </Typography>
            <Box sx={{justifySelf: 'end'}}>
                {!hideProfile && <ProfileMenu readOnly/>}
            </Box>
        </NavBar>
    );
}
