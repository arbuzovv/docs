export const SignalChart = () => {
  // The first 50 synthetic closes warm up the longest selectable average.
  const prices = [
    178, 179, 177, 180, 182, 181, 180, 182, 183, 182,
    183, 184, 187, 186, 185, 188, 186, 184, 182, 183,
    184, 186, 185, 183, 184, 188, 190, 189, 187, 186,
    188, 187, 185, 184, 188, 191, 192, 188, 187, 186,
    189, 190, 189, 186, 187, 189, 187, 186, 184, 182,
    182, 186, 185, 187, 186, 184, 187, 189, 188, 192,
    193, 192, 195, 193, 196, 197, 199, 197, 200, 196,
    197, 194, 195, 191, 190, 193, 192, 195, 197, 196,
    199, 202, 201, 205, 206, 204, 207, 209, 207, 212,
    214, 212, 211, 215, 213, 208, 207, 209, 206, 207,
    204, 201, 203, 202, 205, 208, 207, 211, 213, 212,
    216, 218, 217, 221, 219, 223, 227, 226, 224, 228,
    230, 228, 225, 227, 226, 229, 231, 230, 234, 235
  ]
  const [period, setPeriod] = useState(20)
  const [day, setDay] = useState(66)
  const closes = prices.slice(50)
  // data.history ends before the selected session, just as in the Python example.
  const means = closes.map((_, i) =>
    prices.slice(50 + i - period, 50 + i).reduce((sum, value) => sum + value, 0) / period
  )
  const x = i => 5 + 490 * i / (closes.length - 1)
  const y = price => 149 - (price - 178) * 2.45
  const points = values => values.map((price, i) => x(i) + "," + y(price)).join(" ")
  const close = "$" + closes[day].toFixed(2)
  const mean = "$" + means[day].toFixed(2)
  const target = closes[day] > means[day] ? "25%" : "0%"

  return (
    <div className="zl-demo" role="group" aria-label="Interactive moving average example with simulated prices">
      <div className="zl-file">
        <span>aapl_sma.py</span>
        <a href="/language/strategy-language/first-strategy#code">View full code <span aria-hidden="true">→</span></a>
      </div>
      <div className="zl-code">
        <div>sma = history[<span className="zl-string">"close"</span>].<span className="zl-fn">mean</span>()</div>
        <div>target = <span className="zl-num">0.25</span> <span className="zl-kw">if</span> close &gt; sma <span className="zl-kw">else</span> <span className="zl-num">0.0</span></div>
      </div>
      <div className="zl-graph">
        <div className="zl-chart-controls">
          <span>Sample data · Day {day + 1}</span>
          <div role="group" aria-label="Moving average period">
            {[10, 20, 50].map(n =>
              <button key={n} type="button" aria-pressed={period === n} aria-label={n + "-day average"} onClick={() => setPeriod(n)}>
                {n}D
              </button>
            )}
          </div>
        </div>
        <div className="zl-plot">
          <svg viewBox="0 0 500 154" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <pattern id="zl-dots" width="8" height="8" patternUnits="userSpaceOnUse">
                <circle cx="4" cy="4" r="1.65" fill="currentColor" />
              </pattern>
            </defs>
            <path d="M5 18H495 M5 62H495 M5 106H495 M5 150H495" stroke="var(--zl-edge)" strokeDasharray="3 5" />
            <polygon points={"5,154 " + points(closes) + " 495,154"} fill="url(#zl-dots)" opacity=".65" />
            <polyline points={points(closes)} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            <polyline points={points(means)} fill="none" stroke="var(--zl-cyan)" strokeWidth="2.6" strokeLinejoin="round" />
            <path d={"M" + x(day) + " 2V153"} stroke="var(--zl-text)" strokeDasharray="3 3" opacity=".75" />
            <circle cx={x(day)} cy={y(means[day])} r="4" fill="var(--zl-cyan)" stroke="var(--zl-surface)" strokeWidth="2" />
            <circle cx={x(day)} cy={y(closes[day])} r="5" fill="currentColor" stroke="var(--zl-surface)" strokeWidth="2" />
          </svg>
          <input type="range" min="0" max={closes.length - 1} value={day}
            aria-label="Select a sample trading day"
            aria-valuetext={"Day " + (day + 1) + ". AAPL close " + close + ". " + period + "-day average " + mean + ". Target weight " + target}
            onChange={event => setDay(Number(event.target.value))}
            onPointerMove={event => {
              if (event.pointerType !== "mouse") return
              const rect = event.currentTarget.getBoundingClientRect()
              const fraction = ((event.clientX - rect.left) / rect.width * 500 - 5) / 490
              setDay(Math.round(Math.min(1, Math.max(0, fraction)) * (closes.length - 1)))
            }}
          />
        </div>
      </div>
      <div className="zl-stats">
        <div><span>AAPL close</span><strong>{close}</strong></div>
        <div><span>{period}-day SMA</span><strong>{mean}</strong></div>
        <div><span>Target weight</span><strong>{target}</strong></div>
      </div>
    </div>
  )
}
