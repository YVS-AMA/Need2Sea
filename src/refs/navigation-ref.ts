import {NavigationContainerRef} from "@react-navigation/native";
import {createRef} from "react";
import {RootStackParamList} from "@/src/navigation/MainStack";

export const navigationRef = createRef<NavigationContainerRef<RootStackParamList>>();