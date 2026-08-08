import { useState, useCallback, useMemo } from 'react';
import { useClock } from './hooks/useClock';
import { PRESET_ZONES, getZonedDate } from './utils/timezones';
import AnalogClock from './components/AnalogClock';
import DigitalClock from './components/DigitalClock';
import ZoneCard from './components/ZoneCard';
import AlarmPanel from './components/AlarmPanel';
import AlarmRingingToast from './components/AlarmRingingToast';
import ControlBar from './components/ControlBar';
import './styles.css';

const DEFAULT_ZONE_IDS = ['pune', 'london', 'newyork', 'tokyo'];

export default function App() {
  const now = useClock();

  const [activeZoneIds, setActiveZoneIds] = useState(DEFAULT_ZONE_IDS);
  const [primaryZoneId, setPrimaryZoneId] = useState('pune');
  const [layout, setLayout] = useState('grid');
  const [theme, setTheme] = useState('dark');
  const [alarms, setAlarms] = useState([]);
  const [ringingAlarm, setRingingAlarm] = useState(null);

  const activeZones = useMemo(
    () => activeZoneIds.map((id) => PRESET_ZONES.find((z) => z.id === id)).filter(Boolean),
    [activeZoneIds]
  );

  const primaryZone = PRESET_ZONES.find((z) => z.id === primaryZoneId) || PRESET_ZONES[0];
  const primaryZonedDate = getZonedDate(now, primaryZone.tz);

  const handleAddZone = useCallback((id) => {
    setActiveZoneIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const handleRemoveZone = useCallback(
    (id) => {
      setActiveZoneIds((prev) => prev.filter((z) => z !== id));
      if (id === primaryZoneId) {
        setPrimaryZoneId((prev) => {
          const remaining = activeZoneIds.filter((z) => z !== id);
          return remaining[0] || 'pune';
        });
      }
    },
    [primaryZoneId, activeZoneIds]
  );

  const handleTriggerAlarm = useCallback((alarm) => {
    setRingingAlarm(alarm);
  }, []);

  const handleDismiss = useCallback((alarm) => {
    setRingingAlarm(null);
  }, []);

  const handleSnooze = useCallback((alarm) => {
    setRingingAlarm(null);
    setAlarms((prev) =>
      prev.map((a) => {
        if (a.id !== alarm.id) return a;
        const [h, m] = a.time.split(':').map(Number);
        const snoozed = new Date();
        snoozed.setHours(h, m + 5);
        const hh = String(snoozed.getHours()).padStart(2, '0');
        const mm = String(snoozed.getMinutes()).padStart(2, '0');
        return { ...a, time: `${hh}:${mm}` };
      })
    );
  }, []);

  return (
    <div className={`app app--${theme}`}>
      <header className="app-header">
        <div className="app-header__brand">
          <span className="app-header__mark">MERIDIAN</span>
          <span className="app-header__sub">World Clock Dashboard</span>
        </div>
        <div className="app-header__utc">
          UTC {new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(now)}
        </div>
      </header>

      <section className="hero">
        <div className="hero__clock">
          <AnalogClock date={primaryZonedDate} size={220} />
        </div>
        <div className="hero__info">
          <span className="hero__label">{primaryZone.label} &middot; {primaryZone.code}</span>
          <DigitalClock date={now} timeZone={primaryZone.tz} />
        </div>
      </section>

      <ControlBar
        activeZoneIds={activeZoneIds}
        onAddZone={handleAddZone}
        layout={layout}
        onLayoutChange={setLayout}
        theme={theme}
        onThemeToggle={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
      />

      <main className="dashboard">
        <div className={`zone-grid zone-grid--${layout}`}>
          {activeZones.map((zone) => (
            <ZoneCard
              key={zone.id}
              zone={zone}
              now={now}
              isPrimary={zone.id === primaryZoneId}
              onRemove={handleRemoveZone}
              onSetPrimary={setPrimaryZoneId}
            />
          ))}
        </div>

        <AlarmPanel alarms={alarms} setAlarms={setAlarms} now={now} onTrigger={handleTriggerAlarm} />
      </main>

      <AlarmRingingToast alarm={ringingAlarm} onDismiss={handleDismiss} onSnooze={handleSnooze} />
    </div>
  );
}
