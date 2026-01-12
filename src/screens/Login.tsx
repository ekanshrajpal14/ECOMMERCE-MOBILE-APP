import { View, Text, Dimensions, ScrollView } from 'react-native';
import React, { useEffect, useState } from 'react';
import CustomInput from '../components/comman/CustomInput';
import { Lock, Mail } from 'lucide-react-native';
import Button from '../components/comman/Button';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchLoggedInUser,
  login,
  resetLoginUser,
  setCredentials,
} from '../redux/slices/authSlice';
import { AppDispatch } from '../redux/slices/store';
import { LoginForm, RegisterFormDataErrors } from '../types/formTypes';
import { validateLoginForm } from '../validations/formValidation';
import { showToastMessage, ToastTypes } from '../utils/globalHelpers';
import {
  getItemAsyncStorage,
  setItemAsyncStorage,
} from '../utils/asyncStorage';

const { width, height } = Dimensions.get('window');
const Login = (props: any) => {
  console.log(props);
  const dispatch = useDispatch<AppDispatch>();
  const { isLoadingLogin, isSuccessLogin, errorLogin, tokens } = useSelector(
    (state: any) => state.auth,
  );
  const [form, setForm] = useState<LoginForm>({
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [errors, setErrors] = useState<RegisterFormDataErrors>({});

  useEffect(() => {
    if (isSuccessLogin && tokens) {
      successLoggedIn();
    }
  }, [isSuccessLogin]);
  const successLoggedIn = async () => {
    await setItemAsyncStorage('accessToken', tokens.access_token);
    showToastMessage(ToastTypes.success, 'Logged In');
    dispatch(setCredentials(tokens.access_token));
    dispatch(resetLoginUser());
    setTimeout(()=>{
      dispatch(fetchLoggedInUser());
    },500)
  };
  useEffect(() => {
    if (errors.email || errors.password) {
      validateLoginForm(form, setErrors);
    }
  }, [form]);

  useEffect(() => {
    if (errorLogin) {
      showToastMessage(
        ToastTypes.error,
        typeof errorLogin.message === 'string'
          ? errorLogin.message
          : errorLogin.message[0],
      );
      dispatch(resetLoginUser());
    }
  }, [errorLogin]);

  const handleLogin = () => {
    try {
      if (!validateLoginForm(form, setErrors)) return;
      dispatch(login({ email: form.email, password: form.password }));
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <ScrollView
      style={{
        backgroundColor: '#fff',
      }}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{ flexGrow: 1 }}
    >
      <View
        style={{
          paddingVertical: 20,
          display: 'flex',
          width,
          alignItems: 'center',
        }}
      >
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
        <View style={{ width: '80%', paddingVertical: 20 }}>
          <Button
            customCss={{ backgroundColor: '#1a78f3' }}
            customTextCss={{
              color: 'white',
              fontWeight: 800,
              letterSpacing: 1,
            }}
            label="Log In"
            handleButtonClick={handleLogin}
            isLoader={isLoadingLogin}
          />
        </View>
        <Text style={{ fontWeight: 500, letterSpacing: 0.5 }}>
          Create new account?{' '}
          <Text
            style={{
              color: 'skyblue',
              textDecorationLine: 'underline',
            }}
            onPress={() => props.navigation.replace('Register')}
          >
            Sign Up
          </Text>
        </Text>
      </View>
    </ScrollView>
  );
};

export default Login;
