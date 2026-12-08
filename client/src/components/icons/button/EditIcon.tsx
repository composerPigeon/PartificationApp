import {SvgIcon} from '@mui/material'
import type {SvgIconProps} from '@mui/material'

export function EditIcon(props: SvgIconProps) {
    return (
        <SvgIcon {...props}>
            <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <path d="m15 5 4 4M4 20l1-5L16 4a2.83 2.83 0 0 1 4 4L9 19l-5 1Z"/>
            </g>
        </SvgIcon>
    )
}
