// 📌 Import des librairies nécessaires
import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

// 📌 Librairie pour empreinte digitale
import * as LocalAuthentication from 'expo-local-authentication';

// 📌 Navigation entre pages
import { useRouter } from 'expo-router';

export default function EmpreinteScreen() {

  const router = useRouter();

  // 📊 état pour savoir si le device supporte la biométrie
  const [isSupported, setIsSupported] = useState(false);

  // 📊 état loading
  const [loading, setLoading] = useState(true);

  // 📌 Exécuté automatiquement au démarrage
  useEffect(() => {
    checkDeviceCompatibility();
  }, []);

  // 🔍 Vérifier si téléphone supporte empreinte
  const checkDeviceCompatibility = async () => {

    // 📱 Vérifier hardware biométrique
    const hasHardware = await LocalAuthentication.hasHardwareAsync();

    // 📱 Vérifier si empreinte déjà enregistrée dans téléphone
    const isEnrolled = await LocalAuthentication.isEnrolledAsync();

    if (!hasHardware) {
      Alert.alert("Erreur", "Ce téléphone ne supporte pas l'empreinte ❌");
      setLoading(false);
      return;
    }

    if (!isEnrolled) {
      Alert.alert(
        "Attention",
        "Veuillez ajouter une empreinte dans les paramètres du téléphone ⚠️"
      );
      setLoading(false);
      return;
    }

    // ✅ Device prêt
    setIsSupported(true);
    setLoading(false);
  };

  // 🔐 Fonction de vérification empreinte
  const handleFingerprintAuth = async () => {

    try {

      // 📲 Ouvrir popup biométrique
      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: "Vérification par empreinte",
        fallbackLabel: "Utiliser code PIN",
        disableDeviceFallback: false
      });

      // ✅ Si succès
      if (result.success) {

        Alert.alert("Succès", "Empreinte validée ✔");

        // 🔥 ici tu peux envoyer data au backend
        // مثال:
        // await fetch("http://api/pointage", { method: "POST" })

        // 🚀 Navigation vers home
        router.replace("/home");

      } else {
        Alert.alert("Erreur", "Échec de vérification ❌");
      }

    } catch (error) {
      console.log(error);
      Alert.alert("Erreur", "Problème technique");
    }
  };

  // ⏳ écran loading
  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#00FFAA" />
        <Text style={{ color: "white", marginTop: 10 }}>
          Vérification du device...
        </Text>
      </View>
    );
  }

  // 🎨 UI principale
  return (
    <View style={styles.container}>

      <Text style={styles.title}>Vérification Empreinte</Text>

      <Text style={styles.subtitle}>
        Placez votre doigt sur le capteur
      </Text>

      {/* 🔘 Bouton scan */}
      <TouchableOpacity
        style={[
          styles.button,
          { backgroundColor: isSupported ? "#00FFAA" : "gray" }
        ]}
        onPress={handleFingerprintAuth}
        disabled={!isSupported}
      >
        <Text style={styles.buttonText}>
          Scanner Empreinte
        </Text>
      </TouchableOpacity>

    </View>
  );
}

// 🎨 Styles
const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#000040",
    justifyContent: "center",
    alignItems: "center",
    padding: 20
  },

  title: {
    fontSize: 28,
    color: "white",
    marginBottom: 20,
    fontWeight: "bold"
  },

  subtitle: {
    color: "#ccc",
    marginBottom: 40,
    textAlign: "center"
  },

  button: {
    padding: 20,
    borderRadius: 20,
    width: "80%",
    alignItems: "center"
  },

  buttonText: {
    fontWeight: "bold",
    fontSize: 16
  }

});