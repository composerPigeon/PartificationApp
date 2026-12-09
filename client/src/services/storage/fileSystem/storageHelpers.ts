/*
import StorageType from "./StorageType.ts";
import type {StorageService} from "./StorageService.ts";
import {browserStorage} from "./index.ts";
import type {Project} from "../../domain";
import type {IProjectManager} from "../project/ProjectManager.ts";

type PickerWindow = Window & {
    showDirectoryPicker?: (options: {mode: 'readwrite'; id: string}) => Promise<FileSystemDirectoryHandle>;
};
*/


export class FileSystemEntryNames {
    static readonly musicorpusFile: string = 'musicorpus.json';
    static readonly pageImageFile: string = 'image.png';
    static readonly stavesDirectory: string = 'Staves';
    static readonly pageMetadataFile: string = 'partification-app-page.json';
    static readonly subdivisionsMetadataFile: string = 'subdivisions.image.json';
    static readonly projectMetadataFile = 'partification-app-project.json';
    static readonly rootMetadataFile: string = 'partification-app.json';

    static getProjectId(userId: string, projectName: string): string {
        return `partification-app.${userId}.${projectName.toLowerCase()}`
    }

    static getPageDirName(projectId: string, pageNumber: number): string {
        return `${projectId}.page-${pageNumber}`;
    }
}

export function browserSupportsOriginPrivateFileSystem(): boolean {
    return typeof navigator !== 'undefined'
        && typeof navigator.storage?.getDirectory === 'function';
}

export async function getRootDirectoryOfOriginPrivateFileSystem(): Promise<FileSystemDirectoryHandle> {
    if (!browserSupportsOriginPrivateFileSystem()) {
        throw new Error('This browser does not support origin private file storage.');
    }
    return navigator.storage.getDirectory();
}