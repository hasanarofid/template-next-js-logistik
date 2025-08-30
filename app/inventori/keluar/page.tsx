'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import DashboardLayout from '@/components/layout/DashboardLayout';
import Modal from '@/components/ui/Modal';
import { 
  Package, 
  Plus, 
  Search, 
  Filter,
  Edit,
  Trash2,
  Eye,
  Download,
  CheckCircle,
  Clock,
  AlertCircle,
  ArrowLeft,
  Save
} from 'lucide-react';

interface BarangKeluar {
  id: string;
  nomorKeluar: string;
  tanggalKeluar: string;
  tujuan: string;
  kodeBarang: string;
  namaBarang: string;
  jumlah: number;
  alasan: string;
  status: 'pending' | 'disetujui' | 'ditolak';
}

const barangKeluarData: BarangKeluar[] = [
  {
    id: 'BK001',
    nomorKeluar: 'BK-2024-001',
    tanggalKeluar: '2024-01-20',
    tujuan: 'Pengiriman ke Pelanggan',
    kodeBarang: 'LAP-001',
    namaBarang: 'Laptop Dell Inspiron 15',
    jumlah: 2,
    alasan: 'Pengiriman pesanan',
    status: 'disetujui'
  },
  {
    id: 'BK002',
    nomorKeluar: 'BK-2024-002',
    tanggalKeluar: '2024-01-19',
    tujuan: 'Pengiriman ke Cabang',
    kodeBarang: 'PKN-001',
    namaBarang: 'Pakaian Pria Lengan Pendek',
    jumlah: 50,
    alasan: 'Transfer antar gudang',
    status: 'disetujui'
  },
  {
    id: 'BK003',
    nomorKeluar: 'BK-2024-003',
    tanggalKeluar: '2024-01-18',
    tujuan: 'Pengiriman ke Pelanggan',
    kodeBarang: 'MKN-001',
    namaBarang: 'Snack Keripik Kentang',
    jumlah: 10,
    alasan: 'Pengiriman pesanan',
    status: 'pending'
  }
];

