import React from "react";
import {
  Sidebar,
  SidebarItem,
  SidebarItemGroup,
  SidebarItems,
  SidebarLogo,
} from "flowbite-react";

import {
  HiArrowSmRight,
  HiChartPie,
  HiShoppingBag,
  HiUser,
  HiTable,
} from "react-icons/hi";
import { Users } from "lucide-react";
import { Link } from "react-router-dom";

const SideBar = () => {
  return (
    <Sidebar
      aria-label="Sidebar Navigation"
      className="
        shadow-xl 
        shadow-gray-300
        bg-white 
        min-h-screen 
        sticky 
        top-0 
        w-64          
        border-r 
        border-gray-200 
        rounded-none
        p-4
      "
    >
      {/* Logo Section */}
      <SidebarLogo
        img="https://www.shutterstock.com/image-vector/crud-create-read-update-delete-600nw-2491186247.jpg"
        imgAlt="Logo"
        className="w-12 h-12"
      >
        <span className="text-3xl font-extrabold tracking-wide">CRUD</span>
      </SidebarLogo>

   
      <SidebarItems className="mt-10">
        <SidebarItemGroup>

          <SidebarItem
            icon={HiChartPie}
            className="hover:bg-gray-100 py-3 rounded-lg transition-all"
          >
            <Link to="/dashboard" className="font-medium text-lg">
              Dashboard
            </Link>
          </SidebarItem>

          <SidebarItem
            icon={Users}
            className="hover:bg-gray-100 py-3 rounded-lg transition-all"
          >
            <Link to="/user" className="font-medium text-lg">
              Users
            </Link>
          </SidebarItem>

          <SidebarItem
            icon={HiShoppingBag}
            className="hover:bg-gray-100 py-3 rounded-lg transition-all"
          >
            <Link to="/product" className="font-medium text-lg">
           List
            </Link>
          </SidebarItem>

       
          <div className="pt-4 mt-4 border-t border-gray-200">

            <SidebarItem
              icon={HiArrowSmRight}
              className="hover:bg-gray-100 py-3 rounded-lg transition-all"
            >
              <Link to="/login" className="font-medium text-lg">
                Sign In
              </Link>
            </SidebarItem>

            <SidebarItem
              icon={HiTable}
              className="hover:bg-gray-100 py-3 rounded-lg transition-all"
            >
              <Link to="/register" className="font-medium text-lg">
                Sign Up
              </Link>
            </SidebarItem>

          </div>
        </SidebarItemGroup>
      </SidebarItems>
    </Sidebar>
  );
};

export default SideBar;
