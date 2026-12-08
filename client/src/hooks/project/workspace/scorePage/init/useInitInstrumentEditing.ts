import type {InteractionActivityState} from '../../init/useInitInteractionActivity';
import type {Staff} from '../../../../../domain';
import type {ProjectState} from '../../..';
import type {StaffSelectionState} from '../states/StaffSelectionState';
import type {InteractionModeState} from '../states/InteractionModeState';
import type {ScorePageDomainState} from '../states/ScorePageDomainState';
import type {PermissionsState} from '../../states/PermissionsState';

type Position = {top: number, left: number};

export function useInitInstrumentEditing(projectState: ProjectState, domain: ScorePageDomainState,
    interactionMode: InteractionModeState, selection: StaffSelectionState, permissions: PermissionsState, activity: InteractionActivityState) {
    const {project} = projectState;
    const {instrumentForm, setInstrumentForm} = activity;

    return {
        instrumentForm,
        requestInstrument(centerY: number, height: number, position: Position) {
            if (permissions.canFinishCreation) setInstrumentForm({centerY, height, position});
        },
        editInstrument(staff: Staff, position: Position) {
            const currentStaff = domain.getStaff(staff.id);
            if (!permissions.canChangeTool || !currentStaff) return;
            interactionMode.mode = 'select';
            selection.select(staff.id);
            setInstrumentForm({staffId: staff.id, instrument: currentStaff.instrument, position});
        },
        cancelInstrument(staffId?: number) {
            setInstrumentForm(current => staffId === undefined
                || (current && 'staffId' in current && current.staffId === staffId) ? null : current);
        },
        createInstrument(name: string, shortcut: string) {
            if (!permissions.canInteract || !instrumentForm) return;
            const canCreate = 'staffId' in instrumentForm
                ? !!domain.getStaff(instrumentForm.staffId)
                : domain.canPlaceStaff(instrumentForm.centerY, instrumentForm.height);
            if (!canCreate) return;
            const instrument = project.createInstrument(name, shortcut);
            const saved = 'staffId' in instrumentForm
                ? domain.changeStaffInstrument(instrumentForm.staffId, instrument)
                : domain.createStaff(instrumentForm.centerY, instrumentForm.height, instrument);
            if (saved) setInstrumentForm(null);
        },
        updateInstrument(name: string, shortcut: string) {
            if (!permissions.canInteract || !instrumentForm || !('staffId' in instrumentForm)) return;
            if (domain.updateStaffInstrument(instrumentForm.staffId, name, shortcut)) setInstrumentForm(null);
        },
    };
}

export type InstrumentEditingState = ReturnType<typeof useInitInstrumentEditing>;
