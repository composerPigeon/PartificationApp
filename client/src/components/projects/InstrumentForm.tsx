import {useState, type ReactNode} from 'react'
import {Autocomplete, Box, IconButton, Popover, Stack, TextField, Tooltip} from '@mui/material'
import type {Instrument} from '../../domain';
import {ContextFormHeading} from '../formComponents/ContextFormHeading.tsx'
import {AddIcon} from '../icons/button/AddIcon'
import {CancelIcon} from '../icons/button/CancelIcon'
import {EditIcon} from '../icons/button/EditIcon'

interface InstrumentFormProps {
    position: {top: number, left: number}
    instruments: Instrument[]
    instrument?: Instrument
    title?: string
    valid?: boolean
    children?: ReactNode
    onCancel(): void
    onCreate?(instrumentName: string, shortcut: string): void
    onEdit?(instrumentName: string, shortcut: string): void
}

export function InstrumentForm({position, instruments, instrument, title = 'Edit Instrument',
    valid = true, children, onCancel, onCreate, onEdit}: InstrumentFormProps) {
    const [instrumentName, setInstrumentName] = useState(instrument?.title ?? '')
    const [shortcut, setShortcut] = useState(instrument?.shortcut ?? '')
    const canSubmit = valid && !!instrumentName.trim() && !!shortcut.trim()

    return (
        <Popover open anchorReference="anchorPosition" anchorPosition={position} onClose={() => onCancel()}>
            <Box component="form" aria-label={title} sx={{p: 2, width: 280, maxWidth: 'calc(100vw - 32px)'}}
                 onSubmit={event => {
                     event.preventDefault()
                     if (canSubmit) (onEdit ?? onCreate)?.(instrumentName.trim(), shortcut.trim())
                 }}>
                <Stack spacing={2}>
                    <Box sx={{position: 'relative', px: 5, minHeight: 40}}>
                        <ContextFormHeading>{title}</ContextFormHeading>
                        <Tooltip title="Cancel">
                            <IconButton type="button" aria-label="Cancel" onClick={() => onCancel()}
                                        sx={{position: 'absolute', top: 0, right: 0}}>
                                <CancelIcon/>
                            </IconButton>
                        </Tooltip>
                    </Box>
                    {children}
                    <Autocomplete freeSolo options={[...new Set(instruments.map(item => item.title))]}
                                  inputValue={instrumentName} value={instrumentName || null}
                                  onChange={(_, value) => setInstrumentName(value ?? '')}
                                  onInputChange={(_, value, reason) => {
                                      if (reason === 'input' || reason === 'clear') setInstrumentName(value)
                                  }}
                                  renderInput={params => <TextField {...params} label="Instrument name" size="small" required autoFocus={!children}/>}/>
                    <TextField label="Shortcut" size="small" required value={shortcut}
                               onChange={event => setShortcut(event.target.value)}/>
                    <Stack direction="row" spacing={1} sx={{justifyContent: 'flex-end'}}>
                        {onCreate && <Tooltip title="Create instrument">
                            <span><IconButton type={onEdit ? 'button' : 'submit'} color="primary" aria-label="Create instrument"
                                              disabled={!canSubmit}
                                              onClick={onEdit ? () => onCreate(instrumentName.trim(), shortcut.trim()) : undefined}>
                                <AddIcon/>
                            </IconButton></span>
                        </Tooltip>}
                        {onEdit && <Tooltip title="Edit instrument">
                            <span><IconButton type="submit" color="primary" aria-label="Edit instrument" disabled={!canSubmit}>
                                <EditIcon/>
                            </IconButton></span>
                        </Tooltip>}
                    </Stack>
                </Stack>
            </Box>
        </Popover>
    )
}
