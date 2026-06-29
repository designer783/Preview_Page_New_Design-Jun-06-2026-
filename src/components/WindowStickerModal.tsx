import { motion, AnimatePresence } from 'motion/react';
import { X, ShieldAlert, CheckCircle2, QrCode } from 'lucide-react';

interface WindowStickerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function WindowStickerModal({ isOpen, onClose }: WindowStickerModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto z-10 border border-slate-200"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-150 sticky top-0 bg-white z-10">
              <div>
                <h3 className="text-lg font-sans font-bold text-gray-900">
                  Sample Original Window Sticker
                </h3>
                <p className="text-xs text-gray-400">
                  2012 Subaru Forester 2.5X Premium
                </p>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-700 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Sticker Sheet */}
            <div className="p-6">
              <div className="border-[3px] border-emerald-700 p-4 font-mono text-xs text-slate-800 bg-[#fdfdf6] relative shadow-sm">
                
                {/* Header Strip */}
                <div className="border-b-2 border-emerald-700 pb-3 flex justify-between items-center">
                  <div>
                    <h2 className="text-lg font-bold tracking-widest text-emerald-800 font-sans">
                      SUBARU®
                    </h2>
                    <p className="text-[10px] uppercase font-sans font-semibold text-gray-500">
                      Confidence in Motion
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-sm text-slate-900">2012 FORESTER 2.5X PREMIUM</p>
                    <p className="text-[10px] text-gray-500">VIN: JF2SHABC6CH402568</p>
                  </div>
                </div>

                {/* Grid Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4 border-b-2 border-emerald-700">
                  {/* Left Column: Standard Equipment */}
                  <div className="border-r border-emerald-700 md:pr-4">
                    <h4 className="font-bold text-emerald-800 border-b border-emerald-700 pb-1 mb-2 uppercase text-[10px]">
                      Standard Features & Safety
                    </h4>
                    <ul className="space-y-1 text-[9px] list-disc list-inside text-gray-700">
                      <li>2.5L DOHC 4-Cyl Boxer Engine</li>
                      <li>Active Valve Lift System (AVLS)</li>
                      <li>Symmetrical All-Wheel Drive (AWD)</li>
                      <li>Vehicle Dynamics Control (VDC)</li>
                      <li>Traction Control System (TCS)</li>
                      <li>4-Wheel Disc Brakes with ABS</li>
                      <li>Electronic Brake-force Distribution</li>
                      <li>Subaru Advanced Airbag System</li>
                      <li>Side-Curtain Airbags with Rollover Sensor</li>
                      <li>LATCH System for Child Safety Seats</li>
                      <li>Tire Pressure Monitoring System (TPMS)</li>
                    </ul>
                  </div>

                  {/* Right Column: Interior & Comfort */}
                  <div className="md:pl-2">
                    <h4 className="font-bold text-emerald-800 border-b border-emerald-700 pb-1 mb-2 uppercase text-[10px]">
                      Comfort & Options Installed
                    </h4>
                    <ul className="space-y-1 text-[9px] list-disc list-inside text-gray-700">
                      <li>Panoramic Power Moonroof</li>
                      <li>17-Inch Aluminum Alloy Wheels</li>
                      <li>10-way Power Adjustable Driver's Seat</li>
                      <li>Premium AM/FM/CD Audio, 6 Speakers</li>
                      <li>Bluetooth Hands-Free Connectivity</li>
                      <li>Steering Wheel Mounted Audio Controls</li>
                      <li>Rear Cargo Tray & Cover</li>
                      <li>All-Weather Package (Heated Seats/Mirrors)</li>
                      <li className="font-bold text-emerald-800 list-none mt-2">
                        + PORT INSTALLED ACCESSORIES:
                      </li>
                      <li>Cargo Net, Side & Rear Seat Back Protection</li>
                      <li>All-Weather Floor Mats</li>
                    </ul>
                  </div>
                </div>

                {/* EPA Fuel Economy Block */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 py-4 border-b-2 border-emerald-700 items-center">
                  <div className="border-r border-emerald-700 md:pr-2 col-span-2">
                    <h4 className="font-bold text-emerald-800 uppercase text-[10px] mb-1">
                      EPA Fuel Economy and Environment
                    </h4>
                    <div className="flex items-center gap-4 bg-emerald-50/50 p-2 border border-emerald-200 rounded">
                      <div className="text-center">
                        <span className="text-2xl font-bold block text-emerald-800">21</span>
                        <span className="text-[8px] uppercase text-gray-500 font-sans font-semibold">City MPG</span>
                      </div>
                      <div className="text-center border-l border-emerald-200 pl-4">
                        <span className="text-2xl font-bold block text-emerald-800">27</span>
                        <span className="text-[8px] uppercase text-gray-500 font-sans font-semibold">Hwy MPG</span>
                      </div>
                      <div className="text-left border-l border-emerald-200 pl-4 text-[9px] text-gray-600">
                        Combined Fuel Economy:<br />
                        <span className="font-bold text-slate-800">23 MPG</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-center justify-center p-2 bg-yellow-50/50 border border-yellow-200 rounded">
                    <span className="text-[9px] uppercase font-bold text-yellow-800 mb-0.5">Government Ratings</span>
                    <span className="text-lg font-bold text-slate-800">★★★★★</span>
                    <span className="text-[8px] text-gray-500 font-sans text-center">Overall 5-Star Rating</span>
                  </div>
                </div>

                {/* Barcode & Price Block */}
                <div className="flex flex-col sm:flex-row items-center justify-between pt-4 gap-4">
                  <div className="flex items-center gap-3">
                    <QrCode className="w-12 h-12 text-slate-800" />
                    <div className="text-[8px] text-gray-400">
                      PART OF AUTHENTICATED RECORDS<br />
                      SECURE QR VERIFICATION CODE<br />
                      <span className="font-bold">FORESTER-2012-PREMIUM</span>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <table className="text-[10px] w-full text-left">
                      <tbody>
                        <tr>
                          <td className="pr-4 text-gray-500">MSRP Base:</td>
                          <td className="font-bold">$24,295.00</td>
                        </tr>
                        <tr>
                          <td className="pr-4 text-gray-500">Options Package:</td>
                          <td className="font-bold">$500.00</td>
                        </tr>
                        <tr>
                          <td className="pr-4 text-gray-500">Destination Charge:</td>
                          <td className="font-bold">$700.00</td>
                        </tr>
                        <tr className="border-t border-emerald-700">
                          <td className="pr-4 font-bold text-emerald-800 pt-1">TOTAL MSRP:</td>
                          <td className="font-bold text-emerald-800 pt-1">$25,495.00</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>

              {/* Action notice */}
              <div className="mt-4 flex items-center gap-3 bg-blue-50 border border-blue-100 p-4 rounded-xl">
                <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0" />
                <p className="text-xs text-blue-800 leading-relaxed">
                  Add the original Monroney Window Sticker to your report check-out to verify precise build specifications, paint codes, port-installed accessories, and exact original MSRP values.
                </p>
              </div>

              {/* Close Button */}
              <div className="mt-6 flex justify-end">
                <button
                  onClick={onClose}
                  className="bg-gray-900 hover:bg-slate-800 text-white font-sans font-bold py-2.5 px-6 rounded-lg text-sm transition-all"
                >
                  Close Preview
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
