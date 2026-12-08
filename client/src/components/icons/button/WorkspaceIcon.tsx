import {SvgIcon} from '@mui/material'
import type {SvgIconProps} from '@mui/material'

export function WorkspaceIcon(props: SvgIconProps) {
    return (
        <SvgIcon {...props}>
            <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 6h7M4 10h5M4 14h3"/>
                <path d="m10 16 9-9a1.4 1.4 0 0 1 2 2l-9 9-3 1zM17 9l2 2"/>
            </g>
        </SvgIcon>
    )
}
