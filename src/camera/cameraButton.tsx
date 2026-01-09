// import { openCamera } from "./camera";
import { QrScanner } from "./QrScan";

export const CameraButton = () => {
  return (
    <div>
      <button onClick={QrScanner}>open camera</button>
      <video playsInline autoPlay />
    </div>
  );
};
