import React, { useState } from 'react';

function App() {
  const [list, setList] = useState([{ id: 1, name: 'กะเพรา', price: 50 }]);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [editId, setEditId] = useState(null); // เก็บ id ตัวที่กำลังแก้ไข (ถ้ามี)

  // 1. Create & Update
  const handleSave = () => {
    if (editId) { // ถ้ามี editId = กำลังแก้ไข
      setList(list.map(item => item.id === editId ? { ...item, name, price } : item));
      setEditId(null);
    } else { // ถ้าไม่มี editId = เพิ่มใหม่
      setList([...list, { id: Date.now(), name, price }]);
    }
    setName(''); setPrice('');
  };

  // 2. Delete
  const handleDelete = (id) => setList(list.filter(item => item.id !== id));

  // 3. เตรียมข้อมูลไป Update
  const handleEdit = (item) => {
    setEditId(item.id); setName(item.name); setPrice(item.price);
  };

  return (
    <div style={{ padding: '20px' }}>
      {/* Form สำหรับ เพิ่ม/แก้ไข */}
      <input value={name} onChange={e => setName(e.target.value)} placeholder="ชื่ออาหาร" />
      <input value={price} onChange={e => setPrice(e.target.value)} placeholder="ราคา" />
      <button onClick={handleSave}>{editId ? 'อัปเดต' : 'เพิ่ม'}</button>

      {/* Read & Delete ลิสต์อาหาร */}
      <ul>
        {list.map(item => (
          <li key={item.id}>
            {item.name} - {item.price} บาท 
            <button onClick={() => handleEdit(item)}>แก้</button>
            <button onClick={() => handleDelete(item.id)}>ลบ</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default App;