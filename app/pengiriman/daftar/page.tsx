'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { 
  Truck, 
  Plus, 
  Search, 
  Filter,
  Edit,
  Trash2,
  Eye,
  MoreVertical,
  Download,
  Upload,
  Calendar,
  MapPin,
  Package,
  User,
  Clock
} from 'lucide-react';

interface Pengiriman {
  id: string;
  nomorResi: string;
  pelanggan: string;
  alamatTujuan: string;
  jenisBarang: string;
  berat: string;
  status: 'pending' | 'pickup' | 'transit' | 'delivered' | 'cancelled';
  tanggalKirim: string;
  estimasiSampai: string;
  ongkir: string;
  kurir: string;
}

const pengirimanData: Pengiriman[] = [
  {
    id: 'PKT001',
    nomorResi: 'RESI-2024-001',
    pelanggan: 'PT Maju Jaya',
    alamatTujuan: 'Jl. Sudirman No. 123, Jakarta Pusat',
    jenisBarang: 'Elektronik',
    berat: '25 kg',
    status: 'delivered',
    tanggalKirim: '2024-01-15',
    estimasiSampai: '2024-01-17',
    ongkir: 'Rp 150.000',
    kurir: 'JNE Express'
  },
  {
    id: 'PKT002',
    nomorResi: 'RESI-2024-002',
    pelanggan: 'CV Sukses Mandiri',
    alamatTujuan: 'Jl. Ahmad Yani No. 45, Surabaya',
    jenisBarang: 'Pakaian',
    berat: '15 kg',
    status: 'transit',
    tanggalKirim: '2024-01-16',
    estimasiSampai: '2024-01-19',
    ongkir: 'Rp 200.000',
    kurir: 'SiCepat'
  },
  {
    id: 'PKT003',
    nomorResi: 'RESI-2024-003',
    pelanggan: 'UD Makmur',
    alamatTujuan: 'Jl. Asia Afrika No. 67, Bandung',
    jenisBarang: 'Makanan',
    berat: '30 kg',
    status: 'pickup',
    tanggalKirim: '2024-01-17',
    estimasiSampai: '2024-01-18',
    ongkir: 'Rp 120.000',
    kurir: 'Tiki'
  },
  {
    id: 'PKT004',
    nomorResi: 'RESI-2024-004',
    pelanggan: 'PT Sejahtera',
    alamatTujuan: 'Jl. Gatot Subroto No. 89, Medan',
    jenisBarang: 'Dokumen',
    berat: '5 kg',
    status: 'pending',
    tanggalKirim: '2024-01-18',
    estimasiSampai: '2024-01-22',
    ongkir: 'Rp 350.000',
    kurir: 'JNE Express'
  },
  {
    id: 'PKT005',
    nomorResi: 'RESI-2024-005',
    pelanggan: 'CV Berkah Abadi',
    alamatTujuan: 'Jl. Merdeka No. 12, Semarang',
    jenisBarang: 'Kosmetik',
    berat: '8 kg',
    status: 'cancelled',
    tanggalKirim: '2024-01-19',
    estimasiSampai: '2024-01-21',
    ongkir: 'Rp 180.000',
    kurir: 'SiCepat'
  }
];

const getStatusColor = (status: Pengiriman['status']) => {
  switch (status) {
    case 'delivered':
      return 'bg-success-100 text-success-800';
    case 'transit':
      return 'bg-info-100 text-info-800';
    case 'pickup':
      return 'bg-warning-100 text-warning-800';
    case 'pending':
      return 'bg-gray-100 text-gray-800';
    case 'cancelled':
      return 'bg-danger-100 text-danger-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const getStatusText = (status: Pengiriman['status']) => {
  switch (status) {
    case 'delivered':
      return 'Terkirim';
    case 'transit':
      return 'Dalam Transit';
    case 'pickup':
      return 'Sedang Pickup';
    case 'pending':
      return 'Menunggu';
    case 'cancelled':
      return 'Dibatalkan';
    default:
      return 'Tidak Diketahui';
  }
};

export default function DaftarPengirimanPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [showFilters, setShowFilters] = useState(false);

  const filteredData = pengirimanData.filter(item => {
    const matchesSearch = 
      item.nomorResi.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.pelanggan.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.alamatTujuan.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Daftar Pengiriman</h1>
            <p className="text-gray-600">Kelola semua data pengiriman</p>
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
            <button className="btn-primary flex items-center gap-2">
              <Plus size={16} />
              Buat Pengiriman
            </button>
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
                    placeholder="Cari nomor resi, pelanggan, atau alamat..."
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
                  <option value="pickup">Sedang Pickup</option>
                  <option value="transit">Dalam Transit</option>
                  <option value="delivered">Terkirim</option>
                  <option value="cancelled">Dibatalkan</option>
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
                    <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal Kirim</label>
                    <input
                      type="date"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Kurir</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                      <option value="">Semua Kurir</option>
                      <option value="jne">JNE Express</option>
                      <option value="sicepat">SiCepat</option>
                      <option value="tiki">Tiki</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Jenis Barang</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                      <option value="">Semua Jenis</option>
                      <option value="elektronik">Elektronik</option>
                      <option value="pakaian">Pakaian</option>
                      <option value="makanan">Makanan</option>
                      <option value="dokumen">Dokumen</option>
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
                    Nomor Resi
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Pelanggan
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Tujuan
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Tanggal
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Ongkir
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
                      <div>
                        <div className="text-sm font-medium text-gray-900">{item.nomorResi}</div>
                        <div className="text-sm text-gray-500">{item.kurir}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{item.pelanggan}</div>
                        <div className="text-sm text-gray-500">{item.jenisBarang} • {item.berat}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900 max-w-xs truncate">{item.alamatTujuan}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`badge ${getStatusColor(item.status)}`}>
                        {getStatusText(item.status)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm text-gray-900">{item.tanggalKirim}</div>
                        <div className="text-sm text-gray-500">Estimasi: {item.estimasiSampai}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{item.ongkir}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center gap-2">
                        <button className="text-primary-600 hover:text-primary-900 p-1 rounded">
                          <Eye size={16} />
                        </button>
                        <button className="text-warning-600 hover:text-warning-900 p-1 rounded">
                          <Edit size={16} />
                        </button>
                        <button className="text-danger-600 hover:text-danger-900 p-1 rounded">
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
      </div>
    </DashboardLayout>
  );
}
