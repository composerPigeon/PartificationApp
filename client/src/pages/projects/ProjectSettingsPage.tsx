import {Alert, Stack} from '@mui/material';
import {useProjectSettings} from '../../hooks/project';
import {FormProvider} from '../../components/formComponents/FormProvider';
import FormPage from '../../components/formComponents/FormPage';
import Form from '../../components/formComponents/Form';
import {ProjectDetailsFields} from '../../components/formComponents/ProjectDetailsFields';
import {ProjectSectionNavigation} from '../../components/projects/ProjectSectionNavigation';

export default function ProjectSettingsPage() {
    return <FormProvider><SettingsForm/></FormProvider>;
}

function SettingsForm() {
    const settings = useProjectSettings();
    return <FormPage title="Project settings" projectTitle={settings.projectTitle}
                     sectionNavigation={<ProjectSectionNavigation helpSection="help-projects"/>}>
        <Form color="secondary" submitButtonText={settings.isSubmitting ? 'Saving…' : 'Save settings'}
              state={settings}>
            <Stack spacing={3}>
                <ProjectDetailsFields color="secondary" state={settings.model} disabled={settings.isSubmitting} titleRequired={false}/>
                {settings.saved && <Alert severity="success">Project settings saved.</Alert>}
            </Stack>
        </Form>
    </FormPage>;
}
