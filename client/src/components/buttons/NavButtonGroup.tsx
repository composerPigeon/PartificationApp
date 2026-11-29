import {alpha, Box} from '@mui/material';
import type {PropsWithChildren} from 'react';

export function NavButtonGroup({children, color, label}: PropsWithChildren<{color: 'primary' | 'secondary'; label: string}>) {
    return (
        <Box component="nav" aria-label={label} sx={theme => ({
            display: 'flex', alignItems: 'center', gap: 0.5,
            borderRadius: '10px',
            outline: `4px solid ${alpha(theme.palette[color].main, 0.9)}`,
            outlineOffset: 4,
            bgcolor: alpha(theme.palette[color].main, 0.12),
        })}>
            {children}
        </Box>
    );
}
