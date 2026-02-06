import React, { useState, useEffect, useCallback } from 'react';
import { View, FlatList, ActivityIndicator, StyleSheet, Text, TouchableOpacity, Alert } from 'react-native';
import * as MediaLibrary from 'expo-media-library';
import * as Sharing from 'expo-sharing';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import ImageItem from './components/ImageItem';
import GalleryHeader from './components/GalleryHeader';

export default function App() {
  const [photos, setPhotos] = useState([]);
  const [selectedPhotos, setSelectedPhotos] = useState(new Set());
  const [loading, setLoading] = useState(true);

  // Requirement: Fetch and display device photos efficiently
  const loadGallery = async () => {
    try {
      // THE FIX: Specifically request 'photo' only to avoid AUDIO crash
      const { status } = await MediaLibrary.requestPermissionsAsync(false, ['photo']);
      
      if (status !== 'granted') {
        Alert.alert("Permission Required", "Please enable photo access in your phone settings.");
        setLoading(false);
        return;
      }

      const result = await MediaLibrary.getAssetsAsync({
        first: 150, 
        mediaType: 'photo',
        sortBy: ['creationTime'],
      });

      setPhotos(result.assets);
    } catch (error) {
      console.error(error);
      Alert.alert("App Error", "Failed to load photos. Please restart Expo Go.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadGallery();
  }, []);

  // Requirement: Selection Logic with URIs
  const toggleSelection = useCallback((uri) => {
    setSelectedPhotos(prev => {
      const next = new Set(prev);
      if (next.has(uri)) next.delete(uri);
      else next.add(uri);
      return next;
    });
  }, []);

  // Requirement: Select All & Clear buttons logic
  const selectAll = () => setSelectedPhotos(new Set(photos.map(p => p.uri)));
  const clearSelection = () => setSelectedPhotos(new Set());

  // Requirement: Sharing functionality
  const handleShare = async () => {
    const uris = Array.from(selectedPhotos);
    if (uris.length > 0 && await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(uris[0]); 
    }
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        {/* Requirement: Display selected image count at top */}
        <GalleryHeader 
          count={selectedPhotos.size} 
          onSelectAll={selectAll} 
          onClear={clearSelection}
          onShare={handleShare}
        />

        {loading ? (
          <View style={styles.center}><ActivityIndicator size="large" color="#007AFF" /></View>
        ) : photos.length === 0 ? (
          <View style={styles.center}>
            <Text>No photos found. Try taking a photo with your camera.</Text>
            <TouchableOpacity style={styles.refreshBtn} onPress={loadGallery}>
               <Text style={{color: '#fff'}}>Refresh</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <FlatList
            data={photos}
            numColumns={3} // Requirement: 3-column grid
            keyExtractor={(item) => item.id}
            renderItem={({ item, index }) => (
              <ImageItem 
                item={item} 
                index={index}
                isSelected={selectedPhotos.has(item.uri)} 
                toggleSelection={toggleSelection} 
              />
            )}
            initialNumToRender={15}
            maxToRenderPerBatch={10}
            windowSize={5}
            removeClippedSubviews={true} // Performance for 100+ images
          />
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  refreshBtn: { marginTop: 20, backgroundColor: '#007AFF', padding: 15, borderRadius: 8 }
});