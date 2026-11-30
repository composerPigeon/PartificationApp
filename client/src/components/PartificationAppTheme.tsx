import type {PropsWithChildren} from 'react'
import {CssBaseline, ThemeProvider, createTheme} from '@mui/material'
import '../assets/fonts.css'

const heading = {fontFamily: 'Tuffy, Arial, sans-serif', fontWeight: 700}

const theme = createTheme({
    typography: {
        fontFamily: 'Tuffy, Arial, sans-serif',
        h1: heading, h2: heading, h3: heading, h4: heading, h5: heading, h6: heading,
        subtitle1: heading, subtitle2: heading,
    },
    palette: {
        mode: 'light',
        primary: {main: '#922b35'},
        secondary: {main: '#247c80'},
        background: {default: '#fcf8f7', paper: '#ffffff'},
    },
    shape: {borderRadius: 12},
})

export function PartificationAppTheme({children}: PropsWithChildren) {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline/>
            {children}
        </ThemeProvider>
    )
}
