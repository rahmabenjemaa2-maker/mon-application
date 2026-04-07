import { useRouter } from 'expo-router';
import React from 'react';
import {
  ImageBackground,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
// Importation des icônes pour QR, Empreinte et Visage 
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

export default function MethodePointage() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <ImageBackground 
        source={require('../assets/yura.photo/7.jpg')} 
        style={styles.backgroundImage}
        blurRadius={6}
      >
        <SafeAreaView style={styles.overlay}>
          
          {/* Titre en haut sans ligne */}
          <View style={styles.headerContainer}>
            <Text style={styles.headerTitle}>Choisissez votre méthode de pointage</Text>
          </View>

          {/* Utilisation de ScrollView au cas où l'écran est petit pour les 3 boutons */}
          <ScrollView 
            contentContainerStyle={styles.menuContainer}
            showsVerticalScrollIndicator={false}
          >
            
            {/* 1. BOUTON SCANNER CODE QR */}
            <TouchableOpacity 
              style={styles.card}
              onPress={() => router.push('/qr')}
            >
              <MaterialCommunityIcons name="qrcode-scan" size={60} color="white" />
              <Text style={styles.cardTitle}>Code QR</Text>
              <Text style={styles.cardSubtitle}>Scanner le code de{"\n"}l'entreprise</Text>
            </TouchableOpacity>

            {/* 2. BOUTON EMPREINTE DIGITALE */}
            <TouchableOpacity 
              style={styles.card}
              onPress={() => router.push('/empriente')}
            >
              <Ionicons name="finger-print" size={60} color="white" />
              <Text style={styles.cardTitle}>Empreinte</Text>
              <Text style={styles.cardSubtitle}>Utiliser votre{"\n"}empriente</Text>
            </TouchableOpacity>

            {/* 3. BOUTON RECONNAISSANCE FACIALE */}
            <TouchableOpacity 
              style={styles.card}
              onPress={() => router.push('/face')}
            >
              <MaterialCommunityIcons name="face-recognition" size={60} color="white" />
              <Text style={styles.cardTitle}>Visage</Text>
              <Text style={styles.cardSubtitle}>Reconnaissance{"\n"}faciale</Text>
            </TouchableOpacity>

          </ScrollView>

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
    paddingTop: 20, 
  },
  headerContainer: {
    marginTop: 40,
    width: '85%',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 26,
    color: 'white',
    fontFamily: 'serif',
    textAlign: 'center',
    fontWeight: '500',
    lineHeight: 35,
  },
  menuContainer: {
    paddingTop: 30,
    paddingBottom: 40,
    alignItems: 'center',
    width: '100%',
    // Gap pour l'espacement entre les 3 boutons
  },
  card: {
    backgroundColor: 'rgba(28, 28, 90, 0.85)', 
    width: 200,
    height: 180, // Taille légèrement réduite pour faire tenir les 3 boutons proprement
    borderRadius: 45,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
    marginBottom: 20, // Espace entre les boutons
    // Ombre
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 10,
  },
  cardTitle: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    fontFamily: 'serif',
    marginTop: 8,
  },
  cardSubtitle: {
    color: 'white',
    fontSize: 12,
    textAlign: 'center',
    fontFamily: 'serif',
    marginTop: 4,
    opacity: 0.9,
  },
});