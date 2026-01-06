import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const BondyHomeScreen = ({ navigation }) => {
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

      <ScrollView contentContainerStyle={styles.scrollContent}>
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

        {/* Description */}
        <Text style={styles.description}>
          Connect with people who share your interests{'\n'}and build meaningful relationships
        </Text>

        {/* Action Buttons */}
        <View style={styles.buttonGroup}>
          <TouchableOpacity style={styles.buttonContainer}>
            <LinearGradient
              colors={['#7B2CBF', '#4A90E2']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.button}
            >
              <Text style={styles.buttonText}>EXPLORE</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity style={styles.buttonOutlineContainer}>
            <View style={styles.buttonOutline}>
              <Text style={styles.buttonOutlineText}>MY BONDS</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.buttonOutlineContainer}>
            <View style={styles.buttonOutline}>
              <Text style={styles.buttonOutlineText}>MESSAGES</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Quick Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>CONNECTIONS</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>MESSAGES</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>ACTIVITIES</Text>
          </View>
        </View>
      </ScrollView>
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
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingVertical: 50,
  },
  logoContainer: {
    marginBottom: 15,
  },
  logoImage: {
    width: 70,
    height: 70,
  },
  brandName: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#7B2CBF',
    marginBottom: 25,
    letterSpacing: 2,
  },
  heading: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 15,
    letterSpacing: 2,
  },
  description: {
    fontSize: 13,
    color: '#999',
    textAlign: 'center',
    marginBottom: 35,
    lineHeight: 20,
    paddingHorizontal: 20,
  },
  buttonGroup: {
    width: '100%',
    marginBottom: 40,
    paddingHorizontal: 20,
  },
  buttonContainer: {
    width: '100%',
    marginBottom: 15,
  },
  button: {
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  buttonOutlineContainer: {
    width: '100%',
    marginBottom: 15,
  },
  buttonOutline: {
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#4A90E2',
    backgroundColor: 'transparent',
  },
  buttonOutlineText: {
    color: '#4A90E2',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: 20,
    paddingHorizontal: 20,
  },
  statBox: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#7B2CBF',
    marginBottom: 8,
  },
  statLabel: {
    fontSize: 11,
    color: '#888',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
});

export default BondyHomeScreen;
