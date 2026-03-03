import { useEffect, useState } from "react";
import { database } from "@/src/databaseConfig/index.native";
import MainStack from "@/src/navigation/MainStack";
import OnboardingStack from "@/src/navigation/OnboardingStack";
import LoadingPage from "@/src/pages/LoadingPage";
import ErrorPage from "@/src/pages/ErrorPage";

type RootState =
    | { status: "loading" }
    | { status: "error"; error: Error }
    | { status: "onboarding" }
    | { status: "ready" };

export default function RootNavigator() {
    const [state, setState] = useState<RootState>({ status: "loading" });

    useEffect(() => {
        let subscription: any;

        try {
            subscription = database
                .get("user_informations")
                .query()
                .observe()
                .subscribe({
                    next: (users) => {
                        setState(
                            users.length > 0
                                ? { status: "ready" }
                                : { status: "onboarding" }
                        );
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
            return <LoadingPage />;

        case "error":
            return <ErrorPage error={state.error} />;

        case "onboarding":
            return <OnboardingStack />;

        case "ready":
            return <MainStack />;
    }
}