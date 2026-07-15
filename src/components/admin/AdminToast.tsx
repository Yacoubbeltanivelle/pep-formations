import { useAdminDemo } from './AdminDemoProvider'

export function AdminToast() {
  const { toast, dismissToast } = useAdminDemo()

  return (
    <div
      className="pointer-events-none fixed inset-x-4 bottom-4 z-[90] flex justify-end sm:inset-x-6 sm:bottom-6"
      aria-live="polite"
      aria-atomic="true"
    >
      {toast ? (
        <div
          role="status"
          className="cut-sm pointer-events-auto flex max-w-md items-center gap-4 border border-creme/20 bg-ink px-5 py-4 text-sm text-creme shadow-soft"
        >
          <span className="font-semibold">{toast}</span>
          <button
            type="button"
            onClick={dismissToast}
            aria-label="Fermer la notification"
            className="grid h-11 w-11 shrink-0 place-items-center border border-creme/25 text-xl leading-none hover:border-creme"
          >
            ×
          </button>
        </div>
      ) : null}
    </div>
  )
}
