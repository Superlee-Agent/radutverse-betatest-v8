import { useEffect, useState, ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";

export type TourStep = {
  id: string;
  selector?: string;
  title: string;
  description: string;
  position?: "top" | "bottom" | "left" | "right" | "center";
  highlightElement?: boolean;
};

export type TourConfig = {
  steps: TourStep[];
  storageKey?: string;
};

type TourGuideProps = {
  config: TourConfig;
  enabled?: boolean;
  onComplete?: () => void;
  onSkip?: () => void;
};

const getElementPosition = (element: HTMLElement | null) => {
  if (!element) return null;
  return element.getBoundingClientRect();
};

const calculateTooltipPosition = (
  elementRect: DOMRect,
  position: string,
  tooltipWidth: number = 300,
  tooltipHeight: number = 150,
) => {
  const padding = 20;
  const arrowSize = 8;

  switch (position) {
    case "top":
      return {
        left: elementRect.left + elementRect.width / 2 - tooltipWidth / 2,
        top: elementRect.top - tooltipHeight - arrowSize - padding,
      };
    case "bottom":
      return {
        left: elementRect.left + elementRect.width / 2 - tooltipWidth / 2,
        top: elementRect.bottom + arrowSize + padding,
      };
    case "left":
      return {
        left: elementRect.left - tooltipWidth - arrowSize - padding,
        top: elementRect.top + elementRect.height / 2 - tooltipHeight / 2,
      };
    case "right":
      return {
        left: elementRect.right + arrowSize + padding,
        top: elementRect.top + elementRect.height / 2 - tooltipHeight / 2,
      };
    case "center":
    default:
      return {
        left: window.innerWidth / 2 - tooltipWidth / 2,
        top: window.innerHeight / 2 - tooltipHeight / 2,
      };
  }
};

export const TourGuide = ({
  config,
  enabled = true,
  onComplete,
  onSkip,
}: TourGuideProps) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [elementRect, setElementRect] = useState<DOMRect | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ left: 0, top: 0 });

  const currentStep = config.steps[currentStepIndex];
  const isLastStep = currentStepIndex === config.steps.length - 1;

  useEffect(() => {
    const hasSeenTour =
      config.storageKey &&
      localStorage.getItem(config.storageKey) === "true";
    if (hasSeenTour || !enabled) {
      setIsVisible(false);
    } else {
      setIsVisible(true);
    }
  }, [config.storageKey, enabled]);

  useEffect(() => {
    if (!isVisible || !currentStep || !currentStep.selector) {
      return;
    }

    const updatePosition = () => {
      const element = document.querySelector(currentStep.selector!) as
        | HTMLElement
        | null;
      const rect = getElementPosition(element);
      if (rect) {
        setElementRect(rect);
        const pos = calculateTooltipPosition(
          rect,
          currentStep.position || "bottom",
        );
        setTooltipPos(pos);
      }
    };

    const timer = setTimeout(updatePosition, 100);
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition);
    };
  }, [isVisible, currentStep]);

  const handleNext = () => {
    if (isLastStep) {
      handleComplete();
    } else {
      setCurrentStepIndex((prev) => prev + 1);
    }
  };

  const handleSkip = () => {
    if (config.storageKey) {
      localStorage.setItem(config.storageKey, "true");
    }
    setIsVisible(false);
    onSkip?.();
  };

  const handleComplete = () => {
    if (config.storageKey) {
      localStorage.setItem(config.storageKey, "true");
    }
    setIsVisible(false);
    onComplete?.();
  };

  if (!isVisible || !currentStep) {
    return null;
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={currentStepIndex}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 pointer-events-none z-40"
      >
        <motion.div
          className="absolute inset-0 bg-black/50 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        />

        {currentStep.highlightElement !== false && elementRect && (
          <motion.div
            className="absolute border-2 border-[#FF4DA6] rounded-lg pointer-events-none"
            style={{
              left: elementRect.left - 8,
              top: elementRect.top - 8,
              width: elementRect.width + 16,
              height: elementRect.height + 16,
            }}
            animate={{
              boxShadow: [
                "0 0 0 0 rgba(255, 77, 166, 0.7)",
                "0 0 0 20px rgba(255, 77, 166, 0)",
              ],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeOut",
            }}
          />
        )}

        <motion.div
          className="absolute bg-slate-900 border border-slate-700 rounded-lg p-4 shadow-xl pointer-events-auto max-w-xs"
          style={{
            left: tooltipPos.left,
            top: tooltipPos.top,
          }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
        >
          <h3 className="text-white font-semibold text-base mb-2">
            {currentStep.title}
          </h3>
          <p className="text-slate-300 text-sm mb-4 leading-relaxed">
            {currentStep.description}
          </p>

          <div className="flex items-center justify-between gap-2">
            <div className="flex gap-2 flex-1">
              <button
                onClick={handleSkip}
                className="px-3 py-1.5 text-xs text-slate-300 hover:text-white rounded-md border border-slate-600 hover:border-slate-500 transition-colors"
              >
                Skip
              </button>
            </div>
            <div className="text-xs text-slate-400">
              {currentStepIndex + 1} / {config.steps.length}
            </div>
            <button
              onClick={handleNext}
              className="px-3 py-1.5 text-xs bg-[#FF4DA6] hover:bg-[#FF4DA6]/80 text-white rounded-md transition-colors whitespace-nowrap"
            >
              {isLastStep ? "Done" : "Next →"}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default TourGuide;
