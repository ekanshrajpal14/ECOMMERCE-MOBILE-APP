import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
const image1 = require(`../assets/images/5024147.jpg`);
const image2 = require(`../assets/images/5031659.jpg`);
const image3 = require(`../assets/images/In_progress_concept.jpg`);

const { width, height } = Dimensions.get('window');

const Walkover = (props: any) => {

  const [textData, setTextData] = useState<string>(
    'We Provide High Quality Products Just For You',
  );
  const [screen, setScreen] = useState<number>(1);
  const [image, setImage] = useState<any>(image1);
  const changeScreen = (screenCount: number) => {
    console.log(screenCount);

    if (screenCount === 1) {
      setImage(image2);
      setScreen(2);
      setTextData('We Ensure Fast Delivery of Your Order');
    }
    if (screenCount === 2) {
      setImage(image3);
      setScreen(3);
      setTextData('We Provide The Products You Can Get Satisfied With');
    }
    if (screenCount === 3) {
      skipHandler();
    }
  };
  const skipHandler = async () => {
    props.navigation.replace('Register');
    await AsyncStorage.setItem('isOnboardSeen', 'YES');
  };
  return (
    <View style={styles.container}>
      <Image
        source={image} // replace with your image
        style={styles.image}
        resizeMode="contain"
      />

      <View style={styles.dotsContainer}>
        <View
          style={screen === 1 ? [styles.dot, styles.activeDot] : styles.dot}
        />
        <View
          style={screen === 2 ? [styles.dot, styles.activeDot] : styles.dot}
        />
        <View
          style={screen === 3 ? [styles.dot, styles.activeDot] : styles.dot}
        />
      </View>

      <View style={{ width: '60%' }}>
        <Text style={styles.title}>{textData}</Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => changeScreen(screen)}
      >
        <Text style={styles.buttonText}>
          {screen === 3 ? 'Get Started' : 'Next'}
        </Text>
      </TouchableOpacity>

      <Text style={styles.skip} onPress={skipHandler}>
        Skip
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    paddingTop: height * 0.08,
  },
  image: {
    width: width * 0.8,
    height: height * 0.35,
  },
  dotsContainer: {
    flexDirection: 'row',
    marginTop: 20,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#DADADA',
    marginHorizontal: 5,
  },
  activeDot: {
    backgroundColor: '#1E78FF',
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 30,
    color: '#111',
    lineHeight: 32,
  },
  button: {
    backgroundColor: '#1E78FF',
    width: width * 0.8,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 40,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
  skip: {
    marginTop: 20,
    color: '#1E78FF',
    fontSize: 14,
  },
});

export default Walkover;
