import {ProjectDetailsFields} from '../../components/formComponents/ProjectDetailsFields';
import {useSubmitting} from '../../hooks/form';
import {FormProvider} from '../../components/formComponents/FormProvider';
import {Stack, Typography} from '@mui/material'
import {useCreateProject} from '../../hooks/project';
import {PdfFileField} from '../../components/PdfFileField.tsx'
import Form from '../../components/formComponents/Form.tsx'
import FormPage from '../../components/formComponents/FormPage.tsx'

export default function CreateProjectPage() {
    return <FormProvider><CreateProjectContent/></FormProvider>;
}

function CreateProjectContent() {
    const model = useCreateProject()
    const {isSubmitting} = useSubmitting()
    return (
        <FormPage title="Create project">
            <Form
                submitButtonText={isSubmitting ? 'Creating project…' : 'Create project'}
                state={model}
            >
                <Stack spacing={3}>
                    <ProjectDetailsFields state={model} disabled={isSubmitting}/>
                    <PdfFileField disabled={isSubmitting} state={model}/>
                    {model.progress && <Typography role="status" variant="body2">{model.progress}</Typography>}
                </Stack>
            </Form>
        </FormPage>
    )
}
