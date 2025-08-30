'use client';

import React, { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Button from '../../components/ui/Button';
import { Plus, Calendar, Truck, Users, Package, Clock, Edit, Trash2 } from 'lucide-react';

// Data dummy untuk event kalender
const dummyEvents = [
  {
    id: 1,
    title: 'Pengiriman PKT001 - Jakarta ke Bandung',
    start: '2024-01-15T08:00:00',
    end: '2024-01-15T16:00:00',
    type: 'pengiriman',
    status: 'dalam_perjalanan',
    driver: 'Ahmad Supriadi',
    pelanggan: 'PT Maju Bersama',
    rute: 'Jakarta → Bandung'
  },
  {
    id: 2,
    title: 'Meeting dengan Supplier',
    start: '2024-01-16T10:00:00',
    end: '2024-01-16T12:00:00',
    type: 'meeting',
    status: 'terjadwal',
    lokasi: 'Kantor Pusat',
    peserta: 'Tim Procurement'
  },
  {
    id: 3,
    title: 'Maintenance Kendaraan',
    start: '2024-01-17T09:00:00',
    end: '2024-01-17T15:00:00',
    type: 'maintenance',
    status: 'terjadwal',
    kendaraan: 'Truck B 1234 ABC',
    lokasi: 'Bengkel Mitra'
  }
];

const KalenderPage: React.FC = () => {
  const [events, setEvents] = useState(dummyEvents);
  const [selectedEvent, setSelectedEvent] = useState<any>(null);
  const [showModal, setShowModal] = useState(false);
  const [filters, setFilters] = useState({
    pengiriman: true,
    meeting: true,
    maintenance: true,
    training: true
  });

  const getEventColor = (type: string) => {
    switch (type) {
      case 'pengiriman':
        return 'bg-blue-500';
      case 'meeting':
        return 'bg-purple-500';
      case 'maintenance':
        return 'bg-orange-500';
      case 'training':
        return 'bg-green-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'pengiriman':
        return Truck;
      case 'meeting':
        return Users;
      case 'maintenance':
        return Package;
      case 'training':
        return Clock;
      default:
        return Calendar;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'selesai':
        return 'bg-success-100 text-success-800';
      case 'dalam_perjalanan':
        return 'bg-info-100 text-info-800';
      case 'terjadwal':
        return 'bg-warning-100 text-warning-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleAddEvent = () => {
    setSelectedEvent(null);
    setShowModal(true);
  };

  const handleEditEvent = (event: any) => {
    setSelectedEvent(event);
    setShowModal(true);
  };

  const handleDeleteEvent = (eventId: number) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus event ini?')) {
      setEvents(events.filter(event => event.id !== eventId));
    }
  };

  const filteredEvents = events.filter(event => filters[event.type as keyof typeof filters]);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Kalender</h1>
            <p className="mt-1 text-sm text-gray-600">
              Kelola jadwal pengiriman, meeting, dan aktivitas operasional
            </p>
          </div>
          <div className="mt-4 sm:mt-0 flex space-x-3">
            <Button
              variant="primary"
              icon={Plus}
              size="md"
              onClick={handleAddEvent}
            >
              Tambah Event
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              {/* Mini Calendar */}
              <div className="mb-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Kalender Mini</h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-center">
                    <div className="text-sm text-gray-600 mb-2">Januari 2024</div>
                    <div className="grid grid-cols-7 gap-1 text-xs">
                      {['M', 'S', 'S', 'R', 'K', 'J', 'S'].map((day, index) => (
                        <div key={index} className="p-2 text-gray-500 font-medium">{day}</div>
                      ))}
                      {Array.from({ length: 31 }, (_, i) => (
                        <div key={i + 1} className={`p-2 rounded cursor-pointer hover:bg-gray-200 ${
                          i + 1 === 15 ? 'bg-primary-500 text-white' : 'text-gray-700'
                        }`}>
                          {i + 1}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Filter */}
              <div className="mb-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Filter Event</h3>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="filter-pengiriman"
                      checked={filters.pengiriman}
                      onChange={(e) => setFilters({...filters, pengiriman: e.target.checked})}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <label htmlFor="filter-pengiriman" className="ml-2 text-sm text-gray-700">
                      Pengiriman
                    </label>
                  </div>
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="filter-meeting"
                      checked={filters.meeting}
                      onChange={(e) => setFilters({...filters, meeting: e.target.checked})}
                      className="w-4 h-4 text-purple-600 bg-gray-100 border-gray-300 rounded focus:ring-purple-500"
                    />
                    <label htmlFor="filter-meeting" className="ml-2 text-sm text-gray-700">
                      Meeting
                    </label>
                  </div>
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="filter-maintenance"
                      checked={filters.maintenance}
                      onChange={(e) => setFilters({...filters, maintenance: e.target.checked})}
                      className="w-4 h-4 text-orange-600 bg-gray-100 border-gray-300 rounded focus:ring-orange-500"
                    />
                    <label htmlFor="filter-maintenance" className="ml-2 text-sm text-gray-700">
                      Maintenance
                    </label>
                  </div>
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="filter-training"
                      checked={filters.training}
                      onChange={(e) => setFilters({...filters, training: e.target.checked})}
                      className="w-4 h-4 text-green-600 bg-gray-100 border-gray-300 rounded focus:ring-green-500"
                    />
                    <label htmlFor="filter-training" className="ml-2 text-sm text-gray-700">
                      Training
                    </label>
                  </div>
                </div>
              </div>

              {/* Upcoming Events */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Event Mendatang</h3>
                <div className="space-y-3">
                  {filteredEvents.slice(0, 5).map((event) => {
                    const EventIcon = getEventIcon(event.type);
                    return (
                      <div key={event.id} className="p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-start space-x-3">
                          <div className={`p-2 rounded-lg ${getEventColor(event.type)}`}>
                            <EventIcon size={16} className="text-white" />
                          </div>
                          <div className="flex-1">
                            <div className="text-sm font-medium text-gray-900">{event.title}</div>
                            <div className="text-xs text-gray-500">
                              {new Date(event.start).toLocaleDateString('id-ID')}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Main Calendar */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              {/* Calendar Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <h2 className="text-xl font-bold text-gray-900">Januari 2024</h2>
                  <div className="flex space-x-2">
                    <Button variant="secondary" size="sm">Hari Ini</Button>
                    <Button variant="secondary" size="sm">Minggu Ini</Button>
                    <Button variant="secondary" size="sm">Bulan Ini</Button>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="secondary" size="sm" icon={Calendar}>Bulan</Button>
                  <Button variant="secondary" size="sm" icon={Calendar}>Minggu</Button>
                  <Button variant="secondary" size="sm" icon={Calendar}>Hari</Button>
                </div>
              </div>

              {/* Calendar Grid */}
              <div className="border border-gray-200 rounded-lg overflow-hidden">
                {/* Calendar Header */}
                <div className="grid grid-cols-7 bg-gray-50 border-b border-gray-200">
                  {['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'].map((day) => (
                    <div key={day} className="p-3 text-center text-sm font-medium text-gray-700">
                      {day}
                    </div>
                  ))}
                </div>

                {/* Calendar Body */}
                <div className="grid grid-cols-7">
                  {Array.from({ length: 35 }, (_, i) => {
                    const dayNumber = i - 0 + 1;
                    const dayEvents = filteredEvents.filter(event => {
                      const eventDate = new Date(event.start);
                      return eventDate.getDate() === dayNumber && eventDate.getMonth() === 0;
                    });

                    return (
                      <div key={i} className={`min-h-[120px] p-2 border-r border-b border-gray-200 ${
                        dayNumber === 15 ? 'bg-primary-50' : ''
                      }`}>
                        <div className={`text-sm font-medium mb-1 ${
                          dayNumber === 15 ? 'text-primary-600' : 'text-gray-900'
                        }`}>
                          {dayNumber > 0 && dayNumber <= 31 ? dayNumber : ''}
                        </div>
                        <div className="space-y-1">
                          {dayEvents.slice(0, 2).map((event) => {
                            const EventIcon = getEventIcon(event.type);
                            return (
                              <div
                                key={event.id}
                                className={`p-1 rounded text-xs cursor-pointer ${getEventColor(event.type)} text-white`}
                                onClick={() => handleEditEvent(event)}
                              >
                                <div className="flex items-center space-x-1">
                                  <EventIcon size={10} />
                                  <span className="truncate">{event.title.split(' - ')[0]}</span>
                                </div>
                              </div>
                            );
                          })}
                          {dayEvents.length > 2 && (
                            <div className="text-xs text-gray-500 text-center">
                              +{dayEvents.length - 2} lagi
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Event List */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Daftar Event</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Event
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Tanggal & Waktu
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Tipe
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Detail
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredEvents.map((event) => {
                  const EventIcon = getEventIcon(event.type);
                  return (
                    <tr key={event.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className={`p-2 rounded-lg ${getEventColor(event.type)} mr-3`}>
                            <EventIcon size={16} className="text-white" />
                          </div>
                          <div>
                            <div className="text-sm font-medium text-gray-900">{event.title}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {new Date(event.start).toLocaleDateString('id-ID')}
                        </div>
                        <div className="text-sm text-gray-500">
                          {new Date(event.start).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })} - 
                          {new Date(event.end).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getEventColor(event.type)} text-white`}>
                          {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(event.status)}`}>
                          {event.status.replace('_', ' ').charAt(0).toUpperCase() + event.status.slice(1).replace('_', ' ')}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {event.driver && <div>Driver: {event.driver}</div>}
                        {event.pelanggan && <div>Pelanggan: {event.pelanggan}</div>}
                        {event.rute && <div>Rute: {event.rute}</div>}
                        {event.lokasi && <div>Lokasi: {event.lokasi}</div>}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex items-center justify-end space-x-2">
                          <Button
                            variant="secondary"
                            size="sm"
                            icon={Edit}
                            onClick={() => handleEditEvent(event)}
                          />
                          <Button
                            variant="danger"
                            size="sm"
                            icon={Trash2}
                            onClick={() => handleDeleteEvent(event.id)}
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

        {/* Event Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-medium text-gray-900">
                  {selectedEvent ? 'Edit Event' : 'Tambah Event Baru'}
                </h3>
              </div>
              
              <div className="px-6 py-4">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Judul Event
                    </label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      placeholder="Masukkan judul event"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Tanggal Mulai
                      </label>
                      <input
                        type="date"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Waktu Mulai
                      </label>
                      <input
                        type="time"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Tipe Event
                    </label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
                      <option value="pengiriman">Pengiriman</option>
                      <option value="meeting">Meeting</option>
                      <option value="maintenance">Maintenance</option>
                      <option value="training">Training</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Catatan
                    </label>
                    <textarea
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      placeholder="Masukkan catatan event"
                    />
                  </div>
                </div>
              </div>
              
              <div className="px-6 py-4 border-t border-gray-200 flex justify-end space-x-3">
                <Button
                  variant="secondary"
                  onClick={() => setShowModal(false)}
                >
                  Batal
                </Button>
                <Button
                  variant="primary"
                  onClick={() => setShowModal(false)}
                >
                  {selectedEvent ? 'Update' : 'Simpan'}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default KalenderPage;
