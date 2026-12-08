import {Box, type SvgIconProps} from '@mui/material'
import type {ComponentType} from 'react'

interface ButtonReferenceProps {
    icon: ComponentType<SvgIconProps>
    label: string
    color?: 'primary' | 'secondary'
}

export function ButtonReference({icon: Icon, label, color = 'primary'}: ButtonReferenceProps) {
    return (
        <Box component="span" sx={{
            display: 'inline-flex', alignItems: 'center', gap: 0.5,
            verticalAlign: 'middle', maxWidth: '100%', fontWeight: 700,
        }}>
            <Box component="span" aria-hidden="true" sx={{
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0, width: 24, height: 24, borderRadius: 1,
                bgcolor: 'action.selected', color: `${color}.dark`,
                border: '1px solid', borderColor: 'divider',
            }}>
                <Icon color="inherit" sx={{fontSize: 18}}/>
            </Box>
            {label}
        </Box>
    )
}
