import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import TextInput from './components/TextInput';
import Button from './components/Button';
import Title from './components/Title';

const Exercise5 = () => {
  return (
    <View style={styles.container}>
      {/* Header - Using Title Component */}
      <Title
        title="Welcome"
        subtitle="Silakan masuk ke akun Anda"
        spacing="medium"
        alignment="center"
      />

      <TextInput placeholder="Masukan username anda" label="Username" />
      <TextInput
        placeholder="Masukan password anda"
        label="Password"
        secureTextEntry={true}
      />
      <Button label="Sign In" />
      <Button label="Sign In Google" color="red" colorText="#ffffff" />
      <Button label="Sign In Facebook" color="blue" colorText="#ffffff" />
      <Button label="Sign In Apple" color="black" colorText="#ffffff" />
    </View>
  );
};

export default Exercise5;

const styles = StyleSheet.create({
  container: {
    paddingTop: 60,
    paddingHorizontal: 30,
    backgroundColor: '#fff',
    flex: 1, // Tambahkan ini jika perlu
  },
});
