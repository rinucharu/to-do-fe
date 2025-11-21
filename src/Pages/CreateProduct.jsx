import React from "react";
import SideBar from "../components/SideBar";
import Header from "../components/Header";
import { Button, Card, Label, Select } from "flowbite-react";


const CreateProduct = () => {
  return (
    <div className="grid grid-cols-[1fr_7fr] gap-x-2">
      <div className="">
        <SideBar />
      </div>
      <div className="">
        <Header />
        <div className="p-4 mt-10">
          <Card>
            <h1 className="text-center font-bold text-black text-3xl">
              Add The  Information
            </h1>

            <div className="flex flex-col justify-center items-center gap-y-4">
              <div className="">
                <input
                  type="text"
                  placeholder="Title"
                  name=""
                  id=""
                  className="bg-gray-50 p-2 text-black rounded-lg shadow w-100"
                />
              </div>
              <div className="">
                <input
                  type="email"
                  placeholder="Description"
                  name=""
                  id=""
                  className="bg-gray-50 p-2 text-black rounded-lg shadow w-100"
                />
              </div>
              <div className="">
                <input
                  type="text"
                  placeholder="deadline"
                  name=""
                  id=""
                  className="bg-gray-50 p-2 text-black rounded-lg shadow w-100"
                />
              </div>

               <div className="flex gap-5">
               
                <div className="max-w-md">
                  <div className="mb-2 block">
                    <Label htmlFor="Status">Status</Label>
                  </div>
                  <Select id="Status" className="">
                  
                    <option>pending</option>
                    <option>Completed</option>
                  </Select>
                </div>
              </div>
              <div className="">
                <Button className=" p-2 text-white bg-slate-800 w-100 ">
                  Add
                </Button>
              </div>
              <div className="">
                <Button className="p-2 text-black bg-slate-100 w-100">
                  Cancel
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CreateProduct;
