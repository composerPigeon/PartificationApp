import {Chip} from '@mui/material';
import {ButtonIcon} from '../buttons/ButtonIcon';

export function PagesBadge({pageCount}: {pageCount: number}) {
    const label = `${pageCount} ${pageCount === 1 ? 'page' : 'pages'}`;

    return <Chip component="span" role="img" aria-label={label} size="small" variant="outlined" color="primary"
                 icon={<ButtonIcon name="pages" aria-hidden="true"/>} label={pageCount}/>;
}
