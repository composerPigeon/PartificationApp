import {Account} from '..';
import {JsonProperty, Serializable} from "ts-jackson";
import {StorageVersionMetadata} from "./StorageVersionMetadata.ts";

@Serializable()
export class RootMetadata extends StorageVersionMetadata {
    @JsonProperty({type: Account})
    guest: Account

    @JsonProperty({type: Array, elementType: Account})
    accounts: Account[]

    public constructor(guest: Account, accounts: Account[], storageVersion: string = '') {
        super(storageVersion);
        this.guest = guest;
        this.accounts = accounts;
    }
}
