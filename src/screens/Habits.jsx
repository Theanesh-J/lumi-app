import { Info } from 'lucide-react';
import BarChart from '../components/BarChart.jsx';
import Button from '../components/Button.jsx';
import { SectionLabel } from '../components/Decor.jsx';
import Screen from '../components/Screen.jsx';
import { formatHoursMinutes, formatNumber } from '../state/format.js';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
// Illustrative day-to-day variation; averages exactly 1.0 so the week total = daily × 7.
const DAY_FACTORS = [0.85, 0.9, 0.95, 1.0, 1.1, 1.15, 1.05];

export const MIN_DAILY = 15;
export const MAX_DAILY = 480;

export default function Habits({ dailyMinutes, onChange, onBack, onNext }) {
  const weekMinutes = dailyMinutes * 7;
  const weekHours = weekMinutes / 60;
  const yearHours = (dailyMinutes * 365) / 60;
  const yearDays = yearHours / 24;
  const walks = Math.floor(weekMinutes / 20);
  const weekPhrase = weekHours > Math.floor(weekHours) ? `over ${Math.floor(weekHours)} hours` : `${weekHours} hours`;

  return (
    <Screen onBack={onBack} footer={<Button onClick={onNext}>Take the Challenge</Button>}>
      <SectionLabel num="01">Be honest</SectionLabel>
      <h1 className="title-lg">
        Your Scrolling <span className="hl">Habits</span>
      </h1>

      <section className="card card--hero">
        <p className="eyebrow">Estimated daily use</p>
        <p className="stat-xl" aria-live="polite">
          {formatHoursMinutes(dailyMinutes)}
        </p>
        <p className="muted">per day on social media</p>

        <label className="slider">
          <span className="slider__label">Drag to match your typical day</span>
          <input
            type="range"
            min={MIN_DAILY}
            max={MAX_DAILY}
            step={3}
            value={dailyMinutes}
            onChange={(e) => onChange(Number(e.target.value))}
            aria-valuetext={`${formatHoursMinutes(dailyMinutes)} per day`}
            style={{ '--fill': `${((dailyMinutes - MIN_DAILY) / (MAX_DAILY - MIN_DAILY)) * 100}%` }}
          />
          <span className="slider__scale">
            <span>15m</span>
            <span>8h</span>
          </span>
        </label>
      </section>

      <section className="card">
        <p className="eyebrow">Your week (estimate)</p>
        <BarChart values={DAY_FACTORS.map((f) => dailyMinutes * f)} labels={DAYS} />
      </section>

      <section className="stats-row">
        <div className="card card--stat card--blue">
          <p className="eyebrow">Per week</p>
          <p className="stat-md">{formatHoursMinutes(weekMinutes)}</p>
        </div>
        <div className="card card--stat card--pink">
          <p className="eyebrow">Per year</p>
          <p className="stat-md">{formatNumber(yearHours)}h</p>
          <p className="tiny">≈ {formatNumber(yearDays)} full days</p>
        </div>
      </section>

      <div className="bubble">
        That’s {weekPhrase} a week, enough for <strong>{walks} twenty-minute walks</strong>. Imagine what you could do
        with that time.
      </div>

      <p className="note">
        <Info size={18} aria-hidden="true" />
        <span>
          These are <strong>illustrative estimates</strong> based on your slider, not your phone’s real screen-time
          data. We don’t access anything on your device.
        </span>
      </p>
    </Screen>
  );
}
