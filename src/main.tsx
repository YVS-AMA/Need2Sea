import {App} from "expo-router/build/rsc/entry";
import './index.css'
import {AppRegistry} from "react-native";



const rootTag = document.getElementById('root');
AppRegistry.registerComponent('App', () => App);
AppRegistry.runApplication('App', { rootTag });

