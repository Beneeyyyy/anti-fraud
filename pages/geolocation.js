// Fraud Detection Engine Page Component
const GeolocationPage = {
    render: () => {
        return `
            <div class="w-full space-y-6 text-left">
                <!-- Header -->
                <div class="mb-6">
                    <h2 class="text-2xl font-bold text-gray-800">Fraud Detection Engine</h2>
                    <p class="text-sm text-gray-500">AI-powered anomaly detection untuk transaksi mencurigakan</p>
                </div>

                <!-- Summary Cards -->
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div class="bg-white border border-gray-200 p-5 rounded-lg">
                        <div class="flex items-center gap-3 mb-3">
                            <div class="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2">
                                    <circle cx="12" cy="12" r="10"/>
                                    <line x1="15" y1="9" x2="9" y2="15"/>
                                    <line x1="9" y1="9" x2="15" y2="15"/>
                                </svg>
                            </div>
                            <div>
                                <p class="text-xs text-gray-500">High Severity</p>
                                <h3 class="text-2xl font-bold text-gray-800">3</h3>
                            </div>
                        </div>
                    </div>
                    <div class="bg-white border border-gray-200 p-5 rounded-lg">
                        <div class="flex items-center gap-3 mb-3">
                            <div class="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2">
                                    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                                    <line x1="12" y1="9" x2="12" y2="13"/>
                                    <line x1="12" y1="17" x2="12.01" y2="17"/>
                                </svg>
                            </div>
                            <div>
                                <p class="text-xs text-gray-500">Medium</p>
                                <h3 class="text-2xl font-bold text-gray-800">1</h3>
                            </div>
                        </div>
                    </div>
                    <div class="bg-white border border-gray-200 p-5 rounded-lg">
                        <div class="flex items-center gap-3 mb-3">
                            <div class="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2">
                                    <circle cx="12" cy="12" r="10"/>
                                    <line x1="12" y1="16" x2="12" y2="12"/>
                                    <line x1="12" y1="8" x2="12.01" y2="8"/>
                                </svg>
                            </div>
                            <div>
                                <p class="text-xs text-gray-500">Low/Info</p>
                                <h3 class="text-2xl font-bold text-gray-800">5</h3>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Fraud Score Chart -->
                <div class="bg-white border border-gray-200 p-6 rounded-lg">
                    <div class="flex items-center justify-between mb-4">
                        <h3 class="text-base font-semibold text-gray-800">Fraud Score</h3>
                        <span class="text-sm text-gray-500">Real-time monitoring</span>
                    </div>
                    <div class="relative">
                        <div class="h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div class="h-full bg-gradient-to-r from-green-500 via-orange-500 to-red-500 rounded-full" style="width: 54%;"></div>
                        </div>
                        <div class="flex justify-between mt-2 text-xs text-gray-500">
                            <span>0</span>
                            <span class="font-semibold text-orange-600">54/100</span>
                            <span>100</span>
                        </div>
                    </div>
                </div>

                <!-- Recent Alerts -->
                <div class="bg-white border border-gray-200 rounded-lg overflow-hidden">
                    <div class="p-5 border-b border-gray-200">
                        <h3 class="text-base font-semibold text-gray-800">Recent Alerts</h3>
                    </div>
                    <div class="divide-y divide-gray-200">
                        <!-- Alert 1 - High -->
                        <div class="p-5 hover:bg-gray-50 transition">
                            <div class="flex items-start gap-4">
                                <div class="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2">
                                        <circle cx="12" cy="12" r="10"/>
                                        <line x1="12" y1="8" x2="12" y2="12"/>
                                        <line x1="12" y1="16" x2="12.01" y2="16"/>
                                    </svg>
                                </div>
                                <div class="flex-1">
                                    <div class="flex items-start justify-between mb-2">
                                        <div>
                                            <h4 class="font-semibold text-gray-800">Transaksi Nilai Abnormal</h4>
                                            <p class="text-xs text-gray-500 mt-1">Detected 2 hours ago • Cabang Jakarta Pusat</p>
                                        </div>
                                        <span class="px-3 py-1 text-xs font-semibold bg-red-100 text-red-700 rounded">HIGH</span>
                                    </div>
                                    <p class="text-sm text-gray-600 mb-3">Transaksi senilai Rp 15.000.000 terdeteksi, 450% lebih tinggi dari rata-rata transaksi harian cabang ini.</p>
                                    <div class="flex items-center gap-3">
                                        <button class="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs rounded font-medium">Investigate</button>
                                        <button class="px-3 py-1.5 bg-gray-200 hover:bg-gray-300 text-gray-700 text-xs rounded font-medium">Mark Safe</button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Alert 2 - High -->
                        <div class="p-5 hover:bg-gray-50 transition">
                            <div class="flex items-start gap-4">
                                <div class="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2">
                                        <circle cx="12" cy="12" r="10"/>
                                        <line x1="12" y1="8" x2="12" y2="12"/>
                                        <line x1="12" y1="16" x2="12.01" y2="16"/>
                                    </svg>
                                </div>
                                <div class="flex-1">
                                    <div class="flex items-start justify-between mb-2">
                                        <div>
                                            <h4 class="font-semibold text-gray-800">Transaksi Luar Jam Operasional</h4>
                                            <p class="text-xs text-gray-500 mt-1">Detected 5 hours ago • Cabang Bandung</p>
                                        </div>
                                        <span class="px-3 py-1 text-xs font-semibold bg-red-100 text-red-700 rounded">HIGH</span>
                                    </div>
                                    <p class="text-sm text-gray-600 mb-3">Transaksi tercatat pada pukul 02:15 WIB, di luar jam operasional normal (08:00-22:00).</p>
                                    <div class="flex items-center gap-3">
                                        <button class="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs rounded font-medium">Investigate</button>
                                        <button class="px-3 py-1.5 bg-gray-200 hover:bg-gray-300 text-gray-700 text-xs rounded font-medium">Mark Safe</button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Alert 3 - High -->
                        <div class="p-5 hover:bg-gray-50 transition">
                            <div class="flex items-start gap-4">
                                <div class="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2">
                                        <circle cx="12" cy="12" r="10"/>
                                        <line x1="12" y1="8" x2="12" y2="12"/>
                                        <line x1="12" y1="16" x2="12.01" y2="16"/>
                                    </svg>
                                </div>
                                <div class="flex-1">
                                    <div class="flex items-start justify-between mb-2">
                                        <div>
                                            <h4 class="font-semibold text-gray-800">Multiple Void Transactions</h4>
                                            <p class="text-xs text-gray-500 mt-1">Detected 1 day ago • Cabang Surabaya</p>
                                        </div>
                                        <span class="px-3 py-1 text-xs font-semibold bg-red-100 text-red-700 rounded">HIGH</span>
                                    </div>
                                    <p class="text-sm text-gray-600 mb-3">12 transaksi dibatalkan (void) dalam 1 jam oleh kasir yang sama. Pola tidak wajar terdeteksi.</p>
                                    <div class="flex items-center gap-3">
                                        <button class="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs rounded font-medium">Investigate</button>
                                        <button class="px-3 py-1.5 bg-gray-200 hover:bg-gray-300 text-gray-700 text-xs rounded font-medium">Mark Safe</button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Alert 4 - Medium -->
                        <div class="p-5 hover:bg-gray-50 transition">
                            <div class="flex items-start gap-4">
                                <div class="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2">
                                        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                                        <line x1="12" y1="9" x2="12" y2="13"/>
                                        <line x1="12" y1="17" x2="12.01" y2="17"/>
                                    </svg>
                                </div>
                                <div class="flex-1">
                                    <div class="flex items-start justify-between mb-2">
                                        <div>
                                            <h4 class="font-semibold text-gray-800">Diskon Tidak Wajar</h4>
                                            <p class="text-xs text-gray-500 mt-1">Detected 2 days ago • Cabang Medan</p>
                                        </div>
                                        <span class="px-3 py-1 text-xs font-semibold bg-orange-100 text-orange-700 rounded">MEDIUM</span>
                                    </div>
                                    <p class="text-sm text-gray-600 mb-3">Diskon manual 85% diberikan pada transaksi senilai Rp 2.500.000. Melebihi batas diskon maksimal (50%).</p>
                                    <div class="flex items-center gap-3">
                                        <button class="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs rounded font-medium">Investigate</button>
                                        <button class="px-3 py-1.5 bg-gray-200 hover:bg-gray-300 text-gray-700 text-xs rounded font-medium">Mark Safe</button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Alert 5 - Low -->
                        <div class="p-5 hover:bg-gray-50 transition">
                            <div class="flex items-start gap-4">
                                <div class="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2">
                                        <circle cx="12" cy="12" r="10"/>
                                        <line x1="12" y1="16" x2="12" y2="12"/>
                                        <line x1="12" y1="8" x2="12.01" y2="8"/>
                                    </svg>
                                </div>
                                <div class="flex-1">
                                    <div class="flex items-start justify-between mb-2">
                                        <div>
                                            <h4 class="font-semibold text-gray-800">Unusual Refund - Tunai</h4>
                                            <p class="text-xs text-gray-500 mt-1">Detected 3 days ago • Cabang Jakarta Pusat</p>
                                        </div>
                                        <span class="px-3 py-1 text-xs font-semibold bg-blue-100 text-blue-700 rounded">LOW</span>
                                    </div>
                                    <p class="text-sm text-gray-600 mb-3">Refund tunai Rp 450.000 untuk transaksi yang dibayar dengan kartu kredit. Pola pembayaran tidak konsisten.</p>
                                    <div class="flex items-center gap-3">
                                        <button class="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs rounded font-medium">Investigate</button>
                                        <button class="px-3 py-1.5 bg-gray-200 hover:bg-gray-300 text-gray-700 text-xs rounded font-medium">Mark Safe</button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Alert 6 - Low -->
                        <div class="p-5 hover:bg-gray-50 transition">
                            <div class="flex items-start gap-4">
                                <div class="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2">
                                        <circle cx="12" cy="12" r="10"/>
                                        <line x1="12" y1="16" x2="12" y2="12"/>
                                        <line x1="12" y1="8" x2="12.01" y2="8"/>
                                    </svg>
                                </div>
                                <div class="flex-1">
                                    <div class="flex items-start justify-between mb-2">
                                        <div>
                                            <h4 class="font-semibold text-gray-800">Unusual Refund - Debit</h4>
                                            <p class="text-xs text-gray-500 mt-1">Detected 3 days ago • Cabang Bandung</p>
                                        </div>
                                        <span class="px-3 py-1 text-xs font-semibold bg-blue-100 text-blue-700 rounded">LOW</span>
                                    </div>
                                    <p class="text-sm text-gray-600 mb-3">3 refund berturut-turut dalam waktu 30 menit dengan metode pembayaran debit card.</p>
                                    <div class="flex items-center gap-3">
                                        <button class="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs rounded font-medium">Investigate</button>
                                        <button class="px-3 py-1.5 bg-gray-200 hover:bg-gray-300 text-gray-700 text-xs rounded font-medium">Mark Safe</button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Alert 7 - Low -->
                        <div class="p-5 hover:bg-gray-50 transition">
                            <div class="flex items-start gap-4">
                                <div class="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2">
                                        <circle cx="12" cy="12" r="10"/>
                                        <line x1="12" y1="16" x2="12" y2="12"/>
                                        <line x1="12" y1="8" x2="12.01" y2="8"/>
                                    </svg>
                                </div>
                                <div class="flex-1">
                                    <div class="flex items-start justify-between mb-2">
                                        <div>
                                            <h4 class="font-semibold text-gray-800">Unusual Refund - Credit</h4>
                                            <p class="text-xs text-gray-500 mt-1">Detected 4 days ago • Cabang Surabaya</p>
                                        </div>
                                        <span class="px-3 py-1 text-xs font-semibold bg-blue-100 text-blue-700 rounded">LOW</span>
                                    </div>
                                    <p class="text-sm text-gray-600 mb-3">Refund credit card dengan nilai Rp 1.200.000, sedikit di atas threshold monitoring otomatis.</p>
                                    <div class="flex items-center gap-3">
                                        <button class="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs rounded font-medium">Investigate</button>
                                        <button class="px-3 py-1.5 bg-gray-200 hover:bg-gray-300 text-gray-700 text-xs rounded font-medium">Mark Safe</button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Alert 8 - Low -->
                        <div class="p-5 hover:bg-gray-50 transition">
                            <div class="flex items-start gap-4">
                                <div class="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2">
                                        <circle cx="12" cy="12" r="10"/>
                                        <line x1="12" y1="16" x2="12" y2="12"/>
                                        <line x1="12" y1="8" x2="12.01" y2="8"/>
                                    </svg>
                                </div>
                                <div class="flex-1">
                                    <div class="flex items-start justify-between mb-2">
                                        <div>
                                            <h4 class="font-semibold text-gray-800">Unusual Refund - QRIS</h4>
                                            <p class="text-xs text-gray-500 mt-1">Detected 5 days ago • Cabang Medan</p>
                                        </div>
                                        <span class="px-3 py-1 text-xs font-semibold bg-blue-100 text-blue-700 rounded">LOW</span>
                                    </div>
                                    <p class="text-sm text-gray-600 mb-3">Refund QRIS dilakukan 2 jam setelah transaksi, pola waktu sedikit tidak biasa untuk metode ini.</p>
                                    <div class="flex items-center gap-3">
                                        <button class="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs rounded font-medium">Investigate</button>
                                        <button class="px-3 py-1.5 bg-gray-200 hover:bg-gray-300 text-gray-700 text-xs rounded font-medium">Mark Safe</button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Alert 9 - Low -->
                        <div class="p-5 hover:bg-gray-50 transition">
                            <div class="flex items-start gap-4">
                                <div class="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2">
                                        <circle cx="12" cy="12" r="10"/>
                                        <line x1="12" y1="16" x2="12" y2="12"/>
                                        <line x1="12" y1="8" x2="12.01" y2="8"/>
                                    </svg>
                                </div>
                                <div class="flex-1">
                                    <div class="flex items-start justify-between mb-2">
                                        <div>
                                            <h4 class="font-semibold text-gray-800">Pola Transaksi Berulang</h4>
                                            <p class="text-xs text-gray-500 mt-1">Detected 6 days ago • Cabang Bali</p>
                                        </div>
                                        <span class="px-3 py-1 text-xs font-semibold bg-blue-100 text-blue-700 rounded">LOW</span>
                                    </div>
                                    <p class="text-sm text-gray-600 mb-3">Transaksi dengan nilai yang sama (Rp 125.000) terjadi 5 kali dalam sehari oleh kasir berbeda.</p>
                                    <div class="flex items-center gap-3">
                                        <button class="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs rounded font-medium">Investigate</button>
                                        <button class="px-3 py-1.5 bg-gray-200 hover:bg-gray-300 text-gray-700 text-xs rounded font-medium">Mark Safe</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Info Box -->
                <div class="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start gap-3">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2" class="flex-shrink-0 mt-0.5">
                        <circle cx="12" cy="12" r="10"/>
                        <line x1="12" y1="16" x2="12" y2="12"/>
                        <line x1="12" y1="8" x2="12.01" y2="8"/>
                    </svg>
                    <div class="text-sm text-blue-800">
                        <p class="font-semibold mb-1">AI Detection Rules:</p>
                        <ul class="list-disc list-inside space-y-1">
                            <li>Transaksi > 3x rata-rata nilai harian</li>
                            <li>Transaksi di luar jam operasional (22:00-08:00)</li>
                            <li>Void/refund berlebihan dalam periode singkat</li>
                            <li>Diskon manual melebihi threshold yang ditentukan</li>
                            <li>Pola pembayaran tidak konsisten atau mencurigakan</li>
                            <li>Anomali berdasarkan machine learning model (trained on historical data)</li>
                        </ul>
                    </div>
                </div>
            </div>
        `;
    }
};
