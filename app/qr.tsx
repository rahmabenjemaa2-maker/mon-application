import { CameraView, useCameraPermissions } from "expo-camera";
import { useEffect, useState } from "react";
import { Alert, Button, StyleSheet, Text, View } from "react-native";

export default function QR() {

  const [permission, requestPermission] =
    useCameraPermissions();

  const [scanned, setScanned] = useState(false);
  const [noQR, setNoQR] = useState(false);

   // TIMER si aucun QR trouvé
  useEffect(() => {

    if (!scanned) {

      const timer = setTimeout(() => {

        setNoQR(true);

      }, 5000); // 5 secondes

      return () => clearTimeout(timer);

    }

  }, [scanned]);

  if (!permission) {

    return <View />;

  }

  if (!permission.granted) {

    return (

      <View style={styles.container}>

        <Text>Permission caméra nécessaire</Text>

        <Button
          title="Autoriser"
          onPress={requestPermission}
        />

      </View>

    );

  }

  const handleScan = ({ data }: {data : string}) => {

    setScanned(true);
    setNoQR(false);

    Alert.alert("Employé détecté", data);

  };

  return (

    <View style={styles.container}>
      <CameraView
        style={StyleSheet.absoluteFillObject}
        barcodeScannerSettings={{

          barcodeTypes: ["qr"],
        }}
        onBarcodeScanned={
          scanned ? undefined : handleScan
        }
      />

       {/* Message si aucun QR */}
      {noQR && !scanned && (

        <View style={styles.warningBox}>

          <Text style={styles.warningText}>

            Aucun QR détecté 
          </Text>

        </View>

      )} 

      {scanned && (
        <Button
          title="Scanner encore"
          onPress={() => {setScanned(false);  setNoQR(false);}}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
  },
  warningBox: {

    position: "absolute",

    bottom: 100,

    alignSelf: "center",

    backgroundColor: "rgba(0,0,0,0.7)",

    padding: 15,

    borderRadius: 10,

  },

  warningText: {

    color: "white",
     textAlign: "right",
    right : 30 ,

    fontSize: 25,

  },
});