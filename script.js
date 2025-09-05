// Operations Research Case Study - Fabrics and Fall Fashions
// Ahmed Abdulla Alshehhi - ID 201411406

// Remove UTM parameters from URL
function removeUTMParameters() {
    if (window.history && window.history.replaceState) {
        const url = new URL(window.location);
        const utmParams = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'utm_id', 'utm_source_platform', 'utm_creative_format', 'utm_marketing_tactic'];
        
        let hasUTMParams = false;
        utmParams.forEach(param => {
            if (url.searchParams.has(param)) {
                url.searchParams.delete(param);
                hasUTMParams = true;
            }
        });
        
        // Also remove other common tracking parameters
        const trackingParams = [
            'fbclid', 'gclid', 'ref', 'source', 'campaign', 'medium', 'content', 'term',
            'mc_cid', 'mc_eid', 'hsCtaTracking', 'hsCtaTrackingId', 'hsCtaTrackingId',
            'yclid', 'msclkid', 'trk', 'trk2', 'clickid', 'affiliate_id', 'partner_id',
            'promo', 'promocode', 'discount', 'coupon', 'offer', 'deal', 'sale',
            'utm_placement', 'utm_network', 'utm_device', 'utm_adgroup', 'utm_keyword'
        ];
        trackingParams.forEach(param => {
            if (url.searchParams.has(param)) {
                url.searchParams.delete(param);
                hasUTMParams = true;
            }
        });
        
        // Update URL without UTM parameters
        if (hasUTMParams) {
            window.history.replaceState({}, document.title, url.pathname + url.search);
        }
    }
}

// Anti-copy protection
document.addEventListener('DOMContentLoaded', function() {
    // Remove UTM parameters from URL
    removeUTMParameters();
    
    // Disable right-click context menu
    document.addEventListener('contextmenu', function(e) {
        e.preventDefault();
        return false;
    });

    // Disable text selection
    document.addEventListener('selectstart', function(e) {
        e.preventDefault();
        return false;
    });

    // Disable copy keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Disable Ctrl+A, Ctrl+C, Ctrl+X, Ctrl+V, Ctrl+S
        if (e.ctrlKey && (e.key === 'a' || e.key === 'c' || e.key === 'x' || e.key === 'v' || e.key === 's')) {
            e.preventDefault();
            return false;
        }
        // Disable F12 (Developer Tools)
        if (e.key === 'F12') {
            e.preventDefault();
            return false;
        }
    });

    // Disable drag and drop
    document.addEventListener('dragstart', function(e) {
        e.preventDefault();
        return false;
    });

    // Disable screenshots and screen recording
    disableScreenshots();

    // Initialize the application
    initializeApp();
});

