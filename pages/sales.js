// Sales Report Page Component
const SalesPage = {
    render: () => {
        return `
            <div class="w-full space-y-6 text-left">
                <!-- Header -->
                <div class="mb-6">
                    <h2 class="text-2xl font-bold text-gray-800">Laporan Harian Otomatis</h2>
                    <p class="text-sm text-gray-500">Lihat ringkasan penjualan dan performa per cabang</p>
                </div>

                <!-- Filter Section -->
                <div class="bg-white border border-gray-200 p-4 rounded-lg flex items-center gap-4">
                    <div class="flex items-center gap-2">
                        <label class="text-sm text-gray-600">Cabang Laporan Pilihan:</label>
                        <select class="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none">
                            <option>Semua Cabang</option>
                            <option>Jakarta Pusat</option>
                            <option>Bandung</option>
                            <option>Surabaya</option>
                            <option>Medan</option>
                            <option>Bali</option>
                        </select>
                    </div>
                    <div class="ml-auto flex items-center gap-3">
                        <button class="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium flex items-center gap-2">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                                <polyline points="14 2 14 8 20 8"/>
                                <line x1="16" y1="13" x2="8" y2="13"/>
                                <line x1="16" y1="17" x2="8" y2="17"/>
                                <polyline points="10 9 9 9 8 9"/>
                            </svg>
                            Download PDF
                        </button>
                        <button class="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium flex items-center gap-2">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                            </svg>
                            Kirim ke WA
                        </button>
                    </div>
                </div>

                <!-- Summary Cards -->
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div class="bg-white border border-gray-200 p-5 rounded-lg">
                        <p class="text-xs text-gray-500 mb-2">Total Penjualan</p>
                        <h3 class="text-2xl font-bold text-gray-800 mb-1">Rp 3.939.361</h3>
                        <p class="text-xs text-green-600">+8 transaksi</p>
                    </div>
                    <div class="bg-white border border-gray-200 p-5 rounded-lg">
                        <p class="text-xs text-gray-500 mb-2">Laba Kotor</p>
                        <h3 class="text-2xl font-bold text-gray-800 mb-1">Rp 2.336.361</h3>
                        <p class="text-xs text-gray-500">Margin 59.3%</p>
                    </div>
                    <div class="bg-white border border-gray-200 p-5 rounded-lg">
                        <p class="text-xs text-gray-500 mb-2">Laba Bersih</p>
                        <h3 class="text-2xl font-bold text-gray-800 mb-1">Rp 1.745.456,85</h3>
                        <p class="text-xs text-gray-500">Setelah biaya operasional</p>
                    </div>
                </div>

                <!-- Breakdown by Payment Method -->
                <div class="bg-white border border-gray-200 rounded-lg overflow-hidden">
                    <div class="p-5 border-b border-gray-200">
                        <h3 class="text-base font-semibold text-gray-800">Breakdown Metode Per Cabang</h3>
                    </div>
                    <div class="p-5">
                        <div class="space-y-3">
                            <div class="flex items-center justify-between">
                                <span class="text-sm text-gray-600">Cash</span>
                                <div class="flex-1 mx-4">
                                    <div class="h-2 bg-gray-200 rounded-full overflow-hidden">
                                        <div class="h-full bg-indigo-600 rounded-full" style="width: 60%;"></div>
                                    </div>
                                </div>
                                <span class="text-sm font-semibold text-gray-800 min-w-[100px] text-right">Rp 2.363.617 (60%)</span>
                            </div>
                            <div class="flex items-center justify-between">
                                <span class="text-sm text-gray-600">Debit Card</span>
                                <div class="flex-1 mx-4">
                                    <div class="h-2 bg-gray-200 rounded-full overflow-hidden">
                                        <div class="h-full bg-green-500 rounded-full" style="width: 25%;"></div>
                                    </div>
                                </div>
                                <span class="text-sm font-semibold text-gray-800 min-w-[100px] text-right">Rp 984.840 (25%)</span>
                            </div>
                            <div class="flex items-center justify-between">
                                <span class="text-sm text-gray-600">QRIS</span>
                                <div class="flex-1 mx-4">
                                    <div class="h-2 bg-gray-200 rounded-full overflow-hidden">
                                        <div class="h-full bg-orange-500 rounded-full" style="width: 10%;"></div>
                                    </div>
                                </div>
                                <span class="text-sm font-semibold text-gray-800 min-w-[100px] text-right">Rp 393.936 (10%)</span>
                            </div>
                            <div class="flex items-center justify-between">
                                <span class="text-sm text-gray-600">E-Wallet</span>
                                <div class="flex-1 mx-4">
                                    <div class="h-2 bg-gray-200 rounded-full overflow-hidden">
                                        <div class="h-full bg-purple-500 rounded-full" style="width: 5%;"></div>
                                    </div>
                                </div>
                                <span class="text-sm font-semibold text-gray-800 min-w-[100px] text-right">Rp 196.968 (5%)</span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Detail by Branch -->
                <div class="bg-white border border-gray-200 rounded-lg overflow-hidden">
                    <div class="p-5 border-b border-gray-200">
                        <h3 class="text-base font-semibold text-gray-800">Detail Sisi Cabang</h3>
                    </div>
                    <div class="p-5 space-y-4">
                        <!-- Jakarta -->
                        <div class="border border-gray-200 rounded-lg p-4">
                            <div class="flex items-center justify-between mb-3">
                                <div>
                                    <h4 class="font-semibold text-gray-800">Toko Tenda Pengajian (JKT)</h4>
                                    <p class="text-xs text-gray-500">Lokasi: Jakarta</p>
                                </div>
                                <span class="text-lg font-bold text-gray-800">Rp 1.415.361</span>
                            </div>
                            <div class="grid grid-cols-2 gap-3 text-sm">
                                <div>
                                    <p class="text-gray-500">Laba Kotor</p>
                                    <p class="font-semibold text-gray-800">Rp 849.217</p>
                                </div>
                                <div>
                                    <p class="text-gray-500">Laba Bersih</p>
                                    <p class="font-semibold text-gray-800">Rp 636.913</p>
                                </div>
                            </div>
                        </div>

                        <!-- Bandung -->
                        <div class="border border-gray-200 rounded-lg p-4">
                            <div class="flex items-center justify-between mb-3">
                                <div>
                                    <h4 class="font-semibold text-gray-800">Toko Tenda Pengajian (BDG)</h4>
                                    <p class="text-xs text-gray-500">Lokasi: Bandung</p>
                                </div>
                                <span class="text-lg font-bold text-gray-800">Rp 889.361</span>
                            </div>
                            <div class="grid grid-cols-2 gap-3 text-sm">
                                <div>
                                    <p class="text-gray-500">Laba Kotor</p>
                                    <p class="font-semibold text-gray-800">Rp 533.617</p>
                                </div>
                                <div>
                                    <p class="text-gray-500">Laba Bersih</p>
                                    <p class="font-semibold text-gray-800">Rp 400.213</p>
                                </div>
                            </div>
                        </div>

                        <!-- Surabaya -->
                        <div class="border border-gray-200 rounded-lg p-4">
                            <div class="flex items-center justify-between mb-3">
                                <div>
                                    <h4 class="font-semibold text-gray-800">Toko Tenda Pengajian (SBY)</h4>
                                    <p class="text-xs text-gray-500">Lokasi: Surabaya</p>
                                </div>
                                <span class="text-lg font-bold text-gray-800">Rp 1.634.639</span>
                            </div>
                            <div class="grid grid-cols-2 gap-3 text-sm">
                                <div>
                                    <p class="text-gray-500">Laba Kotor</p>
                                    <p class="font-semibold text-gray-800">Rp 980.783</p>
                                </div>
                                <div>
                                    <p class="text-gray-500">Laba Bersih</p>
                                    <p class="font-semibold text-gray-800">Rp 735.587</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Laba Bersih Breakdown -->
                <div class="bg-white border border-gray-200 rounded-lg overflow-hidden">
                    <div class="p-5 border-b border-gray-200">
                        <h3 class="text-base font-semibold text-gray-800">Laba Bersih</h3>
                    </div>
                    <div class="p-5">
                        <div class="flex items-center justify-between mb-4">
                            <span class="text-sm text-gray-600">Total Laba Bersih</span>
                            <span class="text-2xl font-bold text-green-600">Rp 1.745.456,85</span>
                        </div>
                    </div>
                </div>

                <!-- Top Selling Products -->
                <div class="bg-white border border-gray-200 rounded-lg overflow-hidden">
                    <div class="p-5 border-b border-gray-200 flex items-center justify-between">
                        <h3 class="text-base font-semibold text-gray-800">Top Selling Products</h3>
                        <button class="text-sm text-indigo-600 hover:text-indigo-700 font-medium">Lihat semua produk →</button>
                    </div>
                    <div class="overflow-x-auto">
                        <table class="w-full">
                            <thead class="bg-gray-50">
                                <tr>
                                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Rank</th>
                                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Produk</th>
                                    <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Qty Terjual</th>
                                    <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Total Revenue</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-gray-200">
                                <tr class="hover:bg-gray-50">
                                    <td class="px-6 py-4 text-sm font-semibold text-gray-800">#1</td>
                                    <td class="px-6 py-4 text-sm text-gray-800">Tenda Roder</td>
                                    <td class="px-6 py-4 text-sm text-right text-gray-800">17 pcs</td>
                                    <td class="px-6 py-4 text-sm text-right font-semibold text-gray-800">Rp 850.000</td>
                                </tr>
                                <tr class="hover:bg-gray-50">
                                    <td class="px-6 py-4 text-sm font-semibold text-gray-800">#2</td>
                                    <td class="px-6 py-4 text-sm text-gray-800">Kursi Lipat</td>
                                    <td class="px-6 py-4 text-sm text-right text-gray-800">17 pcs</td>
                                    <td class="px-6 py-4 text-sm text-right font-semibold text-gray-800">Rp 750.000</td>
                                </tr>
                                <tr class="hover:bg-gray-50">
                                    <td class="px-6 py-4 text-sm font-semibold text-gray-800">#3</td>
                                    <td class="px-6 py-4 text-sm text-gray-800">Meja Bundar</td>
                                    <td class="px-6 py-4 text-sm text-right text-gray-800">17 pcs</td>
                                    <td class="px-6 py-4 text-sm text-right font-semibold text-gray-800">Rp 680.000</td>
                                </tr>
                                <tr class="hover:bg-gray-50">
                                    <td class="px-6 py-4 text-sm font-semibold text-gray-800">#4</td>
                                    <td class="px-6 py-4 text-sm text-gray-800">Sound System</td>
                                    <td class="px-6 py-4 text-sm text-right text-gray-800">17 pcs</td>
                                    <td class="px-6 py-4 text-sm text-right font-semibold text-gray-800">Rp 850.000</td>
                                </tr>
                                <tr class="hover:bg-gray-50">
                                    <td class="px-6 py-4 text-sm font-semibold text-gray-800">#5</td>
                                    <td class="px-6 py-4 text-sm text-gray-800">Mic Wireless</td>
                                    <td class="px-6 py-4 text-sm text-right text-gray-800">17 pcs</td>
                                    <td class="px-6 py-4 text-sm text-right font-semibold text-gray-800">Rp 510.000</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <!-- Footer Note -->
                <div class="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start gap-3">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2" class="flex-shrink-0 mt-0.5">
                        <circle cx="12" cy="12" r="10"/>
                        <line x1="12" y1="16" x2="12" y2="12"/>
                        <line x1="12" y1="8" x2="12.01" y2="8"/>
                    </svg>
                    <p class="text-sm text-blue-800">Laporan ini akan otomatis terkirim di WA setiap jam 23.00</p>
                </div>
            </div>
        `;
    }
};
