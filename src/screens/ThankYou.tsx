import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';

const ThankYou = ({ navigation }:any) => {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Image
          source={require('../assets/images/thanku.jpg')}
          style={styles.image}
          resizeMode="contain"
        />
        <Text style={styles.title}>Thank You{'\n'}For Shopping!!!</Text>
        <Text style={styles.subtitle}>
          Your Order has been placed successfully
        </Text>
      </View>
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.replace('Tabs')}
      >
        <Text style={styles.buttonText}>Continue Shopping</Text>
      </TouchableOpacity>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'space-between',
  },
  content: {
    alignItems: 'center',
    marginTop: 60,
    paddingHorizontal: 24,
  },
  image: {
    width: 260,
    height: 260,
    marginBottom: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#000',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    color: '#777',
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#1E88E5',
    marginHorizontal: 20,
    marginBottom: 80,
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
  

export default ThankYou;
