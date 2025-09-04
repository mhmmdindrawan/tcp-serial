"use client";

import React, { useEffect, useState } from "react";

const RealtimeDate: React.FC = () => {
   const [time, setTime] = useState(new Date());

   useEffect(() => {
      const interval = setInterval(() => {
         setTime(new Date());
      }, 1000);

      return () => clearInterval(interval);
   }, []);

   return (
      <span className="text-xs font-medium text-gray-500">
         {time.toLocaleDateString("id-ID", {
            day: "2-digit",
            month: "long",
            year: "numeric",
         })}{" "}
         - {time.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
      </span>
   );
}

export default RealtimeDate;
