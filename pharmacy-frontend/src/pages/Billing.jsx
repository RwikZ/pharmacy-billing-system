import React, { useState, useEffect } from 'react';
import { getAllCustomers } from '../services/customerService';
import { getAllMedicines } from '../services/medicineService';
import { createBill, getAllBills } from '../services/billService';

function Billing() {
  const [customers, setCustomers] = useState([]);
  const [medicines, setMedicines] = useState([]);
  const [bills, setBills] = useState([]);
  const [customerId, setCustomerId] = useState('');
  const [items, setItems] = useState([{ medicineId: '', quantity: 1 }]);

  useEffect(() => {
    getAllCustomers().then(r => setCustomers(r.data));
    getAllMedicines().then(r => setMedicines(r.data));
    getAllBills().then(r => setBills(Array.isArray(r.data) ? r.data : []));
  }, []);

  const addItem = () => setItems([...items, { medicineId: '', quantity: 1 }]);

  const removeItem = (index) => setItems(items.filter((_, i) => i !== index));

  const handleItemChange = (index, field, value) => {
    const updated = [...items];
    updated[index][field] = value;
    setItems(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const billData = {
      customerId: parseInt(customerId),
      medicineIds: items.map(i => parseInt(i.medicineId)),
      quantities: items.map(i => parseInt(i.quantity))
    };
    await createBill(billData);
    getAllBills().then(r => setBills(Array.isArray(r.data) ? r.data : []));
    setCustomerId('');
    setItems([{ medicineId: '', quantity: 1 }]);
  };

  return (
    <div>
      <h2>🧾 Billing</h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: '30px', background: '#f5f5f5', padding: '20px', borderRadius: '8px' }}>
        <div style={{ marginBottom: '15px' }}>
          <label>Select Customer: </label>
          <select value={customerId} onChange={e => setCustomerId(e.target.value)} required>
            <option value="">-- Select --</option>
            {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>

        <h4>Medicines:</h4>
        {items.map((item, index) => (
          <div key={index} style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
            <select value={item.medicineId} onChange={e => handleItemChange(index, 'medicineId', e.target.value)} required>
              <option value="">-- Select Medicine --</option>
              {medicines.map(m => <option key={m.id} value={m.id}>{m.name} (₹{m.price})</option>)}
            </select>
            <input type="number" min="1" value={item.quantity} onChange={e => handleItemChange(index, 'quantity', e.target.value)} style={{ width: '80px' }} />
            {items.length > 1 && <button type="button" onClick={() => removeItem(index)} style={{ color: 'red' }}>✕</button>}
          </div>
        ))}

        <button type="button" onClick={addItem} style={{ marginRight: '10px' }}>+ Add Medicine</button>
        <button type="submit" style={{ background: '#2c3e50', color: 'white', padding: '8px 16px' }}>Generate Bill</button>
      </form>

      <h3>📋 Previous Bills</h3>
      <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead style={{ background: '#2c3e50', color: 'white' }}>
          <tr>
            <th>Bill ID</th><th>Customer</th><th>Date</th><th>Total</th><th>Items</th>
          </tr>
        </thead>
        <tbody>
          {bills.map(b => (
            <tr key={b.id}>
              <td>{b.id}</td>
              <td>{b.customer?.name}</td>
              <td>{new Date(b.billDate).toLocaleDateString()}</td>
              <td>₹{b.totalAmount}</td>
              <td>{b.billItems?.map(i => `${i.medicine?.name} x${i.quantity}`).join(', ')}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Billing;