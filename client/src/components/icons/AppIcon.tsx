import {SvgIcon} from '@mui/material'
import type {SvgIconProps} from '@mui/material'

export function AppIcon(props: SvgIconProps) {
    return (
        <SvgIcon viewBox="0 0 64 64" color="primary" {...props}>
            <rect width="64" height="64" rx="14" fill="currentColor"/>
            <path fill="#fff" d="M42 12v30.4a10 10 0 1 1-4-8V20.8l-18 4.5v20.1a10 10 0 1 1-4-8V22.2L42 16v-4Zm-30 37a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm26-3a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"/>
        </SvgIcon>
    )
}
