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
  CheckCircle,
  Clock,
  AlertCircle,
  ArrowLeft,
  Save,
  Calendar,
  User,
  Truck
} from 'lucide-react';

interface BarangMasuk {
  id: string;
  nomorMasuk: string;
  tanggalMasuk: string;
  supplier: string;
  kodeBarang: string;
  namaBarang: string;
  kategori: string;
  jumlah: number;
  satuan: string;
  hargaSatuan: string;
  totalHarga: string;
  status: 'pending' | 'diterima' | 'ditolak';
  catatan: string;
  penerima: string;
}

const barangMasukData: BarangMasuk[] = [
  {
    id: 'BM001',
    nomorMasuk: 'BM-2024-001',
    tanggalMasuk: '2024-01-20',
    supplier: 'PT Supplier Elektronik',
    kodeBarang: 'LAP-001',
    namaBarang: 'Laptop Dell Inspiron 15',
    kategori: 'Elektronik',
    jumlah: 10,
    satuan: 'Unit',
    hargaSatuan: 'Rp 8.500.000',
    totalHarga: 'Rp 85.000.000',
    status: 'diterima',
    catatan: 'Barang dalam kondisi baik',
    penerima: 'Admin Gudang'
  },
  {
    id: 'BM002',
    nomorMasuk: 'BM-2024-002',
    tanggalMasuk: '2024-01-19',
    supplier: 'CV Fashion Indonesia',
    kodeBarang: 'PKN-001',
    namaBarang: 'Pakaian Pria Lengan Pendek',
    kategori: 'Pakaian',
    jumlah: 100,
    satuan: 'Pcs',
    hargaSatuan: 'Rp 85.000',
    totalHarga: 'Rp 8.500.000',
    status: 'diterima',
    catatan: 'Semua barang sesuai pesanan',
    penerima: 'Admin Gudang'
  },
  {
    id: 'BM003',
    nomorMasuk: 'BM-2024-003',
    tanggalMasuk: '2024-01-18',
    supplier: 'UD Snack Makmur',
    kodeBarang: 'MKN-001',
    namaBarang: 'Snack Keripik Kentang',
    kategori: 'Makanan',
    jumlah: 50,
    satuan: 'Box',
    hargaSatuan: 'Rp 25.000',
    totalHarga: 'Rp 1.250.000',
    status: 'pending',
    catatan: 'Menunggu pemeriksaan kualitas',
    penerima: '-'
  },
  {
    id: 'BM004',
    nomorMasuk: 'BM-2024-004',
    tanggalMasuk: '2024-01-17',
    supplier: 'PT Kosmetik Sejahtera',
    kodeBarang: 'KSM-001',
    namaBarang: 'Kosmetik Foundation',
    kategori: 'Kosmetik',
    jumlah: 25,
    satuan: 'Pcs',
    hargaSatuan: 'Rp 150.000',
    totalHarga: 'Rp 3.750.000',
    status: 'ditolak',
    catatan: 'Barang rusak, dikembalikan ke supplier',
    penerima: 'Admin Gudang'
  },
  {
    id: 'BM005',
    nomorMasuk: 'BM-2024-005',
    tanggalMasuk: '2024-01-16',
    supplier: 'CV Dokumen Jaya',
    kodeBarang: 'DOK-001',
    namaBarang: 'Dokumen Kontrak',
    kategori: 'Dokumen',
    jumlah: 10,
    satuan: 'Set',
    hargaSatuan: 'Rp 500.000',
    totalHarga: 'Rp 5.000.000',
    status: 'diterima',
    catatan: 'Dokumen lengkap dan valid',
    penerima: 'Admin Gudang'
  }
];

