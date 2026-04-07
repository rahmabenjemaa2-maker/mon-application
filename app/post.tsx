import React from 'react';
import {
    FlatList,
    ImageBackground,
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
// Importation des icônes (bibliothèque standard dans Expo)
import { MaterialIcons } from '@expo/vector-icons';
// definition du type 
// On explique à l'ordinateur à quoi ressemble un "Poste"
interface Poste {
  id: string;
  title: string;
  icon: keyof typeof MaterialIcons.glyphMap; // Type précis pour les noms d'icônes
}
// Données pour la grille (facile à modifier ou à lier à une base de données)
const POSTES : Poste[] = [
  { id: '1', title: 'admin', icon: 'person' },
  { id: '2', title: 'teem leader', icon: 'person' },
  { id: '3', title: 'leader', icon: 'person' },
  { id: '4', title: 'feader', icon: 'person' },
  { id: '5', title: 'trainer', icon: 'person' },
  { id: '6', title: 'operateur', icon: 'person' },
];

export default function WorkstationScreen() {
  
  // Fonction qui affiche chaque petit carré (item) de la grille
  const renderItem = ({ item }:{item: Poste}) => (
    <TouchableOpacity style={styles.card}>
      {/* Icône de l'utilisateur en noir */}
      <MaterialIcons name={item.icon} size={60} color="black" />
      {/* Texte sous l'icône en blanc */}
      <Text style={styles.cardText}>{item.title}</Text>
    </TouchableOpacity>
  );

  return (
    // ImageBackground couvre tout l'écran avec l'image floue
    <ImageBackground 
      source={require("../assets/yura.photo/5.jpg")}
      style={styles.container}
      blurRadius={5} // Ajustez le flou ici
    >
      <SafeAreaView style={{ flex: 1 }}>
        
        {/* En-tête avec la flèche de retour */}
        <TouchableOpacity style={styles.backButton}>
          <MaterialIcons name="arrow-back" size={32} color="white" />
        </TouchableOpacity>

        {/* Titre principal centré */}
        <View style={styles.header}>
          <Text style={styles.mainTitle}>choisissez-votre poste</Text>
          <Text style={styles.mainTitle}>de travaille</Text>
        </View>

        {/* Grille de sélection : FlatList est idéal pour les colonnes */}
        <FlatList
          data={POSTES}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          numColumns={2} // Définit l'affichage sur 2 colonnes
          contentContainerStyle={styles.grid}
          columnWrapperStyle={styles.row} // Style pour l'espace entre les colonnes
        />

      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, // Prend toute la place disponible
  },
  backButton: {
    padding: 20, // Zone tactile pour la flèche
  },
  header: {
    alignItems: 'center', // Centre le titre horizontalement
    marginTop: 20,
    marginBottom: 40,
  },
  mainTitle: {
    fontSize: 28,
    color: 'white',
    fontFamily: 'serif', // Style d'écriture élégant
    textAlign: 'center',
  },
  grid: {
    paddingHorizontal: 20, // Marges sur les côtés de la grille
  },
  row: {
    justifyContent: 'space-around', // Espace égal entre les deux cartes d'une ligne
    marginBottom: 20, // Espace vertical entre les lignes
  },
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.4)', // Fond blanc transparent (effet verre)
    width: '42%', // Largeur de chaque carré
    aspectRatio: 1, // Force le composant à rester un carré parfait
    borderRadius: 30, // Coins arrondis très prononcés
    justifyContent: 'center', // Centre l'icône verticalement
    alignItems: 'center', // Centre l'icône horizontalement
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)', // Bordure très fine pour l'effet premium
  },
  cardText: {
    color: 'white',
    fontSize: 18,
    marginTop: 5,
    fontWeight: '400',
  },
});