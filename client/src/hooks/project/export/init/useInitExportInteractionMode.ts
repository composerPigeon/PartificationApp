import {useState} from 'react';
import type {ExportInteractionMode, ExportInteractionModeState} from '../states/ExportInteractionModeState';

export function useInitExportInteractionMode(preview: boolean, confirm: () => Promise<void>, cancel: () => void): ExportInteractionModeState {
    const [mode, setMode] = useState<ExportInteractionMode>('select');
    return {
        get mode() {return preview ? 'preview' : mode;},
        set mode(next: ExportInteractionMode) {setMode(next);},
        confirmPreview() { void confirm(); },
        cancelPreview() { cancel(); setMode('select'); },
        isSelected(value: ExportInteractionMode) {return (preview ? 'preview' : mode) === value;},
    };
}
