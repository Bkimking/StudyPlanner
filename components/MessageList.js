import React from 'react';
import { View, Text, FlatList, StyleSheet, Image } from 'react-native';

const messages = [
  { id: '1', name: 'Mom', message: "Don't forget to wear a hat!", time: '10:15 AM', image: 'https://via.placeholder.com/50' },
  { id: '2', name: 'Nicole Adams', message: 'Typing...', time: '4:15 PM', image: 'https://via.placeholder.com/50' },
  { id: '3', name: 'Daniel Jones', message: 'Hello, I need your advice.', time: '2:21 PM', image: 'https://via.placeholder.com/50' },
  { id: '4', name: 'Maya Forest', message: 'Okay, I got it', time: '1:12 PM', image: 'https://via.placeholder.com/50' },
  { id: '5', name: 'Anna Norman', message: "Let's try to do this!", time: '11:27 AM', image: 'https://via.placeholder.com/50' },
  { id: '6', name: 'Jessica', message: 'Yes, agree with you', time: '8:55 AM', image: 'https://via.placeholder.com/50' },
  { id: '7', name: 'Anny D.', message: "Let's surprise the parents, shall we?", time: 'Yesterday', image: 'https://via.placeholder.com/50' },
  { id: '8', name: 'Michael Johnson', message: 'Looking forward to the weekend!', time: 'Sunday', image: 'https://via.placeholder.com/50' },
];

const MessageList = () => {
  return (
    <View style={styles.container}>
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.messageItem}>
            <Image source={{ uri: item.image }} style={styles.avatar} />
            <View style={styles.messageContent}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.message}>{item.message}</Text>
            </View>
            <Text style={styles.time}>{item.time}</Text>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#1E1E1E',
  },
  messageItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomColor: '#333',
    borderBottomWidth: 1,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  messageContent: {
    flex: 1,
  },
  name: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '500',
  },
  message: {
    color: '#BBB',
    fontSize: 14,
  },
  time: {
    color: '#666',
    fontSize: 12,
  },
});

export default MessageList;
