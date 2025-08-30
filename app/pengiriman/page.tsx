'use client';

import React from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Truck, Plus, Search, Filter } from 'lucide-react';

const pengirimanData = [
  {
    id: 'PKT001',
    pelanggan: 'PT Maju Jaya',
    tujuan: 'Jakarta',
    status: 'Dalam Perjalanan',
    tanggal: '2024-01-15',
    berat: '25 kg',
    ongkir: 'Rp 150.000'
  },
  {
    id: 'PKT002',
    pelanggan: 'CV Sukses Mandiri',
    tujuan: 'Surabaya',
    status: 'Selesai',
    tanggal: '2024-01-14',
    berat: '15 kg',
    ongkir: 'Rp 200.000'
  },
  {
    id: 'PKT003',
    pelanggan: 'UD Makmur',
    tujuan: 'Bandung',
    status: 'Menunggu Pickup',
    tanggal: '2024-01-16',
    berat: '30 kg',
    ongkir: 'Rp 120.000'
  },
  {
    id: 'PKT004',
    pelanggan: 'PT Sejahtera',
    tujuan: 'Medan',
    status: 'Dalam Perjalanan',
    tanggal: '2024-01-13',
    berat: '45 kg',
    ongkir: 'Rp 350.000'
  }
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Selesai':
      return 'bg-success-100 text-success-800';
    case 'Dalam Perjalanan':
      return 'bg-info-100 text-info-800';
    case 'Menunggu Pickup':
      return 'bg-warning-100 text-warning-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

export default function PengirimanPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Pengiriman</h1>
            <p className="text-gray-600">Kelola semua data pengiriman</p>
          </div>
          <button className="btn-primary flex items-center gap-2">
            <Plus size={20} />
            Buat Pengiriman
          </button>
        </div>

        {/* Filters */}
        <div className="card p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Cari pengiriman..."
                  className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <button className="btn-secondary flex items-center gap-2">
                <Filter size={20} />
                Filter
              </button>
              <button className="btn-secondary">
                Export
              </button>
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
                    ID Pengiriman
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
                    Berat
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
                {pengirimanData.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{item.id}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{item.pelanggan}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{item.tujuan}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`badge ${getStatusColor(item.status)}`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{item.tanggal}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{item.berat}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{item.ongkir}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button className="text-primary-600 hover:text-primary-900 mr-3">
                        Edit
                      </button>
                      <button className="text-danger-600 hover:text-danger-900">
                        Hapus
                      </button>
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
            Menampilkan 1-4 dari 4 hasil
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
