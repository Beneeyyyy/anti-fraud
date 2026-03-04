const DashboardPage = {
    // Dashboard Page Component
    render: () => {
        return `
            <div class="w-full space-y-6 text-left">
                <!-- Header -->
                <div class="mb-6">
                    <h2 class="text-2xl font-bold text-gray-800">Dashboard Overview</h2>
                    <p class="text-sm text-gray-500">Real-time insights on sales & revenue</p>
                </div>

                <!-- Stats Cards -->
                <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div class="bg-white border border-gray-200 p-5 rounded-lg">
                        <div class="flex justify-between items-start mb-3">
                            <p class="text-xs text-gray-500">Total Penjualan</p>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2">
                                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                                <polyline points="17 6 23 6 23 12"></polyline>
                            </svg>
                        </div>
                        <h3 class="text-2xl font-bold text-gray-800 mb-1">Rp 22.998.484</h3>
                        <p class="text-xs text-green-600">+4.3% vs last period</p>
                    </div>
                    <div class="bg-white border border-gray-200 p-5 rounded-lg">
                        <div class="flex justify-between items-start mb-3">
                            <p class="text-xs text-gray-500">Laba Bersih</p>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2">
                                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                                <polyline points="17 6 23 6 23 12"></polyline>
                            </svg>
                        </div>
                        <h3 class="text-2xl font-bold text-gray-800 mb-1">Rp 10.090.711.4</h3>
                        <p class="text-xs text-gray-500">Net profit margin</p>
                    </div>
                    <div class="bg-white border border-gray-200 p-5 rounded-lg">
                        <div class="flex justify-between items-start mb-3">
                            <p class="text-xs text-gray-500">Juml. Transaksi</p>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2">
                                <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
                                <line x1="1" y1="10" x2="23" y2="10"/>
                            </svg>
                        </div>
                        <h3 class="text-2xl font-bold text-gray-800 mb-1">236</h3>
                        <p class="text-xs text-gray-500">Avg. 47.6/hari</p>
                    </div>
                    <div class="bg-white border border-gray-200 p-5 rounded-lg">
                        <div class="flex justify-between items-start mb-3">
                            <p class="text-xs text-gray-500">Fraud Alerts</p>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2">
                                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                                <line x1="12" y1="9" x2="12" y2="13"/>
                                <line x1="12" y1="17" x2="12.01" y2="17"/>
                            </svg>
                        </div>
                        <h3 class="text-2xl font-bold text-gray-800 mb-1">12</h3>
                        <p class="text-xs text-red-600">+2 critical high</p>
                    </div>
                </div>

                <!-- Charts Section -->
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <!-- Bar Chart -->
                    <div class="bg-white border border-gray-200 p-6 rounded-lg">
                        <h3 class="text-base font-semibold text-gray-800 mb-4">Performa per Cabang</h3>
                        <div style="height: 240px;">
                            <canvas id="branchChart"></canvas>
                        </div>
                    </div>
                    
                    <!-- Pie Chart -->
                    <div class="bg-white border border-gray-200 p-6 rounded-lg">
                        <h3 class="text-base font-semibold text-gray-800 mb-4">Metode Pembayaran</h3>
                        <div style="height: 240px;">
                            <canvas id="paymentChart"></canvas>
                        </div>
                    </div>
                </div>

                <!-- Branch Status Table -->
                <div class="bg-white border border-gray-200 rounded-lg overflow-hidden">
                    <div class="p-5 border-b border-gray-200">
                        <h3 class="text-base font-semibold text-gray-800">Status Cabang</h3>
                    </div>
                    <div class="p-4 space-y-3">
                        <!-- Jakarta -->
                        <div class="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                            <div class="flex items-center gap-3 min-w-0" style="flex: 0 0 280px;">
                                <div class="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6366f1" stroke-width="2">
                                        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                                        <polyline points="9 22 9 12 15 12 15 22"/>
                                    </svg>
                                </div>
                                <div class="min-w-0">
                                    <p class="font-semibold text-gray-800 text-sm truncate">Cabang Jakarta Pusat</p>
                                    <p class="text-xs text-gray-500">Jakarta</p>
                                </div>
                            </div>
                            <div class="flex items-center gap-4 ml-auto">
                                <div class="text-right" style="min-width: 110px;">
                                    <p class="text-xs text-gray-500 mb-0.5">Penjualan</p>
                                    <p class="font-semibold text-gray-800 text-sm">Rp 4.376.200</p>
                                </div>
                                <div class="text-right" style="min-width: 70px;">
                                    <p class="text-xs text-gray-500 mb-0.5">Transaksi</p>
                                    <p class="font-semibold text-gray-800 text-sm">63</p>
                                </div>
                                <span class="px-3 py-1 text-xs font-semibold bg-red-500 text-white rounded whitespace-nowrap">AKTIF</span>
                                <button class="px-3 py-1.5 text-xs font-medium bg-orange-100 text-orange-700 rounded hover:bg-orange-200 whitespace-nowrap">Lihat Detail</button>
                            </div>
                        </div>

                        <!-- Bandung -->
                        <div class="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                            <div class="flex items-center gap-3 min-w-0" style="flex: 0 0 280px;">
                                <div class="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2">
                                        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                                        <polyline points="9 22 9 12 15 12 15 22"/>
                                    </svg>
                                </div>
                                <div class="min-w-0">
                                    <p class="font-semibold text-gray-800 text-sm truncate">Cabang Bandung</p>
                                    <p class="text-xs text-gray-500">Bandung</p>
                                </div>
                            </div>
                            <div class="flex items-center gap-4 ml-auto">
                                <div class="text-right" style="min-width: 110px;">
                                    <p class="text-xs text-gray-500 mb-0.5">Penjualan</p>
                                    <p class="font-semibold text-gray-800 text-sm">Rp 4.826.508</p>
                                </div>
                                <div class="text-right" style="min-width: 70px;">
                                    <p class="text-xs text-gray-500 mb-0.5">Transaksi</p>
                                    <p class="font-semibold text-gray-800 text-sm">62</p>
                                </div>
                                <span class="px-3 py-1 text-xs font-semibold bg-red-500 text-white rounded whitespace-nowrap">AKTIF</span>
                                <button class="px-3 py-1.5 text-xs font-medium bg-orange-100 text-orange-700 rounded hover:bg-orange-200 whitespace-nowrap">Lihat Detail</button>
                            </div>
                        </div>

                        <!-- Surabaya -->
                        <div class="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                            <div class="flex items-center gap-3 min-w-0" style="flex: 0 0 280px;">
                                <div class="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#a855f7" stroke-width="2">
                                        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                                        <polyline points="9 22 9 12 15 12 15 22"/>
                                    </svg>
                                </div>
                                <div class="min-w-0">
                                    <p class="font-semibold text-gray-800 text-sm truncate">Cabang Surabaya</p>
                                    <p class="text-xs text-gray-500">Surabaya</p>
                                </div>
                            </div>
                            <div class="flex items-center gap-4 ml-auto">
                                <div class="text-right" style="min-width: 110px;">
                                    <p class="text-xs text-gray-500 mb-0.5">Penjualan</p>
                                    <p class="font-semibold text-gray-800 text-sm">Rp 3.968.680</p>
                                </div>
                                <div class="text-right" style="min-width: 70px;">
                                    <p class="text-xs text-gray-500 mb-0.5">Transaksi</p>
                                    <p class="font-semibold text-gray-800 text-sm">47</p>
                                </div>
                                <span class="px-3 py-1 text-xs font-semibold bg-red-500 text-white rounded whitespace-nowrap">AKTIF</span>
                                <button class="px-3 py-1.5 text-xs font-medium bg-orange-100 text-orange-700 rounded hover:bg-orange-200 whitespace-nowrap">Perlu Review</button>
                            </div>
                        </div>

                        <!-- Medan -->
                        <div class="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                            <div class="flex items-center gap-3 min-w-0" style="flex: 0 0 280px;">
                                <div class="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2">
                                        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                                        <polyline points="9 22 9 12 15 12 15 22"/>
                                    </svg>
                                </div>
                                <div class="min-w-0">
                                    <p class="font-semibold text-gray-800 text-sm truncate">Cabang Medan</p>
                                    <p class="text-xs text-gray-500">Medan</p>
                                </div>
                            </div>
                            <div class="flex items-center gap-4 ml-auto">
                                <div class="text-right" style="min-width: 110px;">
                                    <p class="text-xs text-gray-500 mb-0.5">Penjualan</p>
                                    <p class="font-semibold text-gray-800 text-sm">Rp 4.046.740</p>
                                </div>
                                <div class="text-right" style="min-width: 70px;">
                                    <p class="text-xs text-gray-500 mb-0.5">Transaksi</p>
                                    <p class="font-semibold text-gray-800 text-sm">41</p>
                                </div>
                                <span class="px-3 py-1 text-xs font-semibold bg-red-500 text-white rounded whitespace-nowrap">AKTIF</span>
                                <button class="px-3 py-1.5 text-xs font-medium bg-orange-100 text-orange-700 rounded hover:bg-orange-200 whitespace-nowrap">Lihat Detail</button>
                            </div>
                        </div>

                        <!-- Bali -->
                        <div class="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                            <div class="flex items-center gap-3 min-w-0" style="flex: 0 0 280px;">
                                <div class="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f97316" stroke-width="2">
                                        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                                        <polyline points="9 22 9 12 15 12 15 22"/>
                                    </svg>
                                </div>
                                <div class="min-w-0">
                                    <p class="font-semibold text-gray-800 text-sm truncate">Cabang Bali</p>
                                    <p class="text-xs text-gray-500">Denpasar</p>
                                </div>
                            </div>
                            <div class="flex items-center gap-4 ml-auto">
                                <div class="text-right" style="min-width: 110px;">
                                    <p class="text-xs text-gray-500 mb-0.5">Penjualan</p>
                                    <p class="font-semibold text-gray-800 text-sm">Rp 4.010.617</p>
                                </div>
                                <div class="text-right" style="min-width: 70px;">
                                    <p class="text-xs text-gray-500 mb-0.5">Transaksi</p>
                                    <p class="font-semibold text-gray-800 text-sm">46</p>
                                </div>
                                <span class="px-3 py-1 text-xs font-semibold bg-red-500 text-white rounded whitespace-nowrap">AKTIF</span>
                                <button class="px-3 py-1.5 text-xs font-medium bg-orange-100 text-orange-700 rounded hover:bg-orange-200 whitespace-nowrap">Lihat Detail</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
};
