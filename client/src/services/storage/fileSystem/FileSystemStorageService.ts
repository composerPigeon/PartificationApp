import {authService} from '../../index.ts';
import type {StorageService} from "../StorageService.ts";
import type {Account, Project} from '../../../domain';
import {FileSystemEntryNames} from "./storageHelpers.ts";
import {SubdivisionsMetadata, ScorePageMetadata, RootMetadata, ProjectMetadata} from '../../../domain/metadata';
import type {MusicorpusMetadata} from '../../../domain/metadata';
import {deserialize, serialize} from "ts-jackson";
import {StoredScorePage} from '../../projects/StoredScorePage.ts';
import type {StoredStaffImage} from '../../projects/StoredStaffImage.ts';
import type {MigrationProps, MigrationStep, MigrationSteps} from "../MigrationSteps.ts";
import type {FSS_ProjectMigrationProps} from "./storageMigrations.ts";
import {CURRENT_PROJECT_STORAGE_VERSION, CURRENT_ROOT_STORAGE_VERSION, Versions} from "../storageVersion.ts";
import {StorageVersionMetadata} from "../../../domain/metadata/StorageVersionMetadata.ts";

export class FileSystemStorageService implements StorageService {
    private readonly rootDir: FileSystemDirectoryHandle;

    private constructor(rootDir: FileSystemDirectoryHandle) {
        this.rootDir = rootDir;
    }

    static async open(rootDir: FileSystemDirectoryHandle): Promise<FileSystemStorageService> {
        const storage = new FileSystemStorageService(rootDir);
        await storage.migrateRoot();
        return storage;
    }

    private async getUserDirectory(): Promise<FileSystemDirectoryHandle> {
        const account = authService.currentAccount;
        if (!account?.userId.trim()) throw new Error('Select an account to access your project.');
        const userId = account.userId;
        return this.rootDir.getDirectoryHandle(`user-${encodeURIComponent(userId)}`, {create: true});
    }

    private async getProjectDirectory(projectId: string, create: boolean = false): Promise<FileSystemDirectoryHandle> {
        const userDir = await this.getUserDirectory();
        return userDir.getDirectoryHandle(projectId, {create});
    }

    private async writeFileAsBlob(directory: FileSystemDirectoryHandle, fileName: string, blob: Blob): Promise<void> {
        const file = await directory.getFileHandle(fileName, {create: true});
        const writer = await file.createWritable();
        try {
            await writer.write(blob);
            await writer.close();
        } catch (error) {
            await writer.abort().catch(() => undefined);
            throw error;
        }
    }

    private async writeJsonFile<TData>(directory: FileSystemDirectoryHandle, name: string, data: TData): Promise<void> {
        const file = await directory.getFileHandle(name, {create: true});
        const writer = await file.createWritable();
        try {
            let stringData = JSON.stringify(serialize(data), null, 2);
            await writer.write(stringData);
            await writer.close();
        } catch (error) {
            await writer.abort().catch(() => undefined);
            throw error;
        }
    }

    private async readFileAsBlob(directory: FileSystemDirectoryHandle, fileName: string): Promise<Blob> {
        try {
            let fileHandler = await directory.getFileHandle(fileName);
            return await fileHandler.getFile();
        }
        catch (error) {
            throw new Error(`Unable to read file ${fileName} in folder ${directory.name}.`, {cause: error})
        }
    }

    private async readJsonFileAs<TOut>(directory: FileSystemDirectoryHandle, fileName: string, serializableClass: new(...args: never[]) => TOut): Promise<TOut> {
        let result: TOut;
        try {
            let fileHandler = await directory.getFileHandle(fileName);
            let fileContent = await (await fileHandler.getFile()).text()
            result = deserialize(JSON.parse(fileContent), serializableClass);
        }
        catch (error) {
            throw new Error(`Unable to read file ${fileName} in folder ${directory.name}.`, {cause: error})
        }
        return result;
    }

    async createProjectDir(projectId: string): Promise<void> {
        await this.getProjectDirectory(projectId, true);
    }

