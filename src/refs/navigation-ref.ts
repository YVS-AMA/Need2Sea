import {NavigationContainerRef} from "@react-navigation/native";
import {createRef} from "react";
import {CadetMainStackParamList} from "@/src/navigation/CadetMainStack";

export const navigationRef = createRef<NavigationContainerRef<CadetMainStackParamList>>();