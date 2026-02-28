import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Home from './pages/Home'
import { ProtectedRoute } from './components/ProtectedRoute'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminUsers from './pages/admin/AdminUsers'
import DoctorDashboard from './pages/doctor/DoctorDashboard'
import ReceptionistDashboard from './pages/receptionist/ReceptionistDashboard'
import PatientDashboard from './pages/patient/PatientDashboard'
import PatientProfile from './pages/patient/PatientProfile'
import PatientsList from './pages/PatientsList'
import PatientForm from './pages/PatientForm'
import PatientDetail from './pages/PatientDetail'
import AppointmentsList from './pages/AppointmentsList'
import AppointmentForm from './pages/AppointmentForm'
import PrescriptionsList from './pages/PrescriptionsList'
import PrescriptionDetail from './pages/PrescriptionDetail'
import PrescriptionForm from './pages/PrescriptionForm'
import AiSymptomChecker from './pages/AiSymptomChecker'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboard /></ProtectedRoute>} />
      <Route path="/admin/patients" element={<ProtectedRoute allowedRoles={['admin']}><PatientsList /></ProtectedRoute>} />
      <Route path="/admin/patients/new" element={<ProtectedRoute allowedRoles={['admin']}><PatientForm /></ProtectedRoute>} />
      <Route path="/admin/patients/:id" element={<ProtectedRoute allowedRoles={['admin']}><PatientDetail /></ProtectedRoute>} />
      <Route path="/admin/patients/:id/edit" element={<ProtectedRoute allowedRoles={['admin']}><PatientForm /></ProtectedRoute>} />
      <Route path="/admin/appointments" element={<ProtectedRoute allowedRoles={['admin']}><AppointmentsList /></ProtectedRoute>} />
      <Route path="/admin/appointments/new" element={<ProtectedRoute allowedRoles={['admin']}><AppointmentForm /></ProtectedRoute>} />
      <Route path="/admin/appointments/:id" element={<ProtectedRoute allowedRoles={['admin']}><AppointmentForm /></ProtectedRoute>} />
      <Route path="/admin/users" element={<ProtectedRoute allowedRoles={['admin']}><AdminUsers /></ProtectedRoute>} />
      <Route path="/admin/prescriptions/:id" element={<ProtectedRoute allowedRoles={['admin']}><PrescriptionDetail /></ProtectedRoute>} />

      <Route path="/doctor" element={<ProtectedRoute allowedRoles={['doctor']}><DoctorDashboard /></ProtectedRoute>} />
      <Route path="/doctor/patients" element={<ProtectedRoute allowedRoles={['doctor']}><PatientsList /></ProtectedRoute>} />
      <Route path="/doctor/patients/:id" element={<ProtectedRoute allowedRoles={['doctor']}><PatientDetail /></ProtectedRoute>} />
      <Route path="/doctor/appointments" element={<ProtectedRoute allowedRoles={['doctor']}><AppointmentsList /></ProtectedRoute>} />
      <Route path="/doctor/appointments/new" element={<ProtectedRoute allowedRoles={['doctor']}><AppointmentForm /></ProtectedRoute>} />
      <Route path="/doctor/appointments/:id" element={<ProtectedRoute allowedRoles={['doctor']}><AppointmentForm /></ProtectedRoute>} />
      <Route path="/doctor/prescriptions" element={<ProtectedRoute allowedRoles={['doctor']}><PrescriptionsList /></ProtectedRoute>} />
      <Route path="/doctor/prescriptions/new" element={<ProtectedRoute allowedRoles={['doctor']}><PrescriptionForm /></ProtectedRoute>} />
      <Route path="/doctor/prescriptions/:id" element={<ProtectedRoute allowedRoles={['doctor']}><PrescriptionDetail /></ProtectedRoute>} />
      <Route path="/doctor/ai" element={<ProtectedRoute allowedRoles={['doctor']}><AiSymptomChecker /></ProtectedRoute>} />

      <Route path="/receptionist" element={<ProtectedRoute allowedRoles={['receptionist']}><ReceptionistDashboard /></ProtectedRoute>} />
      <Route path="/receptionist/patients" element={<ProtectedRoute allowedRoles={['receptionist']}><PatientsList /></ProtectedRoute>} />
      <Route path="/receptionist/patients/new" element={<ProtectedRoute allowedRoles={['receptionist']}><PatientForm /></ProtectedRoute>} />
      <Route path="/receptionist/patients/:id" element={<ProtectedRoute allowedRoles={['receptionist']}><PatientDetail /></ProtectedRoute>} />
      <Route path="/receptionist/patients/:id/edit" element={<ProtectedRoute allowedRoles={['receptionist']}><PatientForm /></ProtectedRoute>} />
      <Route path="/receptionist/appointments" element={<ProtectedRoute allowedRoles={['receptionist']}><AppointmentsList /></ProtectedRoute>} />
      <Route path="/receptionist/appointments/new" element={<ProtectedRoute allowedRoles={['receptionist']}><AppointmentForm /></ProtectedRoute>} />
      <Route path="/receptionist/appointments/:id" element={<ProtectedRoute allowedRoles={['receptionist']}><AppointmentForm /></ProtectedRoute>} />
      <Route path="/receptionist/prescriptions/:id" element={<ProtectedRoute allowedRoles={['receptionist']}><PrescriptionDetail /></ProtectedRoute>} />

      <Route path="/patient" element={<ProtectedRoute allowedRoles={['patient']}><PatientDashboard /></ProtectedRoute>} />
      <Route path="/patient/profile" element={<ProtectedRoute allowedRoles={['patient']}><PatientProfile /></ProtectedRoute>} />
      <Route path="/patient/appointments" element={<ProtectedRoute allowedRoles={['patient']}><AppointmentsList /></ProtectedRoute>} />
      <Route path="/patient/prescriptions" element={<ProtectedRoute allowedRoles={['patient']}><PrescriptionsList /></ProtectedRoute>} />
      <Route path="/patient/prescriptions/:id" element={<ProtectedRoute allowedRoles={['patient']}><PrescriptionDetail /></ProtectedRoute>} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
