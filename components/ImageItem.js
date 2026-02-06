import React, { useEffect, useRef } from 'react';
import { TouchableOpacity, StyleSheet, View, Dimensions, Animated } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');
const ITEM_WIDTH = width / 3;

const ImageItem = React.memo(({ item, isSelected, toggleSelection, index }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Staggered fade-in animation
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 400,
      delay: (index % 12) * 50, // Stagger first few images
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <Animated.View style={{ opacity: fadeAnim }}>
      <TouchableOpacity onPress={() => toggleSelection(item.uri)} activeOpacity={0.8}>
        <View style={styles.container}>
          <Image 
            source={{ uri: item.uri }} 
            style={styles.image} 
            contentFit="cover"
            cachePolicy="memory-disk"
          />
          {isSelected && (
            <View style={styles.overlay}>
              <View style={styles.checkCircle}>
                <Ionicons name="checkmark" size={16} color="white" />
              </View>
            </View>
          )}
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  container: { width: ITEM_WIDTH, height: ITEM_WIDTH, padding: 1 },
  image: { flex: 1, backgroundColor: '#f0f0f0' },
  overlay: { 
    ...StyleSheet.absoluteFillObject, 
    backgroundColor: 'rgba(255,255,255,0.2)', 
    justifyContent: 'flex-end', 
    alignItems: 'flex-end',
    padding: 8
  },
  checkCircle: {
    backgroundColor: '#007AFF',
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'white'
  }
});

export default ImageItem;