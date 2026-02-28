const DashboardPage = {
    // Dashboard Page Component
    render: () => {
        return `
            <div class="w-full space-y-6 text-left">
                <!-- Stats Cards -->
                <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div class="bg-blue-500 text-white p-6 rounded-xl text-left">
                        <div class="flex justify-between items-start mb-3">
                            <p class="text-xs opacity-90">Total Revenue</p>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="opacity-70">
                                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                                <polyline points="17 6 23 6 23 12"></polyline>
                            </svg>
                        </div>
                        <h3 class="text-3xl font-bold mb-1">Rp 7.08M</h3>
                        <p class="text-xs opacity-75">+12% from last month</p>
                    </div>
                    <div class="bg-green-500 text-white p-6 rounded-xl text-left">
                        <div class="flex justify-between items-start mb-3">
                            <p class="text-xs opacity-90">Total Customers</p>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="opacity-70">
                                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                <circle cx="9" cy="7" r="4" />
                                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                            </svg>
                        </div>
                        <h3 class="text-3xl font-bold mb-1">12</h3>
                        <p class="text-xs opacity-75">+2 active, 2 dormant</p>
                    </div>
                    <div class="bg-purple-500 text-white p-6 rounded-xl text-left">
                        <div class="flex justify-between items-start mb-3">
                            <p class="text-xs opacity-90">WhatsApp Campaigns</p>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="opacity-70">
                                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                            </svg>
                        </div>
                        <h3 class="text-3xl font-bold mb-1">5</h3>
                        <p class="text-xs opacity-75">78 conversions total</p>
                    </div>
                    <div class="bg-orange-500 text-white p-6 rounded-xl text-left">
                        <div class="flex justify-between items-start mb-3">
                            <p class="text-xs opacity-90">Avg. CLV</p>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="opacity-70">
                                <line x1="18" y1="20" x2="18" y2="10" />
                                <line x1="12" y1="20" x2="12" y2="4" />
                                <line x1="6" y1="20" x2="6" y2="14" />
                            </svg>
                        </div>
                        <h3 class="text-3xl font-bold mb-1">Rp 1.14M</h3>
                        <p class="text-xs opacity-75">Per customer lifetime</p>
                    </div>
                </div>

                <!-- Main Features -->
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div onclick="showContent(2)" class="bg-white border border-gray-200 p-6 rounded-xl hover:shadow-lg transition cursor-pointer">
                        <div class="flex items-start gap-3">
                            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#6b7280" stroke-width="2">
                                <circle cx="9" cy="21" r="1" />
                                <circle cx="20" cy="21" r="1" />
                                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                            </svg>
                            <div>
                                <h4 class="font-semibold text-gray-800 mb-2">POS Terminal</h4>
                                <p class="text-sm text-gray-600">Process sales and automatically send receipts via WhatsApp. Customer data is saved to CRM.</p>
                            </div>
                        </div>
                    </div>
                    <div onclick="showContent(3)" class="bg-white border border-gray-200 p-6 rounded-xl hover:shadow-lg transition cursor-pointer">
                        <div class="flex items-start gap-3">
                            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#6b7280" stroke-width="2">
                                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                <circle cx="9" cy="7" r="4" />
                                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                            </svg>
                            <div>
                                <h4 class="font-semibold text-gray-800 mb-2">Customer Database</h4>
                                <p class="text-sm text-gray-600">View and segment customers by purchase behavior, frequency, and transaction value.</p>
                            </div>
                        </div>
                    </div>
                    <div onclick="showContent(4)" class="bg-white border border-gray-200 p-6 rounded-xl hover:shadow-lg transition cursor-pointer">
                        <div class="flex items-start gap-3">
                            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#6b7280" stroke-width="2">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                <circle cx="12" cy="10" r="3" />
                            </svg>
                            <div>
                                <h4 class="font-semibold text-gray-800 mb-2">Geolocation Map</h4>
                                <p class="text-sm text-gray-600">Visualize customer distribution and identify expansion opportunities by location.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div onclick="showContent(5)" class="bg-white border border-gray-200 p-6 rounded-xl hover:shadow-lg transition cursor-pointer">
                        <div class="flex items-start gap-3">
                            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#6b7280" stroke-width="2">
                                <line x1="18" y1="20" x2="18" y2="10" />
                                <line x1="12" y1="20" x2="12" y2="4" />
                                <line x1="6" y1="20" x2="6" y2="14" />
                            </svg>
                            <div>
                                <h4 class="font-semibold text-gray-800 mb-2">AI Analytics</h4>
                                <p class="text-sm text-gray-600">Product analytics, market basket analysis, and AI-powered sales recommendations.</p>
                            </div>
                        </div>
                    </div>
                    <div onclick="showContent(6)" class="bg-white border border-gray-200 p-6 rounded-xl hover:shadow-lg transition cursor-pointer">
                        <div class="flex items-start gap-3">
                            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#6b7280" stroke-width="2">
                                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                            </svg>
                            <div>
                                <h4 class="font-semibold text-gray-800 mb-2">WhatsApp Marketing</h4>
                                <p class="text-sm text-gray-600">Create targeted campaigns and track delivery, read rates, and conversions.</p>
                            </div>
                        </div>
                    </div>
                    <div onclick="showContent(7)" class="bg-white border border-gray-200 p-6 rounded-xl hover:shadow-lg transition cursor-pointer">
                        <div class="flex items-start gap-3">
                            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#f97316" stroke-width="2">
                                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                                <polyline points="17 6 23 6 23 12"></polyline>
                            </svg>
                            <div>
                                <h4 class="font-semibold text-gray-800 mb-2">CLV Engine</h4>
                                <p class="text-sm text-gray-600">Calculate customer lifetime value and identify high-value retention opportunities.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Key Features -->
                <div class="bg-white border border-gray-200 p-6 rounded-xl">
                    <h3 class="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                        </svg>
                        Key Features
                    </h3>
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div class="bg-blue-50 p-4 rounded-lg">
                            <div class="flex items-start gap-3 mb-2">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2" class="flex-shrink-0">
                                    <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                                    <line x1="12" y1="18" x2="12.01" y2="18" />
                                </svg>
                                <div>
                                    <h5 class="font-semibold text-gray-800 mb-1">WhatsApp Receipt Automation</h5>
                                    <p class="text-sm text-gray-600">Automatic receipt delivery and customer data capture via WhatsApp</p>
                                </div>
                            </div>
                        </div>
                        <div class="bg-orange-50 p-4 rounded-lg">
                            <div class="flex items-start gap-3 mb-2">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f97316" stroke-width="2" class="flex-shrink-0">
                                    <line x1="18" y1="20" x2="18" y2="10" />
                                    <line x1="12" y1="20" x2="12" y2="4" />
                                    <line x1="6" y1="20" x2="6" y2="14" />
                                </svg>
                                <div>
                                    <h5 class="font-semibold text-gray-800 mb-1">AI Product Analytics</h5>
                                    <p class="text-sm text-gray-600">Market basket analysis and intelligent bundling recommendations</p>
                                </div>
                            </div>
                        </div>
                        <div class="bg-green-50 p-4 rounded-lg">
                            <div class="flex items-start gap-3 mb-2">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2" class="flex-shrink-0">
                                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                    <circle cx="9" cy="7" r="4" />
                                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                                </svg>
                                <div>
                                    <h5 class="font-semibold text-gray-800 mb-1">Smart Segmentation</h5>
                                    <p class="text-sm text-gray-600">Automatic customer segmentation based on behavior and value</p>
                                </div>
                            </div>
                        </div>
                        <div class="bg-purple-50 p-4 rounded-lg">
                            <div class="flex items-start gap-3 mb-2">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#a855f7" stroke-width="2" class="flex-shrink-0">
                                    <circle cx="12" cy="12" r="10" />
                                    <polyline points="12 6 12 12 16 14" />
                                </svg>
                                <div>
                                    <h5 class="font-semibold text-gray-800 mb-1">Campaign Automation</h5>
                                    <p class="text-sm text-gray-600">Scheduled WhatsApp campaigns with performance tracking</p>
                                </div>
                            </div>
                        </div>
                        <div class="bg-pink-50 p-4 rounded-lg">
                            <div class="flex items-start gap-3 mb-2">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ec4899" stroke-width="2" class="flex-shrink-0">
                                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                    <circle cx="12" cy="10" r="3" />
                                </svg>
                                <div>
                                    <h5 class="font-semibold text-gray-800 mb-1">Geolocation Intelligence</h5>
                                    <p class="text-sm text-gray-600">Customer clustering and area-based expansion insights</p>
                                </div>
                            </div>
                        </div>
                        <div class="bg-yellow-50 p-4 rounded-lg">
                            <div class="flex items-start gap-3 mb-2">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#eab308" stroke-width="2" class="flex-shrink-0">
                                    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                                    <polyline points="17 6 23 6 23 12"></polyline>
                                </svg>
                                <div>
                                    <h5 class="font-semibold text-gray-800 mb-1">CLV Prediction</h5>
                                    <p class="text-sm text-gray-600">Lifetime value calculation and retention strategy recommendations</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
};
