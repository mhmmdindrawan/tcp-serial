'use client';

import React, { useEffect, useState } from "react";
import Image from "next/image";
import RealtimeDate from "@/app/components/RealtimeDate";
import { RefreshCw, Settings } from "lucide-react";
import { Tooltip } from "antd";
import { IoClose } from "react-icons/io5";
import LoginPopup from "./LoginPopup"; // Import komponen LoginPopup

interface HeaderProps {
  onClose: () => void;
}

interface Profile {
  name: string;
  photo: string;
}

const Header: React.FC<HeaderProps> = ({ onClose }) => {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(false);
  const [connected, setConnected] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false); // State untuk LoginPopup

  const connectToServer = async () => {
    setLoading(true);
    try {
      const response = await fetch("http://localhost:5000/connect");
      const data = await response.json();
      if (response.status === 200) {
        setConnected(true);
        alert(data.message);
      } else {
        alert(`Gagal: ${data.message}`);
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Terjadi kesalahan saat menghubungkan ke server!");
    } finally {
      setLoading(false);
    }
  };

  const disconnectFromServer = async () => {
    setLoading(true);
    try {
      const response = await fetch("http://localhost:5000/diskonek");
      const data = await response.json();
      if (response.status === 200) {
        setConnected(false);
        alert(data.message);
      } else {
        alert(`Gagal: ${data.message}`);
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Terjadi kesalahan saat memutus koneksi!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setTimeout(() => {
      setProfile({ name: "BSS Parking", photo: "/logo_blue.png" });
    }, 500);
  }, []);

  return (
    <>
      <header className="flex items-center justify-between p-4 rounded-lg">
        {/* Waktu */}
        <div className="bg-white px-4 py-2 rounded-full shadow flex items-center">
          <RealtimeDate />
        </div>

        {/* Logo & Nama */}
        <div className="flex items-center gap-3 bg-white p-2 rounded-full shadow-md">
          <Image
            alt="Parkways Logo"
            src="/parkways_logo.png"
            height={30}
            width={30}
            className="rounded-full"
          />
          <span className="text-dark font-semibold">{profile?.name || "Loading..."}</span>
          <Image
            alt="Perumda Logo"
            src={profile?.photo || "/logo_blue.png"}
            height={30}
            width={30}
            className="rounded-full"
          />
        </div>

        {/* Tombol Aksi */}
        <div className="flex items-center gap-4">
          <Tooltip title={connected ? "Disconnect" : "Connect"}>
            <button
              onClick={connected ? disconnectFromServer : connectToServer}
              className="hover:opacity-80 transition flex items-center gap-2"
            >
              <RefreshCw
                size={25}
                className={`${loading ? "animate-spin" : ""} ${connected ? "text-green-500" : "text-red-500"} hover:opacity-70`}
              />
            </button>
          </Tooltip>
          <Tooltip title="Pengaturan">
            <button
              onClick={() => setIsLoginOpen(true)} // Buka popup saat tombol diklik
              className="hover:opacity-80 transition"
            >
              <Settings size={25} className="text-blue-200 hover:text-blue-300" />
            </button>
          </Tooltip>
          <Tooltip title="Keluar">
            <button onClick={onClose} className="p-2 bg-red-500 rounded-full text-white shadow-md hover:bg-red-600 transition">
              <IoClose size={18} />
            </button>
          </Tooltip>
        </div>
      </header>

      {/* Komponen LoginPopup */}
      <LoginPopup isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} onSuccess={undefined} />
    </>
  );
};

export default Header;
