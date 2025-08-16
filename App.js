import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert, ScrollView, Image } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Camera } from 'expo-camera';
import * as MediaLibrary from 'expo-media-library';
import * as ImagePicker from 'expo-image-picker';

export default function App() {
  const [hasPermission, setHasPermission] = useState(null);
  const [scanned, setScanned] = useState(false);
  const [scannedCars, setScannedCars] = useState([]);
  const [showCamera, setShowCamera] = useState(false);
  const [showBarcodeScanner, setShowBarcodeScanner] = useState(false);

  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === 'granted');
      
      const mediaLibraryStatus = await MediaLibrary.requestPermissionsAsync();
      if (mediaLibraryStatus.status !== 'granted') {
        Alert.alert('Permission needed', 'Please grant media library permission to save scanned cars.');
      }
    })();
  }, []);

  const handleBarCodeScanned = ({ type, data }) => {
    setScanned(true);
    const newCar = {
      id: Date.now(),
      barcode: data,
      type: type,
      timestamp: new Date().toLocaleString(),
      name: `Hot Wheels Car - ${data.slice(-6)}`,
    };
    setScannedCars(prev => [newCar, ...prev]);
    setShowBarcodeScanner(false);
    Alert.alert('Car Scanned!', `Barcode: ${data}\nType: ${type}`);
  };

  const takePicture = async () => {
    if (hasPermission) {
      setShowCamera(true);
    } else {
      Alert.alert('Camera permission needed', 'Please grant camera permission to take pictures.');
    }
  };

  const scanBarcode = () => {
    setShowBarcodeScanner(true);
  };

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      const newCar = {
        id: Date.now(),
        image: result.assets[0].uri,
        timestamp: new Date().toLocaleString(),
        name: 'Hot Wheels Car (Photo)',
      };
      setScannedCars(prev => [newCar, ...prev]);
    }
  };

  if (showCamera) {
    return (
      <View style={styles.container}>
        <Camera style={styles.camera}>
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.button} onPress={() => setShowCamera(false)}>
              <Text style={styles.buttonText}>Close Camera</Text>
            </TouchableOpacity>
          </View>
        </Camera>
      </View>
    );
  }

  if (showBarcodeScanner) {
    return (
      <View style={styles.container}>
        <Camera 
          style={styles.camera}
          onBarCodeScanned={scanned ? undefined : handleBarCodeScanned}
        >
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.button} onPress={() => setShowBarcodeScanner(false)}>
              <Text style={styles.buttonText}>Close Scanner</Text>
            </TouchableOpacity>
            {scanned && (
              <TouchableOpacity style={styles.button} onPress={() => setScanned(false)}>
                <Text style={styles.buttonText}>Scan Again</Text>
              </TouchableOpacity>
            )}
          </View>
        </Camera>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🏎️ Hot Wheels Scanner</Text>
        <Text style={styles.headerSubtitle}>Scan and collect your cars!</Text>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionContainer}>
        <TouchableOpacity style={[styles.actionButton, styles.primaryButton]} onPress={scanBarcode}>
          <Text style={styles.actionButtonText}>📱 Scan Barcode</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={[styles.actionButton, styles.secondaryButton]} onPress={takePicture}>
          <Text style={styles.actionButtonText}>📷 Take Photo</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={[styles.actionButton, styles.tertiaryButton]} onPress={pickImage}>
          <Text style={styles.actionButtonText}>🖼️ Choose Photo</Text>
        </TouchableOpacity>
      </View>

      {/* Scanned Cars List */}
      <View style={styles.listContainer}>
        <Text style={styles.listTitle}>Scanned Cars ({scannedCars.length})</Text>
        <ScrollView style={styles.scrollView}>
          {scannedCars.length === 0 ? (
            <Text style={styles.emptyText}>No cars scanned yet. Start by scanning a barcode or taking a photo!</Text>
          ) : (
            scannedCars.map((car) => (
              <View key={car.id} style={styles.carItem}>
                {car.image && (
                  <Image source={{ uri: car.image }} style={styles.carImage} />
                )}
                <View style={styles.carInfo}>
                  <Text style={styles.carName}>{car.name}</Text>
                  {car.barcode && (
                    <Text style={styles.carBarcode}>Barcode: {car.barcode}</Text>
                  )}
                  <Text style={styles.carTimestamp}>{car.timestamp}</Text>
                </View>
              </View>
            ))
          )}
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  header: {
    backgroundColor: '#e63946',
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  actionContainer: {
    padding: 20,
    gap: 15,
  },
  actionButton: {
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  primaryButton: {
    backgroundColor: '#2a9d8f',
  },
  secondaryButton: {
    backgroundColor: '#e76f51',
  },
  tertiaryButton: {
    backgroundColor: '#f4a261',
  },
  actionButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  listContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  listTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 15,
  },
  scrollView: {
    flex: 1,
  },
  emptyText: {
    color: 'rgba(255, 255, 255, 0.6)',
    textAlign: 'center',
    fontSize: 16,
    marginTop: 50,
  },
  carItem: {
    backgroundColor: '#2d2d2d',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },
  carImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 15,
  },
  carInfo: {
    flex: 1,
  },
  carName: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 5,
  },
  carBarcode: {
    color: '#2a9d8f',
    fontSize: 14,
    marginBottom: 3,
  },
  carTimestamp: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 12,
  },
  camera: {
    flex: 1,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  button: {
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});
