import { openCamera } from "./camera";

export const CameraButton = () => {
  return (
    <div>
      <button onClick={openCamera}>open camera</button>
      <video playsInline autoPlay />
    </div>
  );
};
