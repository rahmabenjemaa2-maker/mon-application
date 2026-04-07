import { MaterialIcons } from '@expo/vector-icons';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
    Animated,
    Easing,
    SafeAreaView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

export default function FaceVerification() {
  const router = useRouter();
  const [permission, requestPermission] = useCameraPermissions();
  
  // 1. DÉCLARATION DES HOOKS (Toujours au début)
  const progressAnim = useRef(new Animated.Value(0)).current;
  const [displayProgress, setDisplayProgress] = useState(0);

  // Écouteur pour mettre à jour le texte du pourcentage
  useEffect(() => {
    const listener = progressAnim.addListener(({ value }) => {
      setDisplayProgress(Math.floor(value));
    });
    return () => progressAnim.removeListener(listener);
  }, []);

  // Lancer l'animation si la permission est accordée
  useEffect(() => {
    if (permission?.granted) {
      Animated.timing(progressAnim, {
        toValue: 100,
        duration: 5000, // 5 secondes pour le traitement
        easing: Easing.linear,
        useNativeDriver: false,
      }).start(({ finished }) => {
        if (finished) {
          // Redirection ou action finale ici
          // router.push('/votre-page-suivante');
        }
      });
    }
  }, [permission?.granted]);

  // 2. GESTION DES CAS PARTICULIERS (Après les hooks)
  if (!permission) return <View style={styles.container} />;

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <View style={styles.permissionBox}>
          <Text style={styles.permissionText}>
            L'accès à la caméra est nécessaire pour la vérification faciale.
          </Text>
          <TouchableOpacity onPress={requestPermission} style={styles.permissionButton}>
            <Text style={styles.permissionButtonText}>AUTORISER LA CAMÉRA</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // 3. RENDU PRINCIPAL
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000040" />

      {/* Flèche retour */}
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <MaterialIcons name="arrow-back" size={30} color="white" />
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={styles.title}>Vérification faciale</Text>

        {/* Cercle Caméra */}
        <View style={styles.cameraContainer}>
          <CameraView 
            style={styles.camera} 
            facing="front" 
          />
        </View>

        {/* Footer avec Barre */}
        <View style={styles.footer}>
          <View style={styles.progressBarBackground}>
            <Animated.View 
              style={[
                styles.progressBarFill, 
                { 
                  width: progressAnim.interpolate({
                    inputRange: [0, 100],
                    outputRange: ['0%', '100%']
                  }) 
                }
              ]} 
            />
          </View>
          
          <Text style={styles.progressText}>{displayProgress} %</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000040',
  },
  backButton: {
    padding: 20,
    zIndex: 10,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-around', // Meilleure répartition
    paddingVertical: 20,
  },
  title: {
    fontSize: 32,
    color: 'white',
    fontFamily: 'serif',
    textAlign: 'center',
  },
  cameraContainer: {
    width: '80%',
    aspectRatio: 0.75, 
    borderRadius: 150, 
    overflow: 'hidden',
    backgroundColor: '#000',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  camera: {
    flex: 1,
  },
  footer: {
    width: '85%',
    alignItems: 'center',
  },
  progressBarBackground: {
    width: '100%',
    height: 12,
    backgroundColor: 'white',
    borderRadius: 6,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#00FF00',
  },
  progressText: {
    color: '#00FF00',
    fontSize: 30,
    fontWeight: 'bold',
    marginTop: 15,
  },
  // Styles pour la permission
  permissionBox: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  permissionText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 18,
    marginBottom: 30,
  },
  permissionButton: {
    backgroundColor: 'white',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 30,
  },
  permissionButtonText: {
    color: '#000040',
    fontWeight: 'bold',
  }
});