// Integrated Excel data for all scenarios
const scenarioData = {
    'base': {
        name: 'Base Scenario (Full Refunds)',
        description: 'Profit-max plan with full refunds for unused materials',
        items: {
            'TW': 12500,
            'CS': 4000,
            'SB': 7000,
            'SC separate': 8000,
            'TS': 10333.33,
            'WB': 3000,
            'VP': 0,
            'CtS': 0,
            'CtM separate': 60000,
            'VS': 6000,
            'BB': 6222.22
        },
        profit: 7735166.67,
        bindingResources: ['Wool', 'Acetate', 'Silk', 'Rayon', 'Cotton'],
        notes: 'SC total equals 7,000 from SB plus 8,000 separate equals 15,000 cap. Cotton flows almost entirely to CtM separate because 33.75 per unit on 0.5 yard is attractive and uncapped.'
    },
    'no-refund': {
        name: 'No Refund on Velvet',
        description: 'Velvet cost becomes sunk once purchased',
        items: {
            'TW': 12500,
            'CS': 4000,
            'SB': 7000,
            'SC separate': 8000,
            'TS': 5444.44,
            'WB': 3000,
            'VP': 3666.67,
            'CtS': 0,
            'CtM separate': 60000,
            'VS': 6000,
            'BB': 12740.74
        },
        profit: 7947055.56,
        bindingResources: ['Wool', 'Acetate', 'Silk', 'Rayon', 'Cotton', 'Velvet'],
        notes: 'Velvet now fully used. Acetate binds and is reallocated toward VP. To free acetate, TS drops and rayon shifts into BB.'
    },
    'extra-acetate': {
        name: 'Extra 10,000 yards of Acetate',
        description: 'Additional acetate availability increases production capacity',
        items: {
            'TW': 12500,
            'CS': 4000,
            'SB': 7000,
            'SC separate': 8000,
            'TS': 15000,
            'WB': 3000,
            'VP': 1500,
            'CtS': 0,
            'CtM separate': 60000,
            'VS': 6000,
            'BB': 0
        },
        profit: 8442000,
        bindingResources: ['Wool', 'Silk', 'Rayon', 'Cotton', 'Velvet'],
        notes: 'More acetate lets you expand TS heavily and add some VP. Rayon becomes the limiter. BB drops to zero because TS uses rayon more profitably.'
    },
    'wb-labor': {
        name: 'WB Labor +80 per Blazer',
        description: 'Increased labor cost for wool blazers',
        items: {
            'TW': 12500,
            'CS': 4000,
            'SB': 7000,
            'SC separate': 8000,
            'TS': 10333.33,
            'WB': 3000,
            'VP': 0,
            'CtS': 0,
            'CtM separate': 60000,
            'VS': 6000,
            'BB': 6222.22
        },
        profit: 7495166.67,
        bindingResources: ['Wool', 'Acetate', 'Silk', 'Rayon', 'Cotton'],
        notes: 'WB unit margin drops from 155.25 to 75.25. The mix does not change. Profit falls by 80 times 3,000 equals 240,000.'
    },
    'november-sale': {
        name: 'November Sale (60% Price)',
        description: 'Unlimited November sale at 60 percent price',
        items: {
            'TW': 12500,
            'CS': 4000,
            'SB': 7000,
            'SC separate': 8000,
            'TS': 10333.33,
            'WB': 3000,
            'VP': 0,
            'CtS': 0,
            'CtM separate': 60000,
            'VS': 6000,
            'BB': 6222.22
        },
        profit: 7735166.67,
        bindingResources: ['Wool', 'Acetate', 'Silk', 'Rayon', 'Cotton'],
        notes: 'Sale margins are weak or negative for the capped items. The model produces no sale units. The plan equals part b.'
    }
};

// Additional integrated data from Excel files
const excelData = {
    // Unit margins from the case study
    unitMargins: {
        'TW': 113,
        'CS': 207,
        'SB': 114, // paired with one SC
        'SC separate': 53.5,
        'TS': 143.25,
        'WB': 155.25,
        'VP': 136,
        'CtS': 100, // paired with one CtM
        'CtM separate': 33.75,
        'VS': 22,
        'BB': 26.625
    },
    
    // Material constraints
    materialConstraints: {
        'Wool': { usage: '3 TW + 2.5 WB', available: 45000 },
        'Acetate': { usage: '2 CS + 1.5 TS + 1.5 WB + 2 VP', available: 28000 },
        'Cashmere': { usage: '1.5 CS', available: 9000 },
        'Silk': { usage: '2 SB + 0.5 SC_sep', available: 18000 },
        'Rayon': { usage: '2 TS + 1.5 BB', available: 30000 },
        'Velvet': { usage: '3 VP + 1.5 VS', available: 20000 },
        'Cotton': { usage: '2 CtS + 0.5 CtM_sep', available: 30000 }
    },
    
    // Demand and policy constraints
    demandConstraints: {
        'VP': { type: '≤', limit: 5500 },
        'VS': { type: '≤', limit: 6000 },
        'CS': { type: '≤', limit: 4000 },
        'SB': { type: '≤', limit: 12000 },
        'SC total': { type: '≤', limit: 15000 },
        'TW': { type: '≥', limit: 4200 },
        'WB': { type: '≥', limit: 3000 },
        'TS': { type: '≥', limit: 2800 }
    }
};

let currentScenario = null;
let chart = null;

// Initialize the application
function initializeApp() {
    // Initialize chart
    initializeChart();
    
    // Load base scenario by default
    loadScenario('base');
    
    // Display additional data sections
    displayUnitMargins();
    displayConstraints();
}

