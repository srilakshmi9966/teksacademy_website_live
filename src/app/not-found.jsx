import { Home, Search } from 'lucide-react';
import Link from "next/link";

const NotFound= () => {
  return (
    <div className="h-[600px] bg-white flex items-center justify-center p-6">
      <div className="max-w-2xl w-full h-[350px] bg-white/80 backdrop-blur-lg rounded-2xl shadow-2xl p-8 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#2A619D] to-[#FE543D]" />
        <div className="absolute -left-4 -top-4 w-24 h-24 bg-[#2A619D] rounded-full opacity-20 animate-pulse" />
        <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-[#FE543D] rounded-full opacity-20 animate-pulse delay-300" />
        
        <div className="relative">
          {/* 404 with animated search icon */}
          <div className="flex items-center justify-center mb-8 relative">
            <h1 className="text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#2A619D] to-[#2A619D]">
              4
            </h1>
            <div className="relative mx-4">
              <Search 
                className="w-20 h-20 text-[#2A619D] animate-bounce"
                
              />
            </div>
            <h1 className="text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#2A619D] to-[#2A619D]">
              4
            </h1>
          </div>

          {/* Message */}
          <div className="text-center mb-12">
            <h2 className="text-2xl font-medium text-gray-800 mb-4">
              Oops! The page you are looking for doesn't Exist 
            </h2>
            {/* <p className="text-gray-600">
              The page you're looking for has gone exploring. Let's get you back on track!
            </p> */}
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/">
              <button className="group bg-gradient-to-r from-[#FE543D] to-[#FE543D] text-white px-6 py-3 rounded-lg hover:shadow-lg transition-all duration-300 flex items-center space-x-2">
                <Home className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                <span>Return Home</span>
              </button>
            </Link>
            
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;