const getStatusColor = (status: BarangKeluar['status']) => {
  switch (status) {
    case 'disetujui':
      return 'bg-success-100 text-success-800';
    case 'pending':
      return 'bg-warning-100 text-warning-800';
    case 'ditolak':
      return 'bg-danger-100 text-danger-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const getStatusText = (status: BarangKeluar['status']) => {
  switch (status) {
    case 'disetujui':
      return 'Disetujui';
    case 'pending':
      return 'Menunggu';
    case 'ditolak':
      return 'Ditolak';
    default:
      return 'Tidak Diketahui';
  }
};

export default function KeluarBarangPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingItem, setEditingItem] = useState<BarangKeluar | null>(null);
  const [formData, setFormData] = useState<Partial<BarangKeluar>>({});

  const filteredData = barangKeluarData.filter(item => {
    const matchesSearch = 
      item.nomorKeluar.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tujuan.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.namaBarang.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const handleAdd = () => {
    setFormData({});
    setShowAddModal(true);
  };

  const handleEdit = (item: BarangKeluar) => {
    setEditingItem(item);
    setFormData(item);
    setShowEditModal(true);
  };

  const handleSave = () => {
    // Simulasi save data
    console.log('Saving data:', formData);
    setShowAddModal(false);
    setShowEditModal(false);
    setFormData({});
    setEditingItem(null);
    alert('Data berhasil disimpan!');
  };

  const handleDelete = (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus item ini?')) {
      console.log('Deleting item:', id);
      alert('Item berhasil dihapus!');
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/inventori/stok" className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
              <ArrowLeft size={20} />
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Barang Keluar</h1>
              <p className="text-gray-600">Kelola pengeluaran barang dari gudang</p>
            </div>
          </div>
          <div className="flex gap-3">
            <button className="btn-secondary flex items-center gap-2">
              <Download size={16} />
              Export
            </button>
            <button 
              onClick={handleAdd}
              className="btn-primary flex items-center gap-2"
            >
              <Plus size={16} />
              Tambah Barang Keluar
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-600 mb-1">Total Keluar</p>
                <p className="text-2xl font-bold text-gray-900 mb-2">{barangKeluarData.length}</p>
                <p className="text-sm text-gray-500">Transaksi</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-primary-50 border-primary-200 flex items-center justify-center">
                <Package size={24} className="text-primary-600" />
              </div>
            </div>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-600 mb-1">Menunggu</p>
                <p className="text-2xl font-bold text-warning-600 mb-2">
                  {barangKeluarData.filter(item => item.status === 'pending').length}
                </p>
                <p className="text-sm text-gray-500">Perlu persetujuan</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-warning-50 border-warning-200 flex items-center justify-center">
                <Clock size={24} className="text-warning-600" />
              </div>
            </div>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-600 mb-1">Disetujui</p>
                <p className="text-2xl font-bold text-success-600 mb-2">
                  {barangKeluarData.filter(item => item.status === 'disetujui').length}
                </p>
                <p className="text-sm text-gray-500">Barang keluar</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-success-50 border-success-200 flex items-center justify-center">
                <CheckCircle size={24} className="text-success-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="card">
          <div className="p-6">
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Search */}
              <div className="flex-1">
                <div className="relative">
                  <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Cari nomor keluar, tujuan, atau nama barang..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
              </div>
              
              {/* Status Filter */}
              <div className="flex gap-2">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="all">Semua Status</option>
                  <option value="pending">Menunggu</option>
                  <option value="disetujui">Disetujui</option>
                  <option value="ditolak">Ditolak</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="card">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Nomor Keluar
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Tanggal
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Tujuan
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Barang
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Jumlah
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredData.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{item.nomorKeluar}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{item.tanggalKeluar}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-900">{item.tujuan}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{item.namaBarang}</div>
                        <div className="text-sm text-gray-500">{item.kodeBarang}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{item.jumlah}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`badge ${getStatusColor(item.status)}`}>
                        {getStatusText(item.status)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center gap-2">
                        <button className="text-primary-600 hover:text-primary-900 p-1 rounded">
                          <Eye size={16} />
                        </button>
                        <button 
                          onClick={() => handleEdit(item)}
                          className="text-warning-600 hover:text-warning-900 p-1 rounded"
                        >
                          <Edit size={16} />
                        </button>
                        <button 
                          onClick={() => handleDelete(item.id)}
                          className="text-danger-600 hover:text-danger-900 p-1 rounded"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-700">
            Menampilkan 1-3 dari 3 hasil
          </div>
          <div className="flex items-center gap-2">
            <button className="px-3 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50">
              Sebelumnya
            </button>
            <button className="px-3 py-2 text-sm bg-primary-600 text-white rounded-lg">
              1
            </button>
            <button className="px-3 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50">
              Selanjutnya
            </button>
          </div>
        </div>

        {/* Add Modal */}
        <Modal
          isOpen={showAddModal}
          onClose={() => setShowAddModal(false)}
          title="Tambah Barang Keluar"
          size="lg"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nomor Keluar
                </label>
                <input
                  type="text"
                  value={formData.nomorKeluar || ''}
                  onChange={(e) => setFormData({...formData, nomorKeluar: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="BK-2024-XXX"
                  disabled
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tanggal Keluar <span className="text-danger-500">*</span>
                </label>
                <input
                  type="date"
                  value={formData.tanggalKeluar || ''}
                  onChange={(e) => setFormData({...formData, tanggalKeluar: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tujuan <span className="text-danger-500">*</span>
                </label>
                <select
                  value={formData.tujuan || ''}
                  onChange={(e) => setFormData({...formData, tujuan: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="">Pilih tujuan</option>
                  <option value="Pengiriman ke Pelanggan">Pengiriman ke Pelanggan</option>
                  <option value="Pengiriman ke Cabang">Pengiriman ke Cabang</option>
                  <option value="Retur ke Supplier">Retur ke Supplier</option>
                  <option value="Penggunaan Internal">Penggunaan Internal</option>
                  <option value="Barang Rusak">Barang Rusak</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Kode Barang <span className="text-danger-500">*</span>
                </label>
                <select
                  value={formData.kodeBarang || ''}
                  onChange={(e) => setFormData({...formData, kodeBarang: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="">Pilih barang</option>
                  <option value="LAP-001">LAP-001 - Laptop Dell Inspiron 15</option>
                  <option value="PKN-001">PKN-001 - Pakaian Pria Lengan Pendek</option>
                  <option value="MKN-001">MKN-001 - Snack Keripik Kentang</option>
                  <option value="KSM-001">KSM-001 - Kosmetik Foundation</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Jumlah <span className="text-danger-500">*</span>
                </label>
                <input
                  type="number"
                  value={formData.jumlah || ''}
                  onChange={(e) => setFormData({...formData, jumlah: parseInt(e.target.value)})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="0"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Alasan <span className="text-danger-500">*</span>
                </label>
                <select
                  value={formData.alasan || ''}
                  onChange={(e) => setFormData({...formData, alasan: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="">Pilih alasan</option>
                  <option value="Pengiriman pesanan">Pengiriman pesanan</option>
                  <option value="Transfer antar gudang">Transfer antar gudang</option>
                  <option value="Barang rusak">Barang rusak</option>
                  <option value="Kebutuhan kantor">Kebutuhan kantor</option>
                  <option value="Lainnya">Lainnya</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <button 
                onClick={() => setShowAddModal(false)}
                className="btn-secondary"
              >
                Batal
              </button>
              <button 
                onClick={handleSave}
                className="btn-primary"
              >
                Simpan
              </button>
            </div>
          </div>
        </Modal>

        {/* Edit Modal */}
        <Modal
          isOpen={showEditModal}
          onClose={() => setShowEditModal(false)}
          title="Edit Barang Keluar"
          size="lg"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nomor Keluar
                </label>
                <input
                  type="text"
                  value={formData.nomorKeluar || ''}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
                  disabled
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tanggal Keluar <span className="text-danger-500">*</span>
                </label>
                <input
                  type="date"
                  value={formData.tanggalKeluar || ''}
                  onChange={(e) => setFormData({...formData, tanggalKeluar: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tujuan <span className="text-danger-500">*</span>
                </label>
                <select
                  value={formData.tujuan || ''}
                  onChange={(e) => setFormData({...formData, tujuan: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="">Pilih tujuan</option>
                  <option value="Pengiriman ke Pelanggan">Pengiriman ke Pelanggan</option>
                  <option value="Pengiriman ke Cabang">Pengiriman ke Cabang</option>
                  <option value="Retur ke Supplier">Retur ke Supplier</option>
                  <option value="Penggunaan Internal">Penggunaan Internal</option>
                  <option value="Barang Rusak">Barang Rusak</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Status <span className="text-danger-500">*</span>
                </label>
                <select
                  value={formData.status || ''}
                  onChange={(e) => setFormData({...formData, status: e.target.value as any})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="">Pilih status</option>
                  <option value="pending">Menunggu</option>
                  <option value="disetujui">Disetujui</option>
                  <option value="ditolak">Ditolak</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Jumlah <span className="text-danger-500">*</span>
                </label>
                <input
                  type="number"
                  value={formData.jumlah || ''}
                  onChange={(e) => setFormData({...formData, jumlah: parseInt(e.target.value)})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="0"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <button 
                onClick={() => setShowEditModal(false)}
                className="btn-secondary"
              >
                Batal
              </button>
              <button 
                onClick={handleSave}
                className="btn-primary"
              >
                Update
              </button>
            </div>
          </div>
        </Modal>
      </div>
    </DashboardLayout>
  );
}
