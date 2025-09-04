'use client';

import React, { useState, FormEvent } from "react";
import { IoClose } from "react-icons/io5";
import { FiGlobe } from "react-icons/fi";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import axios from "axios";

interface LoginPopupInterface {
   isOpen: boolean;
   onClose: () => void;
   onSuccess: () => void;
 }


const LoginPopup = ({ isOpen, onClose, onSuccess } : LoginPopupInterface) => {
  const [showPassword, setShowPassword] = useState(false);
  const [credential, setCredential] = useState({
    server_ip_address: "192.168.1.151",
    password: "admin",
  });

  if (!isOpen) return null;

  const submitHandler = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        `http://${credential.server_ip_address}`,
        {
          password: credential.password,
        }
      );
      console.log(response.data);
      onSuccess();
      setCredential({ ...credential, password: "" });
    } catch (error) {
      alert("Gagal Login: Kredensial tidak sesuai atau tidak ditemukan");
      console.error(error.response);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-md flex justify-center items-center z-50">
      <div className="bg-white p-12 rounded-2xl shadow-2xl w-[500px] relative transform transition-all scale-100">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-red-500 transition-all">
          <IoClose size={28} />
        </button>
        <h2 className="text-center text-3xl font-semibold text-gray-700 mb-6">Login Admin</h2>
        <form onSubmit={submitHandler}>
          <div className="relative mb-6">
            <FiGlobe className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              value={credential.server_ip_address} 
              readOnly 
              className="w-full pl-14 pr-4 py-4 border border-gray-300 rounded-full bg-gray-100 text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white transition-all"
            />
          </div>
          <div className="relative mb-8">
            <input 
              type={showPassword ? "text" : "password"} 
              placeholder="Masukkan password" 
              value={credential.password} 
              onChange={(e) => setCredential({ ...credential, password: e.target.value })}
              className="w-full pl-4 pr-14 py-4 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
            />
            <span 
              className="absolute right-4 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500 hover:text-blue-500 transition-all"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash size={22} /> : <FaEye size={22} />}
            </span>
          </div>
          <button 
            type="submit"
            className="w-full bg-blue-600 text-white py-4 rounded-full text-lg font-semibold hover:bg-blue-700 transition-all shadow-md"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPopup;
