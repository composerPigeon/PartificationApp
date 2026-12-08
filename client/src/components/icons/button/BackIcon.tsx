import {SvgIcon} from '@mui/material'
import type {SvgIconProps} from '@mui/material'

export function BackIcon(props: SvgIconProps) {
    return (
        <SvgIcon {...props}>
            <g fill="currentColor">
                <path d="m10 5-7 7 7 7M3 12h18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </g>
        </SvgIcon>
    )
}
