export type ExportInteractionMode = 'select' | 'settings' | 'exports' | 'preview';

export interface ExportInteractionModeState {
    confirmPreview(): void;
    cancelPreview(): void;
    get mode(): ExportInteractionMode;
    set mode(value: ExportInteractionMode);
    isSelected(value: ExportInteractionMode): boolean;
}
