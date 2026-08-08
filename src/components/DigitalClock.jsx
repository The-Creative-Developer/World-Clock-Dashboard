import { formatDigital, formatDateLine } from '../utils/timezones';

export default function DigitalClock({ date, timeZone }) {
  const timeStr = formatDigital(date, timeZone);
  const dateStr = formatDateLine(date, timeZone);
  const [time, meridiem] = timeStr.split(' ');

  return (
    <div className="digital-clock">
      <div className="digital-clock__time">
        {time}
        <span className="digital-clock__meridiem">{meridiem}</span>
      </div>
      <div className="digital-clock__date">{dateStr}</div>
    </div>
  );
}
