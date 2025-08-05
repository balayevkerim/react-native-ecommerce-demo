import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import AppHeader from '../../components/Header/Header'
import AppSaveView from '../../components/views/AppSaveView'

const ProfileScreen = () => {
  return (
    <AppSaveView>
      <AppHeader />
    </AppSaveView>
  )
}

export default ProfileScreen

const styles = StyleSheet.create({})