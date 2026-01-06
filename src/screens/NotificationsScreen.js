import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const NotificationsScreen = ({ navigation }) => {
  const handleAllow = () => {
    // Request notification permissions here
    navigation.navigate('BondyHome');
  };

  const handleNotNow = () => {
    navigation.navigate('BondyHome');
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
        {/* 3D Bell Icon */}
        <View style={styles.bellContainer}>
          <Image 
            source={require('../../assets/notifiation-bell.png')}
            style={styles.bellImage}
            resizeMode="contain"
          />
        </View>

        {/* Heading */}
        <Text style={styles.heading}>ALLOW{'\n'}NOTIFICATIONS</Text>

        {/* Allow Button */}
        <TouchableOpacity style={styles.allowButtonContainer} onPress={handleAllow}>
          <LinearGradient
            colors={['#7B2CBF', '#4A90E2']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.allowButton}
          >
            <Text style={styles.allowButtonText}>ALLOW NOTIFICATIONS</Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Not Now Link */}
        <TouchableOpacity onPress={handleNotNow}>
          <Text style={styles.notNowText}>Not Now</Text>
        </TouchableOpacity>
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
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  bellContainer: {
    marginBottom: 60,
    alignItems: 'center',
  },
  bellImage: {
    width: 250,
    height: 250,
  },
  heading: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 60,
    letterSpacing: 2,
    lineHeight: 45,
  },
  allowButtonContainer: {
    width: '100%',
    marginBottom: 25,
  },
  allowButton: {
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  allowButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  notNowText: {
    fontSize: 16,
    color: '#4FC3F7',
    fontWeight: '600',
  },
});

export default NotificationsScreen;
