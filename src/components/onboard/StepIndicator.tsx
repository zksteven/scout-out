'use client';

const stepLabels = ['Info', 'Interests', 'Groups', 'Details', 'Review'];

export default function StepIndicator({ currentStep }: { currentStep: number }) {
  return (
    <div className="flex items-center justify-center gap-2 mb-8">
      {stepLabels.map((label, i) => {
        const step = i + 1;
        const isActive = step === currentStep;
        const isCompleted = step < currentStep;

        return (
          <div key={label} className="flex items-center gap-2">
            <div className="flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-clay text-white'
                    : isCompleted
                    ? 'bg-marigold/30 text-clay'
                    : 'bg-paper-deep text-ink-soft'
                }`}
              >
                {isCompleted ? (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  step
                )}
              </div>
              <span
                className={`text-xs mt-1 hidden sm:block ${
                  isActive ? 'text-clay font-medium' : 'text-ink-soft'
                }`}
              >
                {label}
              </span>
            </div>
            {i < stepLabels.length - 1 && (
              <div
                className={`w-6 md:w-12 h-0.5 ${
                  isCompleted ? 'bg-marigold' : 'bg-paper-deep'
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
