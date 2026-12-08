import {SvgIcon} from '@mui/material'
import type {SvgIconProps} from '@mui/material'

export function AddIcon(props: SvgIconProps) {
    return (
        <SvgIcon {...props}>
            <g fill="currentColor">
                <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2Z"/>
            </g>
        </SvgIcon>
    )
}
