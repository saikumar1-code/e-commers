import { useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";

// ✅ YOUR SUPABASE CONNECTION
const supabase = createClient(
  "https://uincleqwecexlfhhoqnm.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVpbmNsZXF3ZWNleGxmaGhvcW5tIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzIxNjcwNjMsImV4cCI6MjA4Nzc0MzA2M30.d-_i6EUZvONnGsNW3XuInkmbECBlh37ymba-qLNPXPs"
);

// ============================
// STYLES
// ============================
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #0a0a0f;
    --surface: #13131a;
    --card: #1a1a24;
    --border: #2a2a3a;
    --accent: #6c63ff;
    --accent2: #ff6584;
    --green: #43e97b;
    --text: #f0f0f8;
    --muted: #8888aa;
    --font-head: 'Syne', sans-serif;
    --font-body: 'DM Sans', sans-serif;
  }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: var(--font-body);
    min-height: 100vh;
  }

  .app { display: flex; min-height: 100vh; }

  /* SIDEBAR */
  .sidebar {
    width: 220px;
    background: var(--surface);
    border-right: 1px solid var(--border);
    padding: 28px 0;
    display: flex;
    flex-direction: column;
    position: fixed;
    height: 100vh;
    top: 0; left: 0;
    z-index: 100;
  }
  .sidebar-logo {
    font-family: var(--font-head);
    font-size: 20px;
    font-weight: 800;
    color: var(--accent);
    padding: 0 24px 28px;
    border-bottom: 1px solid var(--border);
    letter-spacing: -0.5px;
  }
  .sidebar-logo span { color: var(--accent2); }
  .nav-section { padding: 20px 12px 8px; }
  .nav-label {
    font-size: 10px;
    font-weight: 600;
    color: var(--muted);
    letter-spacing: 1.5px;
    text-transform: uppercase;
    padding: 0 12px;
    margin-bottom: 6px;
  }
  .nav-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 12px;
    border-radius: 8px;
    cursor: pointer;
    font-size: 14px;
    color: var(--muted);
    transition: all 0.2s;
    font-weight: 500;
    border: none;
    background: none;
    width: 100%;
    text-align: left;
  }
  .nav-item:hover { background: var(--card); color: var(--text); }
  .nav-item.active { background: var(--accent)22; color: var(--accent); }
  .nav-item .icon { font-size: 16px; width: 20px; text-align: center; }

  /* MAIN */
  .main { margin-left: 220px; flex: 1; padding: 32px; min-height: 100vh; }

  /* TOPBAR */
  .topbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 32px;
  }
  .page-title {
    font-family: var(--font-head);
    font-size: 26px;
    font-weight: 800;
    letter-spacing: -0.5px;
  }
  .page-title span { color: var(--accent); }
  .badge {
    background: var(--accent)22;
    color: var(--accent);
    border: 1px solid var(--accent)44;
    border-radius: 20px;
    padding: 4px 12px;
    font-size: 12px;
    font-weight: 600;
  }

  /* STATS */
  .stats-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
    margin-bottom: 28px;
  }
  .stat-card {
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 14px;
    padding: 20px;
    position: relative;
    overflow: hidden;
    transition: transform 0.2s;
  }
  .stat-card:hover { transform: translateY(-2px); }
  .stat-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 3px;
  }
  .stat-card.purple::before { background: var(--accent); }
  .stat-card.pink::before { background: var(--accent2); }
  .stat-card.green::before { background: var(--green); }
  .stat-card.orange::before { background: #f9a825; }
  .stat-label { font-size: 12px; color: var(--muted); margin-bottom: 8px; font-weight: 500; }
  .stat-value { font-family: var(--font-head); font-size: 28px; font-weight: 800; }
  .stat-sub { font-size: 12px; color: var(--muted); margin-top: 4px; }

  /* GRID LAYOUT */
  .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px; }
  .grid-3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 20px; margin-bottom: 20px; }

  /* CARD */
  .card {
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 14px;
    padding: 24px;
  }
  .card-title {
    font-family: var(--font-head);
    font-size: 16px;
    font-weight: 700;
    margin-bottom: 18px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  /* TABLE */
  .table-wrap { overflow-x: auto; }
  table { width: 100%; border-collapse: collapse; font-size: 13px; }
  th {
    text-align: left;
    padding: 10px 14px;
    font-size: 11px;
    font-weight: 600;
    color: var(--muted);
    letter-spacing: 0.8px;
    text-transform: uppercase;
    border-bottom: 1px solid var(--border);
  }
  td {
    padding: 12px 14px;
    border-bottom: 1px solid var(--border)88;
    color: var(--text);
    font-size: 13px;
  }
  tr:last-child td { border-bottom: none; }
  tr:hover td { background: var(--surface); }

  /* STATUS BADGES */
  .status {
    display: inline-block;
    padding: 3px 10px;
    border-radius: 20px;
    font-size: 11px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }
  .status.pending { background: #f9a82522; color: #f9a825; }
  .status.confirmed { background: #6c63ff22; color: #6c63ff; }
  .status.delivered { background: #43e97b22; color: #43e97b; }
  .status.cancelled { background: #ff658422; color: #ff6584; }
  .status.success { background: #43e97b22; color: #43e97b; }
  .status.failed { background: #ff658422; color: #ff6584; }
  .status.processing { background: #26c6da22; color: #26c6da; }

  /* FORM */
  .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  .form-group { display: flex; flex-direction: column; gap: 6px; }
  .form-group.full { grid-column: 1 / -1; }
  label { font-size: 12px; color: var(--muted); font-weight: 500; letter-spacing: 0.3px; }
  input, select, textarea {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 10px 14px;
    color: var(--text);
    font-family: var(--font-body);
    font-size: 14px;
    outline: none;
    transition: border 0.2s;
  }
  input:focus, select:focus, textarea:focus { border-color: var(--accent); }
  textarea { resize: vertical; min-height: 80px; }
  select option { background: var(--card); }

  /* BUTTONS */
  .btn {
    padding: 10px 20px;
    border-radius: 8px;
    font-family: var(--font-body);
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    border: none;
    transition: all 0.2s;
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }
  .btn-primary { background: var(--accent); color: white; }
  .btn-primary:hover { background: #5a52e0; transform: translateY(-1px); }
  .btn-danger { background: var(--accent2)22; color: var(--accent2); border: 1px solid var(--accent2)44; }
  .btn-danger:hover { background: var(--accent2)44; }
  .btn-success { background: var(--green)22; color: var(--green); border: 1px solid var(--green)44; }
  .btn-sm { padding: 6px 12px; font-size: 12px; }

  /* ALERT */
  .alert {
    padding: 12px 16px;
    border-radius: 8px;
    font-size: 13px;
    margin-bottom: 16px;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .alert-success { background: var(--green)15; border: 1px solid var(--green)44; color: var(--green); }
  .alert-error { background: var(--accent2)15; border: 1px solid var(--accent2)44; color: var(--accent2); }

  /* LOADING */
  .loading {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 40px;
    color: var(--muted);
    gap: 10px;
    font-size: 14px;
  }
  .spinner {
    width: 18px;
    height: 18px;
    border: 2px solid var(--border);
    border-top-color: var(--accent);
    border-radius: 50%;
    animation: spin 0.7s linear infinite;
  }
  @keyframes spin { to { transform: rotate(360deg); } }

  /* EMPTY */
  .empty {
    text-align: center;
    padding: 40px;
    color: var(--muted);
    font-size: 14px;
  }

  /* DIVIDER */
  .divider { height: 1px; background: var(--border); margin: 20px 0; }

  /* PRODUCT GRID */
  .product-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
  .product-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 16px;
    transition: all 0.2s;
  }
  .product-card:hover { border-color: var(--accent)66; transform: translateY(-2px); }
  .product-name { font-weight: 600; font-size: 14px; margin-bottom: 6px; }
  .product-sku { font-size: 11px; color: var(--muted); margin-bottom: 8px; font-family: monospace; }
  .product-price { font-family: var(--font-head); font-size: 18px; font-weight: 700; color: var(--accent); }
  .product-stock { font-size: 12px; color: var(--muted); margin-top: 4px; }
  .stock-low { color: var(--accent2) !important; }

  /* TABS */
  .tabs { display: flex; gap: 4px; margin-bottom: 20px; background: var(--surface); padding: 4px; border-radius: 10px; width: fit-content; }
  .tab {
    padding: 8px 16px;
    border-radius: 8px;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    border: none;
    background: none;
    color: var(--muted);
    transition: all 0.2s;
    font-family: var(--font-body);
  }
  .tab.active { background: var(--card); color: var(--text); box-shadow: 0 1px 4px #0006; }

  /* SCROLLBAR */
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: var(--surface); }
  ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }
`;

// ============================
// PAGES
// ============================

function Dashboard({ stats }) {
  return (
    <div>
      <div className="topbar">
        <div className="page-title">Dashboard <span>Overview</span></div>
        <div className="badge">🟢 Live Database</div>
      </div>

      <div className="stats-grid">
        <div className="stat-card purple">
          <div className="stat-label">Total Customers</div>
          <div className="stat-value">{stats.customers}</div>
          <div className="stat-sub">Registered accounts</div>
        </div>
        <div className="stat-card pink">
          <div className="stat-label">Total Orders</div>
          <div className="stat-value">{stats.orders}</div>
          <div className="stat-sub">All time orders</div>
        </div>
        <div className="stat-card green">
          <div className="stat-label">Products</div>
          <div className="stat-value">{stats.products}</div>
          <div className="stat-sub">In catalog</div>
        </div>
        <div className="stat-card orange">
          <div className="stat-label">Categories</div>
          <div className="stat-value">{stats.categories}</div>
          <div className="stat-sub">Active categories</div>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-title">📊 Database Tables</div>
          {[
            { name: "customers", icon: "👤" },
            { name: "orders", icon: "📦" },
            { name: "products", icon: "🛒" },
            { name: "payments", icon: "💳" },
            { name: "shipping", icon: "🚚" },
            { name: "reviews", icon: "⭐" },
            { name: "inventory_log", icon: "📋" },
            { name: "wishlists", icon: "❤️" },
          ].map(t => (
            <div key={t.name} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: "1px solid var(--border)" }}>
              <span style={{ fontSize: 13 }}>{t.icon} {t.name}</span>
              <span style={{ fontSize: 11, color: "var(--green)", background: "var(--green)15", padding: "2px 8px", borderRadius: 20 }}>✓ Active</span>
            </div>
          ))}
        </div>

        <div className="card">
          <div className="card-title">🔗 Architecture Summary</div>
          {[
            ["Tables Created", "18"],
            ["Foreign Keys", "20+"],
            ["Indexes", "12"],
            ["ENUM Types", "3"],
            ["Triggers", "4"],
            ["RLS Policies", "5"],
            ["API Endpoints", "18 (auto)"],
            ["Normalization", "3NF"],
          ].map(([k, v]) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "9px 0", borderBottom: "1px solid var(--border)", fontSize: 13 }}>
              <span style={{ color: "var(--muted)" }}>{k}</span>
              <span style={{ fontWeight: 600, color: "var(--accent)" }}>{v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CustomersPage() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ first_name: "", last_name: "", email: "", phone: "", password_hash: "" });
  const [msg, setMsg] = useState(null);
  const [tab, setTab] = useState("list");

  useEffect(() => { fetchCustomers(); }, []);

  const fetchCustomers = async () => {
    setLoading(true);
    const { data } = await supabase.from("customers").select("*").order("created_at", { ascending: false });
    setCustomers(data || []);
    setLoading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { error } = await supabase.from("customers").insert([form]);
    if (error) {
      setMsg({ type: "error", text: error.message });
    } else {
      setMsg({ type: "success", text: "Customer registered successfully!" });
      setForm({ first_name: "", last_name: "", email: "", phone: "", password_hash: "" });
      fetchCustomers();
      setTab("list");
    }
    setTimeout(() => setMsg(null), 3000);
  };

  return (
    <div>
      <div className="topbar">
        <div className="page-title">👤 <span>Customers</span></div>
        <button className="btn btn-primary" onClick={() => setTab(tab === "add" ? "list" : "add")}>
          {tab === "add" ? "← Back to List" : "+ Add Customer"}
        </button>
      </div>

      <div className="tabs">
        <button className={`tab ${tab === "list" ? "active" : ""}`} onClick={() => setTab("list")}>Customer List</button>
        <button className={`tab ${tab === "add" ? "active" : ""}`} onClick={() => setTab("add")}>Add New</button>
      </div>

      {msg && <div className={`alert alert-${msg.type}`}>{msg.type === "success" ? "✅" : "❌"} {msg.text}</div>}

      {tab === "list" && (
        <div className="card">
          <div className="card-title">All Customers ({customers.length})</div>
          {loading ? <div className="loading"><div className="spinner" /> Loading...</div> : (
            customers.length === 0 ? <div className="empty">No customers yet. Add your first one!</div> : (
              <div className="table-wrap">
                <table>
                  <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Status</th><th>Joined</th></tr></thead>
                  <tbody>
                    {customers.map(c => (
                      <tr key={c.customer_id}>
                        <td><strong>{c.first_name} {c.last_name}</strong></td>
                        <td style={{ color: "var(--muted)" }}>{c.email}</td>
                        <td style={{ color: "var(--muted)" }}>{c.phone || "—"}</td>
                        <td><span className={`status ${c.is_active ? "success" : "cancelled"}`}>{c.is_active ? "Active" : "Inactive"}</span></td>
                        <td style={{ color: "var(--muted)", fontSize: 12 }}>{new Date(c.created_at).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          )}
        </div>
      )}

      {tab === "add" && (
        <div className="card">
          <div className="card-title">➕ Register New Customer</div>
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label>First Name *</label>
                <input required value={form.first_name} onChange={e => setForm({ ...form, first_name: e.target.value })} placeholder="Ravi" />
              </div>
              <div className="form-group">
                <label>Last Name *</label>
                <input required value={form.last_name} onChange={e => setForm({ ...form, last_name: e.target.value })} placeholder="Kumar" />
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="ravi@example.com" />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+91 98765 43210" />
              </div>
              <div className="form-group full">
                <label>Password *</label>
                <input required type="password" value={form.password_hash} onChange={e => setForm({ ...form, password_hash: e.target.value })} placeholder="Enter password" />
              </div>
            </div>
            <div className="divider" />
            <button type="submit" className="btn btn-primary">✅ Register Customer</button>
          </form>
        </div>
      )}
    </div>
  );
}

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ product_name: "", description: "", category_id: "", price: "", cost_price: "", stock: "", sku: "" });
  const [msg, setMsg] = useState(null);
  const [tab, setTab] = useState("list");

  useEffect(() => { fetchAll(); }, []);

  const fetchAll = async () => {
    setLoading(true);
    const [p, c] = await Promise.all([
      supabase.from("products").select("*, categories(category_name)").order("created_at", { ascending: false }),
      supabase.from("categories").select("*")
    ]);
    setProducts(p.data || []);
    setCategories(c.data || []);
    setLoading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { error } = await supabase.from("products").insert([{ ...form, price: parseFloat(form.price), cost_price: parseFloat(form.cost_price), stock: parseInt(form.stock) }]);
    if (error) {
      setMsg({ type: "error", text: error.message });
    } else {
      setMsg({ type: "success", text: "Product added successfully!" });
      setForm({ product_name: "", description: "", category_id: "", price: "", cost_price: "", stock: "", sku: "" });
      fetchAll();
      setTab("list");
    }
    setTimeout(() => setMsg(null), 3000);
  };

  return (
    <div>
      <div className="topbar">
        <div className="page-title">🛒 <span>Products</span></div>
        <button className="btn btn-primary" onClick={() => setTab(tab === "add" ? "list" : "add")}>
          {tab === "add" ? "← Back" : "+ Add Product"}
        </button>
      </div>

      <div className="tabs">
        <button className={`tab ${tab === "list" ? "active" : ""}`} onClick={() => setTab("list")}>Product Grid</button>
        <button className={`tab ${tab === "add" ? "active" : ""}`} onClick={() => setTab("add")}>Add New</button>
      </div>

      {msg && <div className={`alert alert-${msg.type}`}>{msg.type === "success" ? "✅" : "❌"} {msg.text}</div>}

      {tab === "list" && (
        loading ? <div className="loading"><div className="spinner" /> Loading...</div> : (
          products.length === 0 ? <div className="empty card">No products yet.</div> : (
            <div className="product-grid">
              {products.map(p => (
                <div key={p.product_id} className="product-card">
                  <div className="product-name">{p.product_name}</div>
                  <div className="product-sku">SKU: {p.sku}</div>
                  <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 8 }}>{p.categories?.category_name}</div>
                  <div className="product-price">₹{parseFloat(p.price).toLocaleString()}</div>
                  <div className={`product-stock ${p.stock < 10 ? "stock-low" : ""}`}>
                    {p.stock < 10 ? "⚠️" : "📦"} {p.stock} in stock
                  </div>
                </div>
              ))}
            </div>
          )
        )
      )}

      {tab === "add" && (
        <div className="card">
          <div className="card-title">➕ Add New Product</div>
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group full">
                <label>Product Name *</label>
                <input required value={form.product_name} onChange={e => setForm({ ...form, product_name: e.target.value })} placeholder="iPhone 15 Pro" />
              </div>
              <div className="form-group full">
                <label>Description</label>
                <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Product description..." />
              </div>
              <div className="form-group">
                <label>Category *</label>
                <select required value={form.category_id} onChange={e => setForm({ ...form, category_id: e.target.value })}>
                  <option value="">Select category</option>
                  {categories.map(c => <option key={c.category_id} value={c.category_id}>{c.category_name}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>SKU *</label>
                <input required value={form.sku} onChange={e => setForm({ ...form, sku: e.target.value })} placeholder="APPL-IPH15-001" />
              </div>
              <div className="form-group">
                <label>Selling Price (₹) *</label>
                <input required type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} placeholder="79999" />
              </div>
              <div className="form-group">
                <label>Cost Price (₹) *</label>
                <input required type="number" value={form.cost_price} onChange={e => setForm({ ...form, cost_price: e.target.value })} placeholder="65000" />
              </div>
              <div className="form-group">
                <label>Stock Quantity *</label>
                <input required type="number" value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} placeholder="50" />
              </div>
            </div>
            <div className="divider" />
            <button type="submit" className="btn btn-primary">✅ Add Product</button>
          </form>
        </div>
      )}
    </div>
  );
}

function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchOrders(); }, []);

  const fetchOrders = async () => {
    setLoading(true);
    const { data } = await supabase
      .from("orders")
      .select("*, customers(first_name, last_name, email), payments(status, payment_method)")
      .order("order_date", { ascending: false });
    setOrders(data || []);
    setLoading(false);
  };

  const updateStatus = async (id, status) => {
    await supabase.from("orders").update({ status }).eq("order_id", id);
    fetchOrders();
  };

  return (
    <div>
      <div className="topbar">
        <div className="page-title">📦 <span>Orders</span></div>
        <div className="badge">{orders.length} total orders</div>
      </div>

      <div className="card">
        <div className="card-title">All Orders</div>
        {loading ? <div className="loading"><div className="spinner" /> Loading...</div> : (
          orders.length === 0 ? <div className="empty">No orders yet.</div> : (
            <div className="table-wrap">
              <table>
                <thead><tr><th>Order ID</th><th>Customer</th><th>Amount</th><th>Order Status</th><th>Payment</th><th>Date</th><th>Action</th></tr></thead>
                <tbody>
                  {orders.map(o => (
                    <tr key={o.order_id}>
                      <td style={{ fontFamily: "monospace", fontSize: 11, color: "var(--muted)" }}>{o.order_id.slice(0, 8)}...</td>
                      <td>
                        <strong>{o.customers?.first_name} {o.customers?.last_name}</strong>
                        <div style={{ fontSize: 11, color: "var(--muted)" }}>{o.customers?.email}</div>
                      </td>
                      <td><strong style={{ color: "var(--accent)" }}>₹{parseFloat(o.total_amount).toLocaleString()}</strong></td>
                      <td><span className={`status ${o.status}`}>{o.status}</span></td>
                      <td>
                        {o.payments?.[0] ? (
                          <span className={`status ${o.payments[0].status}`}>{o.payments[0].status}</span>
                        ) : <span style={{ color: "var(--muted)", fontSize: 12 }}>—</span>}
                      </td>
                      <td style={{ color: "var(--muted)", fontSize: 12 }}>{new Date(o.order_date).toLocaleDateString()}</td>
                      <td>
                        <select
                          value={o.status}
                          onChange={e => updateStatus(o.order_id, e.target.value)}
                          style={{ padding: "4px 8px", fontSize: 12, borderRadius: 6 }}
                        >
                          {["pending","confirmed","processing","shipped","delivered","cancelled"].map(s => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        )}
      </div>
    </div>
  );
}

function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ category_name: "", slug: "", description: "" });
  const [msg, setMsg] = useState(null);
  const [tab, setTab] = useState("list");

  useEffect(() => { fetchCategories(); }, []);

  const fetchCategories = async () => {
    setLoading(true);
    const { data } = await supabase.from("categories").select("*").order("created_at", { ascending: false });
    setCategories(data || []);
    setLoading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const slug = form.slug || form.category_name.toLowerCase().replace(/\s+/g, "-");
    const { error } = await supabase.from("categories").insert([{ ...form, slug }]);
    if (error) {
      setMsg({ type: "error", text: error.message });
    } else {
      setMsg({ type: "success", text: "Category added!" });
      setForm({ category_name: "", slug: "", description: "" });
      fetchCategories();
      setTab("list");
    }
    setTimeout(() => setMsg(null), 3000);
  };

  return (
    <div>
      <div className="topbar">
        <div className="page-title">🗂️ <span>Categories</span></div>
        <button className="btn btn-primary" onClick={() => setTab(tab === "add" ? "list" : "add")}>
          {tab === "add" ? "← Back" : "+ Add Category"}
        </button>
      </div>

      <div className="tabs">
        <button className={`tab ${tab === "list" ? "active" : ""}`} onClick={() => setTab("list")}>List</button>
        <button className={`tab ${tab === "add" ? "active" : ""}`} onClick={() => setTab("add")}>Add New</button>
      </div>

      {msg && <div className={`alert alert-${msg.type}`}>{msg.type === "success" ? "✅" : "❌"} {msg.text}</div>}

      {tab === "list" && (
        <div className="card">
          {loading ? <div className="loading"><div className="spinner" /> Loading...</div> : (
            <div className="table-wrap">
              <table>
                <thead><tr><th>Category Name</th><th>Slug</th><th>Description</th><th>Status</th></tr></thead>
                <tbody>
                  {categories.map(c => (
                    <tr key={c.category_id}>
                      <td><strong>{c.category_name}</strong></td>
                      <td><code style={{ fontSize: 12, color: "var(--accent)", background: "var(--accent)15", padding: "2px 6px", borderRadius: 4 }}>{c.slug}</code></td>
                      <td style={{ color: "var(--muted)", fontSize: 12 }}>{c.description || "—"}</td>
                      <td><span className={`status ${c.is_active ? "success" : "cancelled"}`}>{c.is_active ? "Active" : "Hidden"}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {tab === "add" && (
        <div className="card">
          <div className="card-title">➕ Add Category</div>
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label>Category Name *</label>
                <input required value={form.category_name} onChange={e => setForm({ ...form, category_name: e.target.value })} placeholder="Electronics" />
              </div>
              <div className="form-group">
                <label>Slug (auto-generated if empty)</label>
                <input value={form.slug} onChange={e => setForm({ ...form, slug: e.target.value })} placeholder="electronics" />
              </div>
              <div className="form-group full">
                <label>Description</label>
                <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Category description..." />
              </div>
            </div>
            <div className="divider" />
            <button type="submit" className="btn btn-primary">✅ Add Category</button>
          </form>
        </div>
      )}
    </div>
  );
}

// ============================
// MAIN APP
// ============================
export default function App() {
  const [page, setPage] = useState("dashboard");
  const [stats, setStats] = useState({ customers: 0, orders: 0, products: 0, categories: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      const [c, o, p, cat] = await Promise.all([
        supabase.from("customers").select("*", { count: "exact", head: true }),
        supabase.from("orders").select("*", { count: "exact", head: true }),
        supabase.from("products").select("*", { count: "exact", head: true }),
        supabase.from("categories").select("*", { count: "exact", head: true }),
      ]);
      setStats({ customers: c.count || 0, orders: o.count || 0, products: p.count || 0, categories: cat.count || 0 });
    };
    fetchStats();
  }, []);

  const navItems = [
    { id: "dashboard", icon: "📊", label: "Dashboard" },
    { id: "customers", icon: "👤", label: "Customers" },
    { id: "products", icon: "🛒", label: "Products" },
    { id: "orders", icon: "📦", label: "Orders" },
    { id: "categories", icon: "🗂️", label: "Categories" },
  ];

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        <aside className="sidebar">
          <div className="sidebar-logo">Shop<span>DB</span> Admin</div>
          <div className="nav-section">
            <div className="nav-label">Main Menu</div>
            {navItems.map(item => (
              <button
                key={item.id}
                className={`nav-item ${page === item.id ? "active" : ""}`}
                onClick={() => setPage(item.id)}
              >
                <span className="icon">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </div>
          <div style={{ marginTop: "auto", padding: "16px 24px", borderTop: "1px solid var(--border)" }}>
            <div style={{ fontSize: 11, color: "var(--muted)" }}>Connected to</div>
            <div style={{ fontSize: 12, color: "var(--green)", fontWeight: 600, marginTop: 2 }}>🟢 Supabase Live</div>
          </div>
        </aside>

        <main className="main">
          {page === "dashboard" && <Dashboard stats={stats} />}
          {page === "customers" && <CustomersPage />}
          {page === "products" && <ProductsPage />}
          {page === "orders" && <OrdersPage />}
          {page === "categories" && <CategoriesPage />}
        </main>
      </div>
    </>
  );
}