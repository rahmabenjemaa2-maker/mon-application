import { useRouter } from 'expo-router';
import React from 'react';
import {
  ImageBackground,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
// Utilisation de FontAwesome5 pour les icônes de Pointage et Accueil
import { FontAwesome5 } from '@expo/vector-icons';

export default function SelectionScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Fond d'écran avec l'image 8.jpg et effet de flou */}
      <ImageBackground 
        source={require('../assets/yura.photo/7.jpg')} 
        style={styles.backgroundImage}
        blurRadius={2.5}
      >
        <SafeAreaView style={styles.overlay}>
          
          {/* PHRASE EN HAUT (La ligne a été supprimée) */}
          <View style={styles.headerContainer}>
            <Text style={styles.headerTitle}>Que souhaitez-vous faire ?</Text>
          </View>

          {/* BOUTONS REMONTÉS VERS LE HAUT */}
          <View style={styles.menuContainer}>
            
            {/* BOUTON POINTAGE */}
            <TouchableOpacity 
              style={styles.card}
              onPress={() => router.push('/methode')}
            >
              <FontAwesome5 name="stopwatch" size={70} color="white" />
              <Text style={styles.cardTitle}>Pointage</Text>
              <Text style={styles.cardSubtitle}>Marquez vos heures{"\n"}de travail</Text>
            </TouchableOpacity>

            {/* BOUTON ACCUEIL */}
            <TouchableOpacity 
              style={styles.card}
              onPress={() => router.push('/home')}
            >
              <FontAwesome5 name="home" size={70} color="white" />
              <Text style={styles.cardTitle}>Acceuil</Text>
              <Text style={styles.cardSubtitle}>Votre éspace personnel</Text>
            </TouchableOpacity>

          </View>

        </SafeAreaView>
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
    alignItems: 'center',
    // On réduit le padding pour tout remonter
    paddingTop: 20, 
  },
  headerContainer: {
    marginTop: 70, // Distance par rapport au haut de l'écran
    width: '90%',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 35,
    color: 'white',
    fontFamily: 'serif',
    textAlign: 'center',
    fontWeight: '400',
  },
  menuContainer: {
    flex: 1,
    // 'flex-start' permet de coller les éléments vers le haut après le titre
    justifyContent: 'flex-start', 
    marginTop: 50, // Espace entre le titre et le premier bouton
    gap: 30, // Espace entre les deux boutons
    width: '100%',
    alignItems: 'center',
  },
  card: {
    backgroundColor: 'rgba(28, 28, 90, 0.85)', // Bleu nuit intense
    width: 210,
    height: 210,
    borderRadius: 50, // Bords arrondis
    justifyContent: 'center',
    alignItems: 'center',
    padding: 15,
    // Ombre pour le relief
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 10,
  },
  cardTitle: {
    color: 'white',
    fontSize: 32,
    fontWeight: 'bold',
    fontFamily: 'serif',
    marginTop: 8,
  },
  cardSubtitle: {
    color: 'white',
    fontSize: 14,
    textAlign: 'center',
    fontFamily: 'serif',
    marginTop: 4,
    opacity: 0.9,
  },
});