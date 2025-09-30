import React from 'react';
import myImg from "../../assets/Group.png"
import myImg1 from "../../assets/fi_145807.png"
import myImg2 from "../../assets/fi_5968764.png"
import myImg3 from "../../assets/fi_6244710.png"

const Footer = () => {
return (
      <footer className=" mt-20 md:w-[1350px] sm:w-[100%] md:h-[300px] sm:h-[600px] bg-black pt-5 p-15">
         <div className=" mx-auto md:flex sm:flex-col-4 justify-between">
           <div className="w-[200px]">
            <h3 className="text-white">CS — Ticket System</h3>
            <p className="text-gray-500">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>

           </div>
           <div>
            <p className="text-white">Company</p>
            <p className="text-gray-500">About Us</p>
            <p className="text-gray-500"> Our Mission</p>
            <p className="text-gray-500">Contact Saled</p>


           </div>

           <div>
            <p className="text-white">Services</p>
            <p className="text-gray-500"> Products & Services</p>
            <p className="text-gray-500">Customer Stories</p>
            <p className="text-gray-500">Download Apps</p>



           </div>
           <div>
             <p className="text-white">Information</p>
            <p className="text-gray-500">Privacy Policy</p>
            <p className="text-gray-500">Terms & Conditions</p>
            <p className="text-gray-500">Join Us</p>

           </div>
           <div>
             <p className="text-white">Social Links</p>
               <div className="mt-2">
                 <div className="flex gap-1 ">
                  <img src={myImg} /><p className="text-gray-500">@CS — Ticket System</p>
                 </div>
                 <div className="flex gap-1 mt-2">
                 <img src={myImg1} />
                 <p className="text-gray-500">@CS — Ticket System</p>

                 </div>
                 <div className="flex gap-1 mt-2">
                 <img src={myImg2} />
                 <p className="text-gray-500">@CS — Ticket System</p>

                 </div>
                 <div className="flex gap-1 mt-2">
                 <img src={myImg3} />
                 <p className="text-gray-500"> support@cst.com</p>

               </div>
               </div>
              
             
             

             

           </div>
         
           
        
           </div>
        
       </footer> 
     );
};

export default Footer;