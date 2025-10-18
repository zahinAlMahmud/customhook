import { useState, useEffect } from "react";

function getSaveValue(key, intialValue) {
  const savedValue = JSON.parse(localStorage.getItem(key));
  if (savedValue) return savedValue;

  if (intialValue instanceof Function) return intialValue();
  return intialValue;
}

export default function useLocalStorage(key, intialValue) {
  const [value, setValue] = useState(() => {
    return getSaveValue(key, intialValue);
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [value]);
  return [value, setValue];
}
