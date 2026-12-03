import {Stack, Typography} from '@mui/material'
import Form from '../formComponents/Form'
import {FormProvider} from '../formComponents/FormProvider'
import {useSubmitting} from '../../hooks/form'
import {useQuickCreateProject} from '../../hooks/project'

function MorningDuetForm() {
    const model = useQuickCreateProject()
    const {isSubmitting} = useSubmitting()

    return (
        <Form state={model} submitButtonText={isSubmitting ? 'Creating Morning Duet…' : 'Try the Morning Duet demo'}>
            {model.progress && <Typography role="status" variant="body2">{model.progress}</Typography>}
        </Form>
    )
}

export function HelpDemo() {
    return (
        <Stack component="section" aria-labelledby="help-demo" spacing={1.5}>
            <Typography id="help-demo" component="h2" variant="h5">Practice with Morning Duet</Typography>
            <Typography>Create a practice project from the Morning Duet score.</Typography>
            <FormProvider><MorningDuetForm/></FormProvider>
        </Stack>
    )
}
