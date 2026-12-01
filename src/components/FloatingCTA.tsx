interface FloatingCTAProps {
  activeTab: string;
  onNavigate: (tab: string) => void;
  onOpenForm: () => void;
}

const secondaryActions: Record<string, { label: string; destination: string }> = {
  home: { label: 'What we do', destination: 'services' },
  services: { label: 'View our work', destination: 'work' },
  work: { label: 'What we build', destination: 'services' },
  about: { label: 'View our work', destination: 'work' },
};

export default function FloatingCTA({
  activeTab,
  onNavigate,
  onOpenForm,
}: FloatingCTAProps) {
  const secondaryAction = secondaryActions[activeTab] ?? {
    label: 'Email us',
    destination: 'email',
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[calc(12px+env(safe-area-inset-bottom))] z-[60] flex justify-center px-3 sm:bottom-[calc(24px+env(safe-area-inset-bottom))] sm:px-6">
      <nav
        aria-label="Quick actions"
        className="ns-floating-glass pointer-events-auto inline-flex w-fit max-w-full items-center gap-1 rounded-full p-1.5 pl-2 sm:gap-1.5 sm:pl-2.5"
      >
        {secondaryAction.destination === 'email' ? (
          <a
            href="mailto:nathanscales.marketing@gmail.com"
            className="inline-flex min-h-11 items-center justify-center rounded-full px-3 text-[12px] font-semibold text-white/90 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FB5607] sm:px-4 sm:text-[13px]"
          >
            {secondaryAction.label}
          </a>
        ) : (
          <button
            type="button"
            onClick={() => onNavigate(secondaryAction.destination)}
            className="inline-flex min-h-11 items-center justify-center rounded-full px-3 text-[12px] font-semibold text-white/90 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FB5607] sm:px-4 sm:text-[13px]"
          >
            {secondaryAction.label}
          </button>
        )}
        <button
          type="button"
          onClick={onOpenForm}
          className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-full bg-[#FB5607] px-4 text-[12px] font-bold text-[#212529] shadow-[0_2px_10px_rgba(251,86,7,.22)] transition-colors hover:bg-[#ff7130] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-5 sm:text-[13px]"
        >
          Start a project
        </button>
      </nav>
    </div>
  );
}
