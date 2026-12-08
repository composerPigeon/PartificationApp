import {SvgIcon} from '@mui/material'
import type {SvgIconProps} from '@mui/material'

export function ExpandMoreIcon(props: SvgIconProps) {
    return (
        <SvgIcon {...props}>
            <path d="m7 10 5 5 5-5z"/>
        </SvgIcon>
    )
}
