import React, { memo } from 'react';
import { TouchableOpacity, StyleSheet, View, Dimensions } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');
const ITEM_WIDTH = width / 3;

// Using React.memo to prevent unnecessary re-renders during scroll
const ImageItem = memo(({ item, isSelected, toggleSelection }) => {
  return (
    <TouchableOpacity onPress={() => toggleSelection(item.uri)} activeOpacity={0.8}>
      <View style={styles.container}>
        <Image 
          source={{ uri: item.uri }} 
          style={styles.image} 
          contentFit="cover"
          transition={200} // Smooth fade-in
        />
        {isSelected && (
          <View style={styles.overlay}>
            <Ionicons name="checkmark-circle" size={24} color="#007AFF" />
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  container: { width: ITEM_WIDTH, height: ITEM_WIDTH, padding: 1 },
  image: { flex: 1 },
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(255,255,255,0.3)', justifyContent: 'center', alignItems: 'center' }
});

export default ImageItem;