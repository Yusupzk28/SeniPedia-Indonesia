// Import NavigationContainer sebagai root navigasi aplikasi
import { NavigationContainer } from "@react-navigation/native";
// Import Router yang berisi semua pengaturan navigasi
import Router from "./src/navigation/Router";
// Import font dari theme
import { fontType } from "./assets/theme";
// Import hook untuk load font
import { useFonts } from "expo-font";
// Komponen utama aplikasi
export default function App() {
  // Menggunakan hook useFonts untuk load font
  const [loaded] = useFonts(fontType);
  // Jika font belum selesai load, tidak render apapun
  if (!loaded) return null;
  // Return tampilan utama aplikasi
  return (
    // NavigationContainer sebagai pembungkus navigasi
    <NavigationContainer>
      {/* Router berisi semua screen */}
      <Router />
    </NavigationContainer>
  );
}