// Toggle answer visibility
function toggleAnswer(answerId) {
    const answer = document.getElementById(answerId);
    if (answer) {
        answer.classList.toggle('hidden');
    }
}

// Display unit margins data
function displayUnitMargins() {
    const marginsContainer = document.getElementById('unitMargins');
    if (!marginsContainer) return;
    
    let tableHTML = `
        <h4 class="text-lg font-semibold mb-3">Unit Margins (Dollars per Unit)</h4>
        <div class="overflow-x-auto">
            <table class="min-w-full table-auto border-collapse border border-gray-300">
                <thead class="bg-gray-100">
                    <tr>
                        <th class="border border-gray-300 px-4 py-2 text-left">Item</th>
                        <th class="border border-gray-300 px-4 py-2 text-right">Unit Margin ($)</th>
                        <th class="border border-gray-300 px-4 py-2 text-left">Notes</th>
                    </tr>
                </thead>
                <tbody>
    `;
    
    for (const [item, margin] of Object.entries(excelData.unitMargins)) {
        let notes = '';
        if (item === 'SB') notes = 'Paired with one SC using zero silk';
        if (item === 'CtS') notes = 'Paired with one CtM using zero cotton';
        
        tableHTML += `
            <tr>
                <td class="border border-gray-300 px-4 py-2 font-semibold">${item}</td>
                <td class="border border-gray-300 px-4 py-2 text-right">$${margin}</td>
                <td class="border border-gray-300 px-4 py-2 text-sm text-gray-600">${notes}</td>
            </tr>
        `;
    }
    
    tableHTML += `
                </tbody>
            </table>
        </div>
    `;
    
    marginsContainer.innerHTML = tableHTML;
}

