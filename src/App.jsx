import { useReducer, useState } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import BookingForm from "./components/BookingForm.jsx";
import ConfirmedBooking from "./components/ConfirmedBooking.jsx";
import Footer from "./components/Footer.jsx";
import { initializeTimes, updateTimes } from "./bookingReducer.js";
import { submitAPI } from "./api.js";

export default function App() {
  const [availableTimes, dispatch] = useReducer(updateTimes, [], initializeTimes);
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  function submitForm(formData) {
    const success = submitAPI(formData);

    if (success) {
      setConfirmedBooking(formData);
      localStorage.setItem("little-lemon-last-booking", JSON.stringify(formData));
    }

    return success;
  }

  function resetBooking() {
    setConfirmedBooking(null);
  }

  return (
    <>
      <Header />

      <main>
        <Hero />

        {confirmedBooking ? (
          <ConfirmedBooking booking={confirmedBooking} onReset={resetBooking} />
        ) : (
          <BookingForm
            availableTimes={availableTimes}
            dispatch={dispatch}
            submitForm={submitForm}
          />
        )}
      </main>

      <Footer />
    </>
  );
}
