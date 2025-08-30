'use client';

import React, { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { Plus, Search, Edit, Trash2, Eye, Filter } from 'lucide-react';

// Data dummy pelanggan
const dummyCustomers = [
  {
    id: 1,
    nama: 'PT Maju Bersama',
    email: 'info@majubersama.com',
    telepon: '021-5550123',
    alamat: 'Jl. Sudirman No. 123, Jakarta Pusat',
    kota: 'Jakarta',
    kodePos: '12190',
    status: 'Aktif',
    tanggalBergabung: '2023-01-15',
    totalTransaksi: 45,
    nilaiTransaksi: 12500000
  },
  {
    id: 2,
    nama: 'CV Sukses Mandiri',
    email: 'contact@suksesmandiri.co.id',
    telepon: '022-7778899',
    alamat: 'Jl. Asia Afrika No. 456, Bandung',
    kota: 'Bandung',
    kodePos: '40111',
    status: 'Aktif',
    tanggalBergabung: '2023-03-20',
    totalTransaksi: 32,
    nilaiTransaksi: 8900000
  },
  {
    id: 3,
    nama: 'UD Makmur Jaya',
    email: 'sales@makmurjaya.com',
    telepon: '031-4445566',
    alamat: 'Jl. Ahmad Yani No. 789, Surabaya',
    kota: 'Surabaya',
    kodePos: '60231',
    status: 'Nonaktif',
    tanggalBergabung: '2022-11-10',
    totalTransaksi: 18,
    nilaiTransaksi: 4200000
  },
  {
    id: 4,
    nama: 'PT Global Logistics',
    email: 'info@globallogistics.id',
    telepon: '024-6667788',
    alamat: 'Jl. Pemuda No. 321, Semarang',
    kota: 'Semarang',
    kodePos: '50132',
    status: 'Aktif',
    tanggalBergabung: '2023-06-05',
    totalTransaksi: 67,
    nilaiTransaksi: 18900000
  },
  {
    id: 5,
    nama: 'CV Prima Cargo',
    email: 'admin@primacargo.com',
    telepon: '0271-8889990',
    alamat: 'Jl. Slamet Riyadi No. 654, Solo',
    kota: 'Solo',
    kodePos: '57113',
    status: 'Aktif',
    tanggalBergabung: '2023-02-28',
    totalTransaksi: 28,
    nilaiTransaksi: 7600000
  }
];

interface Customer {
  id: number;
  nama: string;
  email: string;
  telepon: string;
  alamat: string;
  kota: string;
  kodePos: string;
  status: string;
  tanggalBergabung: string;
  totalTransaksi: number;
  nilaiTransaksi: number;
}

const PelangganPage: React.FC = () => {
  const [customers, setCustomers] = useState<Customer[]>(dummyCustomers);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('Semua');
  const [showModal, setShowModal] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [formData, setFormData] = useState({
    nama: '',
    email: '',
    telepon: '',
    alamat: '',
    kota: '',
    kodePos: '',
    status: 'Aktif'
  });

  // Filter customers berdasarkan search dan status
  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = customer.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.telepon.includes(searchTerm);
    const matchesStatus = statusFilter === 'Semua' || customer.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleAddCustomer = () => {
    setEditingCustomer(null);
    setFormData({
      nama: '',
      email: '',
      telepon: '',
      alamat: '',
      kota: '',
      kodePos: '',
      status: 'Aktif'
    });
    setShowModal(true);
  };

  const handleEditCustomer = (customer: Customer) => {
    setEditingCustomer(customer);
    setFormData({
      nama: customer.nama,
      email: customer.email,
      telepon: customer.telepon,
      alamat: customer.alamat,
      kota: customer.kota,
      kodePos: customer.kodePos,
      status: customer.status
    });
    setShowModal(true);
  };

  const handleDeleteCustomer = (id: number) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus pelanggan ini?')) {
      setCustomers(customers.filter(customer => customer.id !== id));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingCustomer) {
      // Update existing customer
      setCustomers(customers.map(customer => 
        customer.id === editingCustomer.id 
          ? { ...customer, ...formData }
          : customer
      ));
    } else {
      // Add new customer
      const newCustomer: Customer = {
        id: Math.max(...customers.map(c => c.id)) + 1,
        ...formData,
        tanggalBergabung: new Date().toISOString().split('T')[0],
        totalTransaksi: 0,
        nilaiTransaksi: 0
      };
      setCustomers([...customers, newCustomer]);
    }
    
    setShowModal(false);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Data Pelanggan</h1>
            <p className="mt-1 text-sm text-gray-600">
              Kelola data pelanggan dan informasi kontak mereka
            </p>
          </div>
          <div className="mt-4 sm:mt-0">
            <Button 
              onClick={handleAddCustomer}
              icon={Plus}
              size="md"
            >
              Tambah Pelanggan
            </Button>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Input
                placeholder="Cari pelanggan..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                icon={Search}
                size="md"
              />
            </div>
            <div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              >
                <option value="Semua">Semua Status</option>
                <option value="Aktif">Aktif</option>
                <option value="Nonaktif">Nonaktif</option>
              </select>
            </div>
            <div className="flex items-center">
              <span className="text-sm text-gray-600">
                Total: {filteredCustomers.length} pelanggan
              </span>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Pelanggan
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Kontak
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Lokasi
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Transaksi
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Bergabung
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredCustomers.map((customer) => (
                  <tr key={customer.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {customer.nama}
                        </div>
                        <div className="text-sm text-gray-500">
                          ID: {customer.id.toString().padStart(4, '0')}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm text-gray-900">{customer.email}</div>
                        <div className="text-sm text-gray-500">{customer.telepon}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm text-gray-900">{customer.kota}</div>
                        <div className="text-sm text-gray-500">{customer.kodePos}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        customer.status === 'Aktif' 
                          ? 'bg-success-100 text-success-800' 
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {customer.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm text-gray-900">{customer.totalTransaksi} transaksi</div>
                        <div className="text-sm text-gray-500">{formatCurrency(customer.nilaiTransaksi)}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(customer.tanggalBergabung).toLocaleDateString('id-ID')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex items-center justify-end space-x-2">
                        <Button
                          variant="secondary"
                          size="sm"
                          icon={Eye}
                          onClick={() => alert(`Detail pelanggan: ${customer.nama}`)}
                        />
                        <Button
                          variant="secondary"
                          size="sm"
                          icon={Edit}
                          onClick={() => handleEditCustomer(customer)}
                        />
                        <Button
                          variant="danger"
                          size="sm"
                          icon={Trash2}
                          onClick={() => handleDeleteCustomer(customer.id)}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-medium text-gray-900">
                  {editingCustomer ? 'Edit Pelanggan' : 'Tambah Pelanggan Baru'}
                </h3>
              </div>
              
              <form onSubmit={handleSubmit} className="px-6 py-4 space-y-4">
                <Input
                  label="Nama Perusahaan"
                  value={formData.nama}
                  onChange={(e) => setFormData({...formData, nama: e.target.value})}
                  required
                  size="md"
                />
                
                <Input
                  label="Email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                  size="md"
                />
                
                <Input
                  label="Telepon"
                  type="tel"
                  value={formData.telepon}
                  onChange={(e) => setFormData({...formData, telepon: e.target.value})}
                  required
                  size="md"
                />
                
                <Input
                  label="Alamat"
                  value={formData.alamat}
                  onChange={(e) => setFormData({...formData, alamat: e.target.value})}
                  required
                  size="md"
                />
                
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="Kota"
                    value={formData.kota}
                    onChange={(e) => setFormData({...formData, kota: e.target.value})}
                    required
                    size="md"
                  />
                  
                  <Input
                    label="Kode Pos"
                    value={formData.kodePos}
                    onChange={(e) => setFormData({...formData, kodePos: e.target.value})}
                    required
                    size="md"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({...formData, status: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  >
                    <option value="Aktif">Aktif</option>
                    <option value="Nonaktif">Nonaktif</option>
                  </select>
                </div>
              </form>
              
              <div className="px-6 py-4 border-t border-gray-200 flex justify-end space-x-3">
                <Button
                  variant="secondary"
                  onClick={() => setShowModal(false)}
                >
                  Batal
                </Button>
                <Button
                  onClick={handleSubmit}
                  type="submit"
                >
                  {editingCustomer ? 'Update' : 'Simpan'}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default PelangganPage;
