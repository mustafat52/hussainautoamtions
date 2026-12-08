const WORDS = ["Inventory", "Sales", "Purchases", "Employees", "Customers", "Billing", "Reporting", "Analytics", "Workflows", "Dashboards", "Access control", "Alerts"];

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {WORDS.map((w) => (
        <li key={w} className="flex items-center whitespace-nowrap font-mono text-[12px] uppercase tracking-[0.18em]">
          <span className="px-6">{w}</span>
          <span className="h-1.5 w-1.5 bg-sun" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
}

export default function Ticker() {
  return (
    <div className="ticker-wrap overflow-hidden bg-ink py-3.5 text-bg" role="presentation">
      <div className="ticker flex w-max">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}
