import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Dimensions,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

const MeetNewPeopleScreen = ({ navigation }) => {
  const fadeAnims = useRef([...Array(8)].map(() => new Animated.Value(0))).current;
  const scaleAnims = useRef([...Array(8)].map(() => new Animated.Value(0))).current;

  useEffect(() => {
    const animations = fadeAnims.map((fadeAnim, index) => {
      return Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 500,
          delay: index * 100,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnims[index], {
          toValue: 1,
          tension: 50,
          friction: 7,
          delay: index * 100,
          useNativeDriver: true,
        }),
      ]);
    });

    Animated.stagger(100, animations).start();
  }, []);

  const handleContinue = () => {
    navigation.navigate('PhoneVerification');
  };

  const stars = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    left: Math.random() * 100 + '%',
    top: Math.random() * 100 + '%',
    size: Math.random() * 2 + 1,
  }));

  const profiles = [
    { position: { top: 20, left: 30 }, color: '#7B2CBF', image: 'https://randomuser.me/api/portraits/women/44.jpg' },
    { position: { top: 20, left: width / 2 - 45 }, color: '#FFB74D', image: 'https://randomuser.me/api/portraits/men/32.jpg' },
    { position: { top: 20, right: 30 }, color: '#7B2CBF', image: 'https://randomuser.me/api/portraits/men/22.jpg' },
    { position: { top: 150, left: width / 2 - 110 }, color: '#4FC3F7', image: 'https://randomuser.me/api/portraits/men/46.jpg' },
    { position: { top: 150, right: width / 2 - 110 }, color: '#FFB74D', image: 'https://randomuser.me/api/portraits/women/68.jpg' },
    { position: { top: 280, left: 30 }, color: '#4FC3F7', image: 'https://randomuser.me/api/portraits/men/86.jpg' },
    { position: { top: 280, left: width / 2 - 45 }, color: '#7B2CBF', image: 'https://randomuser.me/api/portraits/women/65.jpg' },
    { position: { top: 280, right: 30 }, color: '#4FC3F7', image: 'https://randomuser.me/api/portraits/men/54.jpg' },
  ];

  return (
    <View style={styles.container}>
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

      <View style={styles.content}>
        <View style={styles.logoContainer}>
          <Image 
            source={require('../../assets/bondy-logo.png')}
            style={styles.logoImage}
            resizeMode="contain"
          />
        </View>

        {/* <Text style={styles.brandName}>bondy</Text> */}
        <Text style={styles.heading}>MEET NEW{'\n'}PEOPLE</Text>

        <View style={styles.profilesContainer}>
          {profiles.map((profile, index) => (
            <Animated.View
              key={index}
              style={[
                styles.profileCircle,
                {
                  ...profile.position,
                  borderColor: profile.color,
                  opacity: fadeAnims[index],
                  transform: [{ scale: scaleAnims[index] }],
                },
              ]}
            >
              <Image 
                source={{ uri: profile.image }}
                style={styles.profileImage}
                resizeMode="cover"
              />
            </Animated.View>
          ))}
        </View>

        <TouchableOpacity onPress={handleContinue} style={styles.buttonContainer}>
          <LinearGradient
            colors={['#7B2CBF', '#4A90E2']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.button}
          >
            <Text style={styles.buttonText}>CONTINUE WITH{'\n'}MOBILE NUMBER</Text>
          </LinearGradient>
        </TouchableOpacity>

        <View style={styles.socialContainer}>
          <TouchableOpacity style={styles.socialButton}>
            <Image 
              source={require('../../assets/apple.png')}
              style={styles.socialIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialButton}>
            <Image 
              source={require('../../assets/google.png')}
              style={styles.socialIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialButton}>
            <Image 
              source={require('../../assets/facebook.png')}
              style={styles.socialIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>

        <Text style={styles.termsText}>
          By signing in, you agree to our{' '}
          <Text style={styles.linkText}>Terms of Service</Text>
          {'\n'}and <Text style={styles.linkText}>Privacy Policy</Text>
        </Text>
      </View>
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
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingTop: 60,
  },
  logoContainer: {
    marginBottom: 15,
  },
  logoImage: {
    width: 80,
    height: 80,
  },
  brandName: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#7B2CBF',
    marginBottom: 30,
    letterSpacing: 2,
  },
  heading: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 20,
    letterSpacing: 2,
  },
  profilesContainer: {
    width: '100%',
    height: 400,
    marginBottom: 30,
    position: 'relative',
  },
  profileCircle: {
    position: 'absolute',
    width: 90,
    height: 115,
    borderRadius: 45,
    borderWidth: 5,
    overflow: 'hidden',
  },
  profileImage: {
    width: '100%',
    height: '100%',
  },
  buttonContainer: {
    width: '85%',
    marginBottom: 25,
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
    letterSpacing: 1.5,
    textAlign: 'center',
  },
  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 25,
    marginBottom: 25,
  },
  socialButton: {
    width: 55,
    height: 55,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  socialIcon: {
    width: 55,
    height: 55,
  },
  termsText: {
    fontSize: 12,
    color: '#888',
    textAlign: 'center',
    lineHeight: 18,
  },
  linkText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});

export default MeetNewPeopleScreen;
