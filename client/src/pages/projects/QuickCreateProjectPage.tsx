import {FormControlLabel, Radio, RadioGroup, Stack, Typography} from '@mui/material'
import {FormProvider} from '../../components/formComponents/FormProvider'
import Form from '../../components/formComponents/Form'
import FormPage from '../../components/formComponents/FormPage'
import NameField from '../../components/formComponents/NameField'
import {PdfFileField} from '../../components/PdfFileField'
import {useSubmitting} from '../../hooks/form'
import {useQuickCreateProject} from '../../hooks/project'

export default function QuickCreateProjectPage() {
    return <FormProvider><QuickCreateProjectForm/></FormProvider>
}

function QuickCreateProjectForm() {
    const model = useQuickCreateProject()
    const {isSubmitting} = useSubmitting()
    const isDemo = model.source === 'demo'

    return (
        <FormPage title="Quick create project">
            <Form state={model} submitButtonText={isSubmitting ? 'Creating project…' : 'Create project'}>
                <Stack spacing={3}>
                    <RadioGroup aria-label="Project source" value={model.source}
                                onChange={(_, value) => model.selectSource(value === 'demo' ? 'demo' : 'upload')}>
                        <FormControlLabel value="demo" control={<Radio/>} label="Try the Morning Duet demo"/>
                        <FormControlLabel value="upload" control={<Radio/>} label="Upload a PDF"/>
                    </RadioGroup>
                    <Stack spacing={3} sx={{display: isDemo ? 'none' : 'flex'}}>
                        <NameField label="Project name" autoComplete="off" state={model}
                                   required disabled={isDemo || isSubmitting}/>
                        <PdfFileField disabled={isDemo || isSubmitting} state={model}/>
                    </Stack>
                    {model.progress && <Typography role="status" variant="body2">{model.progress}</Typography>}
                </Stack>
            </Form>
        </FormPage>
    )
}
