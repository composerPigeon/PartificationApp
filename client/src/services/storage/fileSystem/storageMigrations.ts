import type {MigrationProps} from '../MigrationSteps.ts';

export interface FSS_ProjectMigrationProps extends MigrationProps {
    projectId: string;
    projectDirectory: FileSystemDirectoryHandle;
}