import {ScorePage} from '../../../../../domain';
import {scoreCursors} from '../../../../../assets/icons/mouse/scoreCursors';
import type {ScorePageDomainState} from '../states/ScorePageDomainState';
import {useRef, useState} from 'react';
import type {KonvaEventObject, Node} from 'konva/lib/Node';
import type {InteractionMode, InteractionModeState, InteractionModeTarget} from '../states/InteractionModeState.ts';
import type {PermissionsState} from '../../states/PermissionsState';
import type {StaffSelectionState} from '../states/StaffSelectionState.ts';

// Owns tool selection and automatic mode/cursor changes for score interactions.
export function useInitInteractionMode(selection: StaffSelectionState, permissions: PermissionsState, domain: ScorePageDomainState, page: ScorePage, previous: ScorePage | undefined): InteractionModeState {
    const [mode, setMode] = useState<InteractionMode>('select');
    const [preview, setPreview] = useState<ScorePage | null>(null);
    const dragTargetRef = useRef<Node | null>(null);
    const [hoverCursor, setHoverCursor] = useState<{mode: InteractionMode, value: string}>({mode: 'select', value: scoreCursors.default});

    function modeFor(target: InteractionModeTarget | null, dragging = false): InteractionMode {
        if (dragging || target?.hasName('staff-divider') || target?.hasName('vertical-divider')) return 'edit-staff';
        return target?.hasName('staff-body') ? 'select' : 'add-staff';
    }

    function updateForTarget(target: InteractionModeTarget | null, dragging = false): InteractionMode {
        // Hover updates must preserve selection, including clicks in the same React batch.
        const next = modeFor(target, dragging);
        if (preview || !permissions.canManipulateStaff) return mode;
        setMode(next);
        return next;
    }

    function cursorFor(target: InteractionModeTarget | null, dragging = false, activeMode = mode): string {
        if (target?.hasName('vertical-divider')) return scoreCursors.resizeHorizontal;
        if (target?.hasName('staff-divider')) return scoreCursors.resizeVertical;
        if (target?.hasName('staff-body')) {
            if (dragging) return scoreCursors.dragStaff;
            return activeMode === 'select' ? scoreCursors.selectStaff : scoreCursors.moveStaff;
        }
        return scoreCursors.default;
    }

    function updatePointer(target: Node | null, dragging: boolean) {
        if (!permissions.canManipulateStaff) return;
        const next = updateForTarget(target, dragging);
        setHoverCursor({mode: next, value: cursorFor(target, dragging, next)});
    }

    return {
        get preview() { return preview; },
        previewCopy() {
            if (!permissions.canChangeTool || !domain.canCopyStavesLayout || !previous) return;
            const draft = new ScorePage(page.projectId, page.number, page.width, page.height, page.blob);
            if (!previous.copyStavesLayoutTo(draft)) return;
            selection.clear();
            setPreview(draft);
            setMode('preview');
        },
        confirmPreview() {
            if (!preview || !domain.copyStavesLayoutFromPreviousPage()) return;
            setPreview(null);
            setMode('select');
        },
        cancelPreview() {
            setPreview(null);
            setMode('select');
        },
        get mode() { return mode; },
        set mode(next: InteractionMode) {
            if (preview || next === 'preview' || !permissions.canChangeTool) return;
            selection.clear();
            setMode(next);
        },
        get cursor() {
            if (preview || !permissions.canFinishCreation) return scoreCursors.default;
            if (mode === 'add-staff') return scoreCursors.addStaff;
            return hoverCursor.mode === mode ? hoverCursor.value : scoreCursors.default;
        },
        onClick(event: KonvaEventObject<MouseEvent>) {
            if (preview || event.evt.button !== 0 || !permissions.canChangeTool || selection.hasSelection) return;
            updateForTarget(event.target);
        },
        onMouseMove(event: KonvaEventObject<MouseEvent>) {
            updatePointer(dragTargetRef.current ?? event.target, !!dragTargetRef.current);
        },
        onMouseLeave() {
            setHoverCursor({mode, value: cursorFor(dragTargetRef.current, !!dragTargetRef.current)});
        },
        onDragStart(event: KonvaEventObject<MouseEvent>) {
            if (!permissions.canManipulateStaff) return;
            dragTargetRef.current = event.target;
            updatePointer(event.target, true);
        },
        onDragEnd(event: KonvaEventObject<MouseEvent>) {
            dragTargetRef.current = null;
            const stage = event.target.getStage();
            const pointer = stage?.getPointerPosition();
            updatePointer(stage && pointer ? stage.getIntersection(pointer) : null, false);
        },
        modeFor,
    };
}
