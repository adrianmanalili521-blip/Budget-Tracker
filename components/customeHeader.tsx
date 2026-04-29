import { StyleSheet, Text, View } from 'react-native';

function CustomHeader() {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>Budget Tracker</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  header: {
    paddingTop: 16,
    paddingBottom: 12,
    paddingHorizontal: 16,
    backgroundColor: '#4A90E2',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
})

export default CustomHeader;