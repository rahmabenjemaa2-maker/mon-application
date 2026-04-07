import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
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
  View
} from 'react-native';

export default function RegisterScreen() {
  const router = useRouter(); 

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passError, setPassError] = useState('');
  const [globalError, setGlobalError] = useState(false);
  const [passFormatError, setPassFormatError] = useState('');

  const handleVerify = () => {
    // Réinitialisation des erreurs avant vérification
    setPassError('');
    setPassFormatError('');
    setGlobalError(false);

    if (!password || !confirmPassword) {
      setGlobalError(true);
      return;
    }

    const passRegex = /^[a-zA-Z0-9]{8,}$/;
    if (!passRegex.test(password)) {
      setPassFormatError("8 caractères minimum (lettres et chiffres uniquement)");
      return;
    }

    if (password !== confirmPassword) {
      setPassError("Les mots de passe ne correspondent pas.");
      return;
    }

    // Si tout est ok, redirection
    router.push('/verf'); 
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="light-content" backgroundColor="#000040" />

        <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
          
          {/* Header Image */}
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

          {/* Titre */}
          <View style={styles.titleWrapper}>
            <Text style={styles.title}>Créez un nouveau</Text>
            <Text style={styles.title}>mot de passe</Text>
            <View style={styles.underline} />
          </View>

          <View style={styles.form}>
            {globalError && (
              <Text style={styles.globalErrorText}>* Remplissez tous les champs</Text>
            )}

            {/* NOUVEAU MOT DE PASSE */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Nouveau mot de passe :</Text>
              <TextInput 
                style={[
                  styles.inputStyle, 
                  passFormatError ? styles.inputErrorBorder : null // Applique le rouge si erreur
                ]} 
                value={password} 
                onChangeText={(text) => {
                  setPassword(text);
                  setPassFormatError(''); // Efface l'erreur quand on tape
                }} 
                secureTextEntry  
                placeholder="********"
                placeholderTextColor="#A0A0A0"
              />
              {passFormatError !== '' && <Text style={styles.fieldErrorText}>{passFormatError}</Text>}
            </View>

            {/* CONFIRMATION */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Confirmer mot de passe :</Text>
              <TextInput 
                style={[
                  styles.inputStyle, 
                  passError ? styles.inputErrorBorder : null // Applique le rouge si erreur
                ]} 
                value={confirmPassword} 
                onChangeText={(text) => {
                  setConfirmPassword(text);
                  setPassError(''); // Efface l'erreur quand on tape
                }} 
                secureTextEntry 
                placeholder="********"
                placeholderTextColor="#A0A0A0"
              />
              {passError !== '' && <Text style={styles.fieldErrorText}>{passError}</Text>}
            </View>

            {/* BOUTON VÉRIFIER */}
            <TouchableOpacity style={styles.Button} onPress={handleVerify}>
              <Text style={styles.buttonText}>Vérifier</Text>
            </TouchableOpacity>

          </View>
        </ScrollView>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000040' },
  safeArea: { flex: 1 },
  imageContainer: {
    width: "100%",
    height: 220,
    borderBottomLeftRadius: 60,
    borderBottomRightRadius: 60,
    overflow: "hidden",
  },
  headerImage: {
    width: "100%",
    height: "100%",
  },
  backButton: { 
    position: 'absolute', 
    top: 40, 
    left: 20 
  },
  titleWrapper: { 
    alignItems: 'center', 
    marginVertical: 30 
  },
  title: { 
    fontSize: 28, 
    color: 'white', 
    fontFamily: 'serif', 
    textAlign: 'center' 
  },
  underline: { 
    width: 100, 
    height: 2, 
    backgroundColor: 'white', 
    marginTop: 10 
  },
  form: { 
    paddingHorizontal: 30, 
    marginTop: 20 
  },
  inputGroup: { marginBottom: 20 },
  label: { 
    color: 'white', 
    fontSize: 14, 
    marginBottom: 8, 
    fontWeight: 'bold' 
  },
  inputStyle: { 
    backgroundColor: '#D1D1D1', 
    height: 55, 
    borderRadius: 15, 
    paddingHorizontal: 15, 
    color: 'black',
    fontSize: 16,
    // --- CORRECTION ICI ---
    borderWidth: 2,           // On définit une épaisseur par défaut
    borderColor: 'transparent' // Mais invisible au départ
  },
  inputErrorBorder: { 
    borderColor: '#FF3B3B', // Devient rouge lors de l'erreur
  },
  fieldErrorText: { 
    color: '#FF3B3B', 
    fontSize: 12, 
    marginTop: 5,
    fontWeight: 'bold'
  },
  globalErrorText: { 
    color: '#ffa200', 
    fontSize: 14, 
    textAlign: 'center', 
    marginBottom: 15,
    fontWeight: 'bold'
  },
  Button: {
    backgroundColor: 'white',
    height: 55,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 30,
    elevation: 5,
  },
  buttonText: { 
    color: '#000040', 
    fontSize: 20, 
    fontWeight: 'bold', 
    textTransform: 'uppercase' 
  },
});