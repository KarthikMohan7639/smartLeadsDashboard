import React, { useEffect, useState, useContext } from 'react';
import { getLeads, deleteLead, exportLeadsCSV, createLead, updateLead } from '../services/leadService';
import { useDebounce } from '../hooks/useDebounce';
import { AuthContext } from '../context/AuthContext';
import type { Lead, LeadFormData } from '../types';

const LeadList: React.FC = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const { role } = useContext(AuthContext);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentLead, setCurrentLead] = useState<Lead | null>(null);
  const [formData, setFormData] = useState<LeadFormData>({
    name: '',
    email: '',
    status: 'New',
    source: 'Website',
  });

  const reloadLeads = async (currentPage: number = page, currentSearch: string = debouncedSearch) => {
    try {
      const data = await getLeads(currentPage, currentSearch);
      setLeads(data.leads);
      setTotalPages(data.pages);
    } catch (error) {
      console.error('Failed to fetch leads', error);
    }
  };

  useEffect(() => {
    let isActive = true;

    const loadLeads = async () => {
      try {
        const data = await getLeads(page, debouncedSearch);

        if (!isActive) {
          return;
        }

        setLeads(data.leads);
        setTotalPages(data.pages);
      } catch (error) {
        if (isActive) {
          console.error('Failed to fetch leads', error);
        }
      }
    };

    void loadLeads();

    return () => {
      isActive = false;
    };
  }, [page, debouncedSearch]);

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure?')) {
      try {
        await deleteLead(id);
        await reloadLeads();
      } catch (error) {
        console.error('Failed to delete lead', error);
      }
    }
  };

  const handleExport = async () => {
    try {
      const data = await exportLeadsCSV();
      const url = window.URL.createObjectURL(new Blob([data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'leads.csv');
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error('Failed to export CSV', error);
    }
  };

  const openModal = (lead: Lead | null = null) => {
    if (lead) {
      setCurrentLead(lead);
      setFormData({
        name: lead.name,
        email: lead.email,
        status: lead.status,
        source: lead.source,
      });
    } else {
      setCurrentLead(null);
      setFormData({
        name: '',
        email: '',
        status: 'New',
        source: 'Website',
      });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setCurrentLead(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (currentLead) {
        await updateLead(currentLead._id, formData);
      } else {
        await createLead(formData);
      }
      closeModal();
      await reloadLeads();
    } catch (error) {
      console.error('Failed to save lead', error);
    }
  };

  return (
    <div className="bg-white p-6 rounded shadow relative">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Leads</h2>
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Search Name or Email..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="border p-2 rounded"
          />
          {role === 'Admin' || role === 'Sales User' ? (
            <button onClick={() => openModal()} className="bg-blue-500 text-white px-4 py-2 rounded">
              Add Lead
            </button>
          ) : null}
          <button onClick={handleExport} className="bg-green-500 text-white px-4 py-2 rounded">
            Export CSV
          </button>
        </div>
      </div>

      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-100 border-b">
            <th className="p-2">Name</th>
            <th className="p-2">Email</th>
            <th className="p-2">Status</th>
            <th className="p-2">Source</th>
            <th className="p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => (
            <tr key={lead._id} className="border-b hover:bg-gray-50">
              <td className="p-2">{lead.name}</td>
              <td className="p-2">{lead.email}</td>
              <td className="p-2">{lead.status}</td>
              <td className="p-2">{lead.source}</td>
              <td className="p-2 flex gap-2">
                <button onClick={() => openModal(lead)} className="text-blue-500 hover:underline">
                  Edit
                </button>
                {role === 'Admin' && (
                  <button onClick={() => handleDelete(lead._id)} className="text-red-500 hover:underline">
                    Delete
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex justify-center mt-4 gap-2">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
        >
          Prev
        </button>
        <span className="px-3 py-1">Page {page} of {totalPages}</span>
        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-6 rounded shadow-md w-96">
            <h2 className="text-xl mb-4 font-bold">{currentLead ? 'Edit Lead' : 'Add Lead'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block mb-1">Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full border p-2 rounded"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block mb-1">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full border p-2 rounded"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block mb-1">Status</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as LeadFormData['status'] })}
                  className="w-full border p-2 rounded"
                >
                  <option value="New">New</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Qualified">Qualified</option>
                  <option value="Lost">Lost</option>
                </select>
              </div>
              <div className="mb-4">
                <label className="block mb-1">Source</label>
                <select
                  value={formData.source}
                  onChange={(e) => setFormData({ ...formData, source: e.target.value as LeadFormData['source'] })}
                  className="w-full border p-2 rounded"
                >
                  <option value="Website">Website</option>
                  <option value="Instagram">Instagram</option>
                  <option value="Referral">Referral</option>
                </select>
              </div>
              <div className="flex justify-end gap-2 mt-4">
                <button type="button" onClick={closeModal} className="px-4 py-2 bg-gray-200 rounded">
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded">
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default LeadList;