const getStatusColor = (status: BarangMasuk['status']) => {
  switch (status) {
    case 'diterima':
      return 'bg-success-100 text-success-800';
    case 'pending':
      return 'bg-warning-100 text-warning-800';
    case 'ditolak':
      return 'bg-danger-100 text-danger-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const getStatusText = (status: BarangMasuk['status']) => {
  switch (status) {
    case 'diterima':
      return 'Diterima';
    case 'pending':
      return 'Menunggu';
    case 'ditolak':
      return 'Ditolak';
    default:
      return 'Tidak Diketahui';
  }
};

export default function MasukBarangPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [showFilters, setShowFilters] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingItem, setEditingItem] = useState<BarangMasuk | null>(null);
  const [formData, setFormData] = useState<Partial<BarangMasuk>>({});

  const filteredData = barangMasukData.filter(item => {
    const matchesSearch = 
      item.nomorMasuk.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.supplier.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.namaBarang.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const totalMasuk = barangMasukData.length;
  const pendingMasuk = barangMasukData.filter(item => item.status === 'pending').length;
  const diterimaMasuk = barangMasukData.filter(item => item.status === 'diterima').length;
  const totalNilai = barangMasukData
    .filter(item => item.status === 'diterima')
    .reduce((sum, item) => {
      const harga = parseInt(item.totalHarga.replace(/[^\d]/g, ''));
      return sum + harga;
    }, 0);

  const handleAdd = () => {
    setFormData({});
    setShowAddModal(true);
  };

  const handleEdit = (item: BarangMasuk) => {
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
              <h1 className="text-2xl font-bold text-gray-900">Barang Masuk</h1>
              <p className="text-gray-600">Kelola penerimaan barang dari supplier</p>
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
              Tambah Barang Masuk
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-600 mb-1">Total Masuk</p>
                <p className="text-2xl font-bold text-gray-900 mb-2">{totalMasuk}</p>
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
                <p className="text-2xl font-bold text-warning-600 mb-2">{pendingMasuk}</p>
                <p className="text-sm text-gray-500">Perlu verifikasi</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-warning-50 border-warning-200 flex items-center justify-center">
                <Clock size={24} className="text-warning-600" />
              </div>
            </div>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-600 mb-1">Diterima</p>
                <p className="text-2xl font-bold text-success-600 mb-2">{diterimaMasuk}</p>
                <p className="text-sm text-gray-500">Barang masuk</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-success-50 border-success-200 flex items-center justify-center">
                <CheckCircle size={24} className="text-success-600" />
              </div>
            </div>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-600 mb-1">Total Nilai</p>
                <p className="text-2xl font-bold text-gray-900 mb-2">Rp {(totalNilai / 1000000).toFixed(1)}M</p>
                <p className="text-sm text-gray-500">Barang diterima</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-info-50 border-info-200 flex items-center justify-center">
                <Truck size={24} className="text-info-600" />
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
                    placeholder="Cari nomor masuk, supplier, atau nama barang..."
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
                  <option value="diterima">Diterima</option>
                  <option value="ditolak">Ditolak</option>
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
                    <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal Masuk</label>
                    <input
                      type="date"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Kategori Barang</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                      <option value="">Semua Kategori</option>
                      <option value="Elektronik">Elektronik</option>
                      <option value="Pakaian">Pakaian</option>
                      <option value="Makanan">Makanan</option>
                      <option value="Kosmetik">Kosmetik</option>
                      <option value="Dokumen">Dokumen</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Supplier</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                      <option value="">Semua Supplier</option>
                      <option value="PT Supplier Elektronik">PT Supplier Elektronik</option>
                      <option value="CV Fashion Indonesia">CV Fashion Indonesia</option>
                      <option value="UD Snack Makmur">UD Snack Makmur</option>
                    </select>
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
                    Nomor Masuk
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Tanggal
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Supplier
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Barang
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Jumlah
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Total Harga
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
                      <div className="text-sm font-medium text-gray-900">{item.nomorMasuk}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{item.tanggalMasuk}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-900">{item.supplier}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{item.namaBarang}</div>
                        <div className="text-sm text-gray-500">{item.kodeBarang}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{item.jumlah} {item.satuan}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{item.totalHarga}</div>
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
          title="Tambah Barang Masuk"
          size="lg"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nomor Masuk
                </label>
                <input
                  type="text"
                  value={formData.nomorMasuk || ''}
                  onChange={(e) => setFormData({...formData, nomorMasuk: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="BM-2024-XXX"
                  disabled
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tanggal Masuk <span className="text-danger-500">*</span>
                </label>
                <input
                  type="date"
                  value={formData.tanggalMasuk || ''}
                  onChange={(e) => setFormData({...formData, tanggalMasuk: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Supplier <span className="text-danger-500">*</span>
                </label>
                <select
                  value={formData.supplier || ''}
                  onChange={(e) => setFormData({...formData, supplier: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="">Pilih supplier</option>
                  <option value="PT Supplier Elektronik">PT Supplier Elektronik</option>
                  <option value="CV Fashion Indonesia">CV Fashion Indonesia</option>
                  <option value="UD Snack Makmur">UD Snack Makmur</option>
                  <option value="PT Kosmetik Sejahtera">PT Kosmetik Sejahtera</option>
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
                  Harga Satuan <span className="text-danger-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.hargaSatuan || ''}
                  onChange={(e) => setFormData({...formData, hargaSatuan: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Rp 0"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Catatan
                </label>
                <textarea
                  rows={3}
                  value={formData.catatan || ''}
                  onChange={(e) => setFormData({...formData, catatan: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Catatan tambahan..."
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
          title="Edit Barang Masuk"
          size="lg"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nomor Masuk
                </label>
                <input
                  type="text"
                  value={formData.nomorMasuk || ''}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
                  disabled
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tanggal Masuk <span className="text-danger-500">*</span>
                </label>
                <input
                  type="date"
                  value={formData.tanggalMasuk || ''}
                  onChange={(e) => setFormData({...formData, tanggalMasuk: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Supplier <span className="text-danger-500">*</span>
                </label>
                <select
                  value={formData.supplier || ''}
                  onChange={(e) => setFormData({...formData, supplier: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="">Pilih supplier</option>
                  <option value="PT Supplier Elektronik">PT Supplier Elektronik</option>
                  <option value="CV Fashion Indonesia">CV Fashion Indonesia</option>
                  <option value="UD Snack Makmur">UD Snack Makmur</option>
                  <option value="PT Kosmetik Sejahtera">PT Kosmetik Sejahtera</option>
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
                  <option value="diterima">Diterima</option>
                  <option value="ditolak">Ditolak</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Catatan
                </label>
                <textarea
                  rows={3}
                  value={formData.catatan || ''}
                  onChange={(e) => setFormData({...formData, catatan: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Catatan tambahan..."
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
