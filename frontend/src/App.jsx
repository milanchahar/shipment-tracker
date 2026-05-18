import React, { useState, useEffect, useMemo } from 'react';
import { Package, Truck, CheckCircle, XCircle, Clock, Plus, Search, MapPin } from 'lucide-react';

const API_BASE = '/api/shipments';

const StatusBadge = ({ status }) => {
  const styles = {
    'Pending': 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
    'Picked Up': 'bg-blue-500/10 text-blue-500 border-blue-500/20',
    'In Transit': 'bg-purple-500/10 text-purple-500 border-purple-500/20',
    'Delivered': 'bg-green-500/10 text-green-500 border-green-500/20',
    'Cancelled': 'bg-red-500/10 text-red-500 border-red-500/20',
  };

  const icons = {
    'Pending': <Clock size={14} className="mr-1" />,
    'Picked Up': <Package size={14} className="mr-1" />,
    'In Transit': <Truck size={14} className="mr-1" />,
    'Delivered': <CheckCircle size={14} className="mr-1" />,
    'Cancelled': <XCircle size={14} className="mr-1" />,
  };

  return (
    <span className={`px-2.5 py-1 rounded-full text-xs font-medium border flex items-center w-fit ${styles[status] || styles['Pending']}`}>
      {icons[status]}
      {status}
    </span>
  );
};

