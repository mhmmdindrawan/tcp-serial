import React from "react";
import Lottie from "react-lottie";

const PaymentAnimation = ({
  type,
}: {
  type?: "success" | "waiting" | "error";
}) => {
  switch (type) {
    case "success":
      return (
        <Lottie
          options={{
            animationData: successAnim,
            loop: true,
            autoplay: true,
          }}
        />
      );
    case "waiting":
      return (
        <Lottie
          speed={2.5}
          options={{
            animationData: waitingAnim,
            loop: true,
            autoplay: true,
          }}
        />
      );
    case "error":
      return (
        <Lottie
          options={{
            animationData: errorAnim,
            loop: true,
            autoplay: true,
          }}
        />
      );

    default:
      return (
        <Lottie
          options={{
            animationData: waitingAnim,
            loop: true,
            autoplay: true,
          }}
        />
      );
  }
};

export default PaymentAnimation;
