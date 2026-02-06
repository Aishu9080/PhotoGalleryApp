import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function GalleryHeader({ count, onSelectAll, onClear }) {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>{count} Selected</Text>
      <View style={styles.actions}>
        <TouchableOpacity onPress={onSelectAll} style={styles.btn}><Text style={styles.btnText}>Select All</Text></TouchableOpacity>
        <TouchableOpacity onPress={onClear} style={styles.btn}><Text style={styles.btnText}>Clear</Text></TouchableOpacity>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', padding: 16, backgroundColor: '#fff', elevation: 2, paddingTop: 50 },
  title: { fontSize: 18, fontWeight: 'bold' },
  actions: { flexDirection: 'row' },
  btn: { marginLeft: 15 },
  btnText: { color: '#007AFF', fontWeight: '600' }
});