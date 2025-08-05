import { Image, StyleSheet, Text, View } from "react-native";
import React from "react";
import AppSaveView from "../../components/views/AppSaveView";
import { s, vs } from "react-native-size-matters";
import { sharedPaddingHorizontal } from "../../styles/sharedStyles";
import { APP_LOGO } from "../../constants/image-paths";
import AppTextInput from "../../components/inputs/AppTextInput";
import AppButton from "../../components/buttons/AppButton";
import { AppColors } from "../../styles/colors";
import { useNavigation } from "@react-navigation/native";
import type { StackNavigationProp } from "@react-navigation/stack";
import { AuthStackParamList } from "../../types/types";


const SignUpScreen = () => {
  const [email, setEmail] = React.useState<string>("");
  const [password, setPassword] = React.useState<string>("");
  const [username, setUsername] = React.useState<string>("");
  const navigation = useNavigation<StackNavigationProp<AuthStackParamList>>();
  const signUp = () => {
    // Handle sign-up logic here
    console.log("Signing up with:", { email, password, username });
  };

  const goToSignIn = () => {
    // Navigate to Sign In screen
    navigation.navigate("SignIn");
  };

  return (
    <AppSaveView style={styles.container}>
      <Image source={APP_LOGO} style={styles.logo} />
      <AppTextInput
        placeholder="Username"
        onChangeText={setUsername}
        value={username}
        keyboardType="default"
      />
      <AppTextInput
        placeholder="Email"
        onChangeText={setEmail}
        value={email}
        keyboardType="email-address"
      />
      <AppTextInput
        placeholder="Password"
        onChangeText={setPassword}
        value={password}
        secureTextEntry
      />
      <AppButton title="Create Account" onPress={signUp} />
      <AppButton
        title="Go to Sign In"
        onPress={goToSignIn}
        backgroundColor={AppColors.white}
        textColor={AppColors.black}
        style={styles.signUpButton}
      />
    </AppSaveView>
  );
};

export default SignUpScreen;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: sharedPaddingHorizontal,
    alignItems: "center",
  },
  logo: {
    height: s(150),
    width: s(150),
    marginBottom: vs(30),
  },
  signUpButton: {
    borderColor: AppColors.borderColor,
    borderWidth: 1,
    marginTop: vs(10),
  },
});
