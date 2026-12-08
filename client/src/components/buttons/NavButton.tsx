import {styled, Tooltip, type SvgIconProps} from '@mui/material';
import {createLink} from '@tanstack/react-router';
import type {LinkProps} from '@tanstack/react-router';
import type {ComponentType, MouseEventHandler} from 'react';

export interface NavButtonProps {
    to: LinkProps['to'];
    params?: LinkProps['params'];
    hash?: LinkProps['hash'];
    label: string;
    icon: ComponentType<SvgIconProps>;
    onClick?: MouseEventHandler<HTMLAnchorElement>;
}

const NavLink = createLink(styled('a')({}));

export function NavButton({label, color, icon: Icon, ...linkProps}: NavButtonProps & {
    color: 'primary' | 'secondary';
}) {
    return (
        <Tooltip title={label}>
            <NavLink {...linkProps} activeOptions={{exact: true}} aria-label={label} sx={{
                width: 40, height: 40, borderRadius: '9px', color: `${color}.dark`,
                bgcolor: 'action.selected', border: '1px solid', borderColor: 'divider', boxSizing: 'border-box',
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none',
                transition: 'background-color 150ms, color 150ms',
                '&:hover': {bgcolor: 'action.hover'},
                '&:focus-visible': {outline: '2px solid', outlineColor: `${color}.main`, outlineOffset: 2},
                '&[data-status="active"]': {
                    color: `${color}.contrastText`, bgcolor: `${color}.main`, borderColor: `${color}.main`,
                    boxShadow: '0 2px 8px #0002',
                    '&:hover': {bgcolor: `${color}.dark`},
                },
            }}>
                <Icon aria-hidden="true"/>
            </NavLink>
        </Tooltip>
    );
}
