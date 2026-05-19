// Import fungsi pembuat navigasi tumpukan (Stack) dari package native-stack
import { createNativeStackNavigator } from "@react-navigation/native-stack";
// Import fungsi pembuat navigasi menu bilah bawah (Bottom Tab)
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
// Import seluruh berkas komponen halaman screen yang akan didaftarkan sistem rute
import Home from "../screens/Home";
import Detail from "../screens/Detail";
import Favorite from "../screens/Favorite";
import Profile from "../screens/Profile";
import Search from "../screens/Search";
import AddArtForm from "../screens/AddArtForm";
// Membuat objek instance kontrol navigasi tumpukan Stack utama
const Stack = createNativeStackNavigator();
// Membuat objek instance kontrol menu navigasi bilah bawah Tab
const Tab = createBottomTabNavigator();
// Fungsi navigasi internal mengelompokkan menu kumpulan halaman bilah Bottom Tab bawah
function MainTab() {
  return (
    // Mengaktifkan kontainer utama wadah penampung rute menu tab bawah
    <Tab.Navigator>
      {/* Registrasi halaman utama (Home) ke bilah menu navigasi bawah */}
      <Tab.Screen 
        name="Home" // Kata kunci panggil (rute) identitas halaman Home
        component={Home} // Menghubungkan rute dengan komponen screen halaman Home asli
        options={{ headerShown: false }} // Menyembunyikan bar header bawaan asli tab navigasi
      />
      {/* Registrasi halaman koleksi kesenian favorit ke menu bilah bawah */}
      <Tab.Screen 
        name="Favorite" // Kata kunci rute unik penanda halaman Favorite
        component={Favorite} // Mengarahkan rute menuju komponen screen Favorite
      />
      {/* Registrasi halaman info profil user ke barisan menu bilah bawah */}
      <Tab.Screen 
        name="Profile" // Kata kunci rute unik penanda halaman Profile
        component={Profile} // Mengarahkan rute menuju komponen screen Profile asli
      />
    </Tab.Navigator>
  );
}
// Komponen Router induk (Root) aplikasi penata alur tumpukan keluar-masuk layar
const Router = () => {
  return (
    // Mengaktifkan pondasi awal sistem navigasi tumpukan Stack Navigator root
    <Stack.Navigator>
      {/* Registrasi rute halaman utama aplikasi yang di dalamnya mengemas paket menu Bottom Tab */}
      <Stack.Screen 
        name="MainApp" // Nama kata kunci panggil gerbang rute utama aplikasi terbuka
        component={MainTab} // Mengarahkan isi komponen menuju racikan fungsi gabungan menu MainTab
        options={{ headerShown: false }} // Mematikan visual bar header bawaan stack di halaman tab
      />
      {/* Registrasi screen tumpukan sekunder detail rincian data kesenian */}
      <Stack.Screen 
        name="Detail" // Kata kunci panggil navigasi masuk menuju halaman detail
        component={Detail} // Menautkan tujuan rute menuju komponen layar screen Detail
      />
      {/* Registrasi screen tumpukan halaman cari penuh lepas dari menu tab bawah */}
      <Stack.Screen 
        name="SearchPage" // Kata kunci panggil navigasi masuk khusus menuju halaman pencarian
        component={Search} // Mengaitkan tujuan rute dengan komponen screen Search induk
        options={{ headerShown: false }} // Menyembunyikan bar header judul bawaan stack agar tampilan clean
      />
      {/* Registrasi screen tumpukan halaman lembar form tambah data kesenian baru */}
      <Stack.Screen
        name="AddArt" // Kata kunci panggil navigasi masuk rute pengisian formulir data baru
        component={AddArtForm} // Menghubungkan rute panggil dengan komponen form halaman AddArtForm asli
        options={{ headerShown: false }} // Mematikan kemunculan bar header judul bawaan sistem stack navigator
      />
    </Stack.Navigator>
  );
};
// Eksport komponen susunan Router agar bisa langsung dipasang dibungkus NavigationContainer utama aplikasi
export default Router;