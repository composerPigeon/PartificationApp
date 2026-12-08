import {SvgIcon} from '@mui/material'
import type {SvgIconProps} from '@mui/material'

export function SelectAllIcon(props: SvgIconProps) {
    return (
        <SvgIcon {...props}>
            <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <rect x="7" y="3" width="14" height="14" rx="2"/>
                <path d="m11 10 2 2 4-4M3 7v12a2 2 0 0 0 2 2h12"/>
            </g>
        </SvgIcon>
    )
}
