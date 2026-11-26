import {useState} from 'react';
import type {SubmitEvent} from 'react';
import {useNavigate, useParams} from '@tanstack/react-router';
import {useProject} from './useProject';
import {useSubmitting} from '../form';
import {projectManager} from '../../services';
import type {ProjectDetailsValues} from '../../components/formComponents/ProjectDetailsFields';

export function useProjectSettings() {
    const {project} = useProject();
    const {userId} = useParams({from: '/$userId/$projectName'});
    const navigate = useNavigate();
    const submitting = useSubmitting();
    const [saved, setSaved] = useState(false);
    const [values, setValues] = useState<ProjectDetailsValues>(() => ({
        name: project.projectName, title: project.title, subtitle: project.subtitle,
        author: project.author, authorDate: project.authorDate, genre: project.genre,
        allowLayoutModelTraining: project.allowLayoutModelTraining,
    }));
    const model = {...values};
    for (const key of Object.keys(values) as (keyof ProjectDetailsValues)[]) {
        Object.defineProperty(model, key, {
            get: () => values[key],
            set: value => { setSaved(false); setValues(current => ({...current, [key]: value})); },
        });
    }
    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        if (!values.name.trim() || !values.title.trim()) return;
        await submitting.submit(async () => {
            const previousName = project.projectName;
            const {name, ...details} = values;
            await projectManager.updateProjectInfo(project, {...details, projectName: name});
            setSaved(true);
            if (previousName !== project.projectName) await navigate({to: '/$userId/$projectName/settings', params: {userId, projectName: project.projectName}, replace: true});
        }, 'Unable to save project settings.');
    }
    return {
        projectTitle: project.projectName,
        model,
        saved,
        isSubmitting: submitting.isSubmitting,
        isIncomplete: !values.name.trim() || !values.title.trim(),
        handleSubmit,
    };
}
