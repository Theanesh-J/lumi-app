import { formatHoursMinutes } from '../state/format.js';

/** Simple accessible 7-day bar chart. `values` are minutes. */
export default function BarChart({ values, labels }) {
  const max = Math.max(...values, 1);
  const todayIdx = (new Date().getDay() + 6) % 7; // Mon = 0
  return (
    <div
      className="barchart"
      role="img"
      aria-label={`Estimated daily use: ${values.map((v, i) => `${labels[i]} ${formatHoursMinutes(v)}`).join(', ')}`}
    >
      {values.map((v, i) => (
        <div key={labels[i]} className={`barchart__col ${i === todayIdx ? 'is-today' : ''}`}>
          <span className="barchart__value">{(v / 60).toFixed(1)}h</span>
          <div className="barchart__track">
            <div className="barchart__bar" style={{ height: `${(v / max) * 100}%` }} />
          </div>
          <span className="barchart__label">{labels[i]}</span>
        </div>
      ))}
    </div>
  );
}
