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
  Upload,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Minus,
  Plus as PlusIcon
} from 'lucide-react';

interface StokBarang {
  id: string;
  kodeBarang: string;
  namaBarang: string;
  kategori: string;
  stok: number;
  stokMinimal: number;
  satuan: string;
  harga: string;
  lokasi: string;
  status: 'tersedia' | 'habis' | 'kritis';
  lastUpdate: string;
}

const stokData: StokBarang[] = [
  {
    id: 'BRG001',
    kodeBarang: 'LAP-001',
    namaBarang: 'Laptop Dell Inspiron 15',
    kategori: 'Elektronik',
    stok: 25,
    stokMinimal: 5,
    satuan: 'Unit',
    harga: 'Rp 8.500.000',
    lokasi: 'Gudang A - Rak 1',
    status: 'tersedia',
    lastUpdate: '2024-01-20'
  },
  {
    id: 'BRG002',
    kodeBarang: 'PKN-001',
    namaBarang: 'Pakaian Pria Lengan Pendek',
    kategori: 'Pakaian',
    stok: 150,
    stokMinimal: 20,
    satuan: 'Pcs',
    harga: 'Rp 85.000',
    lokasi: 'Gudang B - Rak 3',
    status: 'tersedia',
    lastUpdate: '2024-01-19'
  },
  {
    id: 'BRG003',
    kodeBarang: 'MKN-001',
    namaBarang: 'Snack Keripik Kentang',
    kategori: 'Makanan',
    stok: 3,
    stokMinimal: 10,
    satuan: 'Box',
    harga: 'Rp 25.000',
    lokasi: 'Gudang C - Rak 2',
    status: 'kritis',
    lastUpdate: '2024-01-18'
  },
  {
    id: 'BRG004',
    kodeBarang: 'KSM-001',
    namaBarang: 'Kosmetik Foundation',
    kategori: 'Kosmetik',
    stok: 0,
    stokMinimal: 15,
    satuan: 'Pcs',
    harga: 'Rp 150.000',
    lokasi: 'Gudang A - Rak 4',
    status: 'habis',
    lastUpdate: '2024-01-17'
  },
  {
    id: 'BRG005',
    kodeBarang: 'DOK-001',
    namaBarang: 'Dokumen Kontrak',
    kategori: 'Dokumen',
    stok: 50,
    stokMinimal: 5,
    satuan: 'Set',
    harga: 'Rp 500.000',
    lokasi: 'Gudang B - Rak 1',
    status: 'tersedia',
    lastUpdate: '2024-01-16'
  }
];

