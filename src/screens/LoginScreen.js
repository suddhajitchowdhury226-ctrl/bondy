import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const LoginScreen = ({ navigation }) => {
  const handleAuth = () => {
    // Navigate to Meet New People screen
    navigation.navigate('MeetNewPeople');
  };

  // Create star positions
  const stars = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    left: Math.random() * 100 + '%',
    top: Math.random() * 70 + '%',
    size: Math.random() * 2 + 1,
  }));

  return (
    <View style={styles.container}>
      {/* Stars Background */}
      {stars.map((star) => (
        <View
          key={star.id}
          style={[
            styles.star,
            {
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
            },
          ]}
        />
      ))}

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.content}
      >
        {/* Logo */}
        <View style={styles.logoContainer}>
          <Image 
            source={require('../../assets/bondy-logo.png')}
            style={styles.logoImage}
            resizeMode="contain"
          />
        </View>

        {/* Bondy Text */}
        {/* <Text style={styles.brandName}>bondy</Text> */}

        {/* Main Heading */}
        <Text style={styles.heading}>FIND YOUR{'\n'}BOND</Text>

        {/* Dive In Button */}
        <TouchableOpacity onPress={handleAuth} style={styles.buttonContainer}>
          <LinearGradient
            colors={['#7B2CBF', '#4A90E2']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.button}
          >
            <Text style={styles.buttonText}>DIVE IN</Text>
          </LinearGradient>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0E27',
  },
  star: {
    position: 'absolute',
    backgroundColor: '#FFFFFF',
    borderRadius: 50,
    opacity: 0.6,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  logoContainer: {
    marginBottom: 15,
  },
  logoImage: {
    width: 99,
    height: 99,
  },
  brandName: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#7B2CBF',
    marginBottom: 60,
    letterSpacing: 2,
  },
  heading: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 60,
    letterSpacing: 2,
  },
  buttonContainer: {
    width: '80%',
    maxWidth: 300,
  },
  button: {
    paddingVertical: 18,
    paddingHorizontal: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
});

export default LoginScreen;
