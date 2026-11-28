"use client"
import { createContext, useContext, useState } from 'react';
 
const ThemeContext = createContext();

export const useThemeContext=()=>useContext(ThemeContext)


export function ThemeContextProvider({children}){
  const [theme, setTheme] = useState('claire');
  return (
     <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}
