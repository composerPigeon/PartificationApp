import {Box, Stack, Typography} from '@mui/material'
import {ButtonReference} from '../buttons/ButtonReference'
import {CancelIcon} from '../icons/button/CancelIcon'
import {ConfirmIcon} from '../icons/button/ConfirmIcon'
import {DeleteIcon} from '../icons/button/DeleteIcon'
import {DownloadIcon} from '../icons/button/DownloadIcon'
import {EditIcon} from '../icons/button/EditIcon'
import {ExportIcon} from '../icons/button/ExportIcon'
import {PreviewIcon} from '../icons/button/PreviewIcon'
import {SettingsIcon} from '../icons/button/SettingsIcon'

export function HelpExport() {
    return (
        <Stack component="section" aria-labelledby="help-export" spacing={1.5}>
            <Typography id="help-export" component="h2" variant="h5">Export</Typography>
            <Typography component="h3" variant="h6">Instruments</Typography>
            <Typography>The Instruments panel is beside the PDF preview.</Typography>
            <Stack component="ul" spacing={0.75} sx={{m: 0, pl: 3}}>
                <Typography component="li">
                    Select <ButtonReference icon={EditIcon} label="Edit instrument"/> beside an instrument to rename it.
                    Use <ButtonReference icon={DeleteIcon} label="Delete instrument"/> to remove it from the project.
                </Typography>
                <Typography component="li">
                    Check one or more instruments to choose which parts to include. If that combination
                    already has a saved export, Partification opens it and renders its PDF.
                </Typography>
                <Typography component="li">
                    A new combination opens in <ButtonReference icon={PreviewIcon} label="Preview mode" color="secondary"/>.
                    Select <ButtonReference icon={ConfirmIcon} label="Confirm preview" color="secondary"/> to save the export
                    or <ButtonReference icon={CancelIcon} label="Cancel preview" color="secondary"/> to discard the preview.
                </Typography>
            </Stack>
            <Typography component="h3" variant="h6">Toolbar</Typography>
            <Stack component="ul" spacing={0.75} sx={{m: 0, pl: 3}}>
                <Typography component="li">
                    <ButtonReference icon={SettingsIcon} label="Settings" color="secondary"/> opens automatically when the
                    saved export’s PDF renders. Adjust the PDF for that export by showing or hiding instrument
                    shortcuts or changing the spacing between staves.
                </Typography>
                <Box component="li">
                    Open <ButtonReference icon={ExportIcon} label="Exports" color="secondary"/> to see the saved exports.
                    <Stack component="ul" spacing={0.75} sx={{m: 0, pl: 3}}>
                        <Typography component="li">
                            Check the exports you want and select
                            {' '}<ButtonReference icon={DownloadIcon} label="Download selected exports" color="secondary"/>.
                        </Typography>
                        <Typography component="li">
                            One export downloads as a PDF. Multiple exports download together in a ZIP file.
                        </Typography>
                    </Stack>
                </Box>
            </Stack>
        </Stack>
    )
}
