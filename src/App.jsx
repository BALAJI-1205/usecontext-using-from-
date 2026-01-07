import InForm from "./components/InForm"
import DisplayData from "./components/DisplayData"
import UserProvider from "./provider/UserProvider"
const App=()=>{
  
  return(
    <>
    <UserProvider>
      <InForm/>
      <DisplayData/>
    </UserProvider>
     
    
  
    
    </>
  )
}
export default App