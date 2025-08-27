import React from 'react';
import { View, Text, Button, Image, ScrollView, StyleSheet } from 'react-native';

export default function HomeScreen({ route, navigation }) {
  const { user } = route.params;

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.container}>
        <Image
          source={require('../assets/logo.png')} 
          style={styles.logo}
        />
        <Text style={styles.welcome}>Welcome, {user}!</Text>
        <Button title="Go Back to Login" onPress={() => navigation.goBack()} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  container: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#ffffffff',
  },
  logo: {
    width: 400,
    height: 400,
    resizeMode: 'contain',
    marginBottom: 20,
  },
  welcome: {
    fontSize: 24,
    marginBottom: 20,
  },
});
