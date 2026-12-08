import {SvgIcon} from '@mui/material'
import type {SvgIconProps} from '@mui/material'

export function LoginIcon(props: SvgIconProps) {
    return (
        <SvgIcon {...props}>
            <path d="M10 17l5-5-5-5v3H2v4h8v3zm9-14h-8v2h8v14h-8v2h8c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"/>
        </SvgIcon>
    )
}
