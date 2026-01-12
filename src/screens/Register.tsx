import {
  View,
  Text,
  ScrollView,
  Dimensions,
  StyleSheet,
  KeyboardAvoidingView,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import CustomInput from '../components/comman/CustomInput';
import { Lock, Mail, User } from 'lucide-react-native';
import Button from '../components/comman/Button';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch } from '../redux/slices/store';
import {
  AuthState,
  registerNewUser,
  resetRegisterUser,
} from '../redux/slices/authSlice';
import { RegisterFormData, RegisterFormDataErrors } from '../types/formTypes';
import { validateForm } from '../validations/formValidation';
import { showToastMessage, ToastTypes } from '../utils/globalHelpers';
import Toast from 'react-native-toast-message';

const { width, height } = Dimensions.get('window');
const Register = (props: any) => {
  const dispatch = useDispatch<AppDispatch>();
  const user: AuthState = useSelector((state: any) => state.auth);
  const [form, setForm] = useState<RegisterFormData>({
    name: '',
    email: '',
    password: '',
    retypePassword: '',
  });
  const [errors, setErrors] = useState<RegisterFormDataErrors>({});
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showRePassword, setShowRePassword] = useState<boolean>(false);

  useEffect(() => {
    if (errors.retypePassword) {
      validateForm(form, setErrors);
    }
  }, [form, errors.retypePassword]);

  useEffect(() => {
    if (user.errorRegister) {
      showToastMessage(
        ToastTypes.error,
        typeof user.errorRegister.message === 'string'
          ? user.errorRegister.message
          : user.errorRegister.message[0],
      );
      dispatch(resetRegisterUser());
    }

  }, [user.errorRegister]);

  useEffect(() => {
    if (user.isSuccessRegister) {
      showToastMessage(
        ToastTypes.success,
        'Account created successfully, Please login',
      );
      props.navigation.navigate('Login');
      dispatch(resetRegisterUser());
    }
  }, [user.isSuccessRegister]);

  const handleRegisterSubmit = () => {
    try {
      if (!validateForm(form, setErrors)) return;

      dispatch(
        registerNewUser({
          name: form.name,
          email: form.email,
          password: form.password,
          avatar:
            'https://cdn.pixabay.com/photo/2023/06/16/15/10/man-8068201_1280.jpg',
        }),
      );
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: 'white' }}
      behavior="padding"
      keyboardVerticalOffset={100}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ flexGrow: 1 }}
      >
        <View style={styles.viewR}>
          <CustomInput
            icon={User}
            label="Name"
            value={form.name}
            placeholder="Enter Name"
            onChangeText={e => {
              setForm({
                ...form,
                name: e,
              });
              if (errors.name) {
                validateForm(form, setErrors);
              }
            }}
          />
          {errors.name && (
            <View style={{ width: '80%' }}>
              <Text style={{ color: 'red' }}>{errors.name}</Text>
            </View>
          )}
          <CustomInput
            icon={Mail}
            label="Email"
            value={form.email}
            placeholder="Enter Email"
            onChangeText={e => {
              setForm({
                ...form,
                email: e,
              });
              if (errors.email) {
                validateForm(form, setErrors);
              }
            }}
            inputProps={{ autoCapitalize: 'none' }}
          />
          {errors.email && (
            <View style={{ width: '80%' }}>
              <Text style={{ color: 'red' }}>{errors.email}</Text>
            </View>
          )}
          <CustomInput
            icon={Lock}
            label="Password"
            value={form.password}
            placeholder="Enter Password"
            onChangeText={e => {
              setForm({
                ...form,
                password: e,
              });
              if (errors.password) {
                validateForm(form, setErrors);
              }
            }}
            inputProps={{
              secureTextEntry: !showPassword,
              autoCapitalize: 'none',
            }}
            eyeButton={true}
            onPressEyeBtn={() => setShowPassword(!showPassword)}
            reverseEyeBtn={!showPassword}
          />
          {errors.password && (
            <View style={{ width: '80%' }}>
              <Text style={{ color: 'red' }}>{errors.password}</Text>
            </View>
          )}
          <CustomInput
            icon={Lock}
            label="Re-type Password"
            placeholder="Retype Your Password"
            value={form.retypePassword}
            onChangeText={e => {
              setForm({
                ...form,
                retypePassword: e,
              });
            }}
            inputProps={{
              secureTextEntry: !showRePassword,
              autoCapitalize: 'none',
            }}
            eyeButton={true}
            onPressEyeBtn={() => setShowRePassword(!showRePassword)}
            reverseEyeBtn={!showRePassword}
          />
          {errors.retypePassword && (
            <View style={{ width: '80%' }}>
              <Text style={{ color: 'red' }}>{errors.retypePassword}</Text>
            </View>
          )}
          <View style={{ width: '80%', paddingVertical: 20 }}>
            <Button
              customCss={{ backgroundColor: '#1a78f3' }}
              customTextCss={{
                color: 'white',
                fontWeight: 800,
                letterSpacing: 1,
              }}
              label="Sign Up"
              handleButtonClick={handleRegisterSubmit}
              isLoader={user.isLoadingRegister}
            />
          </View>
          <Text style={{ fontWeight: 500, letterSpacing: 0.5 }}>
            Already have an account?{' '}
            <Text
              style={styles.loginText}
              onPress={() => props.navigation.navigate('Login')}
            >
              Log In
            </Text>
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  viewR: {
    paddingVertical: 20,
    display: 'flex',
    width,
    alignItems: 'center',
  },
  loginText: {
    color: 'skyblue',
    textDecorationLine: 'underline',
  },
});

export default Register;
