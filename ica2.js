import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from './src/LoginScreen';
import RegisterScreen from './src/RegisterScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

--------------------------------
import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');        // Store email
  const [password, setPassword] = useState('');  // Store password

  // Runs when Login is pressed
  const handleLogin = () => {
    if (email === '' || password === '') {
      alert('Please fill in all fields.');
    } else if (email === 'admin@gmail.com' && password === 'Admin123') {
      alert('Login successful!');
    } else {
      alert('Invalid email or password.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome Back</Text>

      <TextInput style={styles.input} placeholder="Email" onChangeText={setEmail} />
      <TextInput style={styles.input} placeholder="Password" onChangeText={setPassword} secureTextEntry />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Register')}>
        <Text style={styles.link}>Don't have an account? Register</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5', alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 28, fontWeight: 'bold', color: '#1E5AA8', marginBottom: 30 },
  input: { width: 300, height: 45, backgroundColor: 'white', borderWidth: 1, borderColor: '#DDD', borderRadius: 8, paddingHorizontal: 15, marginBottom: 15 },
  button: { width: 300, height: 45, backgroundColor: '#1E5AA8', borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  buttonText: { color: 'white', fontSize: 20, fontWeight: 'bold' },
  link: { color: '#1E5AA8', fontSize: 16, marginTop: 20 },
});


-------------------------------------------
import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export default function RegisterScreen({ navigation }) {
  const [name, setName] = useState('');          // Store name
  const [email, setEmail] = useState('');        // Store email
  const [password, setPassword] = useState('');  // Store password
  const [confirm, setConfirm] = useState('');    // Store confirm password

  // Runs when Register is pressed
  const handleRegister = () => {
    if (name === '' || email === '' || password === '' || confirm === '') {
      alert('Please fill in all fields.');
    } else if (password !== confirm) {
      alert('Passwords do not match.');
    } else if (password.length < 6) {
      alert('Password must be at least 6 characters.');
    } else {
      alert('Registration successful!');
      navigation.navigate('Login');   // Go back to Login
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Account</Text>

      <TextInput style={styles.input} placeholder="Full Name" onChangeText={setName} />
      <TextInput style={styles.input} placeholder="Email" onChangeText={setEmail} />
      <TextInput style={styles.input} placeholder="Password" onChangeText={setPassword} secureTextEntry />
      <TextInput style={styles.input} placeholder="Confirm Password" onChangeText={setConfirm} secureTextEntry />

      <TouchableOpacity style={styles.button} onPress={handleRegister}>
        <Text style={styles.buttonText}>Register</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Login')}>
        <Text style={styles.link}>Already have an account? Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5', alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 28, fontWeight: 'bold', color: '#1E5AA8', marginBottom: 30 },
  input: { width: 300, height: 45, backgroundColor: 'white', borderWidth: 1, borderColor: '#DDD', borderRadius: 8, paddingHorizontal: 15, marginBottom: 15 },
  button: { width: 300, height: 45, backgroundColor: '#1E5AA8', borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  buttonText: { color: 'white', fontSize: 20, fontWeight: 'bold' },
  link: { color: '#1E5AA8', fontSize: 16, marginTop: 20 },
});