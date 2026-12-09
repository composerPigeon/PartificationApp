export interface MigrationProps {}

export interface MigrationStep<TProps extends MigrationProps> {
    to: string
    update(props: TProps): Promise<void>
}

export interface MigrationSteps<TProps extends MigrationProps> {
    [key: string]: MigrationStep<TProps>;
}
