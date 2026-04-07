import { useState, useEffect } from "react";

// ─── Dataset ────────────────────────────────────────────────────────────────
const RAW_TRANSACTIONS = [
  { id: 1,  customerId: "C001", customerName: "Alice Monroe",   date: "2025-01-05", amount: 120.00 },
  { id: 2,  customerId: "C001", customerName: "Alice Monroe",   date: "2025-01-18", amount: 75.50  },
  { id: 3,  customerId: "C001", customerName: "Alice Monroe",   date: "2025-02-09", amount: 210.00 },
  { id: 4,  customerId: "C001", customerName: "Alice Monroe",   date: "2025-02-22", amount: 45.00  },
  { id: 5,  customerId: "C001", customerName: "Alice Monroe",   date: "2025-03-14", amount: 160.75 },

  { id: 6,  customerId: "C002", customerName: "Ben Hartley",    date: "2025-01-03", amount: 55.00  },
  { id: 7,  customerId: "C002", customerName: "Ben Hartley",    date: "2025-01-29", amount: 340.00 },
  { id: 8,  customerId: "C002", customerName: "Ben Hartley",    date: "2025-02-15", amount: 89.99  },
  { id: 9,  customerId: "C002", customerName: "Ben Hartley",    date: "2025-03-02", amount: 125.00 },
  { id: 10, customerId: "C002", customerName: "Ben Hartley",    date: "2025-03-30", amount: 67.40  },

  { id: 11, customerId: "C003", customerName: "Clara Osei",     date: "2025-01-11", amount: 430.00 },
  { id: 12, customerId: "C003", customerName: "Clara Osei",     date: "2025-01-25", amount: 99.99  },
  { id: 13, customerId: "C003", customerName: "Clara Osei",     date: "2025-02-08", amount: 310.50 },
  { id: 14, customerId: "C003", customerName: "Clara Osei",     date: "2025-03-19", amount: 48.00  },
  { id: 15, customerId: "C003", customerName: "Clara Osei",     date: "2025-03-27", amount: 205.00 },

  { id: 16, customerId: "C004", customerName: "David Kim",      date: "2025-01-07", amount: 30.00  },
  { id: 17, customerId: "C004", customerName: "David Kim",      date: "2025-02-14", amount: 115.00 },
  { id: 18, customerId: "C004", customerName: "David Kim",      date: "2025-02-28", amount: 92.50  },
  { id: 19, customerId: "C004", customerName: "David Kim",      date: "2025-03-05", amount: 250.00 },
  { id: 20, customerId: "C004", customerName: "David Kim",      date: "2025-03-22", amount: 180.00 },

  { id: 21, customerId: "C005", customerName: "Elena Rossi",    date: "2025-01-15", amount: 500.00 },
  { id: 22, customerId: "C005", customerName: "Elena Rossi",    date: "2025-01-31", amount: 78.00  },
  { id: 23, customerId: "C005", customerName: "Elena Rossi",    date: "2025-02-20", amount: 64.25  },
  { id: 24, customerId: "C005", customerName: "Elena Rossi",    date: "2025-03-10", amount: 390.00 },
  { id: 25, customerId: "C005", customerName: "Elena Rossi",    date: "2025-03-25", amount: 103.00 },
];

// ─── Simulated async API ─────────────────────────────────────────────────────
function fetchTransactions() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(RAW_TRANSACTIONS), 1400);
  });
}

// ─── Points logic ─────────────────────────────────────────────────────────────
function calcPoints(amount) {
  let points = 0;
  if (amount > 100) points += Math.floor(amount - 100) * 2;
  if (amount > 50)  points += Math.floor(Math.min(amount, 100) - 50) * 1;
  return points;
}

const MONTHS = ["January", "February", "March"];
const MONTH_KEYS = ["2025-01", "2025-02", "2025-03"];

function processData(transactions) {
  const customers = {};

  transactions.forEach((tx) => {
    const { customerId, customerName, date, amount } = tx;
    const monthKey = date.slice(0, 7);
    const points = calcPoints(amount);

    if (!customers[customerId]) {
      customers[customerId] = {
        customerId,
        customerName,
        monthly: { "2025-01": 0, "2025-02": 0, "2025-03": 0 },
        total: 0,
        transactions: [],
      };
    }

    if (MONTH_KEYS.includes(monthKey)) {
      customers[customerId].monthly[monthKey] += points;
    }
    customers[customerId].total += points;
    customers[customerId].transactions.push({ ...tx, points });
  });

  return Object.values(customers).sort((a, b) => b.total - a.total);
}

