import "./App.css";
import { QrScanner } from "./camera/QrScan";

function App() {
  return (
    <>
      <div>
        <h1>Scan QR</h1>
        <QrScanner />
      </div>
    </>
  );
}

export default App;
