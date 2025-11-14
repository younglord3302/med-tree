import {create} from 'zustand';

interface Appointment {
  id: string;
  patientId: string;
  date: string;
  time: string;
  notes: string;
}

interface AppointmentStore {
  appointments: Appointment[];
  addAppointment: (appointment: Omit<Appointment, 'id'>) => void;
  updateAppointment: (id: string, appointment: Partial<Appointment>) => void;
  deleteAppointment: (id: string) => void;
}

export const useAppointmentStore = create<AppointmentStore>((set) => ({
  appointments: [
    { id: '1', patientId: '1', date: '2025-11-15', time: '10:00', notes: 'Checkup' },
    { id: '2', patientId: '2', date: '2025-11-16', time: '14:00', notes: 'Follow-up' },
  ],
  addAppointment: (appointment) =>
    set((state) => ({
      appointments: [...state.appointments, { ...appointment, id: Date.now().toString() }],
    })),
  updateAppointment: (id, updatedFields) =>
    set((state) => ({
      appointments: state.appointments.map((a) =>
        a.id === id ? { ...a, ...updatedFields } : a
      ),
    })),
  deleteAppointment: (id) =>
    set((state) => ({
      appointments: state.appointments.filter((a) => a.id !== id),
    })),
}));
