import React, { useState } from 'react'
import StorageContext from './StorageContext'


const StorageState = ({children}) => {
    const [userRole, setUserRole]= useState(null)
   
    console.log(userRole)
  return (
  <StorageContext.Provider value={{userRole,setUserRole}}>
{children}
  </StorageContext.Provider>
  )
}

export default StorageState
