import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ImageBackground, Animated } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const HomeScreen = () => {
  const navigation = useNavigation();
  const [scaleValue] = useState(new Animated.Value(1)); // Initial scale value of 1

  const handlePressIn = () => {
    Animated.spring(scaleValue, {
      toValue: 0.95, // Scale down slightly
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleValue, {
      toValue: 1, // Return to original scale
      useNativeDriver: true,
    }).start();
  };

  return (
    <ImageBackground 
      source={require('../assets/background.jpeg')} 
      style={styles.container}
    >
      {/* Welcome Message */}
      <Animated.View style={[styles.welcomeContainer, { transform: [{ scale: scaleValue }] }]}>
        <TouchableOpacity
          activeOpacity={0.9}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
        >
          <Text style={styles.welcomeText}>Hello! Welcome to the Study Planner Apph</Text>
          <Text style={styles.subWelcomeText}>Your companion for staying organized and productive</Text>
        </TouchableOpacity>
      </Animated.View>

      {/* Motivating Chat Messages */}
      <View style={styles.messageContainer}>
        <Text style={[styles.message, styles.messageRight, {backgroundColor:"#ffe6e6"}]}>Remember, every small step brings you closer to your goal!</Text>
        <Text style={[styles.message, styles.messageLeft, {backgroundColor:"#ff8080"}]}>Consistency is key – keep pushing forward!</Text>
        <Text style={[styles.message, styles.messageRight, {backgroundColor:"#ff8080"}]}>Take breaks, stay focused, and keep going!</Text>
        <Text style={[styles.message, styles.messageLeft, {backgroundColor:"#ffe6e6"}]}>You’ve got this! Let’s make today productive.</Text>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('LoginScreen')} 
        >
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>
        
        <Text style={styles.footerText}>Stay Focused and Organized!</Text>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1E1E1E',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  welcomeContainer: {
    alignItems: 'center',
    paddingTop: 50,
    paddingHorizontal: 16,
  },
  welcomeText: {
    fontSize: 26,
    color: '#FFF',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  subWelcomeText: {
    fontSize: 16,
    color: '#B0BEC5',
    textAlign: 'center',
    marginBottom: 20,
  },
  messageContainer: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  message: {
    fontSize: 18,
    color: '#000',  // Black text
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    backgroundColor: '#FFFFFF', 
    marginVertical: 5,
    maxWidth: '70%',
  },
  messageRight: {
    alignSelf: 'flex-end',
    right:75,
  },
  messageLeft: {
    alignSelf: 'flex-start',
    left:75,
  },
  footer: {
    alignItems: 'center',
    paddingBottom: 30,
    paddingHorizontal: 16,
  },
  footerText: {
    fontSize: 24,
    color: '#cccccc',
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 8,
  },
  subText: {
    fontSize: 16,
    color: '#B0BEC5',
    textAlign: 'center',
    marginBottom: 24,
  },
  button: {
    backgroundColor: '#000',
    borderRadius: 25,
    paddingVertical: 14,
    paddingHorizontal: 32,
    marginBottom: 10,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
});

export default HomeScreen;
