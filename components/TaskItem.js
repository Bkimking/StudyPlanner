import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const TaskItem = ({ task }) => (
  <View style={styles.taskContainer}>
    <Text style={styles.time}>{task.time}</Text>
    <View style={styles.taskDetails}>
      <Text style={styles.title}>{task.title}</Text>
      <Text style={styles.description}>{task.description}</Text>
      <Text style={styles.progress}>Progress: {task.progress}%</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  taskContainer: {
    flexDirection: 'row',
    padding: 12,
    backgroundColor: '#2C2C2C',
    borderRadius: 8,
    marginBottom: 8,
  },
  time: { color: '#AAA', marginRight: 12, fontSize: 16 },
  taskDetails: { flex: 1 },
  title: { color: '#FFF', fontSize: 16, fontWeight: '500' },
  description: { color: '#BBB', fontSize: 14 },
  progress: { color: '#4CAF50', fontSize: 14, marginTop: 4 },
});

export default TaskItem;
