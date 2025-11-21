import React from "react";
import Ill from "../assets/ill.png"; // adjust path according to your folder
import Header from "../components/Header";

const Landing = () => {
  return (
    <>
    <Header/>
      <div className="min-h-[90vh] bg-slate-900 text-white flex items-center">
        <div className="container mx-auto px-6 py-12">

          {/* Grid for large screens, stacked on small */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

            {/* LEFT SECTION */}
            <div className="space-y-6">

              <h1 className="font-bold text-4xl md:text-5xl leading-tight">
                CURD APPLICATION
              </h1>

              <p className="text-gray-200 font-medium">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Magnam numquam dicta culpa minima laborum perspiciatis
                reprehenderit velit minima consequuntur.
              </p>

              {/* Search Box */}
              <div className="flex w-full">
                <input
                  type="text"
                  placeholder="Search here..."
                  className="flex-1 bg-white p-3 text-black rounded-l-lg outline-none"
                />
                <button className="bg-blue-600 text-white font-medium px-6 rounded-r-lg hover:bg-blue-700">
                  Search
                </button>
              </div>

            </div>

            {/* RIGHT SECTION (IMAGE) */}
            <div className="flex justify-center">
              <img
                src={Ill}
                alt="Illustration"
                className="w-full max-w-sm md:max-w-lg drop-shadow-xl object-contain img"
              />
            </div>

          </div>

        </div>
      </div>
    </>
  );
};

export default Landing;
