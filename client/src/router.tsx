import ProjectSettingsPage from './pages/projects/ProjectSettingsPage';
import ProjectHelpPage from './pages/projects/ProjectHelpPage';
import {Outlet, createRootRoute, createRoute, createRouter, redirect} from '@tanstack/react-router'
import HomePage from './pages/HomePage'
import HelpPage from './pages/HelpPage'
import LogInPage from './pages/auth/LogInPage.tsx'
import SignUpPage from './pages/auth/SignUpPage'
import ProfilePage from './pages/settings/ProfilePage'
import ProjectsPage from './pages/projects/ProjectsPage.tsx'
import CreateProjectPage from './pages/projects/CreateProjectPage.tsx'
import QuickCreateProjectPage from './pages/projects/QuickCreateProjectPage.tsx'
import ProjectWorkspacePage from './pages/projects/ProjectWorkspacePage.tsx'
import ProjectExportPage from './pages/projects/ProjectExportPage.tsx'
import MapDirectoryPage from "./pages/settings/MapDirectoryPage.tsx";
import {ProjectRouter} from './components/projects/ProjectRouter.tsx';
function redirectToProjects() {
    throw redirect({to: '/project', replace: true})
}

const rootRoute = createRootRoute({
    component: Outlet,
})

const homeRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/',
    component: HomePage,
})

const helpRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/help',
    component: HelpPage,
})

const loginRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/login',
    beforeLoad: redirectToProjects,
    component: LogInPage,
})

const signUpRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/signup',
    beforeLoad: redirectToProjects,
    component: SignUpPage,
})

const mapDirectoryRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/mapDirectory',
    component: MapDirectoryPage,
})

const profileRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/profile',
    beforeLoad: redirectToProjects,
    component: ProfilePage,
})

const projectsRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/project',
    component: ProjectsPage,
})

const createProjectRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/project/create',
    component: CreateProjectPage,
})

const quickCreateProjectRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/project/quick-create',
    component: QuickCreateProjectPage,
})

const projectRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/$userId/$projectName',
    component: ProjectRouter,
})

const detailProjectRoute = createRoute({
    getParentRoute: () => projectRoute,
    path: '/',
    component: ProjectWorkspacePage,
})

const exportRoute = createRoute({
    getParentRoute: () => projectRoute,
    path: 'export',
    component: ProjectExportPage,
})

const projectSettingsRoute = createRoute({
    getParentRoute: () => projectRoute,
    path: 'settings',
    component: ProjectSettingsPage,
});

const projectHelpRoute = createRoute({
    getParentRoute: () => projectRoute,
    path: 'help',
    component: ProjectHelpPage,
})

const routeTree = rootRoute.addChildren([homeRoute, helpRoute, loginRoute, signUpRoute, mapDirectoryRoute, profileRoute, projectsRoute, createProjectRoute,
    quickCreateProjectRoute, projectRoute.addChildren([detailProjectRoute, exportRoute, projectSettingsRoute, projectHelpRoute])])

export const router = createRouter({routeTree})

declare module '@tanstack/react-router' {
    interface Register {
        router: typeof router
    }

}