// Display constraints data
function displayConstraints() {
    const constraintsContainer = document.getElementById('constraints');
    if (!constraintsContainer) return;
    
    let constraintsHTML = `
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
                <h4 class="text-lg font-semibold mb-3">Material Constraints</h4>
                <div class="overflow-x-auto">
                    <table class="min-w-full table-auto border-collapse border border-gray-300">
                        <thead class="bg-gray-100">
                            <tr>
                                <th class="border border-gray-300 px-4 py-2 text-left">Material</th>
                                <th class="border border-gray-300 px-4 py-2 text-left">Usage</th>
                                <th class="border border-gray-300 px-4 py-2 text-right">Available (yards)</th>
                            </tr>
                        </thead>
                        <tbody>
    `;
    
    for (const [material, data] of Object.entries(excelData.materialConstraints)) {
        constraintsHTML += `
            <tr>
                <td class="border border-gray-300 px-4 py-2 font-semibold">${material}</td>
                <td class="border border-gray-300 px-4 py-2 text-sm">${data.usage}</td>
                <td class="border border-gray-300 px-4 py-2 text-right">${data.available.toLocaleString()}</td>
            </tr>
        `;
    }
    
    constraintsHTML += `
                        </tbody>
                    </table>
                </div>
            </div>
            
            <div>
                <h4 class="text-lg font-semibold mb-3">Demand & Policy Constraints</h4>
                <div class="overflow-x-auto">
                    <table class="min-w-full table-auto border-collapse border border-gray-300">
                        <thead class="bg-gray-100">
                            <tr>
                                <th class="border border-gray-300 px-4 py-2 text-left">Item</th>
                                <th class="border border-gray-300 px-4 py-2 text-center">Type</th>
                                <th class="border border-gray-300 px-4 py-2 text-right">Limit</th>
                            </tr>
                        </thead>
                        <tbody>
    `;
    
    for (const [item, constraint] of Object.entries(excelData.demandConstraints)) {
        constraintsHTML += `
            <tr>
                <td class="border border-gray-300 px-4 py-2 font-semibold">${item}</td>
                <td class="border border-gray-300 px-4 py-2 text-center">${constraint.type}</td>
                <td class="border border-gray-300 px-4 py-2 text-right">${constraint.limit.toLocaleString()}</td>
            </tr>
        `;
    }
    
    constraintsHTML += `
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;
    
    constraintsContainer.innerHTML = constraintsHTML;
}

// Load predefined scenario
function loadScenario(scenarioKey) {
    const scenario = scenarioData[scenarioKey];
    if (scenario) {
        currentScenario = scenario;
        displayResults(scenario, scenario.name);
        updateChart();
    }
}

// Display analysis results
function displayResults(data, title) {
    const resultsDiv = document.getElementById('results');
    const productionTableDiv = document.getElementById('productionTable');
    const profitDisplayDiv = document.getElementById('profitDisplay');
    const bindingResourcesDiv = document.getElementById('bindingResources');
    
    if (!resultsDiv || !productionTableDiv || !profitDisplayDiv || !bindingResourcesDiv) return;
    
    // Show results section
    resultsDiv.classList.remove('hidden');
    
    // Create production plan table
    let tableHTML = `
        <div class="mb-4">
            <h4 class="text-xl font-semibold text-gray-800 mb-2">${title}</h4>
            ${data.description ? `<p class="text-gray-600 mb-3">${data.description}</p>` : ''}
        </div>
        <div class="overflow-x-auto">
            <table class="min-w-full table-auto border-collapse border border-gray-300">
                <thead class="bg-gray-100">
                    <tr>
                        <th class="border border-gray-300 px-4 py-2 text-left">Item</th>
                        <th class="border border-gray-300 px-4 py-2 text-right">Units</th>
                        <th class="border border-gray-300 px-4 py-2 text-right">Unit Margin ($)</th>
                        <th class="border border-gray-300 px-4 py-2 text-right">Total Contribution ($)</th>
                    </tr>
                </thead>
                <tbody>
    `;
    
    for (const [item, quantity] of Object.entries(data.items)) {
        const unitMargin = excelData.unitMargins[item] || 0;
        const totalContribution = quantity * unitMargin;
        
        tableHTML += `
            <tr>
                <td class="border border-gray-300 px-4 py-2 font-semibold">${item}</td>
                <td class="border border-gray-300 px-4 py-2 text-right">${quantity.toLocaleString()}</td>
                <td class="border border-gray-300 px-4 py-2 text-right">$${unitMargin}</td>
                <td class="border border-gray-300 px-4 py-2 text-right font-semibold">$${totalContribution.toLocaleString()}</td>
            </tr>
        `;
    }
    
    tableHTML += `
                </tbody>
            </table>
        </div>
    `;
    
    productionTableDiv.innerHTML = tableHTML;
    
    // Display profit
    profitDisplayDiv.innerHTML = `
        <div class="bg-green-50 border border-green-200 rounded-lg p-4">
            <h4 class="text-lg font-semibold text-green-800 mb-2">Total Profit</h4>
            <p class="text-2xl font-bold text-green-600">$${data.profit.toLocaleString()}</p>
        </div>
    `;
    
    // Display binding resources and notes
    let resourcesHTML = `
        <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
            <h4 class="text-lg font-semibold text-yellow-800 mb-2">Binding Resources</h4>
            <p class="text-gray-700">${data.bindingResources.join(', ')}</p>
        </div>
    `;
    
    if (data.notes) {
        resourcesHTML += `
            <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 class="text-lg font-semibold text-blue-800 mb-2">Analysis Notes</h4>
                <p class="text-gray-700">${data.notes}</p>
            </div>
        `;
    }
    
    bindingResourcesDiv.innerHTML = resourcesHTML;
}

// Initialize Chart.js chart
function initializeChart() {
    const ctx = document.getElementById('scenarioChart');
    if (!ctx) return;
    
    chart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: Object.keys(scenarioData),
            datasets: [{
                label: 'Profit ($)',
                data: Object.values(scenarioData).map(s => s.profit),
                backgroundColor: [
                    'rgba(59, 130, 246, 0.8)',
                    'rgba(16, 185, 129, 0.8)',
                    'rgba(139, 92, 246, 0.8)',
                    'rgba(245, 158, 11, 0.8)',
                    'rgba(239, 68, 68, 0.8)'
                ],
                borderColor: [
                    'rgba(59, 130, 246, 1)',
                    'rgba(16, 185, 129, 1)',
                    'rgba(139, 92, 246, 1)',
                    'rgba(245, 158, 11, 1)',
                    'rgba(239, 68, 68, 1)'
                ],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Profit Comparison Across Scenarios',
                    font: {
                        size: 16,
                        weight: 'bold'
                    }
                },
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return '$' + value.toLocaleString();
                        }
                    }
                },
                x: {
                    ticks: {
                        maxRotation: 45,
                        minRotation: 0
                    }
                }
            },
            onClick: function(event, elements) {
                if (elements.length > 0) {
                    const index = elements[0].index;
                    const scenarioKeys = Object.keys(scenarioData);
                    const scenarioKey = scenarioKeys[index];
                    loadScenario(scenarioKey);
                }
            }
        }
    });
}

// Update chart when scenario changes
function updateChart() {
    if (chart && currentScenario) {
        // Highlight the current scenario
        chart.data.datasets[0].backgroundColor = Object.keys(scenarioData).map((key, index) => {
            return key === Object.keys(scenarioData).find(k => scenarioData[k] === currentScenario) 
                ? 'rgba(239, 68, 68, 0.8)' 
                : chart.data.datasets[0].backgroundColor[index];
        });
        chart.update();
    }
}

// Utility function to format numbers
function formatNumber(num) {
    return new Intl.NumberFormat('en-US').format(num);
}

// Disable screenshots and screen recording
function disableScreenshots() {
    // Disable Print Screen key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'PrintScreen') {
            e.preventDefault();
            return false;
        }
    });

    // Disable right-click context menu (already implemented above)
    // Disable F12 Developer Tools (already implemented above)
    
    // Add visual deterrents
    addScreenshotProtection();
    
    // Disable common screenshot tools
    disableScreenshotTools();
}

// Add visual elements to deter screenshots
function addScreenshotProtection() {
    // Create overlay that appears on screenshot attempts
    const overlay = document.createElement('div');
    overlay.id = 'screenshot-protection';
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.9);
        color: white;
        display: none;
        justify-content: center;
        align-items: center;
        z-index: 999999;
        font-size: 2rem;
        font-weight: bold;
        text-align: center;
    `;
    overlay.innerHTML = `
        <div>
            <h1>SCREENSHOT NOT ALLOWED</h1>
            <p>This content is protected</p>
            <p>Ahmed Abdulla Alshehhi - ID 201411406</p>
        </div>
    `;
    document.body.appendChild(overlay);

    // Monitor for screenshot attempts
    let screenshotAttempts = 0;
    const maxAttempts = 3;

    // Detect screenshot attempts through various methods
    const detectScreenshot = () => {
        screenshotAttempts++;
        if (screenshotAttempts >= maxAttempts) {
            overlay.style.display = 'flex';
            setTimeout(() => {
                overlay.style.display = 'none';
                screenshotAttempts = 0;
            }, 3000);
        }
    };

    // Monitor window focus changes (common when taking screenshots)
    let isFocused = true;
    window.addEventListener('blur', () => {
        isFocused = false;
        setTimeout(() => {
            if (!isFocused) {
                detectScreenshot();
            }
        }, 100);
    });

    window.addEventListener('focus', () => {
        isFocused = true;
    });

    // Monitor for rapid visibility changes
    let lastVisibilityChange = Date.now();
    document.addEventListener('visibilitychange', () => {
        const now = Date.now();
        if (now - lastVisibilityChange < 1000) {
            detectScreenshot();
        }
        lastVisibilityChange = now;
    });
}

