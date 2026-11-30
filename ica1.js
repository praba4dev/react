import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import WelcomScreen from './screen/WelcomScreen';
import TodayScreen from './screen/TodayScreen';
import ForecastScreen from './screen/ForecastScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Welcome" component={WelcomScreen} />
        <Stack.Screen name="Today" component={TodayScreen} />
        <Stack.Screen name="Forecast" component={ForecastScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

---------------------
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';

export default function WelcomScreen({ navigation }) {
  return (
    <View style={styles.container}>
      {/* Logo 192 x 194 */}
      <Image source={require('../assets/Logo.png')} style={styles.logo} resizeMode="contain" />

      {/* Title, font 36 */}
      <Text style={styles.title}>Daily{'\n'}Weather</Text>

      {/* Text, font 24 */}
      <Text style={styles.text}>Get to Know your weather maps and radar precipitation forecast</Text>

      {/* Button goes to Page 2 */}
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Today')}>
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'black', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 20 },
  logo: { width: 192, height: 194, marginBottom: 40 },
  title: { fontSize: 36, color: 'white', fontWeight: 'bold', textAlign: 'center', marginBottom: 30 },
  text: { fontSize: 24, color: 'white', textAlign: 'center', marginBottom: 50 },
  button: { backgroundColor: '#38ABFF', paddingVertical: 12, paddingHorizontal: 45, borderRadius: 30 },
  buttonText: { fontSize: 20, color: 'white', fontWeight: 'bold' },
});

-------------------
import { StyleSheet, Text, View, Image, TouchableOpacity, FlatList } from 'react-native';

// Data for the 3 cards
const data = [
  { id: '1', value: '90 %', label: 'Rain' },
  { id: '2', value: '7 Km/h', label: 'Wind' },
  { id: '3', value: '21 %', label: 'Humidity' },
];

export default function TodayScreen({ navigation }) {
  return (
    <View style={styles.container}>
      {/* Heading, font 32 */}
      <Text style={styles.heading}>About Today</Text>

      {/* Logo 192 x 194 */}
      <Image source={require('../assets/Logo.png')} style={styles.logo} resizeMode="contain" />

      {/* Date, font 24 */}
      <Text style={styles.date}>Wednesday, 7 Jan</Text>

      {/* Temperature, font 96 */}
      <Text style={styles.temp}>27 c</Text>

      {/* FlatList for the 3 cards. Use ( ) not { } */}
      <FlatList
        data={data}
        horizontal
        style={{ flexGrow: 0 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.value}>{item.value}</Text>
            <Text style={styles.label}>{item.label}</Text>
          </View>
        )}
      />

      {/* Button goes to Page 3 */}
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Forecast')}>
        <Text style={styles.buttonText}>See More</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'black', alignItems: 'center', justifyContent: 'center' },
  heading: { fontSize: 32, color: 'white', fontWeight: 'bold', alignSelf: 'flex-start', marginLeft: 20, marginBottom: 30 },
  logo: { width: 192, height: 194 },
  date: { fontSize: 24, color: 'white', marginTop: 20 },
  temp: { fontSize: 96, color: 'white', fontWeight: 'bold' },
  card: { width: 82, height: 82, backgroundColor: '#3D417B', margin: 8, alignItems: 'center', justifyContent: 'center' },
  value: { fontSize: 20, color: 'white', fontWeight: 'bold' },
  label: { fontSize: 16, color: 'white' },
  button: { backgroundColor: '#38ABFF', paddingVertical: 12, paddingHorizontal: 45, borderRadius: 30, marginTop: 30 },
  buttonText: { fontSize: 20, color: 'white', fontWeight: 'bold' },
});

----------------------------------

import { StyleSheet, Text, View, FlatList } from 'react-native';

// Data for the weather report
const data = [
  { id: '1', day: 'Wed', condition: 'Cloudy' },
  { id: '2', day: 'Thur', condition: 'Cloudy' },
  { id: '3', day: 'Fri', condition: 'Light Rain' },
  { id: '4', day: 'Sat', condition: 'Rain' },
  { id: '5', day: 'Sun', condition: 'Clear Sky' },
];

export default function ForecastScreen() {
  return (
    <View style={styles.container}>
      {/* Location, font 24 */}
      <Text style={styles.location}>Vavuniya , SriLanka</Text>

      {/* Temperature, font 96 */}
      <Text style={styles.temp}>27 c</Text>

      {/* Weather type, font 24 */}
      <Text style={styles.status}>Cloudy</Text>

      {/* FlatList for the weather report. Use ( ) not { } */}
      <FlatList
        data={data}
        style={styles.list}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.day}>{item.day}</Text>
            <Text style={styles.condition}>{item.condition}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'black', alignItems: 'center', paddingTop: 60 },
  location: { fontSize: 24, color: 'white', fontWeight: 'bold' },
  temp: { fontSize: 96, color: 'white', fontWeight: 'bold' },
  status: { fontSize: 24, color: 'white', fontWeight: 'bold', marginBottom: 30 },
  list: { width: '80%' },
  row: { paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: 'grey' },
  day: { fontSize: 24, color: 'white', fontWeight: 'bold' },
  condition: { fontSize: 24, color: 'white' },
});
--------------------------

<Ionicons name="log-in" size={22} color="white"/>
npx expo install @expo/vector-icons

import { Ionicons, MaterialIcons, FontAwesome, Feather } from '@expo/vector-icons';

<MaterialIcons name="email" size={24} color="grey" />
<FontAwesome name="user" size={24} color="black" />
<Feather name="lock" size={24} color="black" />

<TouchableOpacity style={styles.button} onPress={handleLogin}>
  <Ionicons name="log-in" size={22} color="white" />
  <Text style={styles.buttonText}> Login</Text>
</TouchableOpacity>
