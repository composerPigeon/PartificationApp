import {useId} from 'react'
import {Box, Stack, Typography} from '@mui/material'
import {UploadPdfIcon} from './icons/file/UploadPdfIcon'

interface PdfFileFieldProps {
    state: { file: File | null }

    disabled?: boolean
}

export function PdfFileField({state, disabled}: PdfFileFieldProps) {
    const id = useId()
    return (
        <Box sx={{my: 2}}>
            <Box component="label" htmlFor={id} sx={{
                position: 'relative', display: 'block', p: 3, border: '1px dashed',
                borderColor: state.file ? 'primary.main' : 'divider', borderRadius: 2,
                bgcolor: state.file ? 'action.selected' : 'background.default',
                opacity: disabled ? 0.5 : 1,
                transition: 'border-color 150ms, background-color 150ms',
                ...(!disabled && {
                    '&:hover': {borderColor: 'primary.main', bgcolor: 'action.hover'},
                    '&:focus-within': {outline: '2px solid', outlineColor: 'primary.main', outlineOffset: 3},
                }),
            }}>
                <Stack spacing={1} sx={{alignItems: 'center', textAlign: 'center', minWidth: 0}}>
                    <Box sx={{display: 'grid', placeItems: 'center', width: 44, height: 44,
                        borderRadius: 2, bgcolor: 'action.selected', color: 'primary.main'}}>
                        <UploadPdfIcon aria-hidden="true"/>
                    </Box>
                    <Typography id={`${id}-label`} variant="body2"
                                sx={{fontWeight: 600, overflowWrap: 'anywhere', maxWidth: '100%'}}>
                        {state.file?.name ?? 'Choose a PDF'}
                    </Typography>
                </Stack>
            <Box component="input" id={id} name="pdf" type="file" accept=".pdf,application/pdf"
                 required disabled={disabled} aria-labelledby={`${id}-label`}
                 sx={{position: 'absolute', inset: 0, width: '100%', height: '100%',
                     opacity: 0}}
                 onChange={event => {
                     state.file = event.target.files?.[0] ?? null
                 }}/>
            </Box>
        </Box>
    )
}
