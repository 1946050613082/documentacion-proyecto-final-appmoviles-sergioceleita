# nuevos cambios #

import React, { useState } from 'react';
import { View, TextInput, Button } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function AddTaskScreen({ navigation }) {
  const [text, setText] = useState('');
  const [date, setDate] = useState('');

  const saveTask = async () => {
    const stored = await AsyncStorage.getItem('tasks');
    const tasks = stored ? JSON.parse(stored) : [];
    tasks.push({ text, date });
    await AsyncStorage.setItem('tasks', JSON.stringify(tasks));
    navigation.goBack();
  };

  return (
    <View style={{ padding: 20 }}>
      <TextInput placeholder="Tarea" value={text} onChangeText={setText} style={{ borderWidth: 1, marginBottom: 10 }} />
      <TextInput placeholder="Fecha límite" value={date} onChangeText={setDate} style={{ borderWidth: 1, marginBottom: 10 }} />
      <Button title="Guardar" onPress={saveTask} />
    </View>
  );
}
