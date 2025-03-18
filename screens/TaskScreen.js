import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const tasks = [
  { id: '1', time: '8:40 AM', title: 'Create a checklist', description: 'Write a to-do list for the team for a new working week', progress: 100 },
  { id: '2', time: '10:20 AM', title: 'Call with the team', description: 'Discuss tasks and updates on projects for the week', progress: 38 },
  { id: '3', time: '2:30 PM', title: 'Research project', description: 'Research competitors and create a user flow', progress: 80 },
  { id: '4', time: '4:45 PM', title: 'Overview of new tools', description: 'Find materials for upcoming skills training', progress: 20 },
];

const TaskScreen = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Today’s Tasks</Text>
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.taskContainer}>
            <View style={styles.taskHeader}>
              <Text style={styles.time}>{item.time}</Text>
              <Text style={[styles.progress, { color: item.progress === 100 ? '#4CAF50' : '#FFA726' }]}>
                {item.progress}%
              </Text>
            </View>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.description}>{item.description}</Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${item.progress}%` }]} />
            </View>
          </View>
        )}
      />
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
        <Text style={styles.backButtonText}>Back</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#1E1E1E',
  },
  heading: {
    fontSize: 24,
    color: '#FFF',
    fontWeight: '600',
    marginBottom: 16,
  },
  taskContainer: {
    backgroundColor: '#2C2C2C',
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
  },
  taskHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  time: {
    color: '#AAA',
    fontSize: 16,
  },
  progress: {
    fontSize: 16,
    fontWeight: '600',
  },
  title: {
    fontSize: 18,
    color: '#FFF',
    fontWeight: '500',
  },
  description: {
    fontSize: 14,
    color: '#BBB',
    marginBottom: 8,
  },
  progressBar: {
    height: 6,
    backgroundColor: '#444',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4CAF50',
  },
  backButton: {
    padding: 12,
    backgroundColor: '#444',
    borderRadius: 8,
    marginTop: 20,
    alignItems: 'center',
  },
  backButtonText: {
    color: '#FFF',
    fontSize: 16,
  },
});

export default TaskScreen;
