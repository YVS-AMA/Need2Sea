import {Animated, Platform, View} from "react-native";
import React, {useEffect, useState} from 'react';
import {CssBaseline, ThemeProvider} from "@mui/material"
import {BrowserRouter, Route, Routes, useLocation} from "react-router"
import {LoadingPage} from "@/src/pages/LoadingPage";
import {theme} from "@/src/constants/theme";



function AppContent() {

    return (
        <>
        </>
    )

}

function App() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 1000);
        return () => clearTimeout(timer);
    }, []);

    if (loading) {<LoadingPage/>}

    return (
            <BrowserRouter>
                    <ThemeProvider theme={theme}>
                        <CssBaseline />
                        <AppContent />
                    </ThemeProvider>
            </BrowserRouter>
    )

}

export default App;

