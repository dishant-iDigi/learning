import React, { createContext, useEffect, useState } from 'react'
import { getLocalStorage } from '../utils/LocalStorage';

export const authContext = createContext();

const AuthProvider = ({ children }) => {
  const [userData, setUserData] = useState(() => getLocalStorage());

  return (
    <authContext.Provider value={[userData, setUserData]}>
      {children}
    </authContext.Provider>
  )
}

export default AuthProvider
