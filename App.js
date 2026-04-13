// Import komponen Detail dari folder screens
import Detail from "./src/screens/Detail";
// Import fontType dari file theme untuk custom font
import { fontType } from "./assets/theme";
// Import hook useFonts dari expo-font untuk memuat font
import { useFonts } from "expo-font";
// Komponen utama App
export default function App() {
  // Menggunakan useFonts untuk load font custom
  const [loaded] = useFonts(fontType);
  // Jika font belum selesai dimuat, maka tidak menampilkan apapun
  if (!loaded) return null;
  // Menampilkan komponen Detail
  return <Detail id={10} />;
}