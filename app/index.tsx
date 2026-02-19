// import React from 'react';
// import { StyleSheet, View } from 'react-native';
// import WelcomeScreen from './onboarding/welcome';

// export default function App() {
//   return (
//     <View style={styles.container}>
//         <WelcomeScreen/>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
// });

//app/index.tsx
import { useRouter } from "expo-router";
import React from "react";
import { Button, StyleSheet, Text, View } from "react-native";

const Index: React.FC = () => {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text>Index screen for testing</Text>
      <Button
        title="Open Welcome"
        onPress={() => router.push("/onboarding/welcome")}  //1. onboarding screens sign-in, sign-up
        //onPress={() => router.push("/auth/forgot-password")} //forgot password flow,enter-otp,reset-password
        //onPress={() => router.push("/auth/enter-otp")} //otp screen
        //onPress={() => router.push("/auth/reset-password")} //reset password screen

        //=====================
        //onPress={() => router.push("/tabs/home")}  //Home Screen
        //=====================
      
        //onPress={() => router.push("/tabs/search")} //Home screen after login ,search screen, venue details screen,select slots,summary.tsx
        
        //onPress={() => router.push("/venues/${venue.id}/payment_confirmation")} //for select slot screen
        //==============================================
        //onPress={() => router.push("/user/profile")}  //settings screen,wallet screen
        //==============================
        //onPress={() => router.push("/user/wallet")} //wallet screen
        //==============================
        //onPress={() => router.push("/tabs/mysports")} //My sports tab screen
        //===============================
        
        //onPress={() => router.push("/tabs/host-game")} //host a match flow screens ,Select Sports,Confirmation screen
        //==============================================

        
        //onPress={() => router.push("/venues/elite-football-arena")} //for venue details screen snd slot booking
        //==============================================

      //onPress={() => router.push("/user/notifications")} //Notifications screen
      />
    </View>
  );
};

export default Index;

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
});

