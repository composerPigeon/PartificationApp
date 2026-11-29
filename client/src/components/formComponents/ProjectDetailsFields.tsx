import {Stack} from '@mui/material';
import NameField from './NameField';
import ScoreDetailField from './ScoreDetailField';
import LayoutTrainingPermissionField from './LayoutTrainingPermissionField';

export interface ProjectDetailsValues {
    name: string; title: string; subtitle: string; author: string;
    authorDate: string; genre: string; allowLayoutModelTraining: boolean;
}
export function ProjectDetailsFields({state: model, disabled: isSubmitting, color = 'primary', titleRequired = true}: {
    state: ProjectDetailsValues; disabled: boolean; color?: 'primary' | 'secondary'; titleRequired?: boolean;
}) {
    return <>
        <NameField color={color} label="Project name" state={model}
                   required disabled={isSubmitting} autoComplete="project-name"/>
        <ScoreDetailField color={color} label="Title" field="title" state={model} required={titleRequired} disabled={isSubmitting}/>
        <ScoreDetailField color={color} label="Subtitle" field="subtitle" state={model} disabled={isSubmitting}/>
        <ScoreDetailField color={color} label="Composer" field="author" state={model} disabled={isSubmitting}/>
        <Stack direction="row" spacing={2}>
            <ScoreDetailField color={color} label="Composer date" field="authorDate" state={model} disabled={isSubmitting}/>
            <ScoreDetailField color={color} label="Genre" field="genre" state={model} disabled={isSubmitting}/>
        </Stack>

        <LayoutTrainingPermissionField color={color} state={model} disabled={isSubmitting}/>
    </>;
}
