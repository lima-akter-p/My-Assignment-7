import React, { use } from 'react';
import PassangerCard from '../PassangerCard/PassangerCard';


const Ticket = ({ TicketPromise, }) => {

  const ticketData = use(TicketPromise)
  console.log(ticketData)
  return (

    <div className="flex flex-col md:flex-row">
      <div className="  ">
        <p className="  mt-5 font-bold text-2xl text-gray-700 text-left" >Customers Ticket</p>

        <div className="mt-5 max-w-[1000px]  bg-gray-100 grid sm:grid-cols-1 md:grid-cols-2 gap-7">
          {
            ticketData.map(ticket =><PassangerCard ticket={ticket}></PassangerCard>)
          }
        </div>





      </div>

      <div className=" ">
        <div>
          <p className="font-bold text-2xl text-gray-700 ">Task Status</p>
          <p className="text-gray-500">Select a ticket to add to Task Status</p>


        </div>
        <div>
          <p className="font-bold text-2xl text-gray-700 ">Resolve Task</p>
          <p className="text-gray-500">No resolved tasks yet.</p>
        </div>

      </div>
    </div>

  );
};

export default Ticket;