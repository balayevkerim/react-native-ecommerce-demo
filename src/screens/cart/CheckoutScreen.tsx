import { StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import AppSaveView from '../../components/views/AppSaveView'
import { commonStyles, sharedPaddingHorizontal } from '../../styles/sharedStyles'
import { s, vs } from 'react-native-size-matters'
import { AppColors } from '../../styles/colors'
import AppTextInput from '../../components/inputs/AppTextInput'
import AppButton from '../../components/buttons/AppButton'
import { IS_Android, IS_IOS } from '../../constants/constants'

const CheckoutScreen = () => {
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [address, setAddress] = useState('');
  return (
    <AppSaveView>
      <View style={{ paddingHorizontal: sharedPaddingHorizontal }}>
        <View style={styles.inputsContainer}>
          <AppTextInput
            placeholder="Full Name"
            onChangeText={setFullName}
            value={fullName}
          />
          <AppTextInput
            placeholder="Phone Number"
            onChangeText={setPhoneNumber}
            value={phoneNumber}
          />
          <AppTextInput
            placeholder="Detailed Address"
            onChangeText={setAddress}
            value={address}
          />
        </View>

      </View>

      <View style={styles.bottomButtonContainer}>
        <AppButton title='Confirm' onPress={() => console.log('Confirm pressed')}/>
      </View>
    </AppSaveView>
  )
}

export default CheckoutScreen

const styles = StyleSheet.create({
    inputsContainer:{
        ...commonStyles.shadow,
        padding: s(8),
        borderRadius: s(8),
        backgroundColor: AppColors.white,
        marginTop: IS_IOS ? vs(15) : undefined,
        paddingTop: vs(15)
    },
    bottomButtonContainer:{
        paddingHorizontal: sharedPaddingHorizontal,
        position: "absolute",
        width:"100%",
        bottom: IS_Android ? vs(15) : 0,
        borderTopWidth: 1,
        borderColor: AppColors.lightGray,
        paddingTop: vs(10)
    }
})