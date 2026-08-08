export default function AlarmRingingToast({ alarm, onDismiss, onSnooze }) {
  if (!alarm) return null;

  return (
    <div className="ringing-toast" role="alert">
      <div className="ringing-toast__pulse" />
      <div className="ringing-toast__body">
        <span className="ringing-toast__eyebrow">Alarm</span>
        <span className="ringing-toast__title">{alarm.label}</span>
        <span className="ringing-toast__meta">{alarm.time} &middot; {alarm.zoneLabel}</span>
      </div>
      <div className="ringing-toast__actions">
        <button onClick={() => onSnooze(alarm)}>Snooze 5m</button>
        <button className="ringing-toast__dismiss" onClick={() => onDismiss(alarm)}>
          Dismiss
        </button>
      </div>
    </div>
  );
}
