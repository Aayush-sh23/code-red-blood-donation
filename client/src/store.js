// src/store.js
export const globalStore = {
  incomingPatientRequests: [],
  incomingDonorAppointments: [],

  addPatientRequest(request) {
    this.incomingPatientRequests = [request, ...this.incomingPatientRequests];
  },

  addDonorAppointment(appt) {
    this.incomingDonorAppointments = [appt, ...this.incomingDonorAppointments];
  },

  acceptPatientRequest(id) {
    this.incomingPatientRequests = this.incomingPatientRequests.map(req =>
      req.id === id ? { ...req, status: 'Accepted' } : req
    );
  },

  declinePatientRequest(id) {
    this.incomingPatientRequests = this.incomingPatientRequests.filter(req => req.id !== id);
  },

  acceptDonorAppointment(id) {
    this.incomingDonorAppointments = this.incomingDonorAppointments.map(appt =>
      appt.id === id ? { ...appt, status: 'Accepted' } : appt
    );
  },

  declineDonorAppointment(id) {
    this.incomingDonorAppointments = this.incomingDonorAppointments.filter(appt => appt.id !== id);
  }
};