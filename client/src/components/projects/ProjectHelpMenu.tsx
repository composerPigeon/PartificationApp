import {useId, useState} from 'react'
import {Box, IconButton, Popover, Tooltip} from '@mui/material'
import {Link} from '@tanstack/react-router'
import {HelpCheatSheet} from '../help/HelpCheatSheet'
import {HelpIcon} from '../icons/button/HelpIcon'
import {NextPageIcon} from '../icons/button/NextPageIcon'

export function ProjectHelpMenu({section}: {section: 'workspace' | 'export'}) {
    const [anchor, setAnchor] = useState<HTMLButtonElement | null>(null)
    const id = useId()
    const headingId = `${id}-cheat-sheet`
    const open = anchor !== null
    const close = () => setAnchor(null)

    return (
        <>
            <Tooltip title="Help">
                <IconButton aria-label="Help" aria-haspopup="dialog" aria-expanded={open}
                            aria-controls={open ? id : undefined} onClick={event => setAnchor(event.currentTarget)}
                            sx={{
                                width: 40, height: 40, borderRadius: '9px', color: 'secondary.dark',
                                bgcolor: 'action.selected', border: '1px solid', borderColor: 'divider',
                                '&:hover': {bgcolor: 'action.hover'},
                                '&:focus-visible': {outline: '2px solid', outlineColor: 'secondary.main', outlineOffset: 2},
                            }}>
                    <HelpIcon aria-hidden="true"/>
                </IconButton>
            </Tooltip>
            <Popover anchorEl={anchor} open={open} onClose={close}
                     anchorOrigin={{vertical: 'bottom', horizontal: 'left'}}
                     transformOrigin={{vertical: 'top', horizontal: 'left'}}
                     slotProps={{paper: {
                         id, role: 'dialog', 'aria-labelledby': headingId,
                         sx: {mt: 1, width: 440, maxWidth: 'calc(100% - 32px)', borderRadius: 2},
                     }}}>
                <Box sx={{position: 'relative', p: {xs: 1.5, sm: 2}}}>
                    <HelpCheatSheet headingId={headingId} section={section}/>
                    <Tooltip title="More details">
                        <IconButton component={Link} to="/$userId/$projectName/help" params={true} hash={`help-${section}`}
                                    aria-label="More details" color="secondary" onClick={close}
                                    sx={{
                                        position: 'absolute', bottom: 0.5, right: 0.5,
                                        bgcolor: 'secondary.main', color: 'secondary.contrastText', boxShadow: 1,
                                        '&:hover': {bgcolor: 'secondary.dark'},
                                    }}>
                            <NextPageIcon aria-hidden="true"/>
                        </IconButton>
                    </Tooltip>
                </Box>
            </Popover>
        </>
    )
}