// Disable common screenshot tools
function disableScreenshotTools() {
    // Disable common screenshot keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Windows Snipping Tool (Win + Shift + S)
        if (e.key === 'S' && e.shiftKey && e.metaKey) {
            e.preventDefault();
            showScreenshotWarning();
            return false;
        }
        
        // Windows Game Bar (Win + G)
        if (e.key === 'g' && e.metaKey) {
            e.preventDefault();
            showScreenshotWarning();
            return false;
        }
        
        // Alt + Print Screen
        if (e.key === 'PrintScreen' && e.altKey) {
            e.preventDefault();
            showScreenshotWarning();
            return false;
        }
        
        // Print Screen key
        if (e.key === 'PrintScreen') {
            e.preventDefault();
            showScreenshotWarning();
            return false;
        }
        
        // Windows + Print Screen
        if (e.key === 'PrintScreen' && e.metaKey) {
            e.preventDefault();
            showScreenshotWarning();
            return false;
        }
        
        // Ctrl + Shift + I (Developer Tools)
        if (e.key === 'I' && e.ctrlKey && e.shiftKey) {
            e.preventDefault();
            showScreenshotWarning();
            return false;
        }
        
        // Ctrl + Shift + C (Inspect Element)
        if (e.key === 'C' && e.ctrlKey && e.shiftKey) {
            e.preventDefault();
            showScreenshotWarning();
            return false;
        }
    });

    // Disable right-click context menu (already implemented)
    // Disable text selection (already implemented)
    
    // Add CSS to prevent screenshot tools
    const style = document.createElement('style');
    style.textContent = `
        * {
            -webkit-user-select: none !important;
            -moz-user-select: none !important;
            -ms-user-select: none !important;
            user-select: none !important;
            -webkit-touch-callout: none !important;
        }
        
        /* Disable image dragging */
        img, canvas, svg {
            -webkit-user-drag: none !important;
            -khtml-user-drag: none !important;
            -moz-user-drag: none !important;
            -o-user-drag: none !important;
            user-drag: none !important;
            pointer-events: none !important;
        }
        
        /* Disable text selection on all elements */
        *::selection {
            background: transparent !important;
        }
        
        *::-moz-selection {
            background: transparent !important;
        }
    `;
    document.head.appendChild(style);
}

