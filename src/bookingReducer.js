import { fetchAPI } from "./api.js";

export function initializeTimes() {
  const today = new Date().toISOString().split("T")[0];
  return fetchAPI(today);
}

export function updateTimes(state, action) {
  if (action.type === "dateChanged") {
    return fetchAPI(action.date);
  }

  return state;
}
