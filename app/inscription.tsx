import React, { useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
// Importations pour la navigation et les icônes
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function RegisterScreen() {
  const router = useRouter(); // Initialisation du router pour changer de page

  // --- ÉTATS POUR LES DONNÉES DU FORMULAIRE ---
  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [email, setEmail] = useState('');
  const [id, setId] = useState('');
  const [cin, setCin] = useState(''); 
  const [num, setNum] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // --- ÉTATS POUR L'ANIMATION ET LES ERREURS ---
  const [showCheck, setShowCheck] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [passError, setPassError] = useState('');
  const [globalError, setGlobalError] = useState(false);

  // condition pour pass et num
  const [numError, setNumError] = useState('');
  const [passFormatError, setPassFormatError] = useState('');


  // --- VALIDATION D'EMAIL ---
  const validateEmail = (emailStr: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(emailStr);
  };

  // --- FONCTION DE VÉRIFICATION AU CLIC ---
  const handleVerify = async () => {
  // Réinitialisation de toutes les erreurs
  setEmailError('');
  setPassError('');
  setNumError('');
  setPassFormatError('');
  setGlobalError(false);

  // 1. Vérification des champs vides
  if (!nom || !prenom || !email || !id || !num || !password || !confirmPassword) {
    setGlobalError(true);
    return;
  }

  // 2. Validation Email
  if (!validateEmail(email)) {
    setEmailError("Le format de l'email est invalide");
    return;
  }

  // 3. CONDITION NUMÉRO : Exactement 8 chiffres
  const numRegex = /^[0-9]{8}$/;
  if (!numRegex.test(num)) {
    setNumError("Vérifiez votre num (doit avoir 8 chiffres)");
    return;
  }

  // 4. CONDITION MOT DE PASSE : Min 8 caractères, Lettres et Chiffres UNIQUEMENT (Pas de symboles)
  // ^[a-zA-Z0-9]{8,}$ signifie : seulement lettres/chiffres, minimum 8
  const passRegex = /^[a-zA-Z0-9]{8,}$/;
  if (!passRegex.test(password)) {
    setPassFormatError("Le mot de passe doit avoir au moins 8 caractères (lettres et chiffres uniquement)");
    return;
  }

  // 5. Vérification Mots de passe identiques
  if (password !== confirmPassword) {
    setPassError("Les mots de passe ne correspondent pas.");
    return;
  }
  

  // --- SI TOUT EST VALIDE ---
 try {
    const response = await fetch("http://192.168.1.16:8082/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        employerId: id,
        password: password,
        nom: nom,
        prenom: prenom,
        email: email,
        num: num,
        cin: cin
      }),
    });

    const data = await response.text(); // important

    if (data === "CREATED") {
      setShowCheck(true);
      setTimeout(() => {
        setShowCheck(false);
        router.push('/login');
      }, 2000);
    } else if (data === "EXISTS") {
      alert("Utilisateur déjà existe ❗");
    } else {
      alert("Erreur serveur ❌");
      console.log("Response reçu:", data); // pour debug
    }

  } catch (error) {
    console.error(error);
    alert("Problème connexion serveur ❌");
  }
};

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>

        {/* --- MODAL DE SUCCÈS (GIF) --- */}
        <Modal transparent={true} visible={showCheck} animationType="fade">
          <View style={styles.modalOverlay}>
            <View style={styles.gifBox}>
              <Image 
                source={require('../assets/1.gif')} // Vérifie bien l'extension minuscule
                style={styles.checkGif} 
              />
              <Text style={styles.successText}>Inscription Validée !</Text>
            </View>
          </View>
        </Modal>

        <ScrollView showsVerticalScrollIndicator={false}>
          
          {/* Header Image */}
          <View style={styles.imageContainer}>
            <Image 
              source={require("../assets/yura.photo/3.jpg")}
              style={styles.headerImage} 
            />
            <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
              <MaterialIcons name="arrow-back" size={30} color="white" />
            </TouchableOpacity>
          </View>

          <View style={styles.titleWrapper}>
            <Text style={styles.titleText}>s’inscrire</Text>
            <View style={styles.underline} />
          </View>

          <View style={styles.form}>
            {globalError && (
              <Text style={styles.globalErrorText}>* Remplissez tous les champs obligatoires</Text>
            )}

            {/* NOM & PRENOM */}
            <View style={styles.row}>
              <View style={styles.inputGroupHalf}>
                <Text style={styles.label}>NOM * :</Text>
                <TextInput style={styles.inputStyle} value={nom} onChangeText={setNom} placeholder="Nom" />
              </View>
              <View style={styles.inputGroupHalf}>
                <Text style={styles.label}>PRENOM * :</Text>
                <TextInput style={styles.inputStyle} value={prenom} onChangeText={setPrenom} placeholder="Prénom"/>
              </View>
            </View>

            {/* EMAIL */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Email * :</Text>
              <TextInput 
                style={[styles.inputStyle, emailError ? styles.inputErrorBorder : null]} 
                value={email} 
                onChangeText={setEmail} 
                keyboardType="email-address"
                autoCapitalize="none"
                placeholder="Entrez votre email "
              />
              {emailError !== '' && <Text style={styles.fieldErrorText}>{emailError}</Text>}
            </View>

            {/*id */}
            <View style={styles.inputGroup}>
                <Text style={styles.label}>ID * :</Text>
                <TextInput style={styles.inputStyle} value={id} onChangeText={setId} placeholder="Entrez votre ID"/>
            </View>
            <View style={styles.inputGroup}>
                <Text style={styles.label}>CIN (Optionnel) :</Text>
                <TextInput style={styles.inputStyle} value={cin} onChangeText={setCin} placeholder="********" />
            </View>
            {/*NUM */}
            <View style={styles.inputGroup}>
                <Text style={styles.label}>NUM * :</Text>
                <TextInput 
                style={[styles.inputStyle, numError ? styles.inputErrorBorder : null]} value={num} onChangeText={setNum} keyboardType="phone-pad" maxLength={8} placeholder="********"// Empêche de taper plus de 8 chiffres
/>
    {numError !== '' && <Text style={styles.fieldErrorText}>{numError}</Text>}
    </View>

            {/* MOT DE PASSE */}
            <View style={styles.inputGroup}>
    <Text style={styles.label}>MOT DE PASSE * :</Text>
    <TextInput 
      style={[styles.inputStyle, passFormatError ? styles.inputErrorBorder : null]} 
      value={password} 
      onChangeText={setPassword} 
      placeholder="Entrez votre mot de passe"
      secureTextEntry  />
      {passFormatError !== '' && <Text style={styles.fieldErrorText}>{passFormatError}</Text>}
      </View>

            {/* CONFIRMATION */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>CONFIRMER MOT DE PASSE * :</Text>
              <TextInput 
                style={[styles.inputStyle, passError ? styles.inputErrorBorder : null]} 
                value={confirmPassword} 
                onChangeText={setConfirmPassword} 
                placeholder="Confirmer votre mot de passe"
                secureTextEntry 
              />
              {passError !== '' && <Text style={styles.fieldErrorText}>{passError}</Text>}
            </View>

            <TouchableOpacity style={styles.verifyButton} onPress={handleVerify}>
              <Text style={styles.verifyButtonText}>vérifier</Text>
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
  imageContainer: { width: '100%', height: 160, borderBottomLeftRadius: 50, borderBottomRightRadius: 50, overflow: 'hidden' },
  headerImage: { width: '100%', height: '100%' },
  backButton: { position: 'absolute', top: 20, left: 20 },
  titleWrapper: { alignItems: 'center', marginVertical: 10 },
  titleText: { fontSize: 32, color: 'white', fontFamily: 'serif', fontStyle: 'italic' },
  underline: { width: 160, height: 2, backgroundColor: 'white' },
  form: { paddingHorizontal: 25, paddingBottom: 30 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  inputGroupHalf: { width: '48%' },
  inputGroup: { marginBottom: 12 },
  label: { color: 'white', fontSize: 13, marginBottom: 4, fontWeight: 'bold' },
  inputStyle: { backgroundColor: '#D1D1D1', height: 40, borderRadius: 15, paddingHorizontal: 15, color: 'black' },
  inputErrorBorder: { borderWidth: 1.5, borderColor: '#FF3B3B' },
  globalErrorText: { color: '#FFD700', fontSize: 14, textAlign: 'center', marginBottom: 10 },
  fieldErrorText: { color: '#FF3B3B', fontSize: 12, marginTop: 4, marginLeft: 10, fontWeight: 'bold' },
  verifyButton: { backgroundColor: 'white', height: 50, borderRadius: 25, justifyContent: 'center', alignItems: 'center', marginTop: 15, width: '60%', alignSelf: 'center' },
  verifyButtonText: { color: 'black', fontSize: 18, fontWeight: 'bold' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.7)', justifyContent: 'center', alignItems: 'center' },
  gifBox: { backgroundColor: 'white', padding: 30, borderRadius: 20, alignItems: 'center', elevation: 10 },
  checkGif: { width: 120, height: 120 },
  successText: { marginTop: 15, fontSize: 18, fontWeight: 'bold', color: '#000040' }
});