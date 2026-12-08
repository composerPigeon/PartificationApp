import {SvgIcon} from '@mui/material'
import type {SvgIconProps} from '@mui/material'

export function ProjectsIcon(props: SvgIconProps) {
    return (
        <SvgIcon {...props}>
            <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M4 6h.5M4 12h.5M4 18h.5M8 6h12M8 12h12M8 18h12"/>
            </g>
        </SvgIcon>
    )
}
