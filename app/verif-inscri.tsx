import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useRef, useState } from "react";
import {
    Image,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function VerificationScreen() {
  const router = useRouter();

  // --- ÉTATS POUR LE CODE À 4 CHIFFRES ---
  const [code, setCode] = useState(["", "", "", ""]);
  
  // Références pour passer automatiquement au TextInput suivant
  const inputRefs = [
    useRef<TextInput>(null),
    useRef<TextInput>(null),
    useRef<TextInput>(null),
    useRef<TextInput>(null),
  ];

  // --- LOGIQUE DE SAISIE ---
  const handleInput = (text: string, index: number) => {
    const newCode = [...code];
    newCode[index] = text;
    setCode(newCode);

    // Si on a tapé un chiffre, on passe au champ suivant
    if (text !== "" && index < 3) {
      inputRefs[index + 1].current?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    // Si on appuie sur "Retour" (backspace) et que le champ est vide, on revient en arrière
    if (e.nativeEvent.key === "Backspace" && code[index] === "" && index > 0) {
      inputRefs[index - 1].current?.focus();
    }
  };

  const handleVerify = () => {
    const finalCode = code.join("");
    if (finalCode.length < 4) {
      alert("Veuillez entrer le code complet.");
    } else {
      console.log("Code vérifié :", finalCode);
      // router.push("/success"); // Naviguer vers la suite
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent} bounces={false}>
        
        {/* --- IMAGE D'EN-TÊTE --- */}
        <View style={styles.imageContainer}>
          <Image
            source={require("../assets/yura.photo/3.jpg")} // Remplacez par votre chemin
            style={styles.headerImage}
          />
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <MaterialIcons name="arrow-back" size={30} color="white" />
          </TouchableOpacity>
        </View>

        {/* --- TEXTES DE L'INTERFACE --- */}
        <View style={styles.contentContainer}>
          <Text style={styles.title}>vérification code</Text>
          <Text style={styles.subtitle}>
            Entrez le code à 4 chiffres envoyé sur votre téléphone
          </Text>

          {/* --- CHAMPS DE SAISIE DU CODE --- */}
          <View style={styles.otpContainer}>
            {code.map((digit, index) => (
              <TextInput
                key={index}
                ref={inputRefs[index]}
                style={styles.otpInput}
                keyboardType="numeric"
                maxLength={1}
                value={digit}
                onChangeText={(text) => handleInput(text, index)}
                onKeyPress={(e) => handleKeyPress(e, index)}
                placeholder="-"
                placeholderTextColor="#FFFFFF"
              />
            ))}
          </View>

          {/* --- BOUTON VÉRIFIER --- */}
          <TouchableOpacity style={styles.verifyButton} onPress={handleVerify}>
            <Text style={styles.verifyButtonText}>vérifier</Text>
          </TouchableOpacity>

          {/* --- LIEN RENVOYER --- */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>Vous n'avez pas reçu le SMS ? </Text>
            <TouchableOpacity>
              <Text style={styles.resendLink}>Renvoyer le code</Text>
            </TouchableOpacity>
          </View>
        </View>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// --- STYLES ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B0B5E", // Bleu nuit comme sur l'image
  },
  scrollContent: {
    flexGrow: 1,
  },
  imageContainer: {
    width: "100%",
    height: 250,
    borderBottomLeftRadius: 50,
    borderBottomRightRadius: 50,
    overflow: "hidden",
  },
  headerImage: {
    width: "100%",
    height: "100%",
  },
  backButton: {
    position: "absolute",
    top: 40,
    left: 20,
  },
  contentContainer: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 20,
    marginTop: 40,
  },
  title: {
    fontSize: 35,
    color: "white",
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "white",
    textAlign: "center",
    marginTop: 15,
    lineHeight: 22,
    opacity: 0.9,
  },
  otpContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginTop: 50,
    paddingHorizontal: 10,
  },
  otpInput: {
    backgroundColor: "rgba(255, 255, 255, 0.3)", // Gris clair transparent
    width: 70,
    height: 90,
    borderRadius: 20,
    fontSize: 32,
    color: "white",
    textAlign: "center",
    fontWeight: "bold",
  },
  verifyButton: {
    backgroundColor: "white",
    width: 220,
    height: 55,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 60,
  },
  verifyButtonText: {
    color: "black",
    fontSize: 22,
    fontWeight: "bold",
  },
  footer: {
    flexDirection: "row",
    marginTop: 40,
    marginBottom: 30,
  },
  footerText: {
    color: "white",
    fontSize: 14,
  },
  resendLink: {
    color: "red",
    fontSize: 14,
    textDecorationLine: "underline",
    fontWeight: "bold",
  },
});