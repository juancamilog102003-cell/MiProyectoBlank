import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import StylesScreen from "./src/screens/StylesScreen";
import BoxObjectModeScreen from "./src/screens/BoxObjectModelScreen";

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style= {{ flex: 1}}>
       {/* <StylesScreen/> */}
       <BoxObjectModeScreen/>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