// Show screenshot warning
function showScreenshotWarning() {
    const overlay = document.getElementById('screenshot-protection');
    if (overlay) {
        overlay.style.display = 'flex';
        setTimeout(() => {
            overlay.style.display = 'none';
        }, 3000);
    }
}

// Additional screenshot protection methods
function addAdvancedScreenshotProtection() {
    // Disable common screenshot browser extensions
    const blockedExtensions = [
        'screenshot', 'capture', 'snip', 'grab', 'shot'
    ];
    
    // Monitor for suspicious activity
    let suspiciousActivity = 0;
    
    // Detect rapid mouse movements (common in screenshot tools)
    let lastMouseMove = Date.now();
    document.addEventListener('mousemove', () => {
        const now = Date.now();
        if (now - lastMouseMove < 50) {
            suspiciousActivity++;
            if (suspiciousActivity > 10) {
                showScreenshotWarning();
                suspiciousActivity = 0;
            }
        }
        lastMouseMove = now;
    });
    
    // Detect rapid keyboard activity
    let lastKeyPress = Date.now();
    document.addEventListener('keydown', () => {
        const now = Date.now();
        if (now - lastKeyPress < 100) {
            suspiciousActivity++;
            if (suspiciousActivity > 5) {
                showScreenshotWarning();
                suspiciousActivity = 0;
            }
        }
        lastKeyPress = now;
    });
    
    // Disable common screenshot APIs
    if (navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia) {
        navigator.mediaDevices.getDisplayMedia = function() {
            showScreenshotWarning();
            return Promise.reject(new Error('Screenshot not allowed'));
        };
    }
    
    // Disable canvas toDataURL (common screenshot method)
    const originalToDataURL = HTMLCanvasElement.prototype.toDataURL;
    HTMLCanvasElement.prototype.toDataURL = function() {
        showScreenshotWarning();
        return 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==';
    };
    
    // Disable getImageData
    const originalGetImageData = CanvasRenderingContext2D.prototype.getImageData;
    CanvasRenderingContext2D.prototype.getImageData = function() {
        showScreenshotWarning();
        return new ImageData(1, 1);
    };
}

// Initialize advanced protection
addAdvancedScreenshotProtection();

// Export functionality (if needed)
function exportData() {
    if (!currentScenario) return;
    
    const data = {
        scenario: currentScenario.name,
        items: currentScenario.items,
        profit: currentScenario.profit,
        bindingResources: currentScenario.bindingResources,
        timestamp: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `scenario_${currentScenario.name.replace(/\s+/g, '_').toLowerCase()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}
