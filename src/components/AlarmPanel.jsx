import { useState, useRef, useEffect } from 'react';
import { PRESET_ZONES } from '../utils/timezones';

export default function AlarmPanel({ alarms, setAlarms, now, onTrigger }) {
  const [time, setTime] = useState('07:00');
  const [label, setLabel] = useState('');
  const [zoneId, setZoneId] = useState(PRESET_ZONES[0].id);
  const firedRef = useRef(new Set());

  // Check every tick whether any armed alarm matches current HH:MM
  // in its own timezone. firedRef prevents re-triggering within the
  // same minute window.
  useEffect(() => {
    alarms.forEach((alarm) => {
      if (!alarm.armed) return;
      const zone = PRESET_ZONES.find((z) => z.id === alarm.zoneId);
      if (!zone) return;

      const nowInZone = new Intl.DateTimeFormat('en-GB', {
        timeZone: zone.tz,
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).format(now);

      const key = `${alarm.id}-${nowInZone}`;
      if (nowInZone === alarm.time && !firedRef.current.has(key)) {
        firedRef.current.add(key);
        onTrigger(alarm);
      }
    });
  }, [now, alarms, onTrigger]);

  const addAlarm = (e) => {
    e.preventDefault();
    const zone = PRESET_ZONES.find((z) => z.id === zoneId);
    setAlarms((prev) => [
      ...prev,
      {
        id: `${Date.now()}`,
        time,
        label: label.trim() || 'Alarm',
        zoneId,
        zoneLabel: zone.label,
        armed: true
      }
    ]);
    setLabel('');
  };

  const toggleArmed = (id) => {
    setAlarms((prev) => prev.map((a) => (a.id === id ? { ...a, armed: !a.armed } : a)));
  };

  const removeAlarm = (id) => {
    setAlarms((prev) => prev.filter((a) => a.id !== id));
  };

  return (
    <div className="alarm-panel">
      <h2 className="panel-heading">Alarms</h2>

      <form className="alarm-form" onSubmit={addAlarm}>
        <div className="alarm-form__row">
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            required
          />
          <select value={zoneId} onChange={(e) => setZoneId(e.target.value)}>
            {PRESET_ZONES.map((z) => (
              <option key={z.id} value={z.id}>
                {z.label}
              </option>
            ))}
          </select>
        </div>
        <div className="alarm-form__row">
          <input
            type="text"
            placeholder="Label (optional)"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            maxLength={40}
          />
          <button type="submit" className="alarm-form__add">
            Set
          </button>
        </div>
      </form>

      <ul className="alarm-list">
        {alarms.length === 0 && <li className="alarm-list__empty">No alarms set</li>}
        {alarms
          .slice()
          .sort((a, b) => a.time.localeCompare(b.time))
          .map((alarm) => (
            <li key={alarm.id} className={`alarm-item ${!alarm.armed ? 'alarm-item--disarmed' : ''}`}>
              <div className="alarm-item__info">
                <span className="alarm-item__time">{alarm.time}</span>
                <span className="alarm-item__meta">
                  {alarm.label} &middot; {alarm.zoneLabel}
                </span>
              </div>
              <div className="alarm-item__controls">
                <button
                  className="alarm-toggle"
                  role="switch"
                  aria-checked={alarm.armed}
                  onClick={() => toggleArmed(alarm.id)}
                >
                  <span className="alarm-toggle__knob" />
                </button>
                <button className="alarm-item__remove" onClick={() => removeAlarm(alarm.id)} aria-label="Delete alarm">
                  &times;
                </button>
              </div>
            </li>
          ))}
      </ul>
    </div>
  );
}
