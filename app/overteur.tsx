import { useRouter } from 'expo-router';
import React, { useEffect, useRef } from 'react'; // Ajout de useRef
import {
  Animated,
  ImageBackground,
  StatusBar,
  StyleSheet,
  View
} from 'react-native';

export default function SplashScreen() {
  const router = useRouter();

  // l'opacité = 0 (invisible)
  const fadeAnim = useRef(new Animated.Value(0)).current; 

  useEffect(() => {
    // demarage l'annimation
    Animated.timing(
      fadeAnim, // La valeur à animer
      {
        toValue: 1, // visibilité mta3 logo 
        duration: 5000, // Durée de l'animation 
        useNativeDriver: true, // Utilisation du moteur natif pour de meilleures performances
      }
    ).start(); // Démarrage de l'animation

    // duré de page
    const timer = setTimeout(() => {
      router.replace('/bienvenue'); //page li bch yemchilha ba3ed annimation
    }, 6000); 

    return () => clearTimeout(timer);
  }, [fadeAnim]); // Ajout de fadeAnim dans les dépendances

  return (
    <View style={styles.container}>
      <StatusBar hidden />
      
      {/*BG */}
      <ImageBackground 
        source={require('../assets/yura.photo/1.jpg')} 
        style={styles.backgroundImage}
        blurRadius={8} 
      >
        <View style={styles.overlay}>
          
          {/* logo*/}
          <Animated.Image 
            source={require('../assets/yura.photo/logo.yura-RB.png')} 
            style={[
              styles.logo,
              { opacity: fadeAnim } // Application de l'animation sur l'opacité
            ]}
            resizeMode="contain"
          />

        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.2)', 
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: '80%', 
    height: 200,   
  },
});