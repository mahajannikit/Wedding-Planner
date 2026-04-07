// utils/syncLocalStorage.js

export const loadState = () => {
  if (typeof window === "undefined") {
    return undefined; // or your initial state if needed
  }
  try {
    const serializedState = localStorage.getItem("state");
    if (serializedState === null) {
      return undefined; // or your initial state if needed
    }
    return JSON.parse(serializedState);
  } catch (err) {
    return undefined; // or your initial state if needed
  }
};

export const saveState = (state) => {
  try {
    if (typeof window === "undefined") {
      return;
    }
    const serializedState = JSON.stringify(state);
    localStorage.setItem("state", serializedState);
  } catch (err) {
    // Handle write errors or ignore
  }
};
