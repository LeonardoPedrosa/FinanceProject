import React, { createContext, useContext, useState } from 'react'

interface VisibilityContextValue {
  valuesVisible: boolean
  toggleVisibility: () => void
}

const VisibilityContext = createContext<VisibilityContextValue>({
  valuesVisible: true,
  toggleVisibility: () => {},
})

export const VisibilityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [valuesVisible, setValuesVisible] = useState(() => {
    return localStorage.getItem('valuesVisible') !== 'false'
  })

  const toggleVisibility = () => {
    setValuesVisible((v) => {
      const next = !v
      localStorage.setItem('valuesVisible', String(next))
      return next
    })
  }

  return (
    <VisibilityContext.Provider value={{ valuesVisible, toggleVisibility }}>
      {children}
    </VisibilityContext.Provider>
  )
}

export const useVisibility = () => useContext(VisibilityContext)
