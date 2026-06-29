import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShieldCheck, Lock, CreditCard, Landmark, CheckCircle, RefreshCw } from 'lucide-react';
import { Plan } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPlan: Plan;
  includeSticker: boolean;
  onSuccess: () => void;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  selectedPlan,
  includeSticker,
  onSuccess,
}: CheckoutModalProps) {
  const [activeTab, setActiveTab] = useState<'card' | 'paypal'>('card');
  const [isPaying, setIsPaying] = useState(false);
  const [payStep, setPayStep] = useState(0); // 0: Idle, 1: Connecting, 2: Decrypting, 3: Success

  // Form states
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [email, setEmail] = useState('designer@empirepixel.com');

  const basePrice = selectedPlan.price;
  const stickerPrice = includeSticker ? 9.99 : 0;
  const totalPrice = parseFloat((basePrice + stickerPrice).toFixed(2));

  const handlePaySubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsPaying(true);
    setPayStep(1);

    // Step 1 -> Step 2
    setTimeout(() => {
      setPayStep(2);
    }, 1500);

    // Step 2 -> Step 3 (Success)
    setTimeout(() => {
      setPayStep(3);
    }, 3200);

    // Done & trigger success
    setTimeout(() => {
      setIsPaying(false);
      onSuccess();
      onClose();
    }, 4500);
  };

  const formatCardNumber = (val: string) => {
    const v = val.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length > 0) {
      return parts.join(' ');
    } else {
      return v;
    }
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
            onClick={() => !isPaying && onClose()}
            className="fixed inset-0 bg-slate-900"
          />

          {/* Modal content */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden z-10 border border-slate-200"
          >
            {/* If actively processing payment */}
            {isPaying ? (
              <div className="p-8 flex flex-col items-center justify-center text-center min-h-[400px]">
                <div className="relative mb-6">
                  {/* Outer spinning ring */}
                  <div className="w-16 h-16 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Lock className="w-6 h-6 text-blue-600 animate-pulse" />
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  {payStep === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="space-y-2"
                    >
                      <h4 className="font-sans font-bold text-gray-900 text-lg">
                        Authorizing Secure Payment
                      </h4>
                      <p className="text-sm text-gray-500">
                        Connecting with your banking gateway via encrypted SSL protocol...
                      </p>
                    </motion.div>
                  )}

                  {payStep === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="space-y-2"
                    >
                      <h4 className="font-sans font-bold text-gray-900 text-lg">
                        Decrypting Vehicle Database
                      </h4>
                      <p className="text-sm text-gray-500">
                        Compiling 38 service logs, title registries, and previous auction indices...
                      </p>
                    </motion.div>
                  )}

                  {payStep === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="space-y-2"
                    >
                      <h4 className="font-sans font-bold text-emerald-600 text-lg flex items-center justify-center gap-1.5">
                        <CheckCircle className="w-5 h-5 text-emerald-600" />
                        Access Granted!
                      </h4>
                      <p className="text-sm text-gray-500">
                        Preparing your detailed PDF report download...
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              /* Idle payment form */
              <div>
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-150">
                  <div className="flex items-center gap-1.5 text-blue-600">
                    <Lock className="w-4 h-4" />
                    <span className="font-sans font-bold text-gray-900 text-base">Secure Access Checkout</span>
                  </div>
                  <button
                    onClick={onClose}
                    className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-700 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Body form */}
                <form onSubmit={handlePaySubmit} className="p-6 space-y-4">
                  {/* Selected Plan Summary Row */}
                  <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 space-y-2">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-600 font-medium">{selectedPlan.name} Plan</span>
                      <span className="font-bold text-gray-900 font-mono">${basePrice}</span>
                    </div>
                    {includeSticker && (
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-600 font-medium">Original Window Sticker Add-on</span>
                        <span className="font-bold text-gray-900 font-mono">$9.99</span>
                      </div>
                    )}
                    <div className="border-t border-slate-200 pt-2 flex justify-between items-center font-bold text-base text-blue-600">
                      <span>Total Amount:</span>
                      <span className="font-mono text-lg">${totalPrice}</span>
                    </div>
                  </div>

                  {/* Payment Tabs */}
                  <div className="flex bg-gray-100 p-1 rounded-lg">
                    <button
                      type="button"
                      id="pay-tab-card"
                      onClick={() => setActiveTab('card')}
                      className={`flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-sans font-semibold rounded-md transition-all ${
                        activeTab === 'card' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      <CreditCard className="w-3.5 h-3.5" />
                      Credit Card
                    </button>
                    <button
                      type="button"
                      id="pay-tab-paypal"
                      onClick={() => setActiveTab('paypal')}
                      className={`flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-sans font-semibold rounded-md transition-all ${
                        activeTab === 'paypal' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      <Landmark className="w-3.5 h-3.5" />
                      PayPal
                    </button>
                  </div>

                  {activeTab === 'card' ? (
                    /* Credit Card Form fields */
                    <div className="space-y-3">
                      <div>
                        <label className="block text-[11px] font-sans font-bold text-gray-500 uppercase tracking-wide mb-1">
                          Email Address for Report PDF
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="your@email.com"
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-sans font-bold text-gray-500 uppercase tracking-wide mb-1">
                          Card Number
                        </label>
                        <input
                          type="text"
                          required
                          maxLength={19}
                          value={cardNumber}
                          onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                          placeholder="4111 2222 3333 4444"
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[11px] font-sans font-bold text-gray-500 uppercase tracking-wide mb-1">
                            Expiry (MM/YY)
                          </label>
                          <input
                            type="text"
                            required
                            maxLength={5}
                            value={expiry}
                            onChange={(e) => {
                              let v = e.target.value.replace(/[^0-9]/g, '');
                              if (v.length > 2) {
                                v = `${v.substring(0, 2)}/${v.substring(2, 4)}`;
                              }
                              setExpiry(v);
                            }}
                            placeholder="12/28"
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-sans font-bold text-gray-500 uppercase tracking-wide mb-1">
                            CVV Code
                          </label>
                          <input
                            type="password"
                            required
                            maxLength={3}
                            value={cvv}
                            onChange={(e) => setCvv(e.target.value.replace(/[^0-9]/g, ''))}
                            placeholder="***"
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Mock Paypal button option */
                    <div className="py-4 text-center space-y-3">
                      <p className="text-xs text-gray-500 leading-relaxed">
                        Pay swiftly using your PayPal wallet. Safe and secure checkout options.
                      </p>
                      <button
                        type="button"
                        onClick={handlePaySubmit}
                        className="w-full py-2.5 px-4 bg-[#ffc439] hover:bg-[#e0ad24] text-slate-800 font-bold rounded-lg text-xs tracking-wider flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <span className="italic font-bold text-blue-900 font-serif text-sm">Pay</span>
                        <span className="italic font-bold text-sky-600 font-serif text-sm">Pal</span>
                      </button>
                    </div>
                  )}

                  {/* Submission and Safety badges */}
                  {activeTab === 'card' && (
                    <button
                      type="submit"
                      id="pay-submit-btn"
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-sans font-bold py-3 px-4 rounded-xl text-sm flex items-center justify-center gap-1.5 shadow-sm hover:shadow-md active:scale-[0.98] transition-all cursor-pointer mt-4"
                    >
                      <ShieldCheck className="w-4 h-4" />
                      <span>Pay & Unlock Report</span>
                    </button>
                  )}

                  <div className="flex items-center justify-center gap-4 text-[10px] text-gray-400 pt-3 border-t border-gray-100">
                    <div className="flex items-center gap-1">
                      <Lock className="w-3 h-3 text-emerald-600" />
                      <span>256-Bit SSL Encryption</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <CheckCircle className="w-3 h-3 text-emerald-600" />
                      <span>Guaranteed Refundable</span>
                    </div>
                  </div>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
