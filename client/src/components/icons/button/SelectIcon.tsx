import {SvgIcon} from '@mui/material'
import type {SvgIconProps} from '@mui/material'

export function SelectIcon(props: SvgIconProps) {
    return (
        <SvgIcon {...props}>
            <g fill="currentColor">
                <path d="M5 3v17l4.5-4.5 3.3 6 2.6-1.5-3.3-5.7H19L5 3z"/>
            </g>
        </SvgIcon>
    )
}
