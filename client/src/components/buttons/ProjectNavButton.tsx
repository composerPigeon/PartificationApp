import {useParams} from '@tanstack/react-router';
import type {MouseEvent} from 'react';
import {NavButton} from './NavButton';
import type {NavButtonProps} from './NavButton';

interface ProjectNavButtonProps extends Pick<NavButtonProps, 'label' | 'children'> {
    to: '/$userId/$projectName' | '/$userId/$projectName/export' | '/$userId/$projectName/settings';
    onNavigate?: () => Promise<void>;
}

export function ProjectNavButton({onNavigate, ...props}: ProjectNavButtonProps) {
    const {userId, projectName} = useParams({from: '/$userId/$projectName'});

    function handleClick(event: MouseEvent<HTMLAnchorElement>) {
        if (!onNavigate || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        void onNavigate();
    }

    return <NavButton {...props} params={{userId, projectName}} color="secondary" onClick={handleClick}/>;
}
