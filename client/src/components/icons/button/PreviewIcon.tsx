import {SvgIcon} from '@mui/material'
import type {SvgIconProps} from '@mui/material'

export function PreviewIcon(props: SvgIconProps) {
    return (
        <SvgIcon {...props}>
            <g fill="currentColor">
                <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
                <circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" strokeWidth="1.8"/>
            </g>
        </SvgIcon>
    )
}
