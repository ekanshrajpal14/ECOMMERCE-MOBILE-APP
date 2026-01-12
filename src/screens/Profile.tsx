import { View, Text, Pressable, Image } from 'react-native';
import React, { useEffect } from 'react';
import { removeItemAsyncStorage } from '../utils/asyncStorage';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../redux/slices/store';
import { logout } from '../redux/slices/authSlice';
import Button from '../components/comman/Button';

const Profile = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);
  const logoutUser = () => {
    removeItemAsyncStorage('accessToken');
    dispatch(logout());
  };
  return (
    <View style={{ padding: 20, height: '100%', backgroundColor: '#fff' }}>
      <View style={{ alignItems: 'center', gap: 20 }}>
        <View
          style={{
            width: 100,
            height: 100,
            backgroundColor: 'red',
            borderRadius: 50,
            overflow: 'hidden',
          }}
        >
          <Image
            source={{ uri: user.avatar }}
            style={{ width: '100%', height: '100%' }}
          />
        </View>
        <Text style={{ textAlign: 'center' }}>Name : {user.name}</Text>
        <Text style={{ textAlign: 'center' }}>Email : {user.email}</Text>
        {/* <Text style={{ textAlign: 'center' }}>{user.email}</Text> */}
        <Button
          customCss={{
            backgroundColor: '#ff2525',
            width: '100%',
            padding: 10,
            borderRadius: 200,
          }}
          customTextCss={{ color: '#fff', fontWeight: 700, fontSize: 20 }}
          handleButtonClick={logoutUser}
          label="Logout"
        />
      </View>
    </View>
  );
};

export default Profile;
