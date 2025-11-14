import React, {useState} from 'react';
import {View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput, Button} from 'react-native';
import {usePatientStore} from '../srcstores/patientStore';

const Patients: React.FC = () => {
  const {patients, addPatient, deletePatient} = usePatientStore();
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [condition, setCondition] = useState('');
  const [showForm, setShowForm] = useState(false);

  const handleAddPatient = () => {
    if (name && age && condition) {
      addPatient({name, age: parseInt(age, 10), condition});
      setName('');
      setAge('');
      setCondition('');
      setShowForm(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Patients</Text>
      {!showForm ? (
        <>
          <FlatList
            data={patients}
            keyExtractor={(item) => item.id}
            renderItem={({item}) => (
              <View style={styles.patientItem}>
                <Text>{item.name}, Age: {item.age}, Condition: {item.condition}</Text>
                <TouchableOpacity onPress={() => deletePatient(item.id)}>
                  <Text style={styles.delete}>Delete</Text>
                </TouchableOpacity>
              </View>
            )}
          />
          <TouchableOpacity style={styles.addButton} onPress={() => setShowForm(true)}>
            <Text style={styles.addButtonText}>Add New Patient</Text>
          </TouchableOpacity>
        </>
      ) : (
        <View style={styles.form}>
          <TextInput
            style={styles.input}
            placeholder="Name"
            value={name}
            onChangeText={setName}
          />
          <TextInput
            style={styles.input}
            placeholder="Age"
            value={age}
            onChangeText={setAge}
            keyboardType="numeric"
          />
          <TextInput
            style={styles.input}
            placeholder="Condition"
            value={condition}
            onChangeText={setCondition}
          />
          <Button title="Add Patient" onPress={handleAddPatient} />
          <Button title="Cancel" onPress={() => setShowForm(false)} />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, padding: 10},
  title: {fontSize: 24, fontWeight: 'bold', textAlign: 'center'},
  patientItem: {padding: 10, borderBottomWidth: 1, flexDirection: 'row', justifyContent: 'space-between'},
  delete: {color: 'red'},
  addButton: {backgroundColor: 'blue', padding: 10, alignItems: 'center', marginTop: 10},
  addButtonText: {color: 'white'},
  form: {flex: 1, justifyContent: 'center'},
  input: {borderWidth: 1, padding: 8, marginVertical: 5},
});

export default Patients;
