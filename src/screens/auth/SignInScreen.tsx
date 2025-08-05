import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import AppSaveView from '../../components/views/AppSaveView'
import { s, vs } from 'react-native-size-matters'
import { sharedPaddingHorizontal } from '../../styles/sharedStyles'
import { APP_LOGO } from '../../constants/image-paths'
import AppTextInput from '../../components/inputs/AppTextInput'
import AppButton from '../../components/buttons/AppButton'
import { AppColors } from '../../styles/colors'
import { useNavigation } from '@react-navigation/native'
import { StackNavigationProp } from '@react-navigation/stack'
import { AuthStackParamList } from '../../types/types'

const SignInScreen = () => {
    const [email, setEmail] = React.useState<string>('');
    const [password, setPassword] = React.useState<string>('');
  const navigation = useNavigation<StackNavigationProp<AuthStackParamList>>();
    const signIn = () => {
        // Handle sign-in logic here
        console.log('Signing in with:', { email, password });
        navigation.navigate('Tabs'); // Navigate to the main app after sign-in
    };  


    const goToSignUp = () => {
        navigation.navigate('SignUp');
    };
    
  return (
    <AppSaveView style={styles.container}>
        <Image source={APP_LOGO} style={styles.logo} />
      <AppTextInput placeholder='Email' onChangeText={setEmail} value={email} keyboardType='email-address' />
      <AppTextInput placeholder='Password' onChangeText={setPassword} value={password} secureTextEntry />
      <AppButton title='Sign In' onPress={signIn} />
    <AppButton title='Sign Up' onPress={goToSignUp} backgroundColor={AppColors.white} textColor={AppColors.black} style={styles.signUpButton} />

    </AppSaveView>
  )
}

export default SignInScreen

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: sharedPaddingHorizontal,
        alignItems: 'center',
    },
    logo:{
        height: s(150),
        width: s(150),
        marginBottom: vs(30),
    },
    signUpButton:{
        borderColor: AppColors.borderColor,
        borderWidth: 1,
        marginTop: vs(10),
    }
})