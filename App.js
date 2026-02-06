import React, { useState, useEffect, useCallback } from 'react';
import { View, FlatList, ActivityIndicator, Alert, StyleSheet } from 'react-native';
import * as MediaLibrary from 'expo-media-library';
import ImageItem from './components/ImageItem';
import GalleryHeader from './components/GalleryHeader';

export default function App() {
  const [photos, setPhotos] = useState([]);
  const [selectedPhotos, setSelectedPhotos] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [hasNextPage, setHasNextPage] = useState(true);
  const [endCursor, setEndCursor] = useState(null);

  useEffect(() => {
    requestPermissions();
  }, []);

  const requestPermissions = async () => {
    const { status } = await MediaLibrary.requestPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert("Permission Denied", "We need access to photos to display your gallery.");
    } else {
      loadPhotos();
    }
  };

  const loadPhotos = async (after = null) => {
    const result = await MediaLibrary.getAssetsAsync({
      first: 50,
      after,
      mediaType: 'photo',
      sortBy: [['creationTime', false]]
    });
    setPhotos(prev => [...prev, ...result.assets]);
    setEndCursor(result.endCursor);
    setHasNextPage(result.hasNextPage);
    setLoading(false);
  };

  const toggleSelection = useCallback((uri) => {
    setSelectedPhotos(prev => {
      const next = new Set(prev);
      if (next.has(uri)) next.delete(uri);
      else next.add(uri);
      return next;
    });
  }, []);

  const selectAll = () => setSelectedPhotos(new Set(photos.map(p => p.uri)));
  const clearSelection = () => setSelectedPhotos(new Set());

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <GalleryHeader 
        count={selectedPhotos.size} 
        onSelectAll={selectAll} 
        onClear={clearSelection} 
      />
      <FlatList
        data={photos}
        numColumns={3}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ImageItem 
            item={item} 
            isSelected={selectedPhotos.has(item.uri)} 
            toggleSelection={toggleSelection} 
          />
        )}
        onEndReached={() => hasNextPage && loadPhotos(endCursor)}
        onEndReachedThreshold={0.5}
        initialNumToRender={15}
        maxToRenderPerBatch={10}
        windowSize={5}
        removeClippedSubviews={true} // Performance optimization
        ListFooterComponent={loading ? <ActivityIndicator size="large" /> : null}
      />
    </View>
  );
}