    async createRootMetadata(guest: Account): Promise<RootMetadata> {
        const metadata = new RootMetadata(guest, [], CURRENT_ROOT_STORAGE_VERSION);
        await this.saveRootMetadata(metadata);
        return metadata;
    }

    async saveRootMetadata(metadata: RootMetadata): Promise<void> {
        await this.writeJsonFile(this.rootDir, FileSystemEntryNames.rootMetadataFile, metadata);
    }

    async loadRootMetadata(): Promise<RootMetadata> {
        return this.readJsonFileAs(this.rootDir, FileSystemEntryNames.rootMetadataFile, RootMetadata);
    }

    private loadProjectMetadata(projectDirectory: FileSystemDirectoryHandle): Promise<ProjectMetadata> {
        return this.readJsonFileAs(projectDirectory, FileSystemEntryNames.projectMetadataFile, ProjectMetadata);
    }

    async saveProject(project: Project, create?: {pageCount: number}): Promise<void> {
        const projectDir = await this.getProjectDirectory(project.id);

        try {
            const metadata = create
                ? new ProjectMetadata(CURRENT_PROJECT_STORAGE_VERSION)
                : await this.loadProjectMetadata(projectDir);
            if (create) {
                metadata.directoryName = projectDir.name;
                metadata.pageCount = create.pageCount;
            }
            metadata.updateFromProject(project);
            await this.writeJsonFile(
                projectDir,
                FileSystemEntryNames.projectMetadataFile,
                metadata
            );
        } catch (error) {
            throw new Error(`Unable to save project ${project.id}.`, {cause: error});
        }
    }

    async saveMusicorpus(projectId: string, musicorpus: MusicorpusMetadata) {
        const projectDir = await this.getProjectDirectory(projectId);

        try {
            await this.writeJsonFile(
                projectDir,
                FileSystemEntryNames.musicorpusFile,
                musicorpus
            );
        } catch (error) {
            throw new Error("Unable to save musicorpusFile");
        }
    }

    async savePage(page: StoredScorePage, create: boolean = false): Promise<void> {
        let projectDir = await this.getProjectDirectory(page.projectId);
        let pageDirName = FileSystemEntryNames.getPageDirName(page.projectId, page.number);
        let pageDir = await projectDir.getDirectoryHandle(pageDirName, {create});
        if (create) {
            await this.writeFileAsBlob(pageDir, FileSystemEntryNames.pageImageFile, page.blob);
        }
        await this.writeJsonFile(pageDir, FileSystemEntryNames.pageMetadataFile, page.metadata);
        await this.writeJsonFile(pageDir, FileSystemEntryNames.subdivisionsMetadataFile, page.subdivisions);
    }

    private async getStavesDirectory(projectId: string, pageNumber: number): Promise<FileSystemDirectoryHandle> {
        const projectDir = await this.getProjectDirectory(projectId);
        const pageDir = await projectDir.getDirectoryHandle(FileSystemEntryNames.getPageDirName(projectId, pageNumber));
        return pageDir.getDirectoryHandle(FileSystemEntryNames.stavesDirectory, {create: true});
    }

    private async writeStaffImage(stavesDir: FileSystemDirectoryHandle, {order, blob}: StoredStaffImage): Promise<void> {
        const staffDir = await stavesDir.getDirectoryHandle(String(order), {create: true});
        await this.writeFileAsBlob(staffDir, FileSystemEntryNames.pageImageFile, blob);
    }

    async saveStaffImage(projectId: string, pageNumber: number, image: StoredStaffImage): Promise<void> {
        const stavesDir = await this.getStavesDirectory(projectId, pageNumber);
        await this.writeStaffImage(stavesDir, image);
    }

