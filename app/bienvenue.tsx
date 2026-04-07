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
// 1. Importation du router
import { useRouter } from 'expo-router';

export default function WelcomeScreen() {
  // 2. Initialisation du router
  const router = useRouter();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <SafeAreaView style={styles.menuContainer}>
        <TouchableOpacity style={styles.menuButton}>
          <View style={styles.menuLine} />
          <View style={styles.menuLine} />
          <View style={styles.menuLine} />
        </TouchableOpacity>
      </SafeAreaView>

      <View style={styles.cardWrapper}>
        <ImageBackground 
          source={require("../assets/yura.photo/4.jpg")} 
          style={styles.background}
          imageStyle={{ borderRadius: 40 }}
          blurRadius={3}
        >
          <View style={styles.overlay}>
            
            <View style={styles.headerContainer}>
                 <Text style={styles.title}>Bienvenue</Text>
                 <Text style={styles.subtitle}>Dans votre usine</Text>
            </View>

            <View style={styles.buttonContainer}>
              {/* 3. Ajout de router.push vers la page login */}
              <TouchableOpacity 
                style={[styles.button, styles.cnct]}
                onPress={() => router.push('/login')} 
              >
                <Text style={styles.cncttext}>se connecter</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.buttonContainer}>
              {/* 4. Ajout de router.push vers la page inscription */}
              <TouchableOpacity 
                style={[styles.button, styles.registerButton]}
                onPress={() => router.push('/inscription')}
              >
                <Text style={styles.registerText}>s’inscrire</Text>
              </TouchableOpacity>
            </View>

          </View>
        </ImageBackground>
      </View>
    </View>
  );
}

// ... Tes styles restent identiques
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000040',
  },
  menuContainer: {
    paddingLeft: 25,
    paddingTop: 20,
  },
  menuButton: {
    width: 35,
    height: 25,
    justifyContent: 'space-between',
  },
  menuLine: {
    height: 4,
    width: '100%',
    backgroundColor: '#FFF',
    borderRadius: 2,
  },
  cardWrapper: {
    flex: 1,
    marginHorizontal: 30,
    marginTop: 30,
    marginBottom: 60,
    borderRadius: 60,
    overflow: 'hidden',
  },
  background: {
    flex: 1,
    justifyContent: 'center',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingVertical: 80,
  },
  headerContainer: {
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 50,
    fontWeight: 'bold',
    color: '#000',
    fontFamily: 'serif',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    color: '#333',
    textAlign: 'center',
    lineHeight: 24,
    fontWeight: '400',
    paddingHorizontal: 10,
    fontFamily: 'serif',
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
    gap: 20,
  },
  button: {
    width: '85%',
    height: 65,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  cnct: {
    backgroundColor: '#FFFFFF',
  },
  registerButton: {
    backgroundColor: '#000040',
  },
  cncttext: {
    color: '#000040',
    fontSize: 22,
    fontWeight: '500',
  },
  registerText: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '500',
  },
});