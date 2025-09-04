import Lottie from "react-lottie";


const Spinner = ({
  open,
  className,
}: {
  open: boolean;
  className?: string;
}) => {
  if (open) {
    return (
      <div
        className={`top-0 bottom-0 flex justify-end items-center  ${className}`}
      >
        <Lottie
          style={{
            height: 100,
            width: 100,
          }}
          options={{
            animationData: spinnerAnim,
            loop: true,
            autoplay: true,
          }}
        />
      </div>
    );
  }
};

export default Spinner;
