import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

const messages = [
  { id: '1', name: 'Mom', message: "Don't forget to wear a hat!", time: '10:15 AM' },
  { id: '2', name: 'Nicole Adams', message: 'Typing...', time: '4:15 PM' },
  { id: '3', name: 'Daniel Jones', message: 'Hello, I need your advice.', time: '2:21 PM' },
  // Add more messages as needed
];

const MessageScreen = () => (
  <View style={styles.container}>
    <Text style={styles.heading}>Messages</Text>
    <FlatList
      data={messages}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <View style={styles.messageItem}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.message}>{item.message}</Text>
          <Text style={styles.time}>{item.time}</Text>
        </View>
      )}
    />
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#1E1E1E' },
  heading: { fontSize: 24, color: '#FFF', marginBottom: 16 },
  messageItem: { flexDirection: 'row', justifyContent: 'space-between', padding: 12, borderBottomColor: '#333', borderBottomWidth: 1 },
  name: { color: '#FFF', fontSize: 16, fontWeight: '500' },
  message: { color: '#BBB', fontSize: 14 },
  time: { color: '#666', fontSize: 12 },
});

export default MessageScreen;
