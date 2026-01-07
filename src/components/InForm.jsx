import  { useContext} from 'react'
import { Entry } from '../context/Entry'

const InForm = () => {
    const {userName,setUserName}=useContext(Entry)

    
  return (
    <>
    <div>
        <h2> create form</h2>
        <input onChange={(e)=>setUserName(e.target.value)} type='text'  placeholder='enter name' value={userName}/>
      
        
    </div>
    </>
  )
}

export default InForm