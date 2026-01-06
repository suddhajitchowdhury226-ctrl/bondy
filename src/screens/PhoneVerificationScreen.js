import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const PhoneVerificationScreen = ({ navigation }) => {
  const [phoneNumber, setPhoneNumber] = useState('');

  const handleSubmit = () => {
    // Navigate to OTP verification screen
    navigation.navigate('OTPVerification', { phoneNumber: '+91 ' + phoneNumber });
  };

  const handleBack = () => {
    navigation.goBack();
  };

  // Create star positions
  const stars = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    left: Math.random() * 100 + '%',
    top: Math.random() * 100 + '%',
    size: Math.random() * 2 + 1,
  }));

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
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

        {/* Back Button */}
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>

        {/* Content */}
        <View style={styles.content}>
          <Text style={styles.title}>SIGN UP</Text>
          
          <Text style={styles.heading}>YOUR NUMBER</Text>
          
          <Text style={styles.description}>
            We'll text you a code to verify your number.{'\n'}
            Login is only possible with a verified number.
          </Text>

          {/* Phone Input */}
          <View style={styles.phoneInputContainer}>
            <View style={styles.countryCode}>
              <Text style={styles.flag}>🇮🇳</Text>
              <Text style={styles.countryCodeText}>+91</Text>
            </View>
            <TextInput
              style={styles.phoneInput}
              value={phoneNumber}
              onChangeText={setPhoneNumber}
              placeholder="9835872185"
              placeholderTextColor="#555"
              keyboardType="phone-pad"
              maxLength={10}
            />
          </View>

          {/* Submit Button */}
          <TouchableOpacity style={styles.submitButtonContainer} onPress={handleSubmit}>
            <LinearGradient
              colors={['#7B2CBF', '#4A90E2']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.submitButton}
            >
              <Text style={styles.submitButtonText}>SUBMIT</Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* Social Login Options */}
          <Text style={styles.orText}>Or sign in with</Text>
          
          <View style={styles.socialContainer}>
            <TouchableOpacity style={styles.socialButton}>
              <Image 
                source={require('../../assets/apple.png')}
                style={styles.socialIconImage}
                resizeMode="contain"
              />
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.socialButton}>
              <Image 
                source={require('../../assets/google.png')}
                style={styles.socialIconImage}
                resizeMode="contain"
              />
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.socialButton}>
              <Image 
                source={require('../../assets/facebook.png')}
                style={styles.socialIconImage}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>

          {/* Numeric Keypad */}
          <View style={styles.keypad}>
            <View style={styles.keypadRow}>
              <TouchableOpacity style={styles.keypadButton} onPress={() => setPhoneNumber(phoneNumber + '1')}>
                <Text style={styles.keypadNumber}>1</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.keypadButton} onPress={() => setPhoneNumber(phoneNumber + '2')}>
                <Text style={styles.keypadNumber}>2</Text>
                <Text style={styles.keypadLetters}>ABC</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.keypadButton} onPress={() => setPhoneNumber(phoneNumber + '3')}>
                <Text style={styles.keypadNumber}>3</Text>
                <Text style={styles.keypadLetters}>DEF</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.keypadRow}>
              <TouchableOpacity style={styles.keypadButton} onPress={() => setPhoneNumber(phoneNumber + '4')}>
                <Text style={styles.keypadNumber}>4</Text>
                <Text style={styles.keypadLetters}>GHI</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.keypadButton} onPress={() => setPhoneNumber(phoneNumber + '5')}>
                <Text style={styles.keypadNumber}>5</Text>
                <Text style={styles.keypadLetters}>JKL</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.keypadButton} onPress={() => setPhoneNumber(phoneNumber + '6')}>
                <Text style={styles.keypadNumber}>6</Text>
                <Text style={styles.keypadLetters}>MNO</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.keypadRow}>
              <TouchableOpacity style={styles.keypadButton} onPress={() => setPhoneNumber(phoneNumber + '7')}>
                <Text style={styles.keypadNumber}>7</Text>
                <Text style={styles.keypadLetters}>PQRS</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.keypadButton} onPress={() => setPhoneNumber(phoneNumber + '8')}>
                <Text style={styles.keypadNumber}>8</Text>
                <Text style={styles.keypadLetters}>TUV</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.keypadButton} onPress={() => setPhoneNumber(phoneNumber + '9')}>
                <Text style={styles.keypadNumber}>9</Text>
                <Text style={styles.keypadLetters}>WXYZ</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.keypadRow}>
              <View style={styles.keypadButton} />
              <TouchableOpacity style={styles.keypadButton} onPress={() => setPhoneNumber(phoneNumber + '0')}>
                <Text style={styles.keypadNumber}>0</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.keypadButton} onPress={() => setPhoneNumber(phoneNumber.slice(0, -1))}>
                <Text style={styles.backspaceIcon}>⌫</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  star: {
    position: 'absolute',
    backgroundColor: '#FFFFFF',
    borderRadius: 50,
    opacity: 0.4,
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    zIndex: 10,
    width: 50,
    height: 50,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(20, 20, 20, 0.8)',
  },
  backIcon: {
    fontSize: 24,
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
    paddingHorizontal: 30,
    paddingTop: 120,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 30,
    letterSpacing: 2,
  },
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 15,
    letterSpacing: 1,
  },
  description: {
    fontSize: 13,
    color: '#AAA',
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 20,
    paddingHorizontal: 10,
  },
  phoneInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    borderWidth: 2,
    borderColor: '#7B2CBF',
    borderRadius: 15,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginBottom: 25,
  },
  countryCode: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 15,
    paddingRight: 15,
    borderRightWidth: 1,
    borderRightColor: '#333',
  },
  flag: {
    fontSize: 24,
    marginRight: 8,
  },
  countryCodeText: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  phoneInput: {
    flex: 1,
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  submitButtonContainer: {
    width: '100%',
    marginBottom: 25,
  },
  submitButton: {
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  orText: {
    fontSize: 14,
    color: '#888',
    marginBottom: 20,
  },
  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 30,
    gap: 20,
  },
  socialButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
  },
  socialIconImage: {
    width: 50,
    height: 50,
  },
  keypad: {
    width: '100%',
    marginTop: 10,
  },
  keypadRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  keypadButton: {
    width: '30%',
    aspectRatio: 2,
    backgroundColor: '#1A1A1A',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  keypadNumber: {
    fontSize: 28,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  keypadLetters: {
    fontSize: 10,
    color: '#666',
    marginTop: 2,
    letterSpacing: 1,
  },
  backspaceIcon: {
    fontSize: 24,
    color: '#FFFFFF',
  },
});

export default PhoneVerificationScreen;
