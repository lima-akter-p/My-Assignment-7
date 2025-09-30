import React from 'react';
import myImg4 from "../../assets/Ellipse 22.png"
import myImg5 from "../../assets/tolo.png"



const PassangerCard = ({ticket}) => {

 

   
    return (
          
            <div className="  card  p-5 md:w-[500px] sm:w-[100%] bg-white shadow-xl">
                <div className="flex items-center justify-between">

                <h3 className="text-xl font-bold">{ticket.title}</h3>
                <div className="flex gap-2 bg-green-200 p-2 items-center rounded-2xl ">
                  <span><img src={myImg4} /></span>
                  <span  className="text-base font-medium">
                    {ticket.status}
                    
                  </span>
                  <button  className=" text-xl font-bold"> Open</button>
                </div>

                

               </div>
               <p className="p-2 text-gray-500">{ticket.description}</p>
               <div className="flex justify-between">

                <div className="flex gap-1">
                  <p className="text-gray-500">{ticket.id}</p>
                  <h3 className="text-red-400">{ticket.priority}</h3>
                </div>
                <div className="flex gap-1">
                  <p className="text-gray-500">{ticket.customer}</p>
                  <img src={myImg5} />
                  <p className="text-gray-500">{ticket.createdAt}</p>

                </div>
              </div>

            </div>
          
        );
};

export default PassangerCard;