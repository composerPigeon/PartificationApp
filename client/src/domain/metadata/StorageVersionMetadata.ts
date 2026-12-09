import {JsonProperty, Serializable} from "ts-jackson";

@Serializable()
export class StorageVersionMetadata {
    @JsonProperty({path: "storage_version", default: ''})
    storageVersion: string;

    public constructor(storageVersion: string = '') {
        this.storageVersion = storageVersion;
    }
}
