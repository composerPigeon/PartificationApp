import {SvgIcon} from '@mui/material'
import type {SvgIconProps} from '@mui/material'

export function ExportScoreIcon(props: SvgIconProps) {
    return (
        <SvgIcon {...props}>
            <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6"/>
                <path d="M15 4h5v5M20 4l-9 9"/>
            </g>
        </SvgIcon>
    )
}
