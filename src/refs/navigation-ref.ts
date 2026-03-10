import {NavigationContainerRef} from "@react-navigation/native";
import {createRef} from "react";
import {CadetMainStackParamList} from "@/src/navigation/MainStack";

export const navigationRef = createRef<NavigationContainerRef<CadetMainStackParamList>>();