const getStatusColor = (status: StokBarang['status']) => {
  switch (status) {
    case 'tersedia':
      return 'bg-success-100 text-success-800';
    case 'kritis':
      return 'bg-warning-100 text-warning-800';
    case 'habis':
      return 'bg-danger-100 text-danger-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const getStatusText = (status: StokBarang['status']) => {
  switch (status) {
    case 'tersedia':
      return 'Tersedia';
    case 'kritis':
      return 'Stok Kritis';
    case 'habis':
      return 'Habis';
    default:
      return 'Tidak Diketahui';
  }
};

const getStokIndicator = (stok: number, stokMinimal: number) => {
  if (stok === 0) return <Minus size={16} className="text-danger-600" />;
  if (stok <= stokMinimal) return <AlertTriangle size={16} className="text-warning-600" />;
  return <TrendingUp size={16} className="text-success-600" />;
};

export default function StokBarangPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [kategoriFilter, setKategoriFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [showFilters, setShowFilters] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingItem, setEditingItem] = useState<StokBarang | null>(null);
  const [formData, setFormData] = useState<Partial<StokBarang>>({});

  const filteredData = stokData.filter(item => {
    const matchesSearch = 
      item.kodeBarang.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.namaBarang.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.lokasi.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesKategori = kategoriFilter === 'all' || item.kategori === kategoriFilter;
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    
    return matchesSearch && matchesKategori && matchesStatus;
  });

  const totalBarang = stokData.length;
  const stokKritis = stokData.filter(item => item.status === 'kritis').length;
  const stokHabis = stokData.filter(item => item.status === 'habis').length;
  const totalNilai = stokData.reduce((sum, item) => {
    const harga = parseInt(item.harga.replace(/[^\d]/g, ''));
    return sum + (harga * item.stok);
  }, 0);

  const handleAdd = () => {
    setFormData({});
    setShowAddModal(true);
  };

  const handleEdit = (item: StokBarang) => {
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
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Stok Barang</h1>
            <p className="text-gray-600">Kelola inventori dan stok barang</p>
          </div>
          <div className="flex gap-3">
            <button className="btn-secondary flex items-center gap-2">
              <Upload size={16} />
              Import
            </button>
            <button className="btn-secondary flex items-center gap-2">
              <Download size={16} />
              Export
            </button>
            <button 
              onClick={handleAdd}
              className="btn-primary flex items-center gap-2"
            >
              <Plus size={16} />
              Tambah Barang
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-600 mb-1">Total Barang</p>
                <p className="text-2xl font-bold text-gray-900 mb-2">{totalBarang}</p>
                <p className="text-sm text-gray-500">Jenis barang</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-primary-50 border-primary-200 flex items-center justify-center">
                <Package size={24} className="text-primary-600" />
              </div>
            </div>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-600 mb-1">Stok Kritis</p>
                <p className="text-2xl font-bold text-warning-600 mb-2">{stokKritis}</p>
                <p className="text-sm text-gray-500">Perlu restock</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-warning-50 border-warning-200 flex items-center justify-center">
                <AlertTriangle size={24} className="text-warning-600" />
              </div>
            </div>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-600 mb-1">Stok Habis</p>
                <p className="text-2xl font-bold text-danger-600 mb-2">{stokHabis}</p>
                <p className="text-sm text-gray-500">Perlu pengadaan</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-danger-50 border-danger-200 flex items-center justify-center">
                <Minus size={24} className="text-danger-600" />
              </div>
            </div>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-600 mb-1">Total Nilai</p>
                <p className="text-2xl font-bold text-gray-900 mb-2">Rp {(totalNilai / 1000000).toFixed(1)}M</p>
                <p className="text-sm text-gray-500">Nilai inventori</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-success-50 border-success-200 flex items-center justify-center">
                <TrendingUp size={24} className="text-success-600" />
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
                    placeholder="Cari kode barang, nama barang, atau lokasi..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
              </div>
              
              {/* Filters */}
              <div className="flex gap-2">
                <select
                  value={kategoriFilter}
                  onChange={(e) => setKategoriFilter(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="all">Semua Kategori</option>
                  <option value="Elektronik">Elektronik</option>
                  <option value="Pakaian">Pakaian</option>
                  <option value="Makanan">Makanan</option>
                  <option value="Kosmetik">Kosmetik</option>
                  <option value="Dokumen">Dokumen</option>
                </select>

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="all">Semua Status</option>
                  <option value="tersedia">Tersedia</option>
                  <option value="kritis">Stok Kritis</option>
                  <option value="habis">Habis</option>
                </select>
                
                <button 
                  onClick={() => setShowFilters(!showFilters)}
                  className="btn-secondary flex items-center gap-2"
                >
                  <Filter size={16} />
                  Filter Lanjutan
                </button>
              </div>
            </div>

            {/* Advanced Filters */}
            {showFilters && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Lokasi Gudang</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                      <option value="">Semua Lokasi</option>
                      <option value="Gudang A">Gudang A</option>
                      <option value="Gudang B">Gudang B</option>
                      <option value="Gudang C">Gudang C</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Harga Minimum</label>
                    <input
                      type="number"
                      placeholder="Rp 0"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Harga Maksimum</label>
                    <input
                      type="number"
                      placeholder="Rp 0"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Table */}
        <div className="card">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Kode Barang
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Nama Barang
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Kategori
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Stok
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Lokasi
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Harga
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
                      <div className="text-sm font-medium text-gray-900">{item.kodeBarang}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-900">{item.namaBarang}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-900">{item.kategori}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        {getStokIndicator(item.stok, item.stokMinimal)}
                        <div>
                          <div className="text-sm font-medium text-gray-900">{item.stok} {item.satuan}</div>
                          <div className="text-xs text-gray-500">Min: {item.stokMinimal}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`badge ${getStatusColor(item.status)}`}>
                        {getStatusText(item.status)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{item.lokasi}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{item.harga}</div>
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
                        <button className="text-success-600 hover:text-success-900 p-1 rounded">
                          <PlusIcon size={16} />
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
            Menampilkan 1-5 dari 5 hasil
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
          title="Tambah Barang Baru"
          size="lg"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Kode Barang <span className="text-danger-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.kodeBarang || ''}
                  onChange={(e) => setFormData({...formData, kodeBarang: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="LAP-001"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nama Barang <span className="text-danger-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.namaBarang || ''}
                  onChange={(e) => setFormData({...formData, namaBarang: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Laptop Dell Inspiron 15"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Kategori <span className="text-danger-500">*</span>
                </label>
                <select
                  value={formData.kategori || ''}
                  onChange={(e) => setFormData({...formData, kategori: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="">Pilih kategori</option>
                  <option value="Elektronik">Elektronik</option>
                  <option value="Pakaian">Pakaian</option>
                  <option value="Makanan">Makanan</option>
                  <option value="Kosmetik">Kosmetik</option>
                  <option value="Dokumen">Dokumen</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Berat (kg) <span className="text-danger-500">*</span>
                </label>
                <input
                  type="number"
                  value={formData.berat || ''}
                  onChange={(e) => setFormData({...formData, berat: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="0.0"
                  step="0.1"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Stok Minimal <span className="text-danger-500">*</span>
                </label>
                <input
                  type="number"
                  value={formData.stokMinimal || ''}
                  onChange={(e) => setFormData({...formData, stokMinimal: parseInt(e.target.value)})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="5"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Satuan <span className="text-danger-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.satuan || ''}
                  onChange={(e) => setFormData({...formData, satuan: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Unit"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Harga <span className="text-danger-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.harga || ''}
                  onChange={(e) => setFormData({...formData, harga: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Rp 8.500.000"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Lokasi <span className="text-danger-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.lokasi || ''}
                  onChange={(e) => setFormData({...formData, lokasi: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Gudang A - Rak 1"
                />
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
          title="Edit Barang"
          size="lg"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Kode Barang <span className="text-danger-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.kodeBarang || ''}
                  onChange={(e) => setFormData({...formData, kodeBarang: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="LAP-001"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nama Barang <span className="text-danger-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.namaBarang || ''}
                  onChange={(e) => setFormData({...formData, namaBarang: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Laptop Dell Inspiron 15"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Kategori <span className="text-danger-500">*</span>
                </label>
                <select
                  value={formData.kategori || ''}
                  onChange={(e) => setFormData({...formData, kategori: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="">Pilih kategori</option>
                  <option value="Elektronik">Elektronik</option>
                  <option value="Pakaian">Pakaian</option>
                  <option value="Makanan">Makanan</option>
                  <option value="Kosmetik">Kosmetik</option>
                  <option value="Dokumen">Dokumen</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Stok <span className="text-danger-500">*</span>
                </label>
                <input
                  type="number"
                  value={formData.stok || ''}
                  onChange={(e) => setFormData({...formData, stok: parseInt(e.target.value)})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="25"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Stok Minimal <span className="text-danger-500">*</span>
                </label>
                <input
                  type="number"
                  value={formData.stokMinimal || ''}
                  onChange={(e) => setFormData({...formData, stokMinimal: parseInt(e.target.value)})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="5"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Harga <span className="text-danger-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.harga || ''}
                  onChange={(e) => setFormData({...formData, harga: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Rp 8.500.000"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Lokasi <span className="text-danger-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.lokasi || ''}
                  onChange={(e) => setFormData({...formData, lokasi: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Gudang A - Rak 1"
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
