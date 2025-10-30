import React, { useState } from "react";

// SafeDisposal — Single-file prototype (React + Tailwind)
// This is a demo-only clickable prototype. No backend.
// Export default a React component that renders multiple screens and simple interactions.

export default function SafeDisposalPrototype() {
  const [screen, setScreen] = useState("home");
  const [items, setItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [ecoPoints, setEcoPoints] = useState(120);
  const [pickupSlots] = useState([
    "Mon 9am-12pm",
    "Tue 3pm-6pm",
    "Wed 9am-12pm",
    "Sat 10am-1pm",
  ]);
  const [notifications, setNotifications] = useState([]);

  function mockClassify(file, title) {
    // Simple heuristic classifier (mock)
    const lower = title.toLowerCase();
    if (lower.includes("shirt") || lower.includes("clothes")) return "Refurbishable";
    if (lower.includes("sofa") || lower.includes("furniture")) return "Reuse";
    if (lower.includes("battery") || lower.includes("chemical")) return "Hazardous";
    return "Recyclable";
  }

  function addItem({ title, desc, photo }) {
    const id = Date.now();
    const category = mockClassify(photo, title);
    const newItem = {
      id,
      title,
      desc,
      photo: photo || "https://via.placeholder.com/300x200?text=Item",
      category,
      status: "Pending Pickup",
      slot: null,
    };
    setItems([newItem, ...items]);
    setNotifications([`Item '${title}' listed and classified as ${category}.`, ...notifications]);
    setEcoPoints(ecoPoints + 10);
    setScreen("dashboard");
  }

  function schedulePickup(itemId, slot) {
    setItems(items.map(it => (it.id === itemId ? { ...it, slot, status: "Scheduled" } : it)));
    setNotifications([`Pickup scheduled for ${slot}.`, ...notifications]);
  }

  function markCollected(itemId) {
    setItems(items.map(it => (it.id === itemId ? { ...it, status: "Collected" } : it)));
    setNotifications([`Recycler marked item as Collected.`, ...notifications]);
    setEcoPoints(ecoPoints + 20);
  }

  // Small UI components
  const Nav = () => (
    <nav className="flex items-center justify-between p-4 bg-white shadow-sm">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center text-white font-bold">SD</div>
        <div>
          <h1 className="text-lg font-semibold">SafeDisposal</h1>
          <p className="text-xs text-gray-500">Dispose Smart. Impact More.</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button onClick={() => setScreen("dashboard")} className="px-3 py-2 rounded-md hover:bg-gray-100">Dashboard</button>
        <button onClick={() => setScreen("list")} className="px-3 py-2 rounded-md hover:bg-gray-100">List Item</button>
        <button onClick={() => setScreen("vendors")} className="px-3 py-2 rounded-md hover:bg-gray-100">Vendors</button>
        <button onClick={() => setScreen("csr")} className="px-3 py-2 rounded-md hover:bg-gray-100">CSR</button>
        <div className="px-3 py-2 bg-gray-50 rounded-md">EcoPoints: <span className="font-semibold">{ecoPoints}</span></div>
      </div>
    </nav>
  );

  const Home = () => (
    <div className="p-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="col-span-2 bg-white shadow rounded p-6">
          <h2 className="text-2xl font-bold mb-2">Welcome to SafeDisposal</h2>
          <p className="text-gray-600 mb-4">List items for pickup, earn EcoPoints, and ensure they go to certified recyclers.</p>
          <div className="flex gap-3">
            <button onClick={() => setScreen("list")} className="px-4 py-2 bg-green-500 text-white rounded">List an Item</button>
            <button onClick={() => setScreen("dashboard")} className="px-4 py-2 border rounded">View Dashboard</button>
          </div>

          <div className="mt-6">
            <h3 className="font-semibold">How it works</h3>
            <ol className="list-decimal ml-5 text-gray-700 mt-2">
              <li>Upload a photo and short description of the item.</li>
              <li>AI suggests classification (Reuse / Recycle / Refurbish / Hazardous).</li>
              <li>Schedule a pickup slot — certified recyclers will collect weekly.</li>
              <li>Earn EcoPoints redeemable via corporate vouchers.</li>
            </ol>
          </div>
        </div>

        <div className="bg-white shadow rounded p-6">
          <h3 className="font-semibold">Quick Actions</h3>
          <div className="mt-3 flex flex-col gap-3">
            <button onClick={() => setScreen("list")} className="w-full px-3 py-2 bg-blue-50 rounded">List item now</button>
            <button onClick={() => setScreen("vendors")} className="w-full px-3 py-2 bg-blue-50 rounded">Find local recyclers</button>
            <button onClick={() => setScreen("csr")} className="w-full px-3 py-2 bg-blue-50 rounded">CSR Dashboard</button>
          </div>

          <div className="mt-6">
            <h4 className="text-sm text-gray-500">Notifications</h4>
            <ul className="mt-2 text-sm text-gray-700">
              {notifications.slice(0,5).map((n, idx) => (<li key={idx}>• {n}</li>))}
              {notifications.length===0 && <li className="text-gray-400">No notifications yet.</li>}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );

  const ListItem = () => {
    const [title, setTitle] = useState("");
    const [desc, setDesc] = useState("");
    const [photo, setPhoto] = useState("");

    return (
      <div className="p-8">
        <div className="max-w-2xl mx-auto bg-white shadow rounded p-6">
          <h2 className="text-xl font-semibold mb-4">List an Item for Pickup</h2>
          <label className="text-sm text-gray-600">Item Title</label>
          <input value={title} onChange={(e)=>setTitle(e.target.value)} className="w-full border rounded px-3 py-2 my-2" placeholder="e.g. Wooden Sofa, Winter Clothes, Old Laptop" />
          <label className="text-sm text-gray-600">Short Description</label>
          <textarea value={desc} onChange={(e)=>setDesc(e.target.value)} className="w-full border rounded px-3 py-2 my-2" placeholder="Condition, age, any defects"></textarea>
          <label className="text-sm text-gray-600">Image URL (or leave blank)</label>
          <input value={photo} onChange={(e)=>setPhoto(e.target.value)} className="w-full border rounded px-3 py-2 my-2" placeholder="https://..." />

          <div className="flex gap-3 mt-4">
            <button onClick={() => addItem({ title: title||'Untitled Item', desc, photo })} className="px-4 py-2 bg-green-500 text-white rounded">Submit & Classify</button>
            <button onClick={() => { setTitle(''); setDesc(''); setPhoto(''); }} className="px-4 py-2 border rounded">Reset</button>
            <button onClick={() => setScreen('home')} className="px-4 py-2 border rounded">Cancel</button>
          </div>

          <div className="mt-6 text-sm text-gray-500">Tip: Add clear photos and describe condition — you earn more EcoPoints for well-prepared items.</div>
        </div>
      </div>
    );
  };

  const Dashboard = () => (
    <div className="p-8">
      <h2 className="text-2xl font-semibold mb-4">Your Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-4 rounded shadow">
          <h3 className="text-sm text-gray-600">EcoPoints</h3>
          <div className="text-3xl font-bold">{ecoPoints}</div>
          <div className="text-xs text-gray-500 mt-2">Redeem for corporate vouchers</div>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h3 className="text-sm text-gray-600">Items Listed</h3>
          <div className="text-3xl font-bold">{items.length}</div>
          <div className="text-xs text-gray-500 mt-2">Items awaiting pickup or processing</div>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h3 className="text-sm text-gray-600">Next Pickup</h3>
          <div className="mt-2 text-sm">
            {items.find(i=>i.status!=='Collected') ? (
              <div>
                <div>{items.find(i=>i.status!=='Collected').title}</div>
                <div className="text-xs text-gray-500">{items.find(i=>i.status!=='Collected').slot || 'No slot scheduled'}</div>
              </div>
            ) : (
              <div className="text-gray-500">No upcoming pickups</div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold mb-3">Your Items</h3>
          {items.length===0 && <div className="text-gray-500">You haven't listed any items yet.</div>}
          <ul className="space-y-3">
            {items.map(it => (
              <li key={it.id} className="border rounded p-3 flex gap-3 items-center">
                <img src={it.photo} className="w-24 h-16 object-cover rounded" alt="item" />
                <div className="flex-1">
                  <div className="font-semibold">{it.title}</div>
                  <div className="text-xs text-gray-500">{it.category} • {it.status}</div>
                  <div className="text-sm text-gray-600 mt-1">{it.desc}</div>
                </div>
                <div className="flex flex-col gap-2 items-end">
                  {it.status !== 'Collected' && (
                    <div>
                      <select onChange={(e)=>schedulePickup(it.id, e.target.value)} className="border px-2 py-1 rounded text-sm">
                        <option>Choose slot</option>
                        {pickupSlots.map(s=> <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                  )}
                  {it.status === 'Scheduled' && (
                    <button onClick={()=>markCollected(it.id)} className="px-3 py-1 bg-blue-500 text-white rounded text-sm">Mark Collected</button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold mb-3">Impact Summary</h3>
          <div className="text-sm text-gray-600">Total items processed: <strong>{items.filter(i=>i.status==='Collected').length}</strong></div>
          <div className="text-sm text-gray-600 mt-2">Estimated carbon saved: <strong>{items.filter(i=>i.status==='Collected').length * 2} kg CO2</strong></div>

          <div className="mt-4">
            <h4 className="font-semibold">Redeem Vouchers</h4>
            <p className="text-sm text-gray-600">Use EcoPoints to redeem discounts from corporate partners.</p>
            <div className="mt-2 flex gap-2">
              <button className="px-3 py-1 border rounded text-sm">Redeem 100 pts → ₹100</button>
              <button className="px-3 py-1 border rounded text-sm">Redeem 200 pts → Grocery Voucher</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const Vendors = () => {
    const vendors = [
      { id: 1, name: "GreenCycle Recyclers", area: "Sector 12", rating: 4.6 },
      { id: 2, name: "RefurbHub", area: "Downtown", rating: 4.4 },
      { id: 3, name: "E-Waste Solutions", area: "Industrial Area", rating: 4.2 },
    ];
    return (
      <div className="p-8">
        <h2 className="text-2xl font-semibold mb-4">Certified Recyclers Nearby</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {vendors.map(v=> (
            <div key={v.id} className="bg-white p-4 rounded shadow">
              <h3 className="font-semibold">{v.name}</h3>
              <div className="text-sm text-gray-500">Area: {v.area}</div>
              <div className="mt-2">Rating: {v.rating} ⭐</div>
              <div className="mt-4">
                <button onClick={()=>{setNotifications([`Requested info from ${v.name}`, ...notifications]); alert('Contact requested. In real app we would show contact details.')}} className="px-3 py-2 bg-green-500 text-white rounded">Request Pickup</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const CSR = () => {
    // Mock metrics
    const metrics = {
      total_items: items.length,
      collected: items.filter(i=>i.status==='Collected').length,
      carbon_saved: items.filter(i=>i.status==='Collected').length * 2,
    };

    return (
      <div className="p-8">
        <h2 className="text-2xl font-semibold mb-4">Corporate CSR Dashboard</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded shadow p-4">
            <div className="text-sm text-gray-500">Total Items Listed</div>
            <div className="text-2xl font-bold">{metrics.total_items}</div>
          </div>
          <div className="bg-white rounded shadow p-4">
            <div className="text-sm text-gray-500">Items Collected</div>
            <div className="text-2xl font-bold">{metrics.collected}</div>
          </div>
          <div className="bg-white rounded shadow p-4">
            <div className="text-sm text-gray-500">Estimated Carbon Saved</div>
            <div className="text-2xl font-bold">{metrics.carbon_saved} kg</div>
          </div>
        </div>

        <div className="bg-white rounded shadow p-4">
          <h4 className="font-semibold">Voucher Campaign</h4>
          <p className="text-sm text-gray-600">Sponsor EcoPoints and create local impact. (In prototype, toggles are mock.)</p>
          <div className="mt-3 flex gap-2">
            <button onClick={()=>alert('Campaign created (mock)')} className="px-3 py-2 bg-blue-500 text-white rounded">Create Campaign</button>
            <button onClick={()=>alert('Report downloaded (mock)')} className="px-3 py-2 border rounded">Download Report</button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Nav />
      <main>
        {screen === 'home' && <Home />}
        {screen === 'list' && <ListItem />}
        {screen === 'dashboard' && <Dashboard />}
        {screen === 'vendors' && <Vendors />}
        {screen === 'csr' && <CSR />}
      </main>

      <footer className="p-4 text-center text-xs text-gray-500">SafeDisposal Prototype — Demo only. Interactions are client-side mockups.</footer>
    </div>
  );
}
