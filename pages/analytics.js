// Analytics Page Component
const AnalyticsPage = {
    render: () => {
        return `
            <div class="w-full space-y-6 text-left">
                <!-- AI-Powered Recommendations -->
                <div class="bg-white border border-gray-200 rounded-xl p-6">
                    <h3 class="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="12" cy="12" r="10"/>
                            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
                            <line x1="12" y1="17" x2="12.01" y2="17"/>
                        </svg>
                        AI-Powered Recommendations
                    </h3>
                    
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <!-- Recommendation 1 -->
                        <div class="border border-gray-200 rounded-lg p-4 bg-blue-50">
                            <div class="flex items-start justify-between mb-3">
                                <div class="flex items-center gap-2">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2">
                                        <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/>
                                        <line x1="7" y1="7" x2="7.01" y2="7"/>
                                    </svg>
                                    <h4 class="font-semibold text-gray-800 text-sm">Create "Coffee & Pastry Morning Bundle"</h4>
                                </div>
                                <span class="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-medium">high</span>
                            </div>
                            <p class="text-sm text-gray-600 mb-2">Kopi Arabika + Croissant bundle (Rp 35.000, 10% discount). Recommend bundling at Rp 35.000 (10% discount)</p>
                            <p class="text-xs text-green-600 flex items-center gap-1">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <polyline points="20 6 9 17 4 12"/>
                                </svg>
                                Potential +15% increase in morning sales
                            </p>
                        </div>

                        <!-- Recommendation 2 -->
                        <div class="border border-gray-200 rounded-lg p-4 bg-blue-50">
                            <div class="flex items-start justify-between mb-3">
                                <div class="flex items-center gap-2">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2">
                                        <circle cx="12" cy="12" r="10"/>
                                        <polyline points="12 6 12 12 16 14"/>
                                    </svg>
                                    <h4 class="font-semibold text-gray-800 text-sm">Flash Sale on Slow-Moving Desserts</h4>
                                </div>
                                <span class="px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-xs font-medium">medium</span>
                            </div>
                            <p class="text-sm text-gray-600 mb-2">Cheesecake and Chocolate Cake have low movement. Run 2-for-1 promo during 3-6 PM</p>
                            <p class="text-xs text-green-600 flex items-center gap-1">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <polyline points="20 6 9 17 4 12"/>
                                </svg>
                                Clear 30% of dessert inventory
                            </p>
                        </div>

                        <!-- Recommendation 3 -->
                        <div class="border border-gray-200 rounded-lg p-4 bg-blue-50">
                            <div class="flex items-start justify-between mb-3">
                                <div class="flex items-center gap-2">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2">
                                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                                        <circle cx="9" cy="7" r="4"/>
                                        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                                        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                                    </svg>
                                    <h4 class="font-semibold text-gray-800 text-sm">Win Back Dormant Customers</h4>
                                </div>
                                <span class="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-medium">high</span>
                            </div>
                            <p class="text-sm text-gray-600 mb-2">10 customers haven't purchased in 30+ days. Send personalized "We miss you" offer</p>
                            <p class="text-xs text-green-600 flex items-center gap-1">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <polyline points="20 6 9 17 4 12"/>
                                </svg>
                                Recover estimated Rp 2.5M in lost revenue
                            </p>
                        </div>

                        <!-- Recommendation 4 -->
                        <div class="border border-gray-200 rounded-lg p-4 bg-blue-50">
                            <div class="flex items-start justify-between mb-3">
                                <div class="flex items-center gap-2">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2">
                                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                                    </svg>
                                    <h4 class="font-semibold text-gray-800 text-sm">Matcha Dessert Pairing Campaign</h4>
                                </div>
                                <span class="px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-xs font-medium">medium</span>
                            </div>
                            <p class="text-sm text-gray-600 mb-2">Customers buying Matcha Latte rarely buy desserts. Suggest pairing with Cheesecake</p>
                            <p class="text-xs text-green-600 flex items-center gap-1">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <polyline points="20 6 9 17 4 12"/>
                                </svg>
                                Increase average transaction +18%
                            </p>
                        </div>
                    </div>
                </div>

                <!-- Charts Row -->
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <!-- Top Selling Products -->
                    <div class="bg-white border border-gray-200 rounded-xl p-6">
                        <h3 class="text-lg font-semibold text-gray-800 mb-4">Top Selling Products</h3>
                        
                        <!-- Bar Chart -->
                        <div class="mb-6 relative pb-16">
                            <!-- Y-axis labels -->
                            <div class="absolute left-0 top-0 h-56 flex flex-col justify-between text-xs text-gray-500 pr-2">
                                <span>600</span>
                                <span>450</span>
                                <span>300</span>
                                <span>150</span>
                                <span>0</span>
                            </div>
                            
                            <!-- Chart area -->
                            <div class="ml-10 bg-white border-l-2 border-b-2 border-gray-300 pl-6 pr-4 pb-16">
                                <div class="flex items-end justify-between h-56 gap-3">
                                    <div class="flex flex-col items-center flex-1 group relative">
                                        <div class="w-full bg-blue-500 hover:bg-blue-600 transition cursor-pointer" style="height: 180px"></div>
                                        <p class="text-xs text-gray-600 absolute -bottom-12 left-1/2 transform -translate-x-1/2 -rotate-45 origin-center whitespace-nowrap">Kopi Arabika</p>
                                        <!-- Tooltip -->
                                        <div class="absolute bottom-full mb-2 hidden group-hover:block bg-white border border-gray-300 shadow-lg text-xs rounded py-2 px-3 whitespace-nowrap z-10">
                                            <div class="font-semibold text-gray-800">Kopi Arabika</div>
                                            <div class="text-blue-500">Units Sold : 450</div>
                                        </div>
                                    </div>
                                    <div class="flex flex-col items-center flex-1 group relative">
                                        <div class="w-full bg-blue-500 hover:bg-blue-600 transition cursor-pointer" style="height: 170px"></div>
                                        <p class="text-xs text-gray-600 absolute -bottom-12 left-1/2 transform -translate-x-1/2 -rotate-45 origin-center whitespace-nowrap">Kopi Latte</p>
                                        <div class="absolute bottom-full mb-2 hidden group-hover:block bg-white border border-gray-300 shadow-lg text-xs rounded py-2 px-3 whitespace-nowrap z-10">
                                            <div class="font-semibold text-gray-800">Kopi Latte</div>
                                            <div class="text-blue-500">Units Sold : 412</div>
                                        </div>
                                    </div>
                                    <div class="flex flex-col items-center flex-1 group relative">
                                        <div class="w-full bg-blue-500 hover:bg-blue-600 transition cursor-pointer" style="height: 150px"></div>
                                        <p class="text-xs text-gray-600 absolute -bottom-12 left-1/2 transform -translate-x-1/2 -rotate-45 origin-center whitespace-nowrap">Matcha Latte</p>
                                        <div class="absolute bottom-full mb-2 hidden group-hover:block bg-white border border-gray-300 shadow-lg text-xs rounded py-2 px-3 whitespace-nowrap z-10">
                                            <div class="font-semibold text-gray-800">Matcha Latte</div>
                                            <div class="text-blue-500">Units Sold : 385</div>
                                        </div>
                                    </div>
                                    <div class="flex flex-col items-center flex-1 group relative">
                                        <div class="w-full bg-blue-500 hover:bg-blue-600 transition cursor-pointer" style="height: 140px"></div>
                                        <p class="text-xs text-gray-600 absolute -bottom-12 left-1/2 transform -translate-x-1/2 -rotate-45 origin-center whitespace-nowrap">Cappuccino</p>
                                        <div class="absolute bottom-full mb-2 hidden group-hover:block bg-white border border-gray-300 shadow-lg text-xs rounded py-2 px-3 whitespace-nowrap z-10">
                                            <div class="font-semibold text-gray-800">Cappuccino</div>
                                            <div class="text-blue-500">Units Sold : 350</div>
                                        </div>
                                    </div>
                                    <div class="flex flex-col items-center flex-1 group relative">
                                        <div class="w-full bg-blue-500 hover:bg-blue-600 transition cursor-pointer" style="height: 130px"></div>
                                        <p class="text-xs text-gray-600 absolute -bottom-12 left-1/2 transform -translate-x-1/2 -rotate-45 origin-center whitespace-nowrap">Americano</p>
                                        <div class="absolute bottom-full mb-2 hidden group-hover:block bg-white border border-gray-300 shadow-lg text-xs rounded py-2 px-3 whitespace-nowrap z-10">
                                            <div class="font-semibold text-gray-800">Americano</div>
                                            <div class="text-blue-500">Units Sold : 320</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- Legend -->
                            <div class="text-center mt-4">
                                <span class="inline-flex items-center gap-2 text-xs text-gray-600">
                                    <span class="w-3 h-3 bg-blue-500 rounded"></span>
                                    Units Sold
                                </span>
                            </div>
                        </div>

                        <!-- Product List -->
                        <div class="space-y-2">
                            <div class="flex items-center justify-between py-2 border-b border-gray-100">
                                <div class="flex items-center gap-2">
                                    <span class="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs">1</span>
                                    <span class="text-sm text-gray-800">Kopi Arabika</span>
                                </div>
                                <span class="text-sm font-semibold text-gray-800">Rp 3.450.000</span>
                            </div>
                            <div class="flex items-center justify-between py-2 border-b border-gray-100">
                                <div class="flex items-center gap-2">
                                    <span class="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs">2</span>
                                    <span class="text-sm text-gray-800">Kopi Latte</span>
                                </div>
                                <span class="text-sm font-semibold text-gray-800">Rp 3.360.000</span>
                            </div>
                            <div class="flex items-center justify-between py-2">
                                <div class="flex items-center gap-2">
                                    <span class="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs">3</span>
                                    <span class="text-sm text-gray-800">Matcha Latte</span>
                                </div>
                                <span class="text-sm font-semibold text-gray-800">Rp 2.880.000</span>
                            </div>
                        </div>
                    </div>

                    <!-- Slow Moving Items -->
                    <div class="bg-white border border-gray-200 rounded-xl p-6">
                        <h3 class="text-lg font-semibold text-gray-800 mb-4">Slow Moving Items</h3>
                        
                        <!-- Bar Chart -->
                        <div class="mb-6 relative pb-8">
                            <!-- Y-axis labels -->
                            <div class="absolute left-0 top-0 h-56 flex flex-col justify-between text-xs text-gray-500 pr-2">
                                <span>100</span>
                                <span>75</span>
                                <span>50</span>
                                <span>25</span>
                                <span>0</span>
                            </div>
                            
                            <!-- Chart area -->
                            <div class="ml-10 bg-white border-l-2 border-b-2 border-gray-300 pl-6 pr-4 pb-8">
                                <div class="flex items-end justify-between h-56 gap-6">
                                    <div class="flex flex-col items-center flex-1 group relative">
                                        <div class="w-full bg-red-500 hover:bg-red-600 transition cursor-pointer" style="height: 100px"></div>
                                        <p class="text-xs text-gray-600 absolute -bottom-6 text-center">Cheesecake</p>
                                        <!-- Tooltip -->
                                        <div class="absolute bottom-full mb-2 hidden group-hover:block bg-white border border-gray-300 shadow-lg text-xs rounded py-2 px-3 whitespace-nowrap z-10">
                                            <div class="font-semibold text-gray-800">Cheesecake</div>
                                            <div class="text-red-500">Units Sold : 45</div>
                                        </div>
                                    </div>
                                    <div class="flex flex-col items-center flex-1 group relative">
                                        <div class="w-full bg-red-500 hover:bg-red-600 transition cursor-pointer" style="height: 140px"></div>
                                        <p class="text-xs text-gray-600 absolute -bottom-6 text-center">Chocolate Cake</p>
                                        <div class="absolute bottom-full mb-2 hidden group-hover:block bg-white border border-gray-300 shadow-lg text-xs rounded py-2 px-3 whitespace-nowrap z-10">
                                            <div class="font-semibold text-gray-800">Chocolate Cake</div>
                                            <div class="text-red-500">Units Sold : 68</div>
                                        </div>
                                    </div>
                                    <div class="flex flex-col items-center flex-1 group relative">
                                        <div class="w-full bg-red-500 hover:bg-red-600 transition cursor-pointer" style="height: 190px"></div>
                                        <p class="text-xs text-gray-600 absolute -bottom-6 text-center">Brownies</p>
                                        <div class="absolute bottom-full mb-2 hidden group-hover:block bg-white border border-gray-300 shadow-lg text-xs rounded py-2 px-3 whitespace-nowrap z-10">
                                            <div class="font-semibold text-gray-800">Brownies</div>
                                            <div class="text-red-500">Units Sold : 95</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- Legend -->
                            <div class="text-center mt-4">
                                <span class="inline-flex items-center gap-2 text-xs text-gray-600">
                                    <span class="w-3 h-3 bg-red-500 rounded"></span>
                                    Units Sold
                                </span>
                            </div>
                        </div>

                        <!-- Alert Box -->
                        <div class="bg-orange-50 border border-orange-200 rounded-lg p-4">
                            <div class="flex items-start gap-2">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f97316" stroke-width="2" class="flex-shrink-0 mt-0.5">
                                    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                                    <line x1="12" y1="9" x2="12" y2="13"/>
                                    <line x1="12" y1="17" x2="12.01" y2="17"/>
                                </svg>
                                <div>
                                    <h5 class="font-semibold text-orange-800 text-sm mb-1">Action Required</h5>
                                    <p class="text-xs text-orange-700">Consider promotional campaigns or bundling strategies for these products</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Market Basket Analysis -->
                <div class="bg-white border border-gray-200 rounded-xl p-6">
                    <h3 class="text-lg font-semibold text-gray-800 mb-4">Market Basket Analysis - Frequently Bought Together</h3>
                    
                    <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div class="border border-purple-200 bg-purple-50 rounded-lg p-4">
                            <div class="flex items-center gap-2 mb-3">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#a855f7" stroke-width="2">
                                    <circle cx="9" cy="21" r="1"/>
                                    <circle cx="20" cy="21" r="1"/>
                                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                                </svg>
                                <span class="text-2xl font-bold text-purple-600">98%</span>
                            </div>
                            <p class="text-sm text-gray-800 font-semibold mb-1">Kopi Arabika</p>
                            <p class="text-sm text-gray-600 mb-2">+ Croissant</p>
                            <p class="text-xs text-gray-500">Bundle: Rp 40.000</p>
                        </div>

                        <div class="border border-purple-200 bg-purple-50 rounded-lg p-4">
                            <div class="flex items-center gap-2 mb-3">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#a855f7" stroke-width="2">
                                    <circle cx="9" cy="21" r="1"/>
                                    <circle cx="20" cy="21" r="1"/>
                                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                                </svg>
                                <span class="text-2xl font-bold text-purple-600">94%</span>
                            </div>
                            <p class="text-sm text-gray-800 font-semibold mb-1">Kopi Latte</p>
                            <p class="text-sm text-gray-600 mb-2">+ Chocolate Cake</p>
                            <p class="text-xs text-gray-500">Bundle: Rp 65.000</p>
                        </div>

                        <div class="border border-purple-200 bg-purple-50 rounded-lg p-4">
                            <div class="flex items-center gap-2 mb-3">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#a855f7" stroke-width="2">
                                    <circle cx="9" cy="21" r="1"/>
                                    <circle cx="20" cy="21" r="1"/>
                                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                                </svg>
                                <span class="text-2xl font-bold text-purple-600">89%</span>
                            </div>
                            <p class="text-sm text-gray-800 font-semibold mb-1">Matcha Latte</p>
                            <p class="text-sm text-gray-600 mb-2">+ Cheesecake</p>
                            <p class="text-xs text-gray-500">Bundle: Rp 72.000</p>
                        </div>

                        <div class="border border-purple-200 bg-purple-50 rounded-lg p-4">
                            <div class="flex items-center gap-2 mb-3">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#a855f7" stroke-width="2">
                                    <circle cx="9" cy="21" r="1"/>
                                    <circle cx="20" cy="21" r="1"/>
                                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                                </svg>
                                <span class="text-2xl font-bold text-purple-600">85%</span>
                            </div>
                            <p class="text-sm text-gray-800 font-semibold mb-1">Cappuccino</p>
                            <p class="text-sm text-gray-600 mb-2">+ Sandwich</p>
                            <p class="text-xs text-gray-500">Bundle: Rp 53.000</p>
                        </div>
                    </div>
                </div>

                <!-- Bottom Row -->
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <!-- Repeat Purchase Rate -->
                    <div class="bg-white border border-gray-200 rounded-xl p-6">
                        <h3 class="text-lg font-semibold text-gray-800 mb-4">Repeat Purchase Rate</h3>
                        
                        <div class="space-y-4 mb-4">
                            <div>
                                <div class="flex justify-between mb-2">
                                    <span class="text-sm text-gray-700">Kopi Arabika</span>
                                    <span class="text-sm font-semibold text-gray-800">68%</span>
                                </div>
                                <div class="w-full bg-gray-200 rounded-full h-3">
                                    <div class="bg-green-500 h-3 rounded-full" style="width: 68%"></div>
                                </div>
                            </div>
                            <div>
                                <div class="flex justify-between mb-2">
                                    <span class="text-sm text-gray-700">Kopi Latte</span>
                                    <span class="text-sm font-semibold text-gray-800">64%</span>
                                </div>
                                <div class="w-full bg-gray-200 rounded-full h-3">
                                    <div class="bg-green-500 h-3 rounded-full" style="width: 64%"></div>
                                </div>
                            </div>
                            <div>
                                <div class="flex justify-between mb-2">
                                    <span class="text-sm text-gray-700">Matcha Latte</span>
                                    <span class="text-sm font-semibold text-gray-800">58%</span>
                                </div>
                                <div class="w-full bg-gray-200 rounded-full h-3">
                                    <div class="bg-green-500 h-3 rounded-full" style="width: 58%"></div>
                                </div>
                            </div>
                        </div>

                        <div class="bg-green-50 border border-green-200 rounded-lg p-4">
                            <div class="flex items-start gap-2">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2" class="flex-shrink-0 mt-0.5">
                                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                                    <polyline points="22 4 12 14.01 9 11.01"/>
                                </svg>
                                <div>
                                    <h5 class="font-semibold text-green-800 text-sm mb-1">Insight</h5>
                                    <p class="text-xs text-green-700">High repeat rates indicate strong customer loyalty for these products</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Seasonal Revenue Trends -->
                    <div class="bg-white border border-gray-200 rounded-xl p-6">
                        <h3 class="text-lg font-semibold text-gray-800 mb-4">Seasonal Revenue Trends</h3>
                        
                        <!-- Line Chart Placeholder -->
                        <div class="mb-4 h-48 relative">
                            <svg class="w-full h-full" viewBox="0 0 400 150">
                                <polyline points="20,100 80,90 140,80 200,60 260,70 320,50 380,45" 
                                    fill="none" stroke="#a855f7" stroke-width="3"/>
                                <circle cx="20" cy="100" r="4" fill="#a855f7"/>
                                <circle cx="80" cy="90" r="4" fill="#a855f7"/>
                                <circle cx="140" cy="80" r="4" fill="#a855f7"/>
                                <circle cx="200" cy="60" r="4" fill="#a855f7"/>
                                <circle cx="260" cy="70" r="4" fill="#a855f7"/>
                                <circle cx="320" cy="50" r="4" fill="#a855f7"/>
                                <circle cx="380" cy="45" r="4" fill="#a855f7"/>
                            </svg>
                            <div class="flex justify-between text-xs text-gray-500 mt-2">
                                <span>Sep</span>
                                <span>Oct</span>
                                <span>Nov</span>
                                <span>Dec</span>
                                <span>Jan</span>
                                <span>Feb</span>
                            </div>
                        </div>

                        <div class="bg-purple-50 border border-purple-200 rounded-lg p-4">
                            <div class="flex items-start gap-2">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#a855f7" stroke-width="2" class="flex-shrink-0 mt-0.5">
                                    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
                                    <polyline points="17 6 23 6 23 12"/>
                                </svg>
                                <div>
                                    <h5 class="font-semibold text-purple-800 text-sm mb-1">Peak Season</h5>
                                    <p class="text-xs text-purple-700">December shows highest revenue at Rp 14.2M (+20% vs average)</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
};
