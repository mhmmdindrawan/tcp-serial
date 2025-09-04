'use client';

import React, { ChangeEvent } from "react";
import Image from "next/image";
import useApi from "../hooks/useApi";

const Main = () => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  function ticketInputHandler(_event: ChangeEvent<HTMLInputElement>): void {
    throw new Error("Function not implemented.");
  }

  const { apiInstance } = useApi();
    
  return (
    <main className="flex-grow grid grid-cols-12 gap-6 p-6">
      {/* Left Section - Ticket Input & Information */}
      <div className="col-span-7 row-span-0 bg-white/80 backdrop-blur-sm text-black/50 shadow-xl rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between">

        {/* Ticket Input */}
        <div className="mb-4">
          <label className="block">
            <span className="text-gray-700 font-medium">Kode Tiket/Karcis Parkir</span>
            <div className="relative flex items-center mt-2">
              <input
                autoFocus
                type="text"
                onChange={ticketInputHandler}
                className="p-4 text-lg border-blue-500 rounded-xl font-semibold w-full border focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition"
                placeholder="Silahkan scan tiket/karcis parkir"
              />
            </div>
          </label>
        </div>

        {/* Transaction Details */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-4">
          <div>
            <span className="text-gray-700 font-medium block">Waktu Masuk</span>
            <span className="text-lg font-semibold text-gray-600">-</span>
          </div>
          <div>
            <span className="text-gray-700 font-medium block">Waktu Keluar</span>
            <span className="text-lg font-semibold text-gray-600">-</span>
          </div>
          <div>
            <span className="text-gray-700 font-medium block">Jenis Kendaraan</span>
            <span className="text-lg font-semibold text-gray-600">-</span>
          </div>
          <div>
            <span className="text-gray-700 font-medium block">Durasi Parkir</span>
            <span className="text-lg font-semibold text-gray-600">-</span>
          </div>
          <div>
            <span className="text-gray-700 font-medium block">Metode Pembayaran</span>
            <span className="text-lg font-semibold text-gray-600">Uang Elektronik (UNIK)</span>
          </div>
          <div className="bg-blue-600 text-white rounded-xl p-5 shadow-md">
            <span className="text-sm block mb-1">Total Tarif Parkir</span>
            <span className="text-2xl font-bold">Rp 0</span>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="bg-gray-100 rounded-xl p-4 mt-6 text-center shadow-sm">
          <span className="text-gray-600 font-medium">Kami menerima pembayaran dengan kartu berikut</span>
          <div className="flex justify-center items-center mt-3">
            <Image src="/payments.png" alt="Accepted Payment" width={900} height={50} />
          </div>
        </div>
      </div>

      {/* Right Section - Live Cam & Foto Kamera */}
      <div className="col-span-5 flex flex-col gap-6 h-full">
        <div className="relative w-full h-[350px] bg-white shadow-lg rounded-3xl flex items-center justify-center flex-grow">
          <span className="absolute top-2 left-2 bg-blue-600 text-white text-xs px-4 py-1 rounded-lg">
            Live Cam
          </span>
          <div className="w-16 h-16 flex items-center justify-center bg-gray-300 rounded-full">B</div>
        </div>
        <div className="relative w-full h-[350px] bg-white shadow-lg rounded-3xl flex items-center justify-center flex-grow">
          <span className="absolute top-2 left-2 bg-blue-600 text-white text-xs px-4 py-1 rounded-lg">
            Foto Kamera
          </span>
          <div className="w-16 h-16 flex items-center justify-center bg-gray-300 rounded-full">B</div>
        </div>
      </div>
    </main>
  );
};

export default Main;
