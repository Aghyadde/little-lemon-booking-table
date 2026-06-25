import { useMemo, useState } from "react";

const today = new Date().toISOString().split("T")[0];

export default function BookingForm({ availableTimes, dispatch, submitForm }) {
  const [formData, setFormData] = useState({
    date: today,
    time: availableTimes[0] || "",
    guests: "2",
    occasion: "Birthday",
    seating: "Indoor",
    name: "",
    email: "",
    request: "",
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const bookingSummary = useMemo(() => {
    return `${formData.guests} guest(s), ${formData.seating.toLowerCase()} seating`;
  }, [formData.guests, formData.seating]);

  function validate(values) {
    const nextErrors = {};

    if (!values.date) nextErrors.date = "Please choose a date.";
    if (!values.time) nextErrors.time = "Please choose an available time.";

    const guests = Number(values.guests);
    if (!guests || guests < 1 || guests > 10) {
      nextErrors.guests = "Guests must be between 1 and 10.";
    }

    if (!values.name.trim()) nextErrors.name = "Please enter your name.";

    if (!values.email.includes("@") || !values.email.includes(".")) {
      nextErrors.email = "Please enter a valid email.";
    }

    return nextErrors;
  }

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((current) => {
      const updated = { ...current, [name]: value };

      if (name === "date") {
        dispatch({ type: "dateChanged", date: value });
        updated.time = "";
      }

      return updated;
    });
  }

  function handleBlur(event) {
    setTouched((current) => ({ ...current, [event.target.name]: true }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = validate(formData);
    setErrors(nextErrors);
    setTouched({
      date: true,
      time: true,
      guests: true,
      name: true,
      email: true,
    });

    if (Object.keys(nextErrors).length === 0) {
      submitForm(formData);
    }
  }

  function showError(field) {
    return touched[field] && errors[field];
  }

  return (
    <section className="booking-section" id="booking" aria-labelledby="booking-title">
      <div className="booking-copy">
        <p className="eyebrow">Table reservation</p>
        <h2 id="booking-title">Book your table</h2>
        <p>
          Pick a date and time. This form keeps the steps simple, but still
          checks the important fields before booking.
        </p>

        <div className="summary-box" aria-live="polite">
          <strong>Current choice</strong>
          <span>{bookingSummary}</span>
        </div>
      </div>

      <form className="booking-form" onSubmit={handleSubmit} noValidate>
        <label htmlFor="res-date">Choose date</label>
        <input
          type="date"
          id="res-date"
          name="date"
          value={formData.date}
          min={today}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={Boolean(showError("date"))}
          aria-describedby={showError("date") ? "date-error" : undefined}
        />
        {showError("date") && <p className="error" id="date-error">{errors.date}</p>}

        <label htmlFor="res-time">Choose time</label>
        <select
          id="res-time"
          name="time"
          value={formData.time}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={Boolean(showError("time"))}
          aria-describedby={showError("time") ? "time-error" : undefined}
        >
          <option value="">Select a time</option>
          {availableTimes.map((time) => (
            <option key={time} value={time}>{time}</option>
          ))}
        </select>
        {showError("time") && <p className="error" id="time-error">{errors.time}</p>}

        <label htmlFor="guests">Number of guests</label>
        <input
          type="number"
          id="guests"
          name="guests"
          min="1"
          max="10"
          value={formData.guests}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={Boolean(showError("guests"))}
          aria-describedby={showError("guests") ? "guests-error" : undefined}
        />
        {showError("guests") && <p className="error" id="guests-error">{errors.guests}</p>}

        <label htmlFor="occasion">Occasion</label>
        <select
          id="occasion"
          name="occasion"
          value={formData.occasion}
          onChange={handleChange}
        >
          <option>Birthday</option>
          <option>Anniversary</option>
          <option>Business dinner</option>
          <option>Casual meal</option>
        </select>

        <fieldset>
          <legend>Seating preference</legend>
          <label className="radio-row">
            <input
              type="radio"
              name="seating"
              value="Indoor"
              checked={formData.seating === "Indoor"}
              onChange={handleChange}
            />
            Indoor
          </label>
          <label className="radio-row">
            <input
              type="radio"
              name="seating"
              value="Patio"
              checked={formData.seating === "Patio"}
              onChange={handleChange}
            />
            Patio
          </label>
        </fieldset>

        <label htmlFor="name">Name</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={Boolean(showError("name"))}
          aria-describedby={showError("name") ? "name-error" : undefined}
        />
        {showError("name") && <p className="error" id="name-error">{errors.name}</p>}

        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={Boolean(showError("email"))}
          aria-describedby={showError("email") ? "email-error" : undefined}
        />
        {showError("email") && <p className="error" id="email-error">{errors.email}</p>}

        <label htmlFor="request">Special request, optional</label>
        <textarea
          id="request"
          name="request"
          rows="4"
          value={formData.request}
          onChange={handleChange}
          placeholder="Example: high chair, quiet table, allergy note"
        />

        <button type="submit" aria-label="Make your reservation">
          Reserve table
        </button>
      </form>
    </section>
  );
}