// ─── Components ───────────────────────────────────────────────────────────────

function Spinner() {
  return (
    <div style={styles.spinnerWrap}>
      <div style={styles.spinner} />
      <p style={styles.spinnerText}>Fetching transactions…</p>
    </div>
  );
}

function Badge({ points }) {
  const tier =
    points >= 1000 ? "platinum" :
    points >= 500  ? "gold"     :
    points >= 200  ? "silver"   : "bronze";
  return (
    <span style={{ ...styles.badge, ...styles[`badge_${tier}`] }}>
      {tier.toUpperCase()}
    </span>
  );
}

function TransactionRow({ tx }) {
  return (
    <tr style={styles.txRow}>
      <td style={styles.txCell}>{tx.date}</td>
      <td style={{ ...styles.txCell, textAlign: "right" }}>
        ${tx.amount.toFixed(2)}
      </td>
      <td style={{ ...styles.txCell, textAlign: "right", color: "#f4c542", fontWeight: 700 }}>
        {tx.points} pts
      </td>
    </tr>
  );
}

function CustomerCard({ customer, rank }) {
  const [expanded, setExpanded] = useState(false);
  const rankColors = ["#f4c542", "#c0c0c0", "#cd7f32"];
  const rankColor = rankColors[rank] || "#888";

  return (
    <div style={styles.card}>
      <div style={styles.cardHeader} onClick={() => setExpanded(!expanded)}>
        <div style={styles.rankBadge}>
          <span style={{ ...styles.rankNum, color: rankColor }}>#{rank + 1}</span>
          <div>
            <div style={styles.customerName}>{customer.customerName}</div>
            <div style={styles.customerId}>{customer.customerId}</div>
          </div>
        </div>

        <div style={styles.monthlyPts}>
          {MONTH_KEYS.map((mk, i) => (
            <div key={mk} style={styles.monthCol}>
              <div style={styles.monthLabel}>{MONTHS[i].slice(0, 3)}</div>
              <div style={styles.monthPts}>{customer.monthly[mk]}</div>
            </div>
          ))}
        </div>

        <div style={styles.totalSection}>
          <div style={styles.totalPts}>{customer.total.toLocaleString()}</div>
          <div style={styles.totalLabel}>total pts</div>
          <Badge points={customer.total} />
        </div>

        <div style={{ ...styles.chevron, transform: expanded ? "rotate(180deg)" : "rotate(0deg)" }}>
          ▾
        </div>
      </div>

      {expanded && (
        <div style={styles.txPanel}>
          <table style={styles.txTable}>
            <thead>
              <tr>
                <th style={styles.txHead}>Date</th>
                <th style={{ ...styles.txHead, textAlign: "right" }}>Amount</th>
                <th style={{ ...styles.txHead, textAlign: "right" }}>Points</th>
              </tr>
            </thead>
            <tbody>
              {customer.transactions.map((tx) => (
                <TransactionRow key={tx.id} tx={tx} />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function Legend() {
  return (
    <div style={styles.legend}>
      <span style={styles.legendTitle}>Points Formula:</span>
      <span style={styles.legendItem}>$0–$50 → <b>0 pts/dollar</b></span>
      <span style={styles.legendDot}>·</span>
      <span style={styles.legendItem}>$50–$100 → <b>1 pt/dollar</b></span>
      <span style={styles.legendDot}>·</span>
      <span style={styles.legendItem}>$100+ → <b>2 pts/dollar</b></span>
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [loading, setLoading] = useState(true);
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    fetchTransactions().then((txs) => {
      setCustomers(processData(txs));
      setLoading(false);
    });
  }, []);

  return (
    <div style={styles.root}>
      {/* Background grid */}
      <div style={styles.bgGrid} aria-hidden="true" />

      <header style={styles.header}>
        <div style={styles.logoMark}>★</div>
        <div>
          <h1 style={styles.title}>Rewards Dashboard</h1>
          <p style={styles.subtitle}>Q1 2025 · Points earned per customer</p>
        </div>
      </header>

      <Legend />

      {loading ? (
        <Spinner />
      ) : (
        <>
          {/* Column headers */}
          <div style={styles.colHeaders}>
            <div style={{ flex: 1 }}>Customer</div>
            <div style={styles.monthlyPtsHeader}>
              {MONTHS.map((m) => (
                <div key={m} style={styles.monthColHeader}>{m.slice(0, 3)}</div>
              ))}
            </div>
            <div style={styles.totalHeader}>Total</div>
            <div style={{ width: 24 }} />
          </div>

          <div style={styles.list}>
            {customers.map((c, i) => (
              <CustomerCard key={c.customerId} customer={c} rank={i} />
            ))}
          </div>

          <footer style={styles.footer}>
            {customers.length} customers · {RAW_TRANSACTIONS.length} transactions · Click a row to expand
          </footer>
        </>
      )}
    </div>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = {
  root: {
    minHeight: "100vh",
    background: "#0d0f14",
    color: "#e8e6e0",
    fontFamily: "'Georgia', 'Times New Roman', serif",
    padding: "0 0 60px",
    position: "relative",
    overflowX: "hidden",
  },
  bgGrid: {
    position: "fixed",
    inset: 0,
    backgroundImage:
      "linear-gradient(rgba(244,197,66,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(244,197,66,0.04) 1px, transparent 1px)",
    backgroundSize: "40px 40px",
    pointerEvents: "none",
    zIndex: 0,
  },
  header: {
    display: "flex",
    alignItems: "center",
    gap: 20,
    padding: "44px 48px 24px",
    borderBottom: "1px solid rgba(244,197,66,0.15)",
    position: "relative",
    zIndex: 1,
  },
  logoMark: {
    fontSize: 36,
    color: "#f4c542",
    lineHeight: 1,
    textShadow: "0 0 20px rgba(244,197,66,0.5)",
  },
  title: {
    margin: 0,
    fontSize: 28,
    fontWeight: 700,
    letterSpacing: "0.04em",
    color: "#f4c542",
    textTransform: "uppercase",
  },
  subtitle: {
    margin: "4px 0 0",
    fontSize: 13,
    color: "#888",
    letterSpacing: "0.08em",
    fontFamily: "'Courier New', monospace",
  },
  legend: {
    display: "flex",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "6px 12px",
    padding: "12px 48px",
    background: "rgba(244,197,66,0.05)",
    borderBottom: "1px solid rgba(244,197,66,0.1)",
    fontSize: 12,
    color: "#aaa",
    fontFamily: "'Courier New', monospace",
    position: "relative",
    zIndex: 1,
  },
  legendTitle: { color: "#f4c542", fontWeight: 700, marginRight: 4 },
  legendItem: { color: "#bbb" },
  legendDot: { color: "#444" },
  spinnerWrap: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "100px 0",
    gap: 20,
    position: "relative",
    zIndex: 1,
  },
  spinner: {
    width: 48,
    height: 48,
    border: "3px solid rgba(244,197,66,0.15)",
    borderTop: "3px solid #f4c542",
    borderRadius: "50%",
    animation: "spin 0.9s linear infinite",
  },
  spinnerText: {
    color: "#666",
    fontFamily: "'Courier New', monospace",
    fontSize: 13,
    letterSpacing: "0.1em",
  },
  colHeaders: {
    display: "flex",
    alignItems: "center",
    padding: "20px 48px 8px",
    fontSize: 11,
    color: "#555",
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    fontFamily: "'Courier New', monospace",
    position: "relative",
    zIndex: 1,
  },
  monthlyPtsHeader: {
    display: "flex",
    gap: 8,
    width: 240,
    justifyContent: "center",
  },
  monthColHeader: {
    width: 72,
    textAlign: "center",
  },
  totalHeader: {
    width: 140,
    textAlign: "right",
    paddingRight: 8,
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
    padding: "0 48px",
    position: "relative",
    zIndex: 1,
  },
  card: {
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: 10,
    overflow: "hidden",
    transition: "border-color 0.2s",
  },
  cardHeader: {
    display: "flex",
    alignItems: "center",
    padding: "18px 20px",
    cursor: "pointer",
    gap: 8,
  },
  rankBadge: {
    display: "flex",
    alignItems: "center",
    gap: 14,
    flex: 1,
  },
  rankNum: {
    fontSize: 22,
    fontWeight: 700,
    width: 36,
    textAlign: "center",
    fontFamily: "'Courier New', monospace",
  },
  customerName: {
    fontSize: 16,
    fontWeight: 600,
    color: "#e8e6e0",
    letterSpacing: "0.02em",
  },
  customerId: {
    fontSize: 11,
    color: "#555",
    letterSpacing: "0.1em",
    fontFamily: "'Courier New', monospace",
    marginTop: 2,
  },
  monthlyPts: {
    display: "flex",
    gap: 8,
    width: 240,
    justifyContent: "center",
  },
  monthCol: {
    width: 72,
    textAlign: "center",
  },
  monthLabel: {
    fontSize: 10,
    color: "#555",
    textTransform: "uppercase",
    letterSpacing: "0.1em",
    fontFamily: "'Courier New', monospace",
    marginBottom: 2,
  },
  monthPts: {
    fontSize: 18,
    fontWeight: 700,
    color: "#c8c0a8",
    fontFamily: "'Courier New', monospace",
  },
  totalSection: {
    width: 140,
    textAlign: "right",
    paddingRight: 8,
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    gap: 3,
  },
  totalPts: {
    fontSize: 26,
    fontWeight: 700,
    color: "#f4c542",
    fontFamily: "'Courier New', monospace",
    lineHeight: 1,
    textShadow: "0 0 12px rgba(244,197,66,0.3)",
  },
  totalLabel: {
    fontSize: 10,
    color: "#555",
    textTransform: "uppercase",
    letterSpacing: "0.1em",
    fontFamily: "'Courier New', monospace",
  },
  badge: {
    display: "inline-block",
    fontSize: 9,
    fontWeight: 700,
    letterSpacing: "0.12em",
    padding: "2px 7px",
    borderRadius: 3,
    fontFamily: "'Courier New', monospace",
  },
  badge_platinum: { background: "rgba(200,220,255,0.12)", color: "#a8c8ff", border: "1px solid rgba(168,200,255,0.3)" },
  badge_gold:     { background: "rgba(244,197,66,0.12)",  color: "#f4c542", border: "1px solid rgba(244,197,66,0.3)" },
  badge_silver:   { background: "rgba(200,200,200,0.1)",  color: "#c0c0c0", border: "1px solid rgba(192,192,192,0.3)" },
  badge_bronze:   { background: "rgba(205,127,50,0.1)",   color: "#cd7f32", border: "1px solid rgba(205,127,50,0.3)" },
  chevron: {
    fontSize: 18,
    color: "#444",
    transition: "transform 0.25s ease",
    marginLeft: 8,
    userSelect: "none",
  },
  txPanel: {
    borderTop: "1px solid rgba(255,255,255,0.06)",
    padding: "12px 20px 16px 70px",
    background: "rgba(0,0,0,0.2)",
  },
  txTable: {
    width: "100%",
    borderCollapse: "collapse",
    fontFamily: "'Courier New', monospace",
    fontSize: 13,
  },
  txHead: {
    textAlign: "left",
    fontSize: 10,
    color: "#444",
    textTransform: "uppercase",
    letterSpacing: "0.1em",
    paddingBottom: 8,
    borderBottom: "1px solid rgba(255,255,255,0.06)",
    fontWeight: 400,
  },
  txRow: { borderBottom: "1px solid rgba(255,255,255,0.04)" },
  txCell: {
    padding: "7px 4px",
    color: "#999",
    fontSize: 13,
  },
  footer: {
    textAlign: "center",
    marginTop: 32,
    color: "#333",
    fontSize: 11,
    fontFamily: "'Courier New', monospace",
    letterSpacing: "0.08em",
    position: "relative",
    zIndex: 1,
  },
};

// Inject keyframes
const styleTag = document.createElement("style");
styleTag.textContent = `@keyframes spin { to { transform: rotate(360deg); } }`;
document.head.appendChild(styleTag);
