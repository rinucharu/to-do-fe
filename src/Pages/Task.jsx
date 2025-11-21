import React from "react";
import SideBar from "../components/SideBar";
import Header from "../components/Header";
import { Button, Card } from "flowbite-react";
import { Link } from "react-router-dom";


const Task = () => {
  return (
    <>
      <div className="grid grid-cols-[1fr_7fr] gap-x-2">
        <div className="">
          <SideBar />
        </div>
        <div className="">
          <Header />

          <div className="p-4">
            <Card className="p-4 py-7 w-full">
              <div className="flex justify-between items-center">
                <div className="flex">
                  <input
                    type="text"
                    className="text-black font-medium p-2 bg-white rounded-l-lg w-75 border border-blue-200"
                    placeholder="Search here"
                    name=""
                    id=""
                  />
                  <Button className="text-white bg-blue-600 p-2 px-5 rounded-r-lg">
                    Search
                  </Button>
                </div>
                <div className="">
                  <Button className="text-white bg-blue-600 p-2 px-5 rounded-r-lg">
                    <Link className="" to={"/list/create"}>
                      {" "}
                      Create Task
                    </Link>
                  </Button>
                </div>
              </div>
            </Card>

            {/* Table Example */}
            <div className="bg-white shadow rounded-xl mt-5 p-5 overflow-x-auto">
              <h2 className="text-lg font-bold mb-4">Recent Users</h2>

              <table className="w-full text-left text-gray-700">
                <thead>
                  <tr className="border-b">
                    <th className="py-2">Name</th>
                    <th className="py-2">Email</th>
                    <th className="py-2">Role</th>
                    <th className="py-2">Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="py-3">John Doe</td>
                    <td>john@example.com</td>
                    <td>User</td>
                    <td>
                      <span className="text-green-600 font-medium">Active</span>
                    </td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-3">Sarah Smith</td>
                    <td>sarah@example.com</td>
                    <td>Admin</td>
                    <td>
                      <span className="text-blue-600 font-medium">Pending</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3">Michael Lee</td>
                    <td>mike@example.com</td>
                    <td>Editor</td>
                    <td>
                      <span className="text-red-600 font-medium">Blocked</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Task;
