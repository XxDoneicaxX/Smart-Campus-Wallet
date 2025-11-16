import { useEffect, useState } from "react";
import DashboardHeader from "../components/DashboardHeader";

export default function Scan() {
  const [scanning, setScanning] = useState(true);

  // Fake scanning effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setScanning(false);
      window.location.href = "/checkout/cafeteria";
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="px-2 pb-20 text-center">
      <DashboardHeader title="Scan to Pay" />

      <div className="mt-8 bg-neutral-900 rounded-3xl p-3 shadow-xl mx-auto max-w-sm">
        <div className="bg-neutral-800 rounded-2xl h-80 flex items-center justify-center">
          {scanning ? (
            <div className="animate-pulse text-neutral-500">
              Scanning...
            </div>
          ) : (
            <div className="text-neutral-400">Redirecting...</div>
          )}
        </div>
      </div>

      <p className="text-neutral-400 text-sm mt-4">
        Align the QR code inside the frame
      </p>
    </div>
  );
}
