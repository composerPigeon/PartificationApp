import {NavButton} from './NavButton';
import type {NavButtonProps} from './NavButton';

export function MainNavButton(props: Omit<NavButtonProps, 'params'>) {
    return <NavButton {...props} color="primary"/>;
}
