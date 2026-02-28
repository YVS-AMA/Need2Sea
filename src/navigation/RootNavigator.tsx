import { useEffect, useState } from "react";
import { database } from "@/src/databaseConfig/index.native";
import MainStack from "@/src/navigation/MainStack";
import OnboardingStack from "@/src/navigation/OnboardingStack";

export default function RootNavigator() {
    const [hasProfile, setHasProfile] = useState<boolean>(false);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        const subscription = database
            .get("user_informations")
            .query()
            .observe()
            .subscribe((users) => {
                const exists = users.length > 0;
                setHasProfile(exists);
                setLoading(false);
            });

        return () => {
            subscription.unsubscribe();
        };
    }, []);

    if (loading) {
        return null;
    }

    return hasProfile ? <MainStack /> : <OnboardingStack />;
}