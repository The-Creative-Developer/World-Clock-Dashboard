import { PRESET_ZONES } from '../utils/timezones';

export default function ControlBar({
  activeZoneIds,
  onAddZone,
  layout,
  onLayoutChange,
  theme,
  onThemeToggle
}) {
  const available = PRESET_ZONES.filter((z) => !activeZoneIds.includes(z.id));

  return (
    <div className="control-bar">
      <div className="control-bar__group">
        <label className="control-bar__label">Add region</label>
        <select
          defaultValue=""
          onChange={(e) => {
            if (e.target.value) {
              onAddZone(e.target.value);
              e.target.value = '';
            }
          }}
          disabled={available.length === 0}
        >
          <option value="" disabled>
            {available.length === 0 ? 'All regions added' : 'Select a city'}
          </option>
          {available.map((z) => (
            <option key={z.id} value={z.id}>
              {z.label}
            </option>
          ))}
        </select>
      </div>

      <div className="control-bar__group">
        <label className="control-bar__label">Layout</label>
        <div className="segmented">
          <button
            className={layout === 'grid' ? 'segmented__active' : ''}
            onClick={() => onLayoutChange('grid')}
          >
            Grid
          </button>
          <button
            className={layout === 'list' ? 'segmented__active' : ''}
            onClick={() => onLayoutChange('list')}
          >
            List
          </button>
        </div>
      </div>

      <div className="control-bar__group">
        <label className="control-bar__label">Theme</label>
        <button className="theme-toggle" onClick={onThemeToggle}>
          {theme === 'dark' ? 'Dusk' : 'Daylight'}
        </button>
      </div>
    </div>
  );
}
