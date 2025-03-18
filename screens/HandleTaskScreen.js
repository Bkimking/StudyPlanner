import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ScrollView } from 'react-native';

const TaskDetailsScreen = ({ route, navigation }) => {
  const { tasksForDay, day, date } = route.params;
  const [tasks, setTasks] = useState(tasksForDay);

  // Toggle task completion
  const handleTaskCompletion = (index) => {
    const updatedTasks = tasks.map((task, i) =>
      i === index ? { ...task, completed: !task.completed } : task
    );
    setTasks(updatedTasks);
  };

  // Clear completed tasks
  const handleClearCompletedTasks = () => {
    const remainingTasks = tasks.filter(task => !task.completed);
    setTasks(remainingTasks);

    Alert.alert('Cleared', 'Completed tasks have been cleared.');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>{day} - {date}</Text>

      {/* Task List */}
      {tasks.length > 0 ? (
        tasks.map((task, index) => (
          <View key={index} style={[styles.taskCard, task.completed && styles.completedTask]}>
            <Text style={styles.taskTitle}>{task.title}</Text>
            <Text style={styles.taskTime}>{task.time}</Text>

            {/* Mark Complete/Incomplete Button */}
            <TouchableOpacity
              style={[styles.completeButton, task.completed ? styles.incompleteButton : styles.completeButton]}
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
      {tasks.some(task => task.completed) && (
        <TouchableOpacity style={styles.clearButton} onPress={handleClearCompletedTasks}>
          <Text style={styles.buttonText}>Clear Completed Tasks</Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
