// Small mock API used for the capstone-style booking form.
// It gives different available times for different dates.

export function seededRandom(seed) {
  let number = seed % 2147483647;
  if (number <= 0) number += 2147483646;

  return function () {
    number = (number * 16807) % 2147483647;
    return (number - 1) / 2147483646;
  };
}

export function fetchAPI(date) {
  const result = [];
  const seed = new Date(date).getDate() + new Date(date).getMonth() * 31;
  const random = seededRandom(seed);

  for (let hour = 17; hour <= 22; hour++) {
    if (random() > 0.35) result.push(`${hour}:00`);
    if (random() > 0.55) result.push(`${hour}:30`);
  }

  return result.length ? result : ["17:30", "19:00", "20:30"];
}

export function submitAPI(formData) {
  // Mock submit. In a real app this would send the data to a server.
  return Boolean(formData.date && formData.time && formData.guests);
}
