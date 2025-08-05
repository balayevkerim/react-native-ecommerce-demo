import { StyleSheet } from "react-native";
import FlashMessage from "react-native-flash-message";
import AuthStack from "./src/navigation/AuthStack";
import { NavigationContainer } from "@react-navigation/native";
import MainStack from "./src/navigation/MainStack";
import { Provider } from "react-redux";
import { store } from "./src/store/store";

export default function App() {
  return (
    <>
      <Provider store={store}>
        <NavigationContainer>
          <FlashMessage position={"top"} animated={true} />
          <MainStack />
        </NavigationContainer>
      </Provider>
    </>
  );
}

const styles = StyleSheet.create({
  container: {},
});
