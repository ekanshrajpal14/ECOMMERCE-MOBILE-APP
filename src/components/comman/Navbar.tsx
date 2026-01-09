import { View, Text, StyleSheet, Image } from 'react-native';
import React from 'react';
import { Bell, Search } from 'lucide-react-native';

const Navbar = () => {
  return (
    <View style={[styles.navbar]}>
      <View style={styles.navLeft}>
        <Image
          source={{
            uri: 'https://cdn.pixabay.com/photo/2023/06/16/15/10/man-8068201_1280.jpg',
          }}
          style={styles.logo}
        />
        <View>
          <Text style={styles.welcome}>Welcome</Text>
          <Text style={styles.nameHere}>name here</Text>
        </View>
      </View>
      <View style={styles.navRight}>
        <View style={styles.iconCont}>
          <Search size={25} color={'grey'} />
          <Bell size={25} color={'grey'} />
        </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  navbar: {
    display: 'flex',
    height: 'auto',
    width: '100%',
    flexDirection: 'row',
    paddingTop: 45,
    justifyContent: 'space-between',
    paddingHorizontal: 15,
  },
  navFixed: {
    // position: 'absolute',
  },
  navLeft: {
    display: 'flex',
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },
  navRight: {
    width: '40%',
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingRight: 5,
  },
  logo: {
    width: 50,
    height: 50,
    backgroundColor: '#fff',
    borderRadius: 25,
  },
  welcome: {
    fontSize: 15,
    color: 'grey',
    marginBottom: -4,
  },
  nameHere: {
    fontSize: 20,
    fontWeight: '600',
  },
  iconCont: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    flexDirection: 'row',
    gap: 20,
  },
});

export default Navbar;
