import addStaff from './add-staff.svg?inline';
import dragStaff from './drag-staff.svg?inline';
import moveStaff from './move-staff.svg?inline';
import resizeHorizontal from './resize-horizontal.svg?inline';
import resizeVertical from './resize-vertical.svg?inline';
import selectStaff from './select-staff.svg?inline';

export const scoreCursors = {
    default: `url("${selectStaff}") 4 3, default`,
    addStaff: `url("${addStaff}") 12 12, crosshair`,
    dragStaff: `url("${dragStaff}") 12 12, grabbing`,
    moveStaff: `url("${moveStaff}") 12 12, grab`,
    resizeHorizontal: `url("${resizeHorizontal}") 14 14, ew-resize`,
    resizeVertical: `url("${resizeVertical}") 14 14, ns-resize`,
    selectStaff: `url("${selectStaff}") 4 3, pointer`,
};
