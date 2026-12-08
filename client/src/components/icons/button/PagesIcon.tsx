import {SvgIcon} from '@mui/material'
import type {SvgIconProps} from '@mui/material'

export function PagesIcon(props: SvgIconProps) {
    return (
        <SvgIcon {...props}>
            <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="7" y="3" width="12" height="15" rx="2"/>
                <path d="M4 7v12a2 2 0 0 0 2 2h9M10 8h6m-6 4h6"/>
            </g>
        </SvgIcon>
    )
}
