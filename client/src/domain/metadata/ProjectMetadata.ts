import {JsonProperty, Serializable} from 'ts-jackson';
import {ExportContext} from '../ExportContext.ts';
import {Instrument} from '../Instrument.ts';
import {Project} from '../Project.ts';
import {StaffSystem} from '../StaffSystem.ts';
import {StorageVersionMetadata} from './StorageVersionMetadata.ts';

@Serializable()
export class ProjectMetadata extends StorageVersionMetadata {
    @JsonProperty()
    id: string = '';

    @JsonProperty({path: 'project_name'})
    projectName: string = '';

    @JsonProperty({path: 'directory_name'})
    directoryName: string = '';

    @JsonProperty({path: 'page_count'})
    pageCount: number = 0;

    @JsonProperty()
    title: string = '';

    @JsonProperty()
    subtitle: string = '';

    @JsonProperty()
    author: string = '';

    @JsonProperty({path: 'author_date'})
    authorDate: string = '';

    @JsonProperty()
    genre: string = '';

    @JsonProperty({path: 'allow_layout_model_training'})
    allowLayoutModelTraining: boolean = false;

    @JsonProperty({type: Array, elementType: Instrument})
    instruments: Instrument[] = [];

    @JsonProperty({type: Array, elementType: ExportContext})
    exports: ExportContext[] = [];

    @JsonProperty({type: Array, elementType: StaffSystem})
    systems: StaffSystem[] = [];

    updateFromProject(project: Project): void {
        Object.assign(this, {
            id: project.id,
            projectName: project.projectName,
            title: project.title,
            subtitle: project.subtitle,
            author: project.author,
            authorDate: project.authorDate,
            genre: project.genre,
            allowLayoutModelTraining: project.allowLayoutModelTraining,
            instruments: project.instruments,
            exports: project.exports,
            systems: project.systems,
        });
    }

    toProject(): Project {
        const project = new Project(this.id, this.projectName, this.instruments, this);
        project.allowLayoutModelTraining = this.allowLayoutModelTraining;
        project.exports = this.exports;
        project.systems = this.systems;
        return project;
    }
}
