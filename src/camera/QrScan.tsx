import { useEffect } from "react";
import { Html5Qrcode } from "html5-qrcode";

export const QrScanner = () => {
  useEffect(() => {
    const qr = new Html5Qrcode("qr-reader");

    qr.start(
      { facingMode: "environment" },
      { fps: 10, qrbox: 250 },
      (text) => {
        console.log(text);
        qr.stop();
      },
      (error) => {
        console.error("QR scan error:", error);
      }
    );

    return () => {
      qr.stop().catch(() => {});
    };
  }, []);

  return <div id="qr-reader" />;
};
