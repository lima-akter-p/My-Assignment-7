import React from 'react';

const Card = () => {
    return (
      <section className=" p-10 sm:mx-w-[100%] md:mx-w-[1300px] mx-auto bg-gray-100">
           <div className="  sm:items-center md:flex sm:flex-col-1  gap-10 ">
              <div className="card1 md:w-[500px] sm:[100%]">
               <h3 className="text-white font-semibold">In-progress</h3>
               <p className="text-white text-3xl font-bold">0</p>

              </div>
              <div className="card2 md:w-[500px] sm:[100%]">
              <h3 className="text-white font-semibold">Resolve</h3>
              <p className="text-white text-3xl font-bold">0</p>

              </div>
         </div>

      </section> 
    );
};

export default Card;