import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const OTPVerificationScreen = ({ navigation, route }) => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(26);
  const inputRefs = useRef([]);

  const { phoneNumber } = route.params || { phoneNumber: '+91 •••• 5678' };
  
  // Extract last 4 digits for display
  const lastFourDigits = phoneNumber.slice(-4);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleOtpChange = (value, index) => {
    if (value.length <= 1) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      // Auto-focus next input
      if (value && index < 5) {
        inputRefs.current[index + 1]?.focus();
      }
    }
  };

  const handleKeyPress = (e, index) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = () => {
    navigation.navigate('Notifications');
  };

  const handleResend = () => {
    setTimer(26);
    setOtp(['', '', '', '', '', '']);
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
        <Text style={styles.heading}>ENTER OTP</Text>
        
        <Text style={styles.description}>
          Enter the code we sent to the number{'\n'}
          ending in <Text style={styles.phoneNumber}>+91 •••• {lastFourDigits}</Text>
        </Text>

        {/* OTP Input Boxes */}
        <View style={styles.otpContainer}>
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => (inputRefs.current[index] = ref)}
              style={[
                styles.otpBox,
                digit ? styles.otpBoxFilled : null,
                index === 0 && styles.otpBoxFirst,
              ]}
              value={digit}
              onChangeText={(value) => handleOtpChange(value, index)}
              onKeyPress={(e) => handleKeyPress(e, index)}
              keyboardType="number-pad"
              maxLength={1}
              selectTextOnFocus
            />
          ))}
        </View>

        {/* Timer and Resend */}
        <View style={styles.timerContainer}>
          <Text style={styles.timerText}>
            Wait for 0:{timer < 10 ? '0' + timer : timer}{' '}
          </Text>
          <TouchableOpacity onPress={handleResend} disabled={timer > 0}>
            <Text style={[styles.resendText, timer === 0 && styles.resendActive]}>
              Resend
            </Text>
          </TouchableOpacity>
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

        {/* Change Number */}
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.changeNumberText}>Change number</Text>
        </TouchableOpacity>

        {/* Quick Actions */}
        <View style={styles.quickActionsContainer}>
          <TouchableOpacity style={styles.quickActionButton}>
            <Text style={styles.quickActionText}>Auto-fill</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickActionButton}>
            <Text style={styles.quickActionText}>Code from SMS</Text>
          </TouchableOpacity>
        </View>

        {/* Numeric Keypad */}
        <View style={styles.keypad}>
          <View style={styles.keypadRow}>
            <TouchableOpacity 
              style={styles.keypadButton} 
              onPress={() => {
                const emptyIndex = otp.findIndex(d => !d);
                if (emptyIndex !== -1) handleOtpChange('1', emptyIndex);
              }}
            >
              <Text style={styles.keypadNumber}>1</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.keypadButton}
              onPress={() => {
                const emptyIndex = otp.findIndex(d => !d);
                if (emptyIndex !== -1) handleOtpChange('2', emptyIndex);
              }}
            >
              <Text style={styles.keypadNumber}>2</Text>
              <Text style={styles.keypadLetters}>ABC</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.keypadButton}
              onPress={() => {
                const emptyIndex = otp.findIndex(d => !d);
                if (emptyIndex !== -1) handleOtpChange('3', emptyIndex);
              }}
            >
              <Text style={styles.keypadNumber}>3</Text>
              <Text style={styles.keypadLetters}>DEF</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.keypadRow}>
            <TouchableOpacity 
              style={styles.keypadButton}
              onPress={() => {
                const emptyIndex = otp.findIndex(d => !d);
                if (emptyIndex !== -1) handleOtpChange('4', emptyIndex);
              }}
            >
              <Text style={styles.keypadNumber}>4</Text>
              <Text style={styles.keypadLetters}>GHI</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.keypadButton}
              onPress={() => {
                const emptyIndex = otp.findIndex(d => !d);
                if (emptyIndex !== -1) handleOtpChange('5', emptyIndex);
              }}
            >
              <Text style={styles.keypadNumber}>5</Text>
              <Text style={styles.keypadLetters}>JKL</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.keypadButton}
              onPress={() => {
                const emptyIndex = otp.findIndex(d => !d);
                if (emptyIndex !== -1) handleOtpChange('6', emptyIndex);
              }}
            >
              <Text style={styles.keypadNumber}>6</Text>
              <Text style={styles.keypadLetters}>MNO</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.keypadRow}>
            <TouchableOpacity 
              style={styles.keypadButton}
              onPress={() => {
                const emptyIndex = otp.findIndex(d => !d);
                if (emptyIndex !== -1) handleOtpChange('7', emptyIndex);
              }}
            >
              <Text style={styles.keypadNumber}>7</Text>
              <Text style={styles.keypadLetters}>PQRS</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.keypadButton}
              onPress={() => {
                const emptyIndex = otp.findIndex(d => !d);
                if (emptyIndex !== -1) handleOtpChange('8', emptyIndex);
              }}
            >
              <Text style={styles.keypadNumber}>8</Text>
              <Text style={styles.keypadLetters}>TUV</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.keypadButton}
              onPress={() => {
                const emptyIndex = otp.findIndex(d => !d);
                if (emptyIndex !== -1) handleOtpChange('9', emptyIndex);
              }}
            >
              <Text style={styles.keypadNumber}>9</Text>
              <Text style={styles.keypadLetters}>WXYZ</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.keypadRow}>
            <View style={styles.keypadButton} />
            <TouchableOpacity 
              style={styles.keypadButton}
              onPress={() => {
                const emptyIndex = otp.findIndex(d => !d);
                if (emptyIndex !== -1) handleOtpChange('0', emptyIndex);
              }}
            >
              <Text style={styles.keypadNumber}>0</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.keypadButton}
              onPress={() => {
                const lastFilledIndex = otp.map((d, i) => d ? i : -1).filter(i => i !== -1).pop();
                if (lastFilledIndex !== undefined) {
                  handleOtpChange('', lastFilledIndex);
                  inputRefs.current[lastFilledIndex]?.focus();
                }
              }}
            >
              <Text style={styles.backspaceIcon}>⌫</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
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
  heading: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 20,
    letterSpacing: 1,
  },
  description: {
    fontSize: 14,
    color: '#AAA',
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 20,
  },
  phoneNumber: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20,
    gap: 10,
  },
  otpBox: {
    width: 50,
    height: 50,
    borderWidth: 2,
    borderColor: '#333',
    borderRadius: 12,
    backgroundColor: '#1A1A1A',
    textAlign: 'center',
    fontSize: 24,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  otpBoxFilled: {
    borderColor: '#7B2CBF',
    backgroundColor: '#0A0A0A',
  },
  otpBoxFirst: {
    borderColor: '#7B2CBF',
  },
  timerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
  },
  timerText: {
    fontSize: 14,
    color: '#AAA',
  },
  resendText: {
    fontSize: 14,
    color: '#555',
  },
  resendActive: {
    color: '#4FC3F7',
  },
  submitButtonContainer: {
    width: '100%',
    marginBottom: 20,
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
  changeNumberText: {
    fontSize: 14,
    color: '#4FC3F7',
    marginBottom: 25,
  },
  quickActionsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20,
    gap: 15,
  },
  quickActionButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#1A1A1A',
    borderRadius: 20,
  },
  quickActionText: {
    fontSize: 14,
    color: '#AAA',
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

export default OTPVerificationScreen;