export default function App() {
  const [shipments, setShipments] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filters
  const [filterStatus, setFilterStatus] = useState('All');
  const [searchDest, setSearchDest] = useState('');

  // Form
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    sender: '', receiver: '', origin: '', destination: ''
  });

  useEffect(() => {
    fetchShipments();
  }, []);

  const fetchShipments = async () => {
    try {
      const res = await fetch(API_BASE);
      const data = await res.json();
      setShipments(data);
    } catch (error) {
      console.error('Failed to fetch shipments:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(API_BASE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const newShipment = await res.json();
      setShipments([...shipments, newShipment]);
      setShowForm(false);
      setFormData({ sender: '', receiver: '', origin: '', destination: '' });
    } catch (error) {
      console.error('Failed to create shipment:', error);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const res = await fetch(`${API_BASE}/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      const updatedShipment = await res.json();
      setShipments(shipments.map(s => s.id === id ? updatedShipment : s));
    } catch (error) {
      console.error('Failed to update status:', error);
    }
  };

  const filteredShipments = useMemo(() => {
    return shipments.filter(s => {
      const matchStatus = filterStatus === 'All' || s.status === filterStatus;
      const matchDest = s.destination.toLowerCase().includes(searchDest.toLowerCase());
      return matchStatus && matchDest;
    });
  }, [shipments, filterStatus, searchDest]);

  const stats = useMemo(() => {
    const counts = { 'Pending': 0, 'Picked Up': 0, 'In Transit': 0, 'Delivered': 0 };
    shipments.forEach(s => {
      if (counts[s.status] !== undefined) counts[s.status]++;
    });
    return counts;
  }, [shipments]);

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <Truck className="text-primary" size={32} />
            Shipment Tracker
          </h1>
          <p className="text-textSecondary mt-1">Manage and track your B2B logistics flow.</p>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="bg-primary hover:bg-primaryHover text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 shadow-lg shadow-primary/20"
        >
          {showForm ? <XCircle size={18} /> : <Plus size={18} />}
          {showForm ? 'Cancel' : 'New Shipment'}
        </button>
      </div>

      {/* Stats Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Object.entries(stats).map(([status, count]) => (
          <div key={status} className="bg-surface border border-border rounded-xl p-4 flex items-center justify-between">
            <div>
              <p className="text-textSecondary text-sm font-medium">{status}</p>
              <p className="text-2xl font-bold text-white mt-1">{count}</p>
            </div>
            <div className={`p-3 rounded-full ${status === 'Delivered' ? 'bg-green-500/10 text-green-500' : status === 'In Transit' ? 'bg-purple-500/10 text-purple-500' : status === 'Picked Up' ? 'bg-blue-500/10 text-blue-500' : 'bg-yellow-500/10 text-yellow-500'}`}>
               {status === 'Delivered' ? <CheckCircle size={24} /> : status === 'In Transit' ? <Truck size={24} /> : status === 'Picked Up' ? <Package size={24} /> : <Clock size={24} />}
            </div>
          </div>
        ))}
      </div>

      {/* Form Area */}
      {showForm && (
        <div className="bg-surface border border-border rounded-xl p-6 animate-in fade-in slide-in-from-top-4 duration-300">
          <h2 className="text-xl font-semibold text-white mb-4">Create New Shipment</h2>
          <form onSubmit={handleCreate} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-textSecondary mb-1">Sender</label>
              <input required value={formData.sender} onChange={e => setFormData({...formData, sender: e.target.value})} className="w-full bg-[#0f172a] border border-border rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary transition-colors" placeholder="Sender Company" />
            </div>
            <div>
              <label className="block text-sm font-medium text-textSecondary mb-1">Receiver</label>
              <input required value={formData.receiver} onChange={e => setFormData({...formData, receiver: e.target.value})} className="w-full bg-[#0f172a] border border-border rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary transition-colors" placeholder="Receiver Company" />
            </div>
            <div>
              <label className="block text-sm font-medium text-textSecondary mb-1">Origin</label>
              <input required value={formData.origin} onChange={e => setFormData({...formData, origin: e.target.value})} className="w-full bg-[#0f172a] border border-border rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary transition-colors" placeholder="City, State" />
            </div>
            <div>
              <label className="block text-sm font-medium text-textSecondary mb-1">Destination</label>
              <input required value={formData.destination} onChange={e => setFormData({...formData, destination: e.target.value})} className="w-full bg-[#0f172a] border border-border rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary transition-colors" placeholder="City, State" />
            </div>
            <div className="md:col-span-2 flex justify-end mt-2">
              <button type="submit" className="bg-white text-black hover:bg-gray-200 px-6 py-2 rounded-lg font-medium transition-colors">
                Create Shipment
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Filter Bar */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-textSecondary" size={18} />
          <input 
            value={searchDest}
            onChange={(e) => setSearchDest(e.target.value)}
            placeholder="Search by destination..." 
            className="w-full bg-surface border border-border rounded-lg pl-10 pr-4 py-2.5 text-white focus:outline-none focus:border-primary transition-colors"
          />
        </div>
        <select 
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="bg-surface border border-border rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-primary transition-colors"
        >
          {['All', 'Pending', 'Picked Up', 'In Transit', 'Delivered', 'Cancelled'].map(s => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      {/* Shipments List */}
      <div className="bg-surface border border-border rounded-xl overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-textSecondary">Loading shipments...</div>
        ) : filteredShipments.length === 0 ? (
          <div className="p-8 text-center text-textSecondary">No shipments found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border bg-surface/50">
                  <th className="px-6 py-4 text-sm font-medium text-textSecondary">ID</th>
                  <th className="px-6 py-4 text-sm font-medium text-textSecondary">Details</th>
                  <th className="px-6 py-4 text-sm font-medium text-textSecondary">Route</th>
                  <th className="px-6 py-4 text-sm font-medium text-textSecondary">Status</th>
                  <th className="px-6 py-4 text-sm font-medium text-textSecondary text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredShipments.map(shipment => (
                  <tr key={shipment.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-6 py-4 font-mono text-white text-sm">{shipment.id}</td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-white">{shipment.sender}</div>
                      <div className="text-sm text-textSecondary mt-1 flex items-center gap-1">
                        to {shipment.receiver}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin size={14} className="text-textSecondary" />
                        <span className="text-white">{shipment.origin}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm mt-1">
                        <MapPin size={14} className="text-primary" />
                        <span className="text-white">{shipment.destination}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge status={shipment.status} />
                    </td>
                    <td className="px-6 py-4 text-right">
                      <select 
                        value={shipment.status}
                        onChange={(e) => handleStatusChange(shipment.id, e.target.value)}
                        className="bg-[#0f172a] border border-border text-sm rounded-lg px-2 py-1 text-white focus:outline-none focus:border-primary transition-colors cursor-pointer"
                      >
                        {['Pending', 'Picked Up', 'In Transit', 'Delivered', 'Cancelled'].map(s => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
