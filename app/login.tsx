import { MaterialIcons } from '@expo/vector-icons'; // Import de l'icône
import { Link, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function LoginScreen() {
  const router = useRouter();

  // --- ÉTATS ---
  const [employerID, setEmployerId] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // --- FONCTION DE CONNEXION ---
  const login = async () => {
    setErrorMessage("");

    if (!employerID.trim() || !password.trim()) {
      setErrorMessage("* Veuillez remplir tous les champs");
      return;
    }

    try {
      setLoading(true);
      const response = await fetch("http://192.168.1.16:8082/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          employerId: employerID.trim(),
          password: password.trim(),
        }),
      });

      const data = await response.text();

      if (data === "SUCCESS") {
        router.replace("/choix");
      } else {
        setErrorMessage("Identifiant ou mot de passe incorrect");
      }
    } catch (error) {
      setErrorMessage("Erreur de connexion au serveur");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="light-content" backgroundColor="#000040" />

        <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
          
          {/* Header Image avec Flèche de Retour */}
          <View style={styles.imageContainer}>
            <Image
              source={require("../assets/yura.photo/3.jpg")}
              style={styles.headerImage}
              resizeMode="cover"
              blurRadius={3}
            />
            {/* Bouton retour vers Bienvenue */}
            <TouchableOpacity 
              style={styles.backButton} 
              onPress={() => router.back()}
            >
              <MaterialIcons name="arrow-back" size={30} color="white" />
            </TouchableOpacity>
          </View>

          {/* Titre avec Underline */}
          <View style={styles.titleWrapper}>
            <Text style={styles.title}>Se connecter</Text>
            <View style={styles.underline} />
          </View>

          <View style={styles.form}>
            
            {/* Affichage de l'erreur globale */}
            {errorMessage !== "" && (
              <Text style={styles.globalErrorText}>{errorMessage}</Text>
            )}

            {/* CHAMP ID */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>ID :</Text>
              <TextInput
                style={[styles.inputStyle, errorMessage && !employerID ? styles.inputErrorBorder : null]}
                placeholder="Entrer votre ID"
                placeholderTextColor="#A0A0A0"
                value={employerID}
                onChangeText={(txt) => { setEmployerId(txt); setErrorMessage(""); }}
                autoCapitalize="none"
              />
            </View>

            {/* CHAMP MOT DE PASSE */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>MOT DE PASSE :</Text>
              <TextInput
                style={[styles.inputStyle, errorMessage && !password ? styles.inputErrorBorder : null]}
                placeholder="********"
                placeholderTextColor="#A0A0A0"
                secureTextEntry
                value={password}
                onChangeText={(txt) => { setPassword(txt); setErrorMessage(""); }}
              />
            </View>

            {/* Lien Mot de passe oublié */}
            <Link href="/obl" asChild>
              <TouchableOpacity style={styles.forgotButton}>
                <Text style={styles.forgotText}>Mot de passe oublié ?</Text>
              </TouchableOpacity>
            </Link>

            {/* BOUTON CONNEXION */}
            <TouchableOpacity 
              style={styles.mainButton} 
              onPress={login} 
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#000040" />
              ) : (
                <Text style={styles.buttonText}>CONNEXION</Text>
              )}
            </TouchableOpacity>

          </View>
        </ScrollView>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000040" },
  safeArea: { flex: 1 },
  
  imageContainer: {
    width: "100%",
    height: 200,
    borderBottomLeftRadius: 60,
    borderBottomRightRadius: 60,
    overflow: "hidden",
    position: 'relative', // Pour permettre le positionnement absolute de la flèche
  },
  headerImage: {
    width: "100%",
    height: "100%",
  },

  // --- STYLE DE LA FLÈCHE ---
  backButton: {
    position: 'absolute',
    top: 50, // Ajustez selon la zone sécurisée de l'écran
    left: 20,
    zIndex: 10,
  },

  titleWrapper: {
    alignItems: "center",
    marginVertical: 25,
  },
  title: {
    fontSize: 30,
    color: "white",
    fontFamily: "serif",
    textAlign: "center",
  },
  underline: {
    width: 80,
    height: 2,
    backgroundColor: "white",
    marginTop: 8,
  },

  form: {
    paddingHorizontal: 30,
    marginTop: 10,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    color: "white",
    fontSize: 14,
    marginBottom: 8,
    fontWeight: "bold",
    textTransform: 'uppercase',
  },
  inputStyle: {
    backgroundColor: "#D1D1D1",
    height: 55,
    borderRadius: 20,
    paddingHorizontal: 20,
    color: "black",
    fontSize: 16,
  },
  inputErrorBorder: {
    borderWidth: 2,
    borderColor: "#FF3B3B",
  },

  globalErrorText: {
    color: "#FF3B3B",
    fontSize: 14,
    textAlign: "center",
    marginBottom: 15,
    fontWeight: 'bold'
  },

  forgotButton: {
    alignSelf: 'flex-end',
    marginBottom: 30,
  },
  forgotText: {
    color: "#FF3B3B",
    fontSize: 13,
    textDecorationLine: "underline",
    fontWeight: "600",
  },

  mainButton: {
    backgroundColor: "white",
    height: 55,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  buttonText: {
    color: "#000040",
    fontSize: 18,
    fontWeight: "bold",
    letterSpacing: 1.2,
  },
});