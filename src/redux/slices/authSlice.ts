import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { authUser, loginApi, registerUser } from '../../api/authApi';

export interface AuthState {
  user: any;

  isLoadingRegister: boolean;
  isSuccessRegister: boolean;
  errorRegister: any;

  isLoadingLogin: boolean;
  isSuccessLogin: boolean;
  errorLogin: any;
  tokens: string | null;

  accessToken: string | null;
  isLoggedIn: boolean;
  isOnboardSeen: boolean;

  userFetchError: any;
}

const initialState: AuthState = {
  user: null,
  tokens: null,
  isLoadingRegister: false,
  isSuccessRegister: false,
  errorRegister: null,

  isLoadingLogin: false,
  isSuccessLogin: false,
  errorLogin: null,

  accessToken: null,
  isLoggedIn: false,
  isOnboardSeen: false,

  userFetchError: null,
};
export const login = createAsyncThunk(
  'auth/login',
  async (payload: { email: string; password: string }, thunkApi) => {
    try {
      const response = await loginApi(payload);
      console.log(response);

      return response.data;
    } catch (error: any) {
      return thunkApi.rejectWithValue(error?.response?.data || 'Error');
    }
  },
);

export const registerNewUser = createAsyncThunk(
  'auth/register',
  async (
    payload: {
      name: string;
      password: string;
      email: string;
      avatar: string;
    },
    thunkApi,
  ) => {
    try {
      const response = await registerUser(payload);
      return response.data;
    } catch (error: any) {
      return thunkApi.rejectWithValue(error?.response?.data || 'Error');
    }
  },
);

export const fetchLoggedInUser = createAsyncThunk(
  'auth/user',
  async (_, {rejectWithValue}) => {
    try {
      const response = await authUser();
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error?.response?.data || 'Error');
    }
  },
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action: PayloadAction<string>) => {
      state.accessToken = action.payload;
      state.isLoggedIn = true;
    },
    setIsOnboardSeen: (state, action: PayloadAction<boolean>) => {
      state.isOnboardSeen = action.payload;
    },
    logout(state) {
      state.user = null;
      state.isSuccessRegister = false;
      state.accessToken = null;
      state.isLoggedIn = false;
    },
    resetRegisterUser(state) {
      state.isSuccessRegister = false;
      state.isLoadingRegister = false;
      state.errorRegister = false;
    },
    resetLoginUser(state) {
      state.isLoadingLogin = false;
      state.isSuccessLogin = false;
      state.errorLogin = null;
    },
  },
  extraReducers: builder => {
    builder
      // LOGIN
      .addCase(login.pending, state => {
        state.isLoadingLogin = true;
        state.errorLogin = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.isLoadingLogin = false;
        state.tokens = action.payload;
        state.isSuccessLogin = true;
      })
      .addCase(login.rejected, (state, action: any) => {
        state.isLoadingLogin = false;
        state.errorLogin = action.payload;
      });

    // Register
    builder
      .addCase(registerNewUser.pending, state => {
        state.isLoadingRegister = true;
        state.errorRegister = null;
      })
      .addCase(registerNewUser.fulfilled, (state, action) => {
        state.isLoadingRegister = false;
        state.isSuccessRegister = true;
      })
      .addCase(registerNewUser.rejected, (state, action: any) => {
        state.isLoadingRegister = false;
        state.errorRegister = action.payload;
      });

    builder
      .addCase(fetchLoggedInUser.pending, state => {
        console.log('Dk');
      })
      .addCase(fetchLoggedInUser.fulfilled, (state, action) => {
        state.user = action.payload;
      })
      .addCase(fetchLoggedInUser.rejected, (state, action: any) => {
        state.userFetchError = action.payload;
      });
  },
});

export const {
  logout,
  resetRegisterUser,
  setCredentials,
  resetLoginUser,
  setIsOnboardSeen,
} = authSlice.actions;
export default authSlice.reducer;
