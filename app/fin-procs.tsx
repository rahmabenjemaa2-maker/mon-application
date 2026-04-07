import { useRouter } from 'expo-router';
import React from 'react';
import {
    ImageBackground,
    SafeAreaView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

export default function WelcomeScreen() {
  const router = useRouter(); //

  const handleContinue = () => {
    // Cette commande déplace l'utilisateur vers le fichier login.tsx dans ton dossier app/
    router.push('/login'); //
    console.log("Navigation vers la page Login");
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <ImageBackground 
        source={require('../assets/yura.photo/8.jpg')} 
        style={styles.backgroundImage}
        blurRadius={5} 
      >
        <View style={styles.overlay}>
          <SafeAreaView style={styles.content}>
            
            {/* Texte de description en haut */}
            <View style={styles.textContainer}>
              <Text style={styles.descriptionText}>
                Votre configuration est complète et l’application est prête à être utilisée.
                Vous pouvez commencer en toute sécurité
              </Text>
            </View>

            {/* Titre central "Bienvenue" */}
            <Text style={styles.welcomeTitle}>Bienvenue</Text>

            {/* Bouton Continuer : Appel de la fonction handleContinue au clic */}
            <TouchableOpacity 
              style={styles.button} 
              onPress={handleContinue} //
              activeOpacity={0.8}
            >
              <Text style={styles.buttonText}>Continuer</Text>
            </TouchableOpacity>

          </SafeAreaView>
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
    backgroundColor: 'rgba(0, 0, 0, 0.3)', 
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    width: '90%',
    justifyContent: 'space-between', 
    alignItems: 'center',
    paddingVertical: 60,
  },
  textContainer: {
    alignItems: 'center',
    marginTop: 40,
  },
  descriptionText: {
    color: 'white',
    fontSize: 22, // Légèrement réduit pour une meilleure lisibilité
    textAlign: 'center',
    fontFamily: 'serif',
    lineHeight: 30,
    marginBottom: 6,
  },
  welcomeTitle: {
    color: 'white',
    fontSize: 60, 
    fontWeight: 'bold',
    fontFamily: 'serif',
    textAlign: 'center',
  },
  button: {
    backgroundColor: 'white',
    paddingVertical: 15,
    paddingHorizontal: 60,
    borderRadius: 35,
    elevation: 5, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  buttonText: {
    color: 'black',
    fontSize: 24,
    fontWeight: '500',
    fontFamily: 'serif',
  },
});