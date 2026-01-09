import {
  LoginForm,
  RegisterFormData,
  RegisterFormDataErrors,
} from '../types/formTypes';

export const validateForm = (
  form: RegisterFormData,
  setErrors: React.Dispatch<React.SetStateAction<RegisterFormDataErrors>>,
) => {
  let newErrors: RegisterFormDataErrors = {};

  // Name
  if (!form.name.trim()) {
    newErrors.name = 'Name is required';
  }

  // Email
  if (!form.email.trim()) {
    newErrors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    newErrors.email = 'Enter a valid email';
  }

  // Password
  if (!form.password) {
    newErrors.password = 'Password is required';
  } else if (form.password.length < 6) {
    newErrors.password = 'Password must be at least 6 characters';
  }

  // Retype password
  if (!form.retypePassword) {
    newErrors.retypePassword = 'Please retype password';
  } else if (form.password !== form.retypePassword) {
    newErrors.retypePassword = "Passwords don't match";
  }

  setErrors(newErrors);

  // valid if no errors
  return Object.keys(newErrors).length === 0;
};

export const validateLoginForm = (
  form: LoginForm,
  setErrors: React.Dispatch<React.SetStateAction<RegisterFormDataErrors>>,
) => {
  // Email
  let newErrors: any = [];
  if (!form.email.trim()) {
    newErrors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    newErrors.email = 'Enter a valid email';
  }

  // Password
  if (!form.password) {
    newErrors.password = 'Password is required';
  } else if (form.password.length < 6) {
    newErrors.password = 'Password must be at least 6 characters';
  }
  setErrors(newErrors);

  // valid if no errors
  return Object.keys(newErrors).length === 0;
};
