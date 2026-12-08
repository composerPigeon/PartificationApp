import {SvgIcon} from '@mui/material'
import type {SvgIconProps} from '@mui/material'

export function DeleteIcon(props: SvgIconProps) {
    return (
        <SvgIcon {...props}>
            <g fill="currentColor">
                <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12ZM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4Z"/>
            </g>
        </SvgIcon>
    )
}
