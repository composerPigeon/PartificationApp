import {SvgIcon} from '@mui/material'
import type {SvgIconProps} from '@mui/material'

export function ExportIcon(props: SvgIconProps) {
    return (
        <SvgIcon {...props}>
            <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 15V3m-4 4 4-4 4 4"/>
                <path d="M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"/>
            </g>
        </SvgIcon>
    )
}
