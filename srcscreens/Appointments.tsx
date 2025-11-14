import React, {useState} from 'react';
import {View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput, Button} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import {useAppointmentStore} from '../srcstores/appointmentStore';
import {usePatientStore} from '../srcstores/patientStore';

const Appointments: React.FC = () => {
  const {appointments, addAppointment, deleteAppointment} = useAppointmentStore();
  const {patients} = usePatientStore();
  const [patientId, setPatientId] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [notes, setNotes] = useState('');
  const [showForm, setShowForm] = useState(false);

  const handleAddAppointment = () => {
    if (patientId && date && time && notes) {
      addAppointment({patientId, date, time, notes});
      setPatientId('');
      setDate('');
      setTime('');
      setNotes('');
      setShowForm(false);
    }
  };

  const getPatientName = (id: string) => patients.find(p => p.id === id)?.name || 'Unknown';

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Appointments</Text>
      {!showForm ? (
        <>
          <FlatList
            data={appointments}
            keyExtractor={(item) => item.id}
            renderItem={({item}) => (
              <View style={styles.appointmentItem}>
                <Text>Patient: {getPatientName(item.patientId)}</Text>
                <Text>Date: {item.date}, Time: {item.time}</Text>
                <Text>Notes: {item.notes}</Text>
                <TouchableOpacity onPress={() => deleteAppointment(item.id)}>
                  <Text style={styles.delete}>Delete</Text>
                </TouchableOpacity>
              </View>
            )}
          />
          <TouchableOpacity style={styles.addButton} onPress={() => setShowForm(true)}>
            <Text style={styles.addButtonText}>Add New Appointment</Text>
          </TouchableOpacity>
        </>
      ) : (
        <View style={styles.form}>
          <Picker
            selectedValue={patientId}
            onValueChange={(itemValue) => setPatientId(itemValue)}
            style={styles.picker}
          >
            <Picker.Item label="Select Patient" value="" />
            {patients.map(p => (
              <Picker.Item key={p.id} label={p.name} value={p.id} />
            ))}
          </Picker>
          <TextInput
            style={styles.input}
            placeholder="Date (YYYY-MM-DD)"
            value={date}
            onChangeText={setDate}
          />
          <TextInput
            style={styles.input}
            placeholder="Time (HH:MM)"
            value={time}
            onChangeText={setTime}
          />
          <TextInput
            style={styles.input}
            placeholder="Notes"
            value={notes}
            onChangeText={setNotes}
          />
          <Button title="Add Appointment" onPress={handleAddAppointment} />
          <Button title="Cancel" onPress={() => setShowForm(false)} />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, padding: 10},
  title: {fontSize: 24, fontWeight: 'bold', textAlign: 'center'},
  appointmentItem: {padding: 10, borderBottomWidth: 1, marginBottom: 10},
  delete: {color: 'red', marginTop: 5},
  addButton: {backgroundColor: 'blue', padding: 10, alignItems: 'center', marginTop: 10},
  addButtonText: {color: 'white'},
  form: {flex: 1, justifyContent: 'center'},
  input: {borderWidth: 1, padding: 8, marginVertical: 5},
  picker: {borderWidth: 1, marginVertical: 5},
});

export default Appointments;
