'use client';

import React, { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { Plus, Search, Edit, Trash2, Eye, MapPin, Package, Building, Truck } from 'lucide-react';

// Data dummy lokasi
const dummyLocations = [
  {
    id: 1,
    nama: 'Gudang Utama Jakarta',
    tipe: 'Gudang',
    alamat: 'Jl. Raya Bekasi Km. 25, Cakung, Jakarta Timur',
    kota: 'Jakarta',
    provinsi: 'DKI Jakarta',
    kodePos: '13910',
    telepon: '021-5550123',
    email: 'gudang.jakarta@ritra.com',
    kapasitas: '5000 m²',
    status: 'Aktif',
    koordinat: '-6.2088, 106.8456',
    pic: 'Ahmad Supriadi',
    teleponPic: '0812-3456-7890',
    catatan: 'Gudang utama untuk distribusi wilayah Jabodetabek'
  },
  {
    id: 2,
    nama: 'Kantor Pusat Bandung',
    tipe: 'Kantor',
    alamat: 'Jl. Asia Afrika No. 123, Bandung',
    kota: 'Bandung',
    provinsi: 'Jawa Barat',
    kodePos: '40111',
    telepon: '022-7778899',
    email: 'bandung@ritra.com',
    kapasitas: '800 m²',
    status: 'Aktif',
    koordinat: '-6.9175, 107.6191',
    pic: 'Siti Nurhaliza',
    teleponPic: '0813-4567-8901',
    catatan: 'Kantor regional Jawa Barat'
  },
  {
    id: 3,
    nama: 'Gudang Surabaya',
    tipe: 'Gudang',
    alamat: 'Jl. Ahmad Yani No. 456, Surabaya',
    kota: 'Surabaya',
    provinsi: 'Jawa Timur',
    kodePos: '60231',
    telepon: '031-4445566',
    email: 'surabaya@ritra.com',
    kapasitas: '3500 m²',
    status: 'Aktif',
    koordinat: '-7.2575, 112.7521',
    pic: 'Budi Santoso',
    teleponPic: '0814-5678-9012',
    catatan: 'Gudang untuk distribusi Jawa Timur'
  },
  {
    id: 4,
    nama: 'Pusat Transit Semarang',
    tipe: 'Transit',
    alamat: 'Jl. Pemuda No. 789, Semarang',
    kota: 'Semarang',
    provinsi: 'Jawa Tengah',
    kodePos: '50132',
    telepon: '024-6667788',
    email: 'semarang@ritra.com',
    kapasitas: '2000 m²',
    status: 'Aktif',
    koordinat: '-6.9932, 110.4203',
    pic: 'Dewi Sartika',
    teleponPic: '0815-6789-0123',
    catatan: 'Pusat transit untuk Jawa Tengah'
  },
  {
    id: 5,
    nama: 'Kantor Cabang Solo',
    tipe: 'Kantor',
    alamat: 'Jl. Slamet Riyadi No. 321, Solo',
    kota: 'Solo',
    provinsi: 'Jawa Tengah',
    kodePos: '57113',
    telepon: '0271-8889990',
    email: 'solo@ritra.com',
    kapasitas: '500 m²',
    status: 'Nonaktif',
    koordinat: '-7.5667, 110.8167',
    pic: 'Rudi Hartono',
    teleponPic: '0816-7890-1234',
    catatan: 'Kantor cabang Solo (temporarily closed)'
  },
  {
    id: 6,
    nama: 'Gudang Makassar',
    tipe: 'Gudang',
    alamat: 'Jl. Pengayoman No. 654, Makassar',
    kota: 'Makassar',
    provinsi: 'Sulawesi Selatan',
    kodePos: '90111',
    telepon: '0411-7778899',
    email: 'makassar@ritra.com',
    kapasitas: '2800 m²',
    status: 'Aktif',
    koordinat: '-5.1477, 119.4327',
    pic: 'Andi Rahman',
    teleponPic: '0817-8901-2345',
    catatan: 'Gudang untuk distribusi Sulawesi'
  }
];

interface Location {
  id: number;
  nama: string;
  tipe: string;
  alamat: string;
  kota: string;
  provinsi: string;
  kodePos: string;
  telepon: string;
  email: string;
  kapasitas: string;
  status: string;
  koordinat: string;
  pic: string;
  teleponPic: string;
  catatan: string;
}

const LokasiPage: React.FC = () => {
  const [locations, setLocations] = useState<Location[]>(dummyLocations);
  const [searchTerm, setSearchTerm] = useState('');
  const [tipeFilter, setTipeFilter] = useState('Semua');
  const [statusFilter, setStatusFilter] = useState('Semua');
  const [showModal, setShowModal] = useState(false);
  const [editingLocation, setEditingLocation] = useState<Location | null>(null);
  const [formData, setFormData] = useState({
    nama: '',
    tipe: 'Gudang',
    alamat: '',
    kota: '',
    provinsi: '',
    kodePos: '',
    telepon: '',
    email: '',
    kapasitas: '',
    status: 'Aktif',
    koordinat: '',
    pic: '',
    teleponPic: '',
    catatan: ''
  });

  // Filter locations berdasarkan search, tipe, dan status
  const filteredLocations = locations.filter(location => {
    const matchesSearch = location.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         location.kota.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         location.alamat.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTipe = tipeFilter === 'Semua' || location.tipe === tipeFilter;
    const matchesStatus = statusFilter === 'Semua' || location.status === statusFilter;
    return matchesSearch && matchesTipe && matchesStatus;
  });

  const getTipeIcon = (tipe: string) => {
    switch (tipe) {
      case 'Gudang':
        return Package;
      case 'Kantor':
        return Building;
      case 'Transit':
        return Truck;
      default:
        return MapPin;
    }
  };

  const getTipeColor = (tipe: string) => {
    switch (tipe) {
      case 'Gudang':
        return 'bg-blue-100 text-blue-800';
      case 'Kantor':
        return 'bg-green-100 text-green-800';
      case 'Transit':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleAddLocation = () => {
    setEditingLocation(null);
    setFormData({
      nama: '',
      tipe: 'Gudang',
      alamat: '',
      kota: '',
      provinsi: '',
      kodePos: '',
      telepon: '',
      email: '',
      kapasitas: '',
      status: 'Aktif',
      koordinat: '',
      pic: '',
      teleponPic: '',
      catatan: ''
    });
    setShowModal(true);
  };

  const handleEditLocation = (location: Location) => {
    setEditingLocation(location);
    setFormData({
      nama: location.nama,
      tipe: location.tipe,
      alamat: location.alamat,
      kota: location.kota,
      provinsi: location.provinsi,
      kodePos: location.kodePos,
      telepon: location.telepon,
      email: location.email,
      kapasitas: location.kapasitas,
      status: location.status,
      koordinat: location.koordinat,
      pic: location.pic,
      teleponPic: location.teleponPic,
      catatan: location.catatan
    });
    setShowModal(true);
  };

  const handleDeleteLocation = (id: number) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus lokasi ini?')) {
      setLocations(locations.filter(location => location.id !== id));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingLocation) {
      // Update existing location
      setLocations(locations.map(location => 
        location.id === editingLocation.id 
          ? { ...location, ...formData }
          : location
      ));
    } else {
      // Add new location
      const newLocation: Location = {
        id: Math.max(...locations.map(l => l.id)) + 1,
        ...formData
      };
      setLocations([...locations, newLocation]);
    }
    
    setShowModal(false);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Data Lokasi</h1>
            <p className="mt-1 text-sm text-gray-600">
              Kelola data lokasi gudang, kantor, dan pusat transit
            </p>
          </div>
          <div className="mt-4 sm:mt-0">
            <Button 
              onClick={handleAddLocation}
              icon={Plus}
              size="md"
            >
              Tambah Lokasi
            </Button>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <Input
                placeholder="Cari lokasi..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                icon={Search}
                size="md"
              />
            </div>
            <div>
              <select
                value={tipeFilter}
                onChange={(e) => setTipeFilter(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              >
                <option value="Semua">Semua Tipe</option>
                <option value="Gudang">Gudang</option>
                <option value="Kantor">Kantor</option>
                <option value="Transit">Transit</option>
              </select>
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
                Total: {filteredLocations.length} lokasi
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
                    Lokasi
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Tipe & Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Alamat
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Kontak
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    PIC
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Kapasitas
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredLocations.map((location) => {
                  const TipeIcon = getTipeIcon(location.tipe);
                  return (
                    <tr key={location.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10">
                            <div className="h-10 w-10 rounded-lg bg-gray-100 flex items-center justify-center">
                              <TipeIcon size={20} className="text-gray-600" />
                            </div>
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">
                              {location.nama}
                            </div>
                            <div className="text-sm text-gray-500">
                              ID: {location.id.toString().padStart(4, '0')}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="space-y-1">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getTipeColor(location.tipe)}`}>
                            {location.tipe}
                          </span>
                          <div>
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                              location.status === 'Aktif' 
                                ? 'bg-success-100 text-success-800' 
                                : 'bg-gray-100 text-gray-800'
                            }`}>
                              {location.status}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <div className="text-sm text-gray-900">{location.kota}, {location.provinsi}</div>
                          <div className="text-sm text-gray-500">{location.alamat}</div>
                          <div className="text-sm text-gray-500">{location.kodePos}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm text-gray-900">{location.telepon}</div>
                          <div className="text-sm text-gray-500">{location.email}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm text-gray-900">{location.pic}</div>
                          <div className="text-sm text-gray-500">{location.teleponPic}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {location.kapasitas}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex items-center justify-end space-x-2">
                          <Button
                            variant="secondary"
                            size="sm"
                            icon={Eye}
                            onClick={() => alert(`Detail lokasi: ${location.nama}\nKoordinat: ${location.koordinat}\nCatatan: ${location.catatan}`)}
                          />
                          <Button
                            variant="secondary"
                            size="sm"
                            icon={Edit}
                            onClick={() => handleEditLocation(location)}
                          />
                          <Button
                            variant="danger"
                            size="sm"
                            icon={Trash2}
                            onClick={() => handleDeleteLocation(location.id)}
                          />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-medium text-gray-900">
                  {editingLocation ? 'Edit Lokasi' : 'Tambah Lokasi Baru'}
                </h3>
              </div>
              
              <form onSubmit={handleSubmit} className="px-6 py-4 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Nama Lokasi"
                    value={formData.nama}
                    onChange={(e) => setFormData({...formData, nama: e.target.value})}
                    required
                    size="md"
                  />
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Tipe Lokasi
                    </label>
                    <select
                      value={formData.tipe}
                      onChange={(e) => setFormData({...formData, tipe: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    >
                      <option value="Gudang">Gudang</option>
                      <option value="Kantor">Kantor</option>
                      <option value="Transit">Transit</option>
                    </select>
                  </div>
                </div>

                <Input
                  label="Alamat Lengkap"
                  value={formData.alamat}
                  onChange={(e) => setFormData({...formData, alamat: e.target.value})}
                  required
                  size="md"
                />
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Input
                    label="Kota"
                    value={formData.kota}
                    onChange={(e) => setFormData({...formData, kota: e.target.value})}
                    required
                    size="md"
                  />
                  
                  <Input
                    label="Provinsi"
                    value={formData.provinsi}
                    onChange={(e) => setFormData({...formData, provinsi: e.target.value})}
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

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Telepon"
                    type="tel"
                    value={formData.telepon}
                    onChange={(e) => setFormData({...formData, telepon: e.target.value})}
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
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Kapasitas"
                    value={formData.kapasitas}
                    onChange={(e) => setFormData({...formData, kapasitas: e.target.value})}
                    placeholder="Contoh: 5000 m²"
                    required
                    size="md"
                  />
                  
                  <Input
                    label="Koordinat"
                    value={formData.koordinat}
                    onChange={(e) => setFormData({...formData, koordinat: e.target.value})}
                    placeholder="Contoh: -6.2088, 106.8456"
                    size="md"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="PIC (Person In Charge)"
                    value={formData.pic}
                    onChange={(e) => setFormData({...formData, pic: e.target.value})}
                    required
                    size="md"
                  />
                  
                  <Input
                    label="Telepon PIC"
                    type="tel"
                    value={formData.teleponPic}
                    onChange={(e) => setFormData({...formData, teleponPic: e.target.value})}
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

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Catatan
                  </label>
                  <textarea
                    value={formData.catatan}
                    onChange={(e) => setFormData({...formData, catatan: e.target.value})}
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    placeholder="Catatan tambahan tentang lokasi ini..."
                  />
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
                  {editingLocation ? 'Update' : 'Simpan'}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default LokasiPage;
