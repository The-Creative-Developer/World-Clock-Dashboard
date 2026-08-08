# Meridian — World Clock Dashboard

A React-based real-time world clock dashboard combining analog + digital clocks,
timezone management, alarms, and dynamic UI controls.

## Setup

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
src/
├── components/
│   ├── AnalogClock.jsx       SVG analog face with smooth sweeping hands
│   ├── DigitalClock.jsx      HH:MM:SS + date display
│   ├── ZoneCard.jsx          Combined card per timezone (memoized)
│   ├── AlarmPanel.jsx        Add/list/arm/disarm alarms
│   ├── AlarmRingingToast.jsx Toast shown when an alarm fires
│   └── ControlBar.jsx        Add region, layout toggle, theme toggle
├── hooks/
│   └── useClock.js           requestAnimationFrame-driven ticking hook
├── utils/
│   └── timezones.js          IANA timezone helpers (Intl API based)
├── App.jsx                   Main dashboard composition
├── main.jsx                  React entry point
└── styles.css                Instrument-panel dark/light theme
```

## Features

- Analog + digital clocks with smooth sub-second hand interpolation
- Add/remove world regions (10 preset cities across timezones)
- Set any region as "primary" (shown large in the hero section)
- Grid or list layout toggle
- Dark ("Dusk") / light ("Daylight") theme toggle
- Create alarms scoped to a specific timezone
- Arm/disarm alarms without deleting them
- Live alarm trigger detection with snooze (+5 min) and dismiss
- Fully responsive (mobile, tablet, desktop)

## Performance notes

- Single shared clock tick (`useClock`) drives the whole app — no per-component
  intervals, avoiding N-times-per-second re-renders across N cards.
- `requestAnimationFrame` instead of `setInterval` avoids drift and auto-pauses
  when the tab is backgrounded.
- `ZoneCard` is wrapped in `React.memo` so cards only re-render when their own
  relevant props change.
- Timezone math uses the native `Intl.DateTimeFormat` API (DST-safe) instead of
  manual UTC offset arithmetic.
