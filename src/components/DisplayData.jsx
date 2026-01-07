import  { useContext } from 'react'
import { Entry } from '../context/Entry'


const DisplayData = () => {
    const {userName}=useContext(Entry)
  return (
    <>
    <div>
      
        <h1>enter data</h1>
        <p>Name:{userName}</p>
        
    </div>
    </>
  )
}

export default DisplayData