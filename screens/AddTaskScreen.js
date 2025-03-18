import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, ImageBackground } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';

const AddTaskScreen = () => {
  const [tasks, setTasks] = useState([]);
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDate, setTaskDate] = useState(null);
  const [taskTime, setTaskTime] = useState(null);
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [isTimePickerVisible, setTimePickerVisibility] = useState(false);

  const addTask = () => {
    if (taskTitle && taskDate && taskTime) {
      const targetDate = new Date(
        taskDate.getFullYear(),
        taskDate.getMonth(),
        taskDate.getDate(),
        taskTime.getHours(),
        taskTime.getMinutes()
      );
      setTasks([...tasks, { title: taskTitle, date: targetDate, completed: false }]);
      setTaskTitle('');
      setTaskDate(null);
      setTaskTime(null);
    }
  };

  const toggleTaskCompletion = (index) => {
    const updatedTasks = tasks.map((task, i) =>
      i === index ? { ...task, completed: !task.completed } : task
    );
    setTasks(updatedTasks);
  };

  const showDatePicker = () => setDatePickerVisibility(true);
  const showTimePicker = () => setTimePickerVisibility(true);

  const onDateChange = (event, selectedDate) => {
    setDatePickerVisibility(false);
    if (selectedDate) setTaskDate(selectedDate);
  };

  const onTimeChange = (event, selectedTime) => {
    setTimePickerVisibility(false);
    if (selectedTime) setTaskTime(selectedTime);
  };

  const calculateCountdown = (targetDate) => {
    const now = new Date();
    const difference = targetDate - now;

    if (difference <= 0) return 'Time is up!';

    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    return `${hours}h ${minutes}m ${seconds}s`;
  };

  return (
    <ImageBackground
      source={require('../assets/background.jpeg')} // Replace with your image path
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.container}>
        <Text style={styles.header}>Add a New Task</Text>

        {/* Task Title Input */}
        <TextInput
          style={[styles.input, styles.inputText]}
          placeholder="Task Title"
          placeholderTextColor="#555"
          value={taskTitle}
          onChangeText={setTaskTitle}
        />

        {/* Date Picker */}
        <TouchableOpacity style={[styles.input, styles.inputText]} onPress={showDatePicker}>
          <Text style={{ color: taskDate ? '#000' : '#555', fontWeight: 'bold' }}>
            {taskDate ? taskDate.toLocaleDateString() : 'Select Date'}
          </Text>
        </TouchableOpacity>

        {/* Time Picker */}
        <TouchableOpacity style={[styles.input, styles.inputText]} onPress={showTimePicker}>
          <Text style={{ color: taskTime ? '#000' : '#555', fontWeight: 'bold' }}>
            {taskTime ? taskTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Select Time'}
          </Text>
        </TouchableOpacity>

        {/* Show DateTimePickers */}
        {isDatePickerVisible && (
          <DateTimePicker
            value={taskDate || new Date()}
            mode="date"
            display="default"
            onChange={onDateChange}
          />
        )}
        {isTimePickerVisible && (
          <DateTimePicker
            value={taskTime || new Date()}
            mode="time"
            display="default"
            onChange={onTimeChange}
          />
        )}

        {/* Add Task Button */}
        <TouchableOpacity style={styles.addButton} onPress={addTask}>
          <Text style={styles.addButtonText}>Add Task</Text>
        </TouchableOpacity>

        {/* Task List */}
        <FlatList
          data={tasks}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item, index }) => (
            <TaskItem
              task={item}
              index={index}
              toggleTaskCompletion={toggleTaskCompletion}
              calculateCountdown={calculateCountdown}
            />
          )}
        />
      </View>
    </ImageBackground>
  );
};

const TaskItem = ({ task, index, toggleTaskCompletion, calculateCountdown }) => {
  const [countdown, setCountdown] = useState(calculateCountdown(task.date));

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown(calculateCountdown(task.date));
    }, 1000);

    return () => clearInterval(interval);
  }, [task.date]);

  return (
    <View style={styles.taskItem}>
      <Text style={styles.taskTitle}>{task.title}</Text>
      <Text style={styles.taskDate}>Due Date: {task.date.toLocaleDateString()}</Text>
      <Text style={styles.taskTime}>Time: {task.date.toLocaleTimeString()}</Text>
      <Text style={styles.taskCountdown}>Time Left: {countdown}</Text>
      <View style={styles.taskButtons}>
        <TouchableOpacity
          style={[styles.statusButton, task.completed ? styles.completedButton : styles.incompleteButton]}
          onPress={() => toggleTaskCompletion(index)}
        >
          <Text style={styles.statusButtonText}>
            {task.completed ? 'Mark as Incomplete' : 'Complete Task'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#fff',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 15,
    borderRadius: 5,
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
  },
  inputText: {
    fontWeight: 'bold',
    color: '#000',
  },
  addButton: {
    backgroundColor: '#ff8080', // Updated color
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 5,
    marginBottom: 20,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  taskItem: {
    flexDirection: 'column',
    padding: 15,
    marginVertical: 5,
    backgroundColor: '#e0e0e0',
    borderRadius: 5,
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  taskDate: {
    fontSize: 14,
    color: '#666',
  },
  taskTime: {
    fontSize: 14,
    color: '#666',
  },
  taskCountdown: {
    fontSize: 14,
    color: '#FF5722',
    fontWeight: 'bold',
    marginTop: 5,
  },
  taskButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  statusButton: {
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
  completedButton: {
    backgroundColor: '#4CAF50',
  },
  incompleteButton: {
    backgroundColor: '#FF5722',
  },
  statusButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default AddTaskScreen;
