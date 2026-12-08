import {SvgIcon} from '@mui/material'
import type {SvgIconProps} from '@mui/material'

export function HelpIcon(props: SvgIconProps) {
    return (
        <SvgIcon {...props}>
            <g>
                <path d="M7.5 9a4.5 4.5 0 1 1 7.38 3.42C13 14 12 14.5 12 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                <circle cx="12" cy="19.5" r="0.9" fill="currentColor"/>
            </g>
        </SvgIcon>
    )
}
