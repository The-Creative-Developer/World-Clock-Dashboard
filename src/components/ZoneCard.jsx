import { memo } from 'react';
import AnalogClock from './AnalogClock';
import DigitalClock from './DigitalClock';
import { getZonedDate, getUtcOffset, isDaytime } from '../utils/timezones';

function ZoneCard({ zone, now, isPrimary, onRemove, onSetPrimary }) {
  const zonedDate = getZonedDate(now, zone.tz);
  const offset = getUtcOffset(now, zone.tz);
  const daytime = isDaytime(now, zone.tz);

  return (
    <div className={`zone-card ${isPrimary ? 'zone-card--primary' : ''}`}>
      <div className="zone-card__header">
        <div className="zone-card__title">
          <span className={`zone-card__dot ${daytime ? 'zone-card__dot--day' : 'zone-card__dot--night'}`} />
          <h3>{zone.label}</h3>
        </div>
        <span className="zone-card__offset">{offset}</span>
      </div>

      <div className="zone-card__body">
        <AnalogClock date={zonedDate} size={112} accent={isPrimary ? '#e0a84f' : '#8a7a5c'} />
        <DigitalClock date={now} timeZone={zone.tz} />
      </div>

      <div className="zone-card__footer">
        <span className="zone-card__code">{zone.code}</span>
        <div className="zone-card__actions">
          {!isPrimary && (
            <button className="zone-card__btn" onClick={() => onSetPrimary(zone.id)} title="Set as primary">
              Primary
            </button>
          )}
          <button className="zone-card__btn zone-card__btn--danger" onClick={() => onRemove(zone.id)} title="Remove">
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}

// Memoized: only re-renders when its own props change, not on every
// parent re-render — key perf optimization for a multi-card dashboard
// ticking every second.
export default memo(ZoneCard);