    private async readPageMetadata(directory: FileSystemDirectoryHandle): Promise<ScorePageMetadata> {
        const file = await directory.getFileHandle(FileSystemEntryNames.pageMetadataFile);
        const data = JSON.parse(await (await file.getFile()).text());
        if (!data || !Number.isSafeInteger(data.width) || data.width <= 0
            || !Number.isSafeInteger(data.height) || data.height <= 0) {
            throw new Error(`Invalid page dimensions in folder ${directory.name}.`);
        }
        const mapping = data.instruments;
        if (!mapping || typeof mapping !== 'object' || Array.isArray(mapping)
            || !Object.entries(mapping).every(([order, instrumentId]) => /^[1-9]\d*$/.test(order) && typeof instrumentId === 'string')) {
            throw new Error(`Invalid staff instrument mapping in folder ${directory.name}: expected instruments to be an object mapping staff order to instrument ID.`);
        }
        const metadata = new ScorePageMetadata(data.width, data.height, mapping);
        for (const key of ['leftDivider', 'rightDivider'] as const) {
            if (data[key] === undefined) continue;
            if (!data[key] || typeof data[key].x !== 'number' || !Number.isFinite(data[key].x)) {
                throw new Error(`Invalid ${key} position in folder ${directory.name}.`);
            }
            metadata[key] = {x: data[key].x};
        }
        return metadata;
    }

    async loadProjects(): Promise<ProjectMetadata[]> {
        const root = await this.getUserDirectory();
        const projects: ProjectMetadata[] = [];

        for await (const [name, entry] of root) {
            if (entry.kind !== 'directory')
                continue;
            const projectDir = await root.getDirectoryHandle(name);
            try {
                const metadata = await this.loadProjectMetadata(projectDir);
                projects.push(metadata);
            } catch (error) {
                if (error instanceof Error && error.cause instanceof DOMException && error.cause.name === 'NotFoundError') continue;
                throw error;
            }
        }

        return projects.sort(
            (a, b) => a.projectName.localeCompare(b.projectName, undefined, {sensitivity: 'base'})
        );
    }

    async loadProject(projectId: string): Promise<Project> {
        const projectDirectory = await this.getProjectDirectory(projectId);
        await this.migrateProjectDirectory(projectId, projectDirectory);
        return (await this.loadProjectMetadata(projectDirectory)).toProject();
    }

    private getPageNumberFromDirectoryName(projectId: string, directoryName: string): number | null {
        const pagePrefix = `${projectId}.page-`;
        if (!directoryName.startsWith(pagePrefix))
            return null;

        const numberText = directoryName.slice(pagePrefix.length);
        if (!/^[1-9]\d*$/.test(numberText))
            return null;

        const pageNumber = Number(numberText);
        return Number.isSafeInteger(pageNumber) ? pageNumber : null;
    }

    private async loadSubdivisions(directory: FileSystemDirectoryHandle): Promise<SubdivisionsMetadata> {
        let file: FileSystemFileHandle;
        try {
            file = await directory.getFileHandle(FileSystemEntryNames.subdivisionsMetadataFile);
        } catch (error) {
            if (error instanceof DOMException && error.name === 'NotFoundError') return new SubdivisionsMetadata();
            throw error;
        }
        try {
            return deserialize(await (await file.getFile()).text(), SubdivisionsMetadata);
        } catch (error) {
            throw new Error(`Unable to load subdivisions in folder ${directory.name}.`, {cause: error});
        }
    }

    async loadPages(projectId: string): Promise<StoredScorePage[]> {
        let projectDir = await this.getProjectDirectory(projectId);
        const pages: StoredScorePage[] = [];

        for await (const [name, entry] of projectDir) {
            if (entry.kind !== 'directory')
                continue;

            const pageNumber = this.getPageNumberFromDirectoryName(projectId, name);
            if (pageNumber === null)
                continue;

            const pageDir = await projectDir.getDirectoryHandle(name);
            const blob = await this.readFileAsBlob(pageDir, FileSystemEntryNames.pageImageFile);
            const metadata = await this.readPageMetadata(pageDir);
            const subdivisions = await this.loadSubdivisions(pageDir);
            pages.push(StoredScorePage.fromDirectory(projectId, pageNumber, blob, metadata, subdivisions));
        }
        return pages.sort((a, b) => a.number - b.number);
    }

