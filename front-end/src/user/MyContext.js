// MyContext.js
import React, { createContext, useState } from 'react';

// Create the context
const MyContext = createContext();

// Create a provider component that will wrap your app and provide the context value
const MyProvider = ({ children }) => {
  const [value, setValue] = useState('Some Value');

  // The value to be shared across the app
  return (
    <MyContext.Provider value={{ value, setValue }}>
      {children}
    </MyContext.Provider>
  );
};

export { MyContext, MyProvider };
