interface Props {
  error: Error;
  onDismiss: () => void;
}

function parseErrorMessage(error: Error): string {
  try {
    const parsed = JSON.parse(error.message);
    return typeof parsed.error === 'string' ? parsed.error : 'Something went wrong. Please try again.';
  } catch {
    const msg = error.message.toLowerCase();
    if (msg.includes('fetch') || msg.includes('network') || msg.includes('failed')) {
      return 'Connection failed. Check your network.';
    }
    return 'Something went wrong. Please try again.';
  }
}

export default function ErrorBanner({ error, onDismiss }: Props) {
  return (
    <div className="error-banner" role="alert">
      <span>{parseErrorMessage(error)}</span>
      <button className="error-dismiss" onClick={onDismiss} aria-label="Dismiss">×</button>
    </div>
  );
}
