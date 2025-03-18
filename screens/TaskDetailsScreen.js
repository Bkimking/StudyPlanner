import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ScrollView } from 'react-native';

const TaskDetailsScreen = ({ route, navigation }) => {
  const { tasksForDay = [], day = '', date = '' } = route?.params || {};
  const [tasks, setTasks] = useState(Array.isArray(tasksForDay) ? tasksForDay : []);

  // Toggle task completion
  const handleTaskCompletion = (index) => {
    const updatedTasks = tasks.map((task, i) =>
      i === index ? { ...task, completed: !task.completed } : task
    );
    setTasks(updatedTasks);
  };

  // Clear completed tasks and navigate back if all tasks are cleared
  const handleClearCompletedTasks = () => {
    const remainingTasks = tasks.filter(task => task?.completed === false);
    setTasks(remainingTasks);
    Alert.alert('Cleared', 'Completed tasks have been cleared.');

    // Navigate back if no tasks remain
    if (!remainingTasks.some(task => task)) {
      navigation.goBack();
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>{day || 'Day'} - {date || 'Date'}</Text>

      {/* Task List */}
      {tasks.some(task => task) ? (
        tasks.map((task, index) => (
          <View key={index} style={[styles.taskCard, task.completed && styles.completedTask]}>
            <Text style={styles.taskTitle}>{task.title || 'Untitled Task'}</Text>
            <Text style={styles.taskTime}>{task.time || 'No Time Specified'}</Text>

            <TouchableOpacity
              style={[styles.completeButton, task.completed ? styles.incompleteButton : null]}
              onPress={() => handleTaskCompletion(index)}
            >
              <Text style={styles.buttonText}>
                {task.completed ? 'Mark as Incomplete' : 'Mark as Complete'}
              </Text>
            </TouchableOpacity>
          </View>
        ))
      ) : (
        <Text style={styles.noTasks}>No tasks available for this day.</Text>
      )}

      {/* Clear Completed Tasks Button */}
      {tasks.some(task => task?.completed) && (
        <TouchableOpacity style={styles.clearButton} onPress={handleClearCompletedTasks}>
          <Text style={styles.buttonText}>Clear Completed Tasks</Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  taskCard: {
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#F9F9F9',
  },
  completedTask: {
    backgroundColor: '#A8D08D',
  },
  taskTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  taskTime: {
    fontSize: 14,
    color: '#666',
  },
  completeButton: {
    marginTop: 10,
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
    backgroundColor: '#4CAF50',
  },
  incompleteButton: {
    backgroundColor: '#FF6347',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  noTasks: {
    fontSize: 18,
    color: '#888',
    textAlign: 'center',
  },
  clearButton: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#FF6347',
    borderRadius: 8,
    alignItems: 'center',
  },
});

export default TaskDetailsScreen;
