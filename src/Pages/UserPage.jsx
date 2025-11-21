import React from "react";
import SideBar from "../components/SideBar";
import Header from "../components/Header";
import { Button, Card } from "flowbite-react";
import { Link } from "react-router-dom";



const UserPage = () => {
 
  return (
    <>
      <div className="grid grid-cols-[1fr_7fr] gap-x-2">
        <div className="">
          <SideBar />
        </div>
        <div className="">
          <Header />
          <div className="p-4 mt-10">
            <Card>
              <div className="flex justify-between items-center">
                <div className="flex">
                  <input type="text" placeholder="Search The Product" className="text-black p-2 w-100 bg-sky-50 rounded-l-lg" />
                  <button className="text-white bg-slate-800 p-2 px-5 font-medium rounded-r-lg">Search</button>
                </div>

                <Button className="text-white bg-slate-800 p-2 px-5 font-medium">
                  <Link to={'/user/create'}> Create Product</Link>
                 
                </Button>
                
                
              </div>

              <div className="flex justify-center items-center my-5">
               
              </div>
            </Card>
          </div>
        </div>
      </div>
      

      
    </>
  );
};

export default UserPage;
