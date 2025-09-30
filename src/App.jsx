

import './App.css' 
import Card from './Components/Card/Card'
import Ticket from './Components/Ticket/Ticket'
import Navber from './Components/Navber/Navber'
import Taskbur from './Components/Taskbur/Taskbur'
import TaskResolve from './Components/TaskResolve/TaskResolve'
import { Suspense, } from 'react'
import Footer from './Components/Footer/Footer'
import ExtraFooter from './Components/ExtraFooter/ExtraFooter'





const fetchTicket = async () => {
 const res = await fetch("/ticket.json")
 return res.json()
}



function App() {
  
 
  const TicketPromise = fetchTicket()



 


 return (
    <>
          
     <Navber></Navber>
     <Card></Card>
     <Suspense fallback={<span className="loading loading-spinner loading-xl"></span>}>
     <Ticket TicketPromise={TicketPromise}></Ticket>
     </Suspense>
     
     <Taskbur></Taskbur>
     <TaskResolve></TaskResolve>
     <Footer></Footer>
     <ExtraFooter></ExtraFooter>
     
    
     
      


    

       

    


      
     
    </>
  )
}

export default App
