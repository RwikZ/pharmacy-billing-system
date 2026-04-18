import React, { useState, useEffect } from 'react';
import { getAllMedicines, addMedicine, deleteMedicine, updateMedicine } from '../services/medicineService';

function Medicines() {
  const [medicines, setMedicines] = useState([]);
  const [form, setForm] = useState({ name: '', brand: '', price: '', stock: '', expiryDate: '' });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchMedicines();
  }, []);

  const fetchMedicines = async () => {
    const res = await getAllMedicines();
    setMedicines(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editId) {
      await updateMedicine(editId, form);
      setEditId(null);
    } else {
      await addMedicine(form);
    }
    setForm({ name: '', brand: '', price: '', stock: '', expiryDate: '' });
    fetchMedicines();
  };

  const handleEdit = (medicine) => {
    setForm(medicine);
    setEditId(medicine.id);
  };

  const handleDelete = async (id) => {
    await deleteMedicine(id);
    fetchMedicines();
  };

  return (
    <div>
      <h2>💊 Medicines</h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: '20px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
        <input placeholder="Brand" value={form.brand} onChange={e => setForm({ ...form, brand: e.target.value })} />
        <input placeholder="Price" type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} required />
        <input placeholder="Stock" type="number" value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} required />
        <input placeholder="Expiry Date" type="date" value={form.expiryDate} onChange={e => setForm({ ...form, expiryDate: e.target.value })} />
        <button type="submit">{editId ? 'Update' : 'Add'} Medicine</button>
      </form>

      <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead style={{ background: '#2c3e50', color: 'white' }}>
          <tr>
            <th>ID</th><th>Name</th><th>Brand</th><th>Price</th><th>Stock</th><th>Expiry</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {medicines.map(m => (
            <tr key={m.id}>
              <td>{m.id}</td>
              <td>{m.name}</td>
              <td>{m.brand}</td>
              <td>₹{m.price}</td>
              <td>{m.stock}</td>
              <td>{m.expiryDate}</td>
              <td>
                <button onClick={() => handleEdit(m)} style={{ marginRight: '5px' }}>✏️ Edit</button>
                <button onClick={() => handleDelete(m.id)} style={{ color: 'red' }}>🗑️ Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Medicines;