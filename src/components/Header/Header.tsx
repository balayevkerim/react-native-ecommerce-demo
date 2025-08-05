import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { APP_LOGO } from '../../constants/image-paths'
import { AppColors } from '../../styles/colors'
import { s } from 'react-native-size-matters'

const AppHeader = () => {
  return (
    <View style={styles.headerContainer}>
      <Image source={APP_LOGO} style={styles.logo} />
    </View>
  )
}

export default AppHeader

const styles = StyleSheet.create({

    headerContainer:{
        alignItems: 'center',
        justifyContent: 'center',
        paddingBottom: s(10),
        backgroundColor: AppColors.primary,
       
    },
    logo: {
        width: s(50),
        height: s(50),
        tintColor: AppColors.white,
    }
})