import {Chip} from '@mui/material';
import {PagesIcon} from '../icons/button/PagesIcon'

export function PagesBadge({pageCount}: {pageCount: number}) {
    const label = `${pageCount} ${pageCount === 1 ? 'page' : 'pages'}`;

    return <Chip component="span" role="img" aria-label={label} size="small" variant="outlined" color="primary"
                 icon={<PagesIcon aria-hidden="true"/>} label={pageCount}/>;
}
