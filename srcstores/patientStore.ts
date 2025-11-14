import {create} from 'zustand';

interface Patient {
  id: string;
  name: string;
  age: number;
  condition: string;
}

interface PatientStore {
  patients: Patient[];
  addPatient: (patient: Omit<Patient, 'id'>) => void;
  updatePatient: (id: string, patient: Partial<Patient>) => void;
  deletePatient: (id: string) => void;
}

export const usePatientStore = create<PatientStore>((set) => ({
  patients: [
    { id: '1', name: 'John Doe', age: 30, condition: 'Hypertension' },
    { id: '2', name: 'Jane Smith', age: 25, condition: 'Diabetes' },
  ],
  addPatient: (patient) =>
    set((state) => ({
      patients: [...state.patients, { ...patient, id: Date.now().toString() }],
    })),
  updatePatient: (id, updatedFields) =>
    set((state) => ({
      patients: state.patients.map((p) =>
        p.id === id ? { ...p, ...updatedFields } : p
      ),
    })),
  deletePatient: (id) =>
    set((state) => ({
      patients: state.patients.filter((p) => p.id !== id),
    })),
}));
