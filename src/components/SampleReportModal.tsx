import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle, AlertTriangle, HelpCircle, Calendar, MapPin, Gauge, Download, FileText, BadgeCheck } from 'lucide-react';
import { SAMPLE_REPORT_DATA } from '../data';

interface SampleReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  isUnlockedMessage?: boolean; // if true, shows a success badge at the top
}

export default function SampleReportModal({
  isOpen,
  onClose,
  isUnlockedMessage = false,
}: SampleReportModalProps) {
  const data = SAMPLE_REPORT_DATA;

  const handlePrint = () => {
    window.print();
  };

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
            className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[92vh] overflow-y-auto z-10 border border-slate-200"
          >
            {/* Success unlocked banner */}
            {isUnlockedMessage && (
              <div className="bg-emerald-600 text-white px-6 py-3.5 flex items-center justify-between text-sm font-sans font-semibold sticky top-0 z-20 shadow-md">
                <div className="flex items-center gap-2">
                  <BadgeCheck className="w-5 h-5 text-emerald-100 flex-shrink-0 animate-bounce" />
                  <span>Congratulations! Full Vehicle History Records have been unlocked and decrypted.</span>
                </div>
                <span className="bg-emerald-500 text-[10px] uppercase font-bold tracking-wider py-1 px-2.5 rounded-full">
                  Fully Unlocked
                </span>
              </div>
            )}

            {/* Header section */}
            <div className={`px-6 py-5 border-b border-gray-150 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-50 ${!isUnlockedMessage ? 'sticky top-0 z-20' : ''}`}>
              <div>
                <span className="bg-blue-100 text-blue-800 text-[10px] font-mono uppercase font-bold tracking-wide py-0.5 px-2 rounded-full mb-1 inline-block">
                  Official History Log
                </span>
                <h3 className="text-xl font-sans font-bold text-gray-900">
                  {data.vehicle}
                </h3>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500 font-mono mt-1">
                  <span>VIN: <strong className="text-slate-800">{data.vin}</strong></span>
                  <span>•</span>
                  <span>Engine: <strong>{data.engine}</strong></span>
                  <span>•</span>
                  <span>Drivetrain: <strong>{data.drivetrain}</strong></span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  id="print-report-btn"
                  onClick={handlePrint}
                  className="flex items-center gap-1.5 bg-white hover:bg-gray-100 border border-gray-200 text-gray-700 font-sans font-bold py-2 px-4 rounded-lg text-xs transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </button>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-700 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Report Content */}
            <div className="p-6 space-y-8">
              {/* Stats Highlights Bento Blocks */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-emerald-50/50 border border-emerald-100 rounded-xl p-4 text-center">
                  <span className="text-[10px] text-emerald-700 font-bold uppercase tracking-wider block mb-1">
                    Total Records
                  </span>
                  <span className="text-2xl font-mono font-bold text-emerald-800">
                    {data.recordsSummary.totalRecords}
                  </span>
                  <span className="text-[10px] text-emerald-600 block mt-1">
                    Verified Safe
                  </span>
                </div>

                <div className="bg-blue-50/50 border border-blue-100 rounded-xl p-4 text-center">
                  <span className="text-[10px] text-blue-700 font-bold uppercase tracking-wider block mb-1">
                    Unique Owners
                  </span>
                  <span className="text-2xl font-mono font-bold text-blue-800">
                    {data.recordsSummary.owners}
                  </span>
                  <span className="text-[10px] text-blue-600 block mt-1">
                    Personal Use Only
                  </span>
                </div>

                <div className="bg-orange-50/50 border border-orange-100 rounded-xl p-4 text-center">
                  <span className="text-[10px] text-orange-700 font-bold uppercase tracking-wider block mb-1">
                    Safety Recalls
                  </span>
                  <span className="text-2xl font-mono font-bold text-orange-800">
                    {data.recordsSummary.recalls}
                  </span>
                  <span className="text-[10px] text-orange-600 block mt-1">
                    Remedy Passed
                  </span>
                </div>

                <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 text-center">
                  <span className="text-[10px] text-slate-700 font-bold uppercase tracking-wider block mb-1">
                    Accident Status
                  </span>
                  <span className="text-2xl font-mono font-bold text-emerald-600">
                    0
                  </span>
                  <span className="text-[10px] text-emerald-600 block mt-1">
                    No Incidents
                  </span>
                </div>
              </div>

              {/* Section 1: Ownership History */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 border-b border-gray-150 pb-2">
                  <FileText className="w-5 h-5 text-blue-600" />
                  <h4 className="text-base font-sans font-bold text-gray-900">
                    Ownership Registration Timeline
                  </h4>
                </div>

                <div className="space-y-4">
                  {data.ownersTimeline.map((owner, idx) => (
                    <div key={idx} className="border border-slate-150 rounded-xl p-4 bg-white hover:shadow-xs transition-shadow">
                      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 mb-2">
                        <span className="font-sans font-bold text-gray-800 text-sm">
                          {owner.title}
                        </span>
                        <span className="bg-blue-50 text-blue-700 text-xs font-semibold py-1 px-2.5 rounded-full border border-blue-100">
                          {owner.year}
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 my-3 text-xs font-mono text-gray-600">
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-gray-400" />
                          <span>State Registered: <strong>{owner.state}</strong></span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Gauge className="w-3.5 h-3.5 text-gray-400" />
                          <span>Last Mileage Log: <strong>{owner.mileage}</strong></span>
                        </div>
                      </div>

                      <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mt-2 pl-3 border-l-2 border-blue-500">
                        {owner.details}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Section 2: Detailed Service History Logs */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 border-b border-gray-150 pb-2">
                  <CheckCircle className="w-5 h-5 text-emerald-600" />
                  <h4 className="text-base font-sans font-bold text-gray-900">
                    Verified Service History Logs
                  </h4>
                </div>

                <div className="relative border-l border-emerald-200 pl-4 space-y-6 py-2 ml-2">
                  {data.serviceHistory.map((service, idx) => (
                    <div key={idx} className="relative">
                      {/* Timeline point indicator */}
                      <div className="absolute -left-[21px] top-1.5 w-3 h-3 rounded-full bg-emerald-600 border-2 border-white" />
                      
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-mono font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
                            {service.date}
                          </span>
                          <span className="font-mono text-gray-500 font-semibold flex items-center gap-1">
                            <Gauge className="w-3 h-3" /> {service.mileage}
                          </span>
                        </div>
                        <h5 className="font-sans font-bold text-sm text-gray-800">
                          {service.facility}
                        </h5>
                        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                          {service.service}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Section 3: Open Recalls */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 border-b border-gray-150 pb-2">
                  <AlertTriangle className="w-5 h-5 text-orange-600" />
                  <h4 className="text-base font-sans font-bold text-gray-900">
                    Safety & Manufacturer Recalls
                  </h4>
                </div>

                <div className="space-y-3">
                  {data.safetyRecalls.map((recall, idx) => (
                    <div key={idx} className="border border-orange-100 bg-orange-50/30 rounded-xl p-4 flex flex-col sm:flex-row gap-4 justify-between items-start">
                      <div className="space-y-2 max-w-xl">
                        <div className="flex items-center gap-2">
                          <span className="bg-orange-100 text-orange-800 text-xs font-bold py-0.5 px-2 rounded-md font-mono">
                            Campaign: {recall.Campaign}
                          </span>
                          <span className="text-xs text-gray-500 font-semibold">
                            Component: {recall.Component}
                          </span>
                        </div>
                        <p className="text-xs text-gray-700 leading-relaxed">
                          {recall.Details}
                        </p>
                      </div>

                      <span className="bg-emerald-100 text-emerald-800 text-[10px] uppercase font-bold tracking-wider py-1 px-2.5 rounded-full flex-shrink-0 border border-emerald-200">
                        {recall.Status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Section 4: Auction Log */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 border-b border-gray-150 pb-2">
                  <Calendar className="w-5 h-5 text-gray-700" />
                  <h4 className="text-base font-sans font-bold text-gray-900">
                    Dealer Auto Auction History Index
                  </h4>
                </div>

                {data.auctionLogs.map((log, idx) => (
                  <div key={idx} className="border border-gray-150 rounded-xl p-4 bg-slate-50/50">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-mono text-gray-600">
                      <div>
                        <span className="text-gray-400 block uppercase tracking-wider text-[10px]">Auction Date</span>
                        <strong className="text-slate-800 text-sm mt-0.5 block">{log.date}</strong>
                      </div>
                      <div>
                        <span className="text-gray-400 block uppercase tracking-wider text-[10px]">Odometer reading</span>
                        <strong className="text-slate-800 text-sm mt-0.5 block">{log.mileage}</strong>
                      </div>
                      <div>
                        <span className="text-gray-400 block uppercase tracking-wider text-[10px]">Listing Bid Price</span>
                        <strong className="text-slate-800 text-sm mt-0.5 block">{log.price}</strong>
                      </div>
                      <div>
                        <span className="text-gray-400 block uppercase tracking-wider text-[10px]">Listed Location</span>
                        <strong className="text-slate-800 text-sm mt-0.5 block">{log.state}</strong>
                      </div>
                    </div>
                    <p className="text-xs text-gray-600 mt-3 border-t border-gray-200 pt-2 italic">
                      Notes: {log.notes}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer buttons */}
            <div className="px-6 py-4 border-t border-gray-150 flex justify-between items-center bg-slate-50 rounded-b-2xl">
              <span className="text-[11px] text-gray-400 font-mono">
                Verified Cryptographic SHA-256 Hash Record
              </span>
              <button
                onClick={onClose}
                className="bg-gray-900 hover:bg-slate-800 text-white font-sans font-bold py-2 px-5 rounded-lg text-xs transition-colors cursor-pointer"
              >
                Close Report
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
