import React from "react";
// import image
const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex">
      <div className="w-screen h-screen md:w-[60vw] px-12 pt-8 pb-12">
        <h2 className="text-lg font-medium text-black ">Task Manager</h2>
        {children}
      </div>
        {/* bg-url */}
      <div className="hidden md:flex w-[40vw] h-screen items-center justify-center bg-blue-500 bg-cover bg-no-repeat bg-center overflow-hidden  ">
        <img src="" className="w-64 lg:w-[90%]" />
      </div>
    </div>
  );
};

export default AuthLayout;
