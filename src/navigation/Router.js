// Import navigator stack
import { createNativeStackNavigator } from "@react-navigation/native-stack";
// Import navigator bottom tab
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
// Import semua screen
import Home from "../screens/Home";
import Detail from "../screens/Detail";
import Favorite from "../screens/Favorite";
import Profile from "../screens/Profile";
// Membuat instance navigator
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
// Fungsi untuk Bottom Tab Navigation
function MainTab() {
  return (
    // Container tab navigator
    <Tab.Navigator>
      {/* Tab Home */}
      <Tab.Screen 
        name="Home" 
        component={Home} 
        options={{ headerShown: false }} 
      />
      {/* Tab Favorite */}
      <Tab.Screen 
        name="Favorite" 
        component={Favorite} 
      />
      {/* Tab Profile */}
      <Tab.Screen 
        name="Profile" 
        component={Profile} 
      />
    </Tab.Navigator>
  );
}
// Router utama
const Router = () => {
  return (
    // Stack navigator sebagai root
    <Stack.Navigator>
      {/* Screen utama berisi tab */}
      <Stack.Screen 
        name="MainApp" 
        component={MainTab} 
        options={{ headerShown: false }} 
      />
      {/* Screen detail */}
      <Stack.Screen 
        name="Detail" 
        component={Detail} 
      />
    </Stack.Navigator>
  );
};
// Export router agar bisa diakses file lain
export default Router;