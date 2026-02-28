// Messages Page Component
const MessagesPage = {
    render: () => {
        return `
            <div class="w-full space-y-6 text-left">
                <!-- Stats Cards -->
                <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div class="bg-white border border-gray-200 p-6 rounded-xl">
                        <div class="flex justify-between items-start mb-3">
                            <p class="text-xs text-gray-500">Messages Sent</p>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2">
                                <line x1="22" y1="2" x2="11" y2="13"/>
                                <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                            </svg>
                        </div>
                        <h3 class="text-3xl font-bold text-gray-800">350</h3>
                    </div>
                    <div class="bg-white border border-gray-200 p-6 rounded-xl">
                        <div class="flex justify-between items-start mb-3">
                            <p class="text-xs text-gray-500">Delivered</p>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2">
                                <polyline points="20 6 9 17 4 12"/>
                            </svg>
                        </div>
                        <h3 class="text-3xl font-bold text-green-600">342</h3>
                    </div>
                    <div class="bg-white border border-gray-200 p-6 rounded-xl">
                        <div class="flex justify-between items-start mb-3">
                            <p class="text-xs text-gray-500">Read</p>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#a855f7" stroke-width="2">
                                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                            </svg>
                        </div>
                        <h3 class="text-3xl font-bold text-purple-600">283</h3>
                    </div>
                    <div class="bg-white border border-gray-200 p-6 rounded-xl">
                        <div class="flex justify-between items-start mb-3">
                            <p class="text-xs text-gray-500">Conversions</p>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f97316" stroke-width="2">
                                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
                                <polyline points="17 6 23 6 23 12"/>
                            </svg>
                        </div>
                        <h3 class="text-3xl font-bold text-orange-600">78</h3>
                    </div>
                </div>

                <!-- Create New Campaign -->
                <div class="bg-white border border-gray-200 rounded-xl p-6">
                    <h3 class="text-lg font-semibold text-gray-800 mb-4">Create New Campaign</h3>
                    
                    <div class="space-y-4">
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Campaign Name</label>
                            <input type="text" placeholder="e.g., Weekend Flash Sale" class="w-full px-4 py-2 bg-gray-50 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none text-sm">
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Target Segment</label>
                            <select class="w-full px-4 py-2 bg-gray-50 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none text-sm">
                                <option>All (12 customers)</option>
                                <option>VIP</option>
                                <option>High Value</option>
                                <option>Medium Value</option>
                                <option>New Customer</option>
                                <option>At Risk</option>
                            </select>
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Schedule Date & Time</label>
                            <input type="datetime-local" class="w-full px-4 py-2 bg-gray-50 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none text-sm">
                        </div>
                        
                        <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
                            <div class="flex items-start gap-2">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2" class="flex-shrink-0 mt-0.5">
                                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                                    <circle cx="9" cy="7" r="4"/>
                                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                                    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                                </svg>
                                <div>
                                    <h5 class="font-semibold text-blue-800 text-sm mb-1">Target Audience</h5>
                                    <p class="text-xs text-blue-700">This campaign will reach 12 customers</p>
                                </div>
                            </div>
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Message Content</label>
                            <textarea rows="4" placeholder="Write your WhatsApp message here... Use emojis to make it engaging!" class="w-full px-4 py-2 bg-gray-50 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none text-sm"></textarea>
                        </div>
                        
                        <button class="w-full bg-gray-800 hover:bg-gray-900 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <circle cx="12" cy="12" r="10"/>
                                <polyline points="12 6 12 12 16 14"/>
                            </svg>
                            Schedule Campaign
                        </button>
                    </div>
                </div>

                <!-- Campaign History -->
                <div class="bg-white border border-gray-200 rounded-xl p-6">
                    <h3 class="text-lg font-semibold text-gray-800 mb-4">Campaign History</h3>
                    
                    <div class="space-y-4">
                        <!-- Campaign 1 -->
                        <div class="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                            <div class="flex items-start justify-between mb-3">
                                <div>
                                    <h4 class="font-semibold text-gray-800 mb-1">Weekend Promo - High Value Customers</h4>
                                    <p class="text-xs text-gray-500">Target: High Value • Scheduled: 28/12/2025</p>
                                </div>
                                <span class="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">scheduled</span>
                            </div>
                            <p class="text-sm text-gray-600 mb-3">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="inline mr-1">
                                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                                </svg>
                                Special Weekend Promo! Get 20% off on all beverages. Valid this Saturday & Sunday!
                            </p>
                        </div>

                        <!-- Campaign 2 -->
                        <div class="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                            <div class="flex items-start justify-between mb-3">
                                <div>
                                    <h4 class="font-semibold text-gray-800 mb-1">Re-engagement Campaign - Dormant</h4>
                                    <p class="text-xs text-gray-500">Target: At Risk • Scheduled: 1/1/2026</p>
                                </div>
                                <span class="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">scheduled</span>
                            </div>
                            <p class="text-sm text-gray-600 mb-3">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="inline mr-1">
                                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                                </svg>
                                We miss you! Come back and enjoy a FREE pastry with any coffee purchase. Valid for 7 days.
                            </p>
                        </div>

                        <!-- Campaign 3 -->
                        <div class="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                            <div class="flex items-start justify-between mb-3">
                                <div>
                                    <h4 class="font-semibold text-gray-800 mb-1">New Product Launch</h4>
                                    <p class="text-xs text-gray-500">Target: All • Scheduled: 15/12/2025</p>
                                </div>
                                <span class="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">sent</span>
                            </div>
                            <p class="text-sm text-gray-600 mb-3">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="inline mr-1">
                                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                                </svg>
                                Introducing our new Matcha Series! Try it today and get 15% off. Tell your friends!
                            </p>
                            <div class="grid grid-cols-5 gap-2 pt-3 border-t border-gray-100">
                                <div class="text-center bg-blue-50 p-2 rounded">
                                    <p class="text-xs text-gray-500 mb-1">Sent</p>
                                    <p class="text-lg font-bold text-blue-600">256</p>
                                </div>
                                <div class="text-center bg-green-50 p-2 rounded">
                                    <p class="text-xs text-gray-500 mb-1">Delivered</p>
                                    <p class="text-lg font-bold text-green-600">244</p>
                                </div>
                                <div class="text-center bg-purple-50 p-2 rounded">
                                    <p class="text-xs text-gray-500 mb-1">Read</p>
                                    <p class="text-lg font-bold text-purple-600">198</p>
                                </div>
                                <div class="text-center bg-orange-50 p-2 rounded">
                                    <p class="text-xs text-gray-500 mb-1">Conversions</p>
                                    <p class="text-lg font-bold text-orange-600">67</p>
                                </div>
                                <div class="text-center bg-yellow-50 p-2 rounded">
                                    <p class="text-xs text-gray-500 mb-1">ROI</p>
                                    <p class="text-lg font-bold text-yellow-600">340%</p>
                                </div>
                            </div>
                        </div>

                        <!-- Campaign 4 -->
                        <div class="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                            <div class="flex items-start justify-between mb-3">
                                <div>
                                    <h4 class="font-semibold text-gray-800 mb-1">VIP Exclusive Offer</h4>
                                    <p class="text-xs text-gray-500">Target: VIP • Scheduled: 10/12/2025</p>
                                </div>
                                <span class="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">sent</span>
                            </div>
                            <p class="text-sm text-gray-600 mb-3">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="inline mr-1">
                                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                                </svg>
                                VIP Exclusive! Buy 1 get 1 FREE on all menu items. Valid this month for our loyal customers!
                            </p>
                            <div class="grid grid-cols-5 gap-2 pt-3 border-t border-gray-100">
                                <div class="text-center bg-blue-50 p-2 rounded">
                                    <p class="text-xs text-gray-500 mb-1">Sent</p>
                                    <p class="text-lg font-bold text-blue-600">12</p>
                                </div>
                                <div class="text-center bg-green-50 p-2 rounded">
                                    <p class="text-xs text-gray-500 mb-1">Delivered</p>
                                    <p class="text-lg font-bold text-green-600">12</p>
                                </div>
                                <div class="text-center bg-purple-50 p-2 rounded">
                                    <p class="text-xs text-gray-500 mb-1">Read</p>
                                    <p class="text-lg font-bold text-purple-600">11</p>
                                </div>
                                <div class="text-center bg-orange-50 p-2 rounded">
                                    <p class="text-xs text-gray-500 mb-1">Conversions</p>
                                    <p class="text-lg font-bold text-orange-600">8</p>
                                </div>
                                <div class="text-center bg-yellow-50 p-2 rounded">
                                    <p class="text-xs text-gray-500 mb-1">ROI</p>
                                    <p class="text-lg font-bold text-yellow-600">520%</p>
                                </div>
                            </div>
                        </div>

                        <!-- Campaign 5 -->
                        <div class="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                            <div class="flex items-start justify-between mb-3">
                                <div>
                                    <h4 class="font-semibold text-gray-800 mb-1">Valentine Special</h4>
                                    <p class="text-xs text-gray-500">Target: Medium Value • Scheduled: 14/2/2025</p>
                                </div>
                                <span class="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">sent</span>
                            </div>
                            <p class="text-sm text-gray-600 mb-3">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="inline mr-1">
                                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                                </svg>
                                Valentine Special: Couple package 2 beverages + 2 desserts for only Rp 99.000!
                            </p>
                            <div class="grid grid-cols-5 gap-2 pt-3 border-t border-gray-100">
                                <div class="text-center bg-blue-50 p-2 rounded">
                                    <p class="text-xs text-gray-500 mb-1">Sent</p>
                                    <p class="text-lg font-bold text-blue-600">87</p>
                                </div>
                                <div class="text-center bg-green-50 p-2 rounded">
                                    <p class="text-xs text-gray-500 mb-1">Delivered</p>
                                    <p class="text-lg font-bold text-green-600">82</p>
                                </div>
                                <div class="text-center bg-purple-50 p-2 rounded">
                                    <p class="text-xs text-gray-500 mb-1">Read</p>
                                    <p class="text-lg font-bold text-purple-600">71</p>
                                </div>
                                <div class="text-center bg-orange-50 p-2 rounded">
                                    <p class="text-xs text-gray-500 mb-1">Conversions</p>
                                    <p class="text-lg font-bold text-orange-600">34</p>
                                </div>
                                <div class="text-center bg-yellow-50 p-2 rounded">
                                    <p class="text-xs text-gray-500 mb-1">ROI</p>
                                    <p class="text-lg font-bold text-yellow-600">410%</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- WhatsApp Marketing Best Practices -->
                <div class="bg-white border border-gray-200 rounded-xl p-6">
                    <h3 class="text-lg font-semibold text-gray-800 mb-4">WhatsApp Marketing Best Practices</h3>
                    
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div class="bg-green-50 border border-green-200 rounded-lg p-4">
                            <div class="flex items-start gap-3">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2" class="flex-shrink-0">
                                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                                    <circle cx="9" cy="7" r="4"/>
                                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                                    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                                </svg>
                                <div>
                                    <h5 class="font-semibold text-green-800 mb-1">Personalization</h5>
                                    <p class="text-xs text-green-700">Use customer names and segment-specific offers for better engagement</p>
                                </div>
                            </div>
                        </div>

                        <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
                            <div class="flex items-start gap-3">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2" class="flex-shrink-0">
                                    <circle cx="12" cy="12" r="10"/>
                                    <polyline points="12 6 12 12 16 14"/>
                                </svg>
                                <div>
                                    <h5 class="font-semibold text-blue-800 mb-1">Timing</h5>
                                    <p class="text-xs text-blue-700">Send messages during business hours (9 AM - 9 PM) for best results</p>
                                </div>
                            </div>
                        </div>

                        <div class="bg-purple-50 border border-purple-200 rounded-lg p-4">
                            <div class="flex items-start gap-3">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#a855f7" stroke-width="2" class="flex-shrink-0">
                                    <path d="M22 2L11 13"/>
                                    <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                                </svg>
                                <div>
                                    <h5 class="font-semibold text-purple-800 mb-1">Clear CTA</h5>
                                    <p class="text-xs text-purple-700">Include clear call-to-action and easy redemption options</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
};
