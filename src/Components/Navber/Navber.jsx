import React from 'react';

const Navber = () => {
    return (
            <div className="md:mx-w-[1300px] sm:[100%] sm:gap-0 mx-auto items-center justify-between navbar ">
              <a className=" text-xl font-bold">CS — Ticket System</a>
              <div className="">
               <ul className="flex text-gray-600   gap-3 items-center">
                <li>Home</li>
                <li>FAQ</li>
                <li>Changelog</li>
                <li>Blog</li>
                <li>Download</li>
                <li>Contact</li>
                <button className="btn btn-primary">+New Ticket</button>
               </ul>
            
           
              </div>
       
          </div>  
    );
};

export default Navber;