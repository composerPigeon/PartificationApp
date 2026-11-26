import {Box, Container, Paper} from "@mui/material";
import type {PropsWithChildren, ReactNode} from "react";
import {ProjectPage} from '../projects/ProjectPage';
import NavPage from "../NavPage";


export default function FormPage({children, title, hideProfile, projectTitle, sectionNavigation}: PropsWithChildren<{title: string; hideProfile?: boolean; projectTitle?: string; sectionNavigation?: ReactNode}>): ReactNode {
    const content = (
        <>
            <Box sx={{flex: 1, display: 'grid', placeItems: 'center', py: 4}}>
                <Container maxWidth="xs">
                    <Paper elevation={3} sx={{p: {xs: 3, sm: 4}, borderRadius: 3}}>
                        {children}
                    </Paper>
                </Container>
            </Box>
        </>
    );
    return projectTitle !== undefined
        ? <ProjectPage title={title} projectTitle={projectTitle} sectionNavigation={sectionNavigation}>{content}</ProjectPage>
        : <NavPage title={title} hideProfile={hideProfile}>{content}</NavPage>;
}
