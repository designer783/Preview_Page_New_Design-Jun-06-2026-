import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { REVIEWS } from '../data';

export default function ReviewSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const currentReview = REVIEWS[currentIndex];

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % REVIEWS.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };

  const handlePageClick = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  // Variants for slide-fade transition
  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
    }),
  };

  return (
    <div id="trustpilot-reviews-container" className="border border-gray-150 rounded-2xl p-6 bg-white shadow-xs">
      {/* Trustpilot Header */}
      <div className="flex flex-wrap items-center justify-between border-b border-gray-100 pb-4 mb-4 gap-2">
        <div className="flex items-center gap-2">
          <span className="font-sans font-medium text-gray-700 text-sm">Excellent</span>
          {/* Trustpilot distinct star indicators (5 green boxes with white stars) */}
          <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((s) => (
              <div key={s} className="w-5 h-5 bg-[#00b67a] flex items-center justify-center rounded-[2px]">
                <Star className="w-3.5 h-3.5 text-white fill-white" />
              </div>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-gray-500">
          <span className="font-semibold text-gray-700">706</span> reviews on
          <span className="font-sans font-bold text-gray-900 flex items-center gap-0.5">
            <Star className="w-3.5 h-3.5 text-[#00b67a] fill-[#00b67a]" /> Trustpilot
          </span>
        </div>
      </div>

      {/* Review Content Carousel */}
      <div className="relative min-h-[190px] overflow-hidden">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentReview.id}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="flex flex-col h-full"
          >
            {/* Custom big green quote icon */}
            <div className="text-4xl font-serif text-emerald-100 leading-none select-none font-bold">
              “
            </div>
            
            {/* Review Author */}
            <div className="flex items-center justify-between mb-2">
              <span className="font-sans font-bold text-gray-900 text-base">
                — {currentReview.author}
              </span>
              <span className="text-xs text-gray-400 font-mono">
                {currentReview.date}
              </span>
            </div>

            {/* Review text */}
            <p className="text-gray-600 text-sm leading-relaxed italic flex-grow">
              "{currentReview.text}"
            </p>

            <div className="mt-2 text-xs text-gray-400 font-sans">
              Verified customer • {currentReview.location}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Custom Pagination controls mirroring image: <- 1 2 ... 9 10 -> */}
      <div className="flex items-center justify-center gap-1 mt-6 border-t border-gray-150 pt-4">
        {/* Left Arrow */}
        <button
          id="review-prev-btn"
          onClick={handlePrev}
          aria-label="Previous review"
          className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-700 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {/* Dynamic page buttons mapped to state */}
        {REVIEWS.map((rev, index) => (
          <button
            key={rev.id}
            id={`review-page-${index + 1}`}
            onClick={() => handlePageClick(index)}
            className={`w-7 h-7 flex items-center justify-center text-xs rounded-md transition-all font-mono ${
              currentIndex === index
                ? 'bg-blue-600 text-white font-bold shadow-xs'
                : 'text-gray-500 hover:bg-gray-150'
            }`}
          >
            {index + 1}
          </button>
        ))}

        {/* Separator dots mirroring original picture structure */}
        <span className="text-gray-400 text-xs px-1 select-none font-mono">...</span>

        {/* Static mirror elements to match original visual mockup style [9, 10] */}
        <button
          onClick={() => handlePageClick(REVIEWS.length - 1)}
          className="w-7 h-7 flex items-center justify-center text-xs text-gray-400 hover:bg-gray-100 rounded-md font-mono"
        >
          9
        </button>
        <button
          onClick={() => handlePageClick(0)}
          className="w-7 h-7 flex items-center justify-center text-xs text-gray-400 hover:bg-gray-100 rounded-md font-mono"
        >
          10
        </button>

        {/* Right Arrow */}
        <button
          id="review-next-btn"
          onClick={handleNext}
          aria-label="Next review"
          className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-700 transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
