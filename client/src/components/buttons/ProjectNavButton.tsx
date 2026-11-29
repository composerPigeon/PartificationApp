import {useParams} from '@tanstack/react-router';
import type {MouseEvent} from 'react';
import {NavButton} from './NavButton';
import type {NavButtonProps} from './NavButton';

interface ProjectNavButtonProps extends Pick<NavButtonProps, 'label' | 'icon'> {
    to: '/$userId/$projectName' | '/$userId/$projectName/export' | '/$userId/$projectName/settings';
    onNavigate?: () => Promise<void>;
}

export function ProjectNavButton({onNavigate, ...props}: ProjectNavButtonProps) {
    const params = useParams({from: '/$userId/$projectName'});

    function handleClick(event: MouseEvent<HTMLAnchorElement>) {
        if (!onNavigate || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        void onNavigate();
    }

    return <NavButton {...props} params={params} color="secondary" onClick={handleClick}/>;
}
