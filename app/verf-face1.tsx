import { MaterialIcons } from '@expo/vector-icons';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as FaceDetector from 'expo-face-detector';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
  Animated, Easing,
  SafeAreaView, StatusBar,
  StyleSheet, Text,
  TouchableOpacity,
  View
} from 'react-native';

export default function FaceVerificationPro() {
  const router = useRouter();
  const [permission, requestPermission] = useCameraPermissions();
  
  const [statusMsg, setStatusMsg] = useState("Placez votre visage dans l'ovale");
  const [faceDetected, setFaceDetected] = useState(false);
  const [percentage, setPercentage] = useState(0);

  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const listener = progressAnim.addListener(({ value }) => {
      setPercentage(Math.floor(value));
    });
    return () => progressAnim.removeListener(listener);
  }, []);

  // LOGIQUE DE DÉTECTION
  const handleFacesDetected = (obj: any) => {
    const faces = obj.faces;
    if (faces && faces.length > 0) {
      const face = faces[0];
      // Vérification pro : visage assez grand et droit
      const isCloseEnough = face.bounds.size.width > 170;
      const isStraight = Math.abs(face.rollAngle) < 10 && Math.abs(face.yawAngle) < 10;

      if (isCloseEnough && isStraight) {
        if (!faceDetected) {
          setFaceDetected(true);
          setStatusMsg("Analyse des traits en cours...");
          startLoading();
        }
      } else {
        setFaceDetected(false);
        setStatusMsg(isCloseEnough ? "Tenez-vous bien droit" : "Approchez-vous du cadre");
        resetLoading();
      }
    } else {
      setFaceDetected(false);
      setStatusMsg("Aucun visage détecté");
      resetLoading();
    }
  };

  const startLoading = () => {
    Animated.timing(progressAnim, {
      toValue: 100,
      duration: 3500,
      easing: Easing.inOut(Easing.quad),
      useNativeDriver: false,
    }).start(({ finished }) => {
      if (finished) {
        setStatusMsg("Vérification réussie !");
      }
    });
  };

  const resetLoading = () => {
    progressAnim.stopAnimation();
    Animated.timing(progressAnim, {
      toValue: 0,
      duration: 400,
      useNativeDriver: false,
    }).start();
  };

  if (!permission) return <View style={styles.container} />;
  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <TouchableOpacity style={styles.authBtn} onPress={requestPermission}>
          <Text style={styles.authBtnText}>Autoriser la caméra</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Astuce pour supprimer l'erreur TypeScript sur CameraView
  const CameraComponent = CameraView as any;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000040" />

      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <MaterialIcons name="arrow-back" size={30} color="white" />
      </TouchableOpacity>

      <View style={styles.content}>
        <View style={styles.textContainer}>
          <Text style={styles.title}>Vérification faciale</Text>
          <Text style={[styles.subtitle, { color: faceDetected ? '#00FF00' : '#A0A0A0' }]}>
            {statusMsg}
          </Text>
        </View>

        <View style={[
          styles.cameraContainer, 
          { borderColor: faceDetected ? '#00FF00' : 'rgba(255,255,255,0.2)' }
        ]}>
          <CameraComponent
            style={styles.camera}
            facing="front"
            onFacesDetected={handleFacesDetected}
            faceDetectorSettings={{
              mode: FaceDetector.FaceDetectorMode.fast,
              detectLandmarks: FaceDetector.FaceDetectorLandmarks.all,
              runClassifications: FaceDetector.FaceDetectorClassifications.none,
              minDetectionInterval: 100,
              tracking: true,
            }}
          />
        </View>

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
          <Text style={styles.progressText}>{percentage} %</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000040' },
  backButton: { padding: 20, zIndex: 10 },
  content: { flex: 1, alignItems: 'center', justifyContent: 'space-between', paddingBottom: 60 },
  textContainer: { alignItems: 'center', marginTop: 20 },
  title: { fontSize: 30, color: 'white', fontFamily: 'serif' },
  subtitle: { fontSize: 16, marginTop: 10, textAlign: 'center', fontWeight: '600' },
  cameraContainer: {
    width: '80%',
    aspectRatio: 0.75,
    borderRadius: 150,
    overflow: 'hidden',
    borderWidth: 4,
    backgroundColor: '#000',
  },
  camera: { flex: 1 },
  footer: { width: '85%', alignItems: 'center' },
  progressBarBackground: {
    width: '100%',
    height: 14,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 7,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'white',
  },
  progressBarFill: { height: '100%', backgroundColor: '#00FF00' },
  progressText: { color: '#00FF00', fontSize: 32, fontWeight: 'bold', marginTop: 20 },
  authBtn: { backgroundColor: 'white', padding: 20, borderRadius: 30, alignSelf: 'center', marginTop: '70%' },
  authBtnText: { color: '#000040', fontWeight: 'bold' }
});