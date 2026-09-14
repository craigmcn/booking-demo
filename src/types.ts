export interface ReservationDetails {
  partySize: number;
  date: string; // "YYYY-MM-DD"
  time: string; // "HH:MM", 24-hour
  name: string;
  email: string;
  phone: string;
  notes: string;
}

export const emptyReservation: ReservationDetails = {
  partySize: 2,
  date: "",
  time: "",
  name: "",
  email: "",
  phone: "",
  notes: "",
};
