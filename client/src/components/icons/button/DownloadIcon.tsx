import {SvgIcon} from '@mui/material'
import type {SvgIconProps} from '@mui/material'

export function DownloadIcon(props: SvgIconProps) {
    return (
        <SvgIcon {...props}>
            <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>
            </g>
        </SvgIcon>
    )
}
