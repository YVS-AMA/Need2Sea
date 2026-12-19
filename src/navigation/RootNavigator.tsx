import { useEffect, useState } from "react";
import { database } from "@/src/databaseConfig/index.native";
import CadetMainStack from "@/src/navigation/CadetMainStack";
import OnboardingStack from "@/src/navigation/OnboardingStack";
import LoadingPage from "@/src/pages/LoadingPage";
import ErrorPage from "@/src/pages/ErrorPage";
import * as LocalAuthentication from "expo-local-authentication";
import UserInformation from "@/src/models/UserInformation";
import {Role} from "@/src/models/Role";
import SupervisorMainStack from "@/src/navigation/SupervisorMainStack";
import HydrographyMainStack from "@/src/navigation/HydrographyMainStack";

type RootState =
    | { status: "loading" }
    | { status: "error"; error: Error }
    | { status: "onboarding" }
    | { status: "authenticating" }
    | { status: "ready" };

export default function RootNavigator() {
    const [state, setState] = useState<RootState>({ status: "loading" });
    const [user, setUser] = useState<UserInformation | null>(null);

    // Runs biometric auth, returns true on success
    const authenticate = async (): Promise<boolean> => {
        const hasHardware = await LocalAuthentication.hasHardwareAsync();
        const isEnrolled = await LocalAuthentication.isEnrolledAsync();

        // If device doesn't support biometrics, skip silently
        if (!hasHardware || !isEnrolled) return true;

        const result = await LocalAuthentication.authenticateAsync({
            promptMessage: "Authenticate to continue",
            fallbackLabel: "Use passcode",
            cancelLabel: "Cancel",
        });

        return result.success;
    };

    useEffect(() => {
        let subscription: any;

        try {
            subscription = database
                .get<UserInformation>("user_informations")
                .query()
                .observe()
                .subscribe({
                    next: async (users) => {
                        if (users.length === 0) {
                            setState({ status: "onboarding" });
                            return;
                        }

                        // Profile exists — require auth before showing MainStack
                        setState({ status: "authenticating" });
                        const authed = await authenticate();

                        if (authed) {
                            setState({ status: "ready" });
                            setUser(users[0]);
                        } else {
                            // Auth failed/cancelled — stay on authenticating screen
                            // User can retry by calling authenticate again or you can
                            // show a dedicated locked screen here
                            setState({ status: "authenticating" });
                        }
                    },
                    error: (err) => {
                        console.error("DB observable error:", err);
                        setState({ status: "error", error: err });
                    },
                });
        } catch (err) {
            console.error("RootNavigator setup failed:", err);
            setState({ status: "error", error: err as Error });
        }

        return () => {
            subscription?.unsubscribe();
        };
    }, []);

    switch (state.status) {
        case "loading":
        case "authenticating":
            return <LoadingPage />;

        case "error":
            return <ErrorPage error={state.error} />;

        case "onboarding":
            return <OnboardingStack />;

        case "ready":
            switch (user?.role) {
                case Role.cadet.toString():
                    return <CadetMainStack/>;
                case Role.supervisor.toString():
                    return <SupervisorMainStack/>;
                case Role.hydrographyStudent.toString():
                    return <HydrographyMainStack/>
            }
    }
}