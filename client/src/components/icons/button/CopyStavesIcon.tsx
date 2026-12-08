import {SvgIcon} from '@mui/material'
import type {SvgIconProps} from '@mui/material'

export function CopyStavesIcon(props: SvgIconProps) {
    return (
        <SvgIcon {...props}>
            <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 3H5a2 2 0 0 0-2 2v11" strokeWidth="1.6" opacity=".5"/>
                <rect x="7" y="6" width="14" height="16" rx="2" strokeWidth="1.6"/>
                <path d="M10 10h8M10 12h8M10 14h8M10 16h8M10 18h8" strokeWidth=".8"/>
                <path d="M13 9.5v6.8" strokeWidth="1.5"/>
                <ellipse cx="11.7" cy="16.8" rx="1.7" ry="1.1" transform="rotate(-20 11.7 16.8)" fill="currentColor" stroke="none"/>
                <path d="M11 3h11m-3-2 3 2-3 2" strokeWidth="2.2"/>
            </g>
        </SvgIcon>
    )
}
