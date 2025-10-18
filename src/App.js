import React from "react";

import useLocalStorage from "./LocalStorage";
import useUpdateLogger from "./useUpdateLogger";
export const App = () => {
  const [name, setUsername] = useLocalStorage("name", "");
  useUpdateLogger(name);
  return (
    <input
      type="text"
      value={name}
      onChange={(e) => setUsername(e.target.value)}
    />
  );
};
export default App;
