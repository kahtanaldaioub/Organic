export const getStoredValue = (key) => localStorage.getItem(key);

export const setStoredValue = (key, value) => localStorage.setItem(key, value);

export const removeStoredValue = (key) => localStorage.removeItem(key);

export const getStoredJson = (key) => {
  const value = getStoredValue(key);
  return value ? JSON.parse(value) : null;
};

export const setStoredJson = (key, value) => {
  setStoredValue(key, JSON.stringify(value));
};
