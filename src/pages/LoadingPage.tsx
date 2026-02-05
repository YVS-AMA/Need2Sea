import { CircularProgress, Box, Typography } from "@mui/material";

export function LoadingPage() {
    return (
        <Box
            display="flex"
            flexDirection="column"
            justifyContent="center"
            alignItems="center"
            height="100vh"
            bgcolor="background.default"
        >
            <CircularProgress size={80} color="primary" />
            <Typography variant="h5" mt={2}>Loading NeedToSea...</Typography>
        </Box>
    )
}