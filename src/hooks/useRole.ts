import { useEffect, useState } from "react";
import UserInformation from "@/src/models/UserInformation";
import {database} from "@/src/databaseConfig/index.native";
import {Role} from "@/src/models/Role";

export function useRole() {
    const [role, setRole] = useState<Role | null>(null);

    useEffect(() => {
        const subscription = database
            .get<UserInformation>("user_informations")
            .query()
            .observe()
            .subscribe({
                next: (users) => {
                    if (users.length > 0) {
                        setRole(users[0].role as Role);
                    }
                },
                error: (err) => {
                    console.error("useRole observable error:", err);
                },
            });

        return () => subscription.unsubscribe();
    }, []);


    return role;
}