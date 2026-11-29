import {SvgIcon} from '@mui/material'
import type {SvgIconProps} from '@mui/material'

type ButtonIconName = 'open-in-new' | 'cancel' | 'confirm' | 'workspace' | 'export-score' | 'select' | 'select-all' | 'download' | 'add-staff' | 'edit-staff' | 'edit' | 'copy-staves' | 'export' | 'save' | 'back' | 'preview' | 'print' | 'previous-page' | 'next-page' | 'pages' | 'projects' | 'settings' | 'help' | 'delete' | 'add'

export type ButtonIconProps = SvgIconProps & {name: ButtonIconName}

export function ButtonIcon({name, ...props}: ButtonIconProps) {
    return (
        <SvgIcon {...props}>
            <use href={`${import.meta.env.BASE_URL}icons/buttons/${name}.svg#icon`}/>
        </SvgIcon>
    )
}