    async loadStaffImage(projectId: string, pageNumber: number, order: number): Promise<Blob> {
        try {
            const projectDir = await this.getProjectDirectory(projectId);
            const pageDir = await projectDir.getDirectoryHandle(FileSystemEntryNames.getPageDirName(projectId, pageNumber));
            const stavesDir = await pageDir.getDirectoryHandle(FileSystemEntryNames.stavesDirectory);
            const staffDir = await stavesDir.getDirectoryHandle(String(order));
            return await this.readFileAsBlob(staffDir, FileSystemEntryNames.pageImageFile);
        } catch (error) {
            throw new Error(`Unable to load saved staff ${order} on page ${pageNumber}. Save the project before exporting.`, {cause: error});
        }
    }

    async deleteProject(projectId: string): Promise<void> {
        const userDir = await this.getUserDirectory();
        await userDir.removeEntry(projectId, {recursive: true});
    }

    private async loadStorageVersion(directory: FileSystemDirectoryHandle, fileName: string): Promise<string> {
        const metadata = await this.readJsonFileAs(directory, fileName, StorageVersionMetadata);
        return metadata.storageVersion;
    }

    async migrateRoot() {
        let currentVersion: string;
        try {
            currentVersion = await this.loadStorageVersion(this.rootDir, FileSystemEntryNames.rootMetadataFile);
        } catch (error) {
            if (error instanceof Error && error.cause instanceof DOMException && error.cause.name === 'NotFoundError') return;
            throw error;
        }
        while (currentVersion !== CURRENT_ROOT_STORAGE_VERSION) {
            let migration: MigrationStep<MigrationProps> = this.rootMigrations[currentVersion];
            if (!migration)
                throw new Error("Root migration was unsuccessful.");
            await migration.update({});

            await this.saveStorageVersion(this.rootDir, FileSystemEntryNames.rootMetadataFile, migration.to);
            currentVersion = migration.to;
        }
    }

    async migrateProject(projectId: string) {
        const projectDir = await this.getProjectDirectory(projectId, false);
        await this.migrateProjectDirectory(projectId, projectDir);
    }

    private async migrateProjectDirectory(projectId: string, projectDir: FileSystemDirectoryHandle): Promise<void> {
        let currentVersion: string = await this.loadStorageVersion(projectDir, FileSystemEntryNames.projectMetadataFile)
        while (currentVersion !== CURRENT_PROJECT_STORAGE_VERSION) {
            let migration: MigrationStep<FSS_ProjectMigrationProps> = this.projectMigrations[currentVersion];
            if (!migration)
                throw new Error(`Cannot open project "${projectId}": unsupported storage version ${JSON.stringify(currentVersion)}.`);
            await migration.update({projectId, projectDirectory: projectDir});

            await this.saveStorageVersion(projectDir, FileSystemEntryNames.projectMetadataFile, migration.to);
            currentVersion = migration.to;
        }
    }

    private async saveStorageVersion(directory: FileSystemDirectoryHandle, fileName: string, version: string): Promise<void> {
        const blob = await this.readFileAsBlob(directory, fileName);
        const metadata = JSON.parse(await blob.text());
        metadata.storage_version = version;
        await this.writeFileAsBlob(directory, fileName, new Blob([JSON.stringify(metadata, null, 2)]));
    }

    //region root migrations
    private rootMigrations: MigrationSteps<MigrationProps> = {
        [Versions.Empty]: {to: Versions.Root_1_0, update: this.rootMig_to_1_0},
    };

    private async rootMig_to_1_0(_:MigrationProps): Promise<void> {}
    //endregion

    //region project workspace migrations
    private projectMigrations: MigrationSteps<FSS_ProjectMigrationProps> = {
        [Versions.Empty]: {to: Versions.Project_1_0, update: this.projectMig_to_1_0},
    };

    private async projectMig_to_1_0(_:FSS_ProjectMigrationProps): Promise<void> {}
    //endregion
}
