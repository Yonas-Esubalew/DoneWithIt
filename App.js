import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  Image,
  View,
  Alert,
  TouchableNativeFeedback,
  Button,
  Platform,
  Dimensions,
} from "react-native";
import { useDimensions, useDeviceOrientation , useWindowDimensions} from "@react-native-community/hooks";
import { SafeAreaView } from "react-native-safe-area-context";
const { width, height } = useWindowDimensions();

export default function App() {
  console.log(useDimensions());
  console.log(useDeviceOrientation());
  console.log(useWindowDimensions());

  return (
    <SafeAreaView style={styles.container}>
      <View style={{ backgroundColor: "blue" ,
        width: "100%",
        height: "30%", 
      }}>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: Platform.OS === "android" ? 25 : 0,
  },
});
