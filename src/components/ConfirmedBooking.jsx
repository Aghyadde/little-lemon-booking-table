export default function ConfirmedBooking({ booking, onReset }) {
  return (
    <section className="confirmed" aria-labelledby="confirmed-title">
      <div className="confirmed-card">
        <p className="eyebrow">Reservation confirmed</p>
        <h2 id="confirmed-title">Thank you, {booking.name}!</h2>
        <p>
          Your table for <strong>{booking.guests}</strong> guest(s) is booked on{" "}
          <strong>{booking.date}</strong> at <strong>{booking.time}</strong>.
        </p>
        <ul>
          <li>Occasion: {booking.occasion}</li>
          <li>Seating: {booking.seating}</li>
          {booking.request && <li>Request: {booking.request}</li>}
        </ul>
        <button type="button" onClick={onReset}>Make another booking</button>
      </div>
    </section>
  );
}
