import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useRef, useState } from "react";
import {
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function VerificationScreen() {
  const router = useRouter();

  const [code, setCode] = useState(["", "", "", ""]);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState(""); // État pour l'alerte sous les carreaux

  const inputRefs = [
    useRef<TextInput>(null),
    useRef<TextInput>(null),
    useRef<TextInput>(null),
    useRef<TextInput>(null),
  ];

  const handleInput = (text: string, index: number) => {
    setErrorMessage(""); // Efface l'erreur dès que l'utilisateur tape
    const newCode = [...code];
    newCode[index] = text;
    setCode(newCode);

    if (text !== "" && index < 3) {
      inputRefs[index + 1].current?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === "Backspace" && code[index] === "" && index > 0) {
      inputRefs[index - 1].current?.focus();
    }
  };

  const handleVerify = () => {
    const finalCode = code.join("");
    if (finalCode.length < 4) {
      setErrorMessage("Veuillez entrer le code complet."); // Affiche l'alerte sous les carreaux
    } else {
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        router.push("/login"); 
      }, 2500);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <StatusBar barStyle="light-content" backgroundColor="#000040" />

      <Modal transparent={true} visible={showSuccess} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.gifCard}>
            <Image 
              source={require('../assets/1.gif')} 
              style={styles.successGif} 
            />
            <Text style={styles.successTitle}>Vérification réussie !</Text>
          </View>
        </View>
      </Modal>

      <ScrollView contentContainerStyle={styles.scrollContent} bounces={false}>
        <View style={styles.imageContainer}>
          <Image
            source={require("../assets/yura.photo/3.jpg")}
            style={styles.headerImage}
            resizeMode="cover" 
            blurRadius={3} 
          />
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <MaterialIcons name="arrow-back" size={30} color="white" />
          </TouchableOpacity>
        </View>

        <View style={styles.contentContainer}>
          <Text style={styles.title}>vérification code</Text>
          <View style={styles.underline} /> 

          <Text style={styles.subtitle}>
            Entrez le code à 4 chiffres envoyé sur votre téléphone
          </Text>

          {/* Section des carreaux */}
          <View style={styles.otpContainer}>
            {code.map((digit, index) => (
              <TextInput
                key={index}
                ref={inputRefs[index]}
                style={[
                  styles.otpInput,
                  errorMessage ? styles.otpInputError : null // Bordure rouge si erreur
                ]}
                keyboardType="number-pad"
                maxLength={1}
                value={digit}
                onChangeText={(text) => handleInput(text, index)}
                onKeyPress={(e) => handleKeyPress(e, index)}
                selectionColor="white"
              />
            ))}
          </View>

          {/* --- ALERTE AFFICHÉE ICI SOUS LES CARREAUX --- */}
          <View style={styles.errorWrapper}>
            {errorMessage !== "" && (
              <Text style={styles.errorText}>{errorMessage}</Text>
            )}
          </View>

          <TouchableOpacity style={styles.verifyButton} onPress={handleVerify}>
            <Text style={styles.verifyButtonText}>VÉRIFIER</Text>
          </TouchableOpacity>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Vous n'avez pas reçu le SMS ? </Text>
            <TouchableOpacity onPress={() => console.log("Code renvoyé")}>
              <Text style={styles.resendLink}>Renvoyer le code</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000040" },
  scrollContent: { flexGrow: 1 },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  gifCard: {
    backgroundColor: 'white',
    padding: 40,
    borderRadius: 30,
    alignItems: 'center',
    width: '85%',
  },
  successGif: { width: 140, height: 140 },
  successTitle: {
    marginTop: 20,
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000040',
    textAlign: 'center',
  },
  imageContainer: {
    width: "100%",
    height: 220,
    borderBottomLeftRadius: 60,
    borderBottomRightRadius: 60,
    overflow: "hidden",
  },
  headerImage: { width: "100%", height: "100%" },
  backButton: { position: "absolute", top: 50, left: 20 },
  contentContainer: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 25,
    paddingTop: 30,
  },
  title: {
    fontSize: 32,
    color: "white",
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
    textAlign: "center",
    textTransform: 'lowercase',
  },
  underline: { 
    width: 100, 
    height: 2, 
    backgroundColor: 'white', 
    marginTop: 5,
    marginBottom: 10
  },
  subtitle: {
    fontSize: 15,
    color: "white",
    textAlign: "center",
    marginTop: 15,
    lineHeight: 22,
    opacity: 0.85,
  },
  otpContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginTop: 40,
  },
  otpInput: {
    backgroundColor: "rgba(255, 255, 255, 0.25)",
    width: 65,
    height: 80,
    borderRadius: 15,
    fontSize: 32,
    color: "white",
    textAlign: "center",
    fontWeight: "bold",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  otpInputError: {
    borderColor: "#FF3B3B", // Bordure rouge en cas d'erreur
    borderWidth: 2,
  },
  errorWrapper: {
    height: 25, // Réserve l'espace pour éviter que le bouton ne saute
    marginTop: 10,
    justifyContent: 'center',
  },
  errorText: {
    color: "#FF3B3B",
    fontSize: 14,
    fontWeight: "bold",
    textAlign: "center",
  },
  verifyButton: {
    backgroundColor: "white",
    width: '80%',
    height: 55,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20, // Réduit car l'espace d'erreur est déjà présent
    elevation: 4,
  },
  verifyButtonText: {
    color: "#000040",
    fontSize: 20,
    fontWeight: "bold",
  },
  footer: {
    flexDirection: "row",
    marginTop: 35,
    paddingBottom: 20,
  },
  footerText: { color: "white", fontSize: 13 },
  resendLink: {
    color: "#FF3B3B",
    fontSize: 13,
    textDecorationLine: "underline",
    fontWeight: "bold",
  },
});