import React, { useState } from 'react';
import './App.css'; 
import * as XLSX from 'xlsx';

function QuikjetCargoApp() {
  const [flightNo, setFlightNo] = useState('');
  const [flightDate, setFlightDate] = useState('');
  const [cargoList, setCargoList] = useState([]);
  const [formData, setFormData] = useState({ id: '', dest: '', pcs: '', gWeight: '', cWeight: '' });
  const [isEditing, setIsEditing] = useState(false);
  const [currentEditId, setCurrentEditId] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const entryData = {
      ...formData,
      pcs: Number(formData.pcs) || 0,
      gWeight: Number(formData.gWeight) || 0,
      cWeight: Number(formData.cWeight) || 0,
    };

    if (isEditing) {
      const updatedList = cargoList.map((item) => item.id === currentEditId ? entryData : item);
      setCargoList(updatedList);
      setIsEditing(false);
      setCurrentEditId(null);
    } else {
      if (cargoList.find(item => item.id === formData.id)) {
        alert("AWB Entry already exists!");
        return;
      }
      // Naya entry list mein sabse upar add hoga
      setCargoList([entryData, ...cargoList]);
    }
    setFormData({ id: '', dest: '', pcs: '', gWeight: '', cWeight: '' });
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure?")) {
      setCargoList(cargoList.filter((item) => item.id !== id));
    }
  };

  const handleEdit = (item) => {
    setFormData(item);
    setIsEditing(true);
    setCurrentEditId(item.id);
  };

  const downloadExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(cargoList);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Manifest");
    XLSX.writeFile(workbook, `Manifest_${flightNo}.xlsx`);
  };

  const totalPcs = cargoList.reduce((sum, item) => sum + item.pcs, 0);
  const totalGWeight = cargoList.reduce((sum, item) => sum + item.gWeight, 0);
  const totalCWeight = cargoList.reduce((sum, item) => sum + item.cWeight, 0);

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '1100px', margin: 'auto' }}>
      
      {/* 1. LOGO SECTION */}
      <header style={{ textAlign: 'center', marginBottom: '30px' }}>
        <img 
          src="/QJ_logo_HR-1-scaled.webp" 
          alt="Quikjet Airlines Logo" 
          style={{ height: '80px', width: 'auto' }}
          onError={(e) => { e.target.src = 'https://imgs.search.brave.com/AMKi9OPGY4hMcGw6C2TJmIfn3zT-yFD5Fk24EUjkIMM/rs:fit:0:180:1:0/g:ce/aHR0cHM6Ly9xdWlr/amV0LmNvLmluL3dw/LWNvbnRlbnQvdXBs/b2Fkcy8yMDIzLzA3/L1FKX2xvZ29fSFIt/MS1zY2FsZWQuanBn'; }}
        />
        <h2 style={{ color: '#01579b', marginTop: '10px', textTransform: 'uppercase', letterSpacing: '1px' }}>
            Cargo Management System
        </h2>
      </header>

      {/* 2. FLIGHT INFO */}
      <div style={{ display: 'flex', gap: '20px', marginBottom: '20px', padding: '20px', background: 'linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
        <div style={{ flex: 1 }}>
          <label style={{fontWeight: 'bold', color: '#01579b'}}>FLIGHT NO:</label>
          <input 
            style={{ marginLeft: '10px', padding: '8px', border: '1px solid #90caf9', borderRadius: '4px' }} 
            value={flightNo} 
            onChange={(e) => setFlightNo(e.target.value)} 
          />
        </div>
        <div style={{ flex: 1 }}>
          <label style={{fontWeight: 'bold', color: '#01579b'}}>DATE:</label>
          <input 
            type="date" 
            style={{ marginLeft: '10px', padding: '8px', border: '1px solid #90caf9', borderRadius: '4px' }} 
            value={flightDate} 
            onChange={(e) => setFlightDate(e.target.value)} 
          />
        </div>
      </div>

      {/* 3. INPUT FORM */}
      <form onSubmit={handleSubmit} className="no-print" style={{ display: 'flex', gap: '12px', marginBottom: '30px', padding: '15px', background: '#f8f9fa', borderRadius: '8px' }}>
        <input name="id" placeholder="AWB Entry" value={formData.id} onChange={handleChange} required style={{padding: '10px', flex: 1, border: '1px solid #ddd'}} readOnly={isEditing}/>
        <input name="dest" placeholder="DEST" value={formData.dest} onChange={handleChange} required style={{padding: '10px', width: '90px', border: '1px solid #ddd'}}/>
        <input name="pcs" type="number" placeholder="PCS" value={formData.pcs} onChange={handleChange} required style={{padding: '10px', width: '90px', border: '1px solid #ddd'}}/>
        <input name="gWeight" placeholder="G. Weight" value={formData.gWeight} onChange={handleChange} required style={{padding: '10px', width: '110px', border: '1px solid #ddd'}}/>
        <input name="cWeight" placeholder="C. Weight" value={formData.cWeight} onChange={handleChange} required style={{padding: '10px', width: '110px', border: '1px solid #ddd'}}/>
        <button type="submit" style={{ background: isEditing ? '#f39c12' : '#01579b', color: 'white', border: 'none', padding: '10px 25px', cursor: 'pointer', borderRadius: '6px', fontWeight: 'bold' }}>
          {isEditing ? 'UPDATE' : 'ADD ROW'}
        </button>
      </form>

      {/* 4. TABLE */}
      <div style={{ borderRadius: '12px', overflow: 'hidden', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'center', background: 'white' }}>
          <thead style={{ background: '#01579b', color: 'white' }}>
            <tr>
              <th style={{padding: '15px'}}>S.NO</th>
              <th>AWB ENTRY</th>
              <th>DEST</th>
              <th>PCS</th>
              <th>G. WEIGHT</th>
              <th>C. WEIGHT</th>
              <th className="no-print">ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {cargoList.length === 0 ? (
              <tr><td colSpan="7" style={{ padding: '40px', color: '#999' }}>Waiting for entries...</td></tr>
            ) : (
              cargoList.map((item, index) => (
                <tr key={item.id} style={{ borderBottom: '1px solid #eee', backgroundColor: index % 2 === 0 ? '#ffffff' : '#f0f7ff' }}>
                  {/* S.NO Logic updated to index + 1 */}
                  <td style={{padding: '12px', fontWeight: 'bold', color: '#666'}}>{index + 1}</td>
                  <td>{item.id}</td>
                  <td style={{fontWeight: 'bold'}}>{item.dest}</td>
                  <td>{item.pcs}</td>
                  <td style={{color: '#0288d1'}}>{item.gWeight}</td>
                  <td style={{color: '#d32f2f'}}>{item.cWeight}</td>
                  <td className="no-print">
                    <button onClick={() => handleEdit(item)} style={{ background: 'none', border: 'none', color: '#f39c12', cursor: 'pointer', marginRight: '10px', fontWeight: 'bold' }}>Edit</button>
                    <button onClick={() => handleDelete(item.id)} style={{ background: 'none', border: 'none', color: '#d32f2f', cursor: 'pointer', fontWeight: 'bold' }}>Delete</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
          {cargoList.length > 0 && (
            <tfoot style={{ background: '#fff9c4', fontWeight: 'bold', borderTop: '2px solid #fbc02d' }}>
              <tr>
                <td colSpan="3" style={{padding: '15px', fontSize: '18px'}}>TOTAL</td>
                <td>{totalPcs}</td>
                <td style={{color: '#01579b'}}>{totalGWeight.toFixed(1)}</td>
                <td style={{color: '#d32f2f'}}>{totalCWeight.toFixed(1)}</td>
                <td className="no-print"></td>
              </tr>
            </tfoot>
          )}
        </table>
      </div>

      {/* 5. FOOTER BUTTONS */}
      {cargoList.length > 0 && (
        <div className="no-print" style={{ marginTop: '30px', display: 'flex', gap: '15px', justifyContent: 'center' }}>
          <button onClick={() => alert("Saved to DB!")} style={{ background: '#2e7d32', color: 'white', padding: '12px 25px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>
             SAVE DATA
          </button>
          <button onClick={downloadExcel} style={{ background: '#1976d2', color: 'white', padding: '12px 25px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>
             DOWNLOAD EXCEL
          </button>
          <button onClick={() => window.print()} style={{ background: '#455a64', color: 'white', padding: '12px 25px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>
             PRINT NOW
          </button>
        </div>
      )}

      {/* Print CSS */}
      <style>{`
        @media print {
          .no-print {
            display: none !important;
          }
          body {
            padding: 0;
            margin: 0;
          }
          table {
            box-shadow: none !important;
            border: 1px solid #000 !important;
            width: 100%;
          }
          th, td {
            border: 1px solid #ccc !important;
            padding: 8px !important;
          }
        }
      `}</style>
    </div>
  );
}

export default QuikjetCargoApp;