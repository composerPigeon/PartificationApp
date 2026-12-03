import {Box} from '@mui/material'
import {AppIcon} from '../AppIcon'
import {ButtonIcon, type ButtonIconProps} from './ButtonIcon'

interface ButtonReferenceProps {
    icon: ButtonIconProps['name'] | 'home'
    label: string
    color?: 'primary' | 'secondary'
}

export function ButtonReference({icon, label, color = 'primary'}: ButtonReferenceProps) {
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
                {icon === 'home'
                    ? <AppIcon color="inherit" sx={{fontSize: 18}}/>
                    : <ButtonIcon name={icon} sx={{fontSize: 18}}/>}
            </Box>
            {label}
        </Box>
    )
}
