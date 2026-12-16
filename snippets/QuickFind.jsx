export const QuickFind = () => {
  const [topics, setTopics] = useState([])
  const [query, setQuery] = useState("")
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)

  // Keep page names in sync with the home directory. Method names link to
  // the relevant sections, including when previewing without hosted search.
  useEffect(() => {
    const pages = Array.from(document.querySelectorAll('.zl-home a[href^="/"]'), link => ({
      name: (link.querySelector("h3") || link).textContent.replace(/→|<\/>/g, "").trim(),
      href: link.getAttribute("href"),
      keywords: link.dataset.keywords || ""
    }))
    const methods = [
      ["algorithm-file#hooks", "initialize handle_data before_trading_start analyze"],
      ["context-api#asset-lookup", "context.symbol context.symbols context.sid context.universe_symbols"],
      ["context-api#time-and-calendar", "context.get_datetime context.is_week_start context.is_month_start"],
      ["market-data#current-values", "data.current"],
      ["market-data#historical-windows", "data.history"],
      ["market-data#returns-across-a-universe", "data.returns"],
      ["market-data#tradability", "data.can_trade"],
      ["orders#execution-styles", "MarketOrder LimitOrder StopOrder StopLimitOrder"],
      ["orders#fixed-quantity", "context.order"],
      ["orders#fixed-money-amount", "context.order_value"],
      ["orders#targets", "context.order_target_percent context.order_percent context.order_target_value context.order_target"],
      ["orders#rebalance-a-book", "context.rebalance"],
      ["orders#open-orders", "context.get_open_orders context.get_order context.cancel_order"],
      ["portfolio-and-recording#recording-custom-metrics", "context.record"],
      ["portfolio-and-recording#position-helpers", "context.portfolio.positions context.portfolio.get_asset_positions_amount"],
      ["portfolio-and-recording#account-fields", "context.account"],
      ["scheduling-and-controls#scheduling-callbacks", "context.schedule_function date_rules time_rules"],
      ["scheduling-and-controls#trading-controls", "context.set_max_leverage context.set_long_only context.set_max_position_size"],
      ["point-in-time-datasets#the-explicit-form", "context.huggingface_dataset"],
      ["vectorized-signals#reading-signals", "compute_signals context.signals"],
      ["pipelines#reading-pipeline-output", "context.pipeline_output context.attach_pipeline"],
      ["futures-options-bonds#futures", "context.futures_chain context.front_contract context.continuous_future"],
      ["futures-options-bonds#options", "context.option_chain context.option_greeks"],
      ["futures-options-bonds#bonds", "context.bond_symbol"]
    ]
    const api = methods.flatMap(([path, names]) => names.split(" ").map(name => ({
      name, href: "/language/strategy-language/" + path
    })))
    setTopics([...pages, ...api])
  }, [])

  const term = query.toLowerCase().trim().replace(/^await +/, "").split("(")[0]
  const score = topic => {
    const name = topic.name.toLowerCase()
    const short = name.split(".").pop()
    if (name === term || short === term) return 0
    if (name.startsWith(term) || short.startsWith(term)) return 1
    if (name.includes(term)) return 2
    return topic.keywords?.toLowerCase().includes(term) ? 3 : 4
  }
  const matches = topics.filter(t => score(t) < 4).sort((a, b) => score(a) - score(b))
    .filter((t, i, list) => list.findIndex(item => item.href === t.href) === i).slice(0, 5)
  const show = open && term.length > 0
  const onKey = event => {
    if (event.key === "Escape") {
      event.preventDefault()
      setOpen(false)
    } else if (show && matches.length && event.key === "Enter") {
      event.preventDefault()
      document.getElementById("zl-choice-" + active)?.click()
    } else if (matches.length && ["ArrowDown", "ArrowUp"].includes(event.key)) {
      event.preventDefault()
      setOpen(true)
      const delta = event.key === "ArrowDown" ? 1 : -1
      setActive((active + delta + matches.length) % matches.length)
    }
  }

  return (
    <div className="zl-find" onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
    }}>
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="10" cy="10" r="7" /><path d="M15 15L22 22" />
      </svg>
      <input type="search" role="combobox" autoComplete="off" aria-label="Find a topic or Python method"
        placeholder="Find a topic or Python method" aria-autocomplete="list" aria-controls="zl-results"
        aria-expanded={show} aria-activedescendant={show && matches.length ? "zl-choice-" + active : undefined}
        value={query} onFocus={() => setOpen(true)} onClick={() => setOpen(true)} onKeyDown={onKey}
        onChange={event => {setQuery(event.target.value); setActive(0); setOpen(true)}} />
      <div className="zl-results" id="zl-results" role="listbox" aria-label="Topics and methods" hidden={!show}>
        {matches.map(({ name, href }, i) =>
          <a key={href} id={"zl-choice-" + i} href={href} role="option" tabIndex={-1}
            aria-selected={active === i} onMouseMove={() => setActive(i)}>
            {name} <span aria-hidden="true">→</span>
          </a>
        )}
        {!matches.length && <div role="option" aria-disabled="true">No matches. Try “orders” or “data.history”.</div>}
      </div>
    </div>
  )
}
