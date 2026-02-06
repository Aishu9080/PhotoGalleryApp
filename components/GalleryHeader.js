import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function GalleryHeader({ count, onSelectAll, onClear, onShare }) {
  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.title}>{count} Selected</Text>
        {count > 0 && (
          <TouchableOpacity onPress={onShare} style={styles.shareBtn}>
            <Ionicons name="share-outline" size={18} color="#007AFF" />
            <Text style={styles.shareText}> Share</Text>
          </TouchableOpacity>
        )}
      </View>
      
      <View style={styles.actions}>
        <TouchableOpacity onPress={onSelectAll} style={styles.btn}>
           <Text style={styles.btnText}>Select All</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onClear} style={styles.btn}>
           <Text style={styles.btnText}>Clear</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    paddingHorizontal: 16, 
    paddingVertical: 12,
    backgroundColor: '#fff', 
    borderBottomWidth: 1,
    borderBottomColor: '#eee'
  },
  title: { fontSize: 20, fontWeight: 'bold' },
  shareBtn: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  shareText: { color: '#007AFF', fontWeight: 'bold' },
  actions: { flexDirection: 'row' },
  btn: { marginLeft: 15 },
  btnText: { color: '#007AFF', fontSize: 14, fontWeight: '600' }
});