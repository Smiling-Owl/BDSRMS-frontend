// User Report History - Dynamic data loading and filtering

// Sign out function
function signOut() {
    // Clear any user data
    localStorage.removeItem('currentUser');
    // Redirect to login page
    window.location.href = 'login.html';
}

document.addEventListener('DOMContentLoaded', function() {
    const filterTabs = document.querySelectorAll('.filter-tab');
    const reportList = document.getElementById('report-list');
    const pendingCount = document.getElementById('pending-count');
    const verifiedCount = document.getElementById('verified-count');
    const searchInput = document.getElementById('searchInput');
    const sortSelect = document.getElementById('sortSelect');

    // Initialize data manager and load reports
    if (window.reportDataManager) {
        // Clear existing data and create fresh test data
        console.log('User Report History: Clearing existing data and creating fresh test reports...');
        localStorage.removeItem('disasterReports');
        window.reportDataManager.reports = [];
        
        // Create test reports with known data
        const testReports = [
            {
                id: '#950573575',
                name: 'gabss',
                contact: '0129301293',
                location: 'asdasd',
                incidentType: 'fire',
                severity: 'medium',
                description: 'asdasdasd',
                witnesses: 23,
                urgency: ['medical'],
                status: 'pending',
                submittedAt: new Date().toISOString(),
                submittedDate: new Date().toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                }),
                submittedTime: new Date().toLocaleTimeString('en-US', {
                    hour: '2-digit',
                    minute: '2-digit',
                    hour12: true
                })
            },
            {
                id: '#520954780',
                name: 'gabss',
                contact: '0129301293',
                location: 'asdasd',
                incidentType: 'earthquake',
                severity: 'medium',
                description: 'asdasdasd',
                witnesses: 23,
                urgency: ['medical'],
                status: 'verified',
                submittedAt: new Date().toISOString(),
                submittedDate: new Date().toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                }),
                submittedTime: new Date().toLocaleTimeString('en-US', {
                    hour: '2-digit',
                    minute: '2-digit',
                    hour12: true
                })
            }
            
        ];
        
        // Add test reports to data manager
        window.reportDataManager.reports = testReports;
        window.reportDataManager.saveReports();
        
        console.log('User Report History: Created test reports:', testReports.map(r => ({ id: r.id, type: r.incidentType, status: r.status })));
        
        loadReports();
    }

    // Load reports from data manager
    function loadReports() {
        const reports = window.reportDataManager.getAllReports();
        renderReports(reports);
        updateStats();
    }

    // Render reports in the list
    function renderReports(reports) {
        if (!reportList) return;

        reportList.innerHTML = '';
        
        reports.forEach(report => {
            const reportItem = createReportItem(report);
            reportList.appendChild(reportItem);
        });
    }

    // Create a report item element
    function createReportItem(report) {
        const item = document.createElement('div');
        item.className = 'report-item';
        item.setAttribute('data-status', report.status);
        item.setAttribute('data-report-id', report.id);

        item.innerHTML = `
            <div class="report-item-header">
                <div>
                    <h3>${getIncidentTypeDisplay(report.incidentType)}</h3>
                    <p>${report.description || 'A brief summary of the incident will be displayed here. This description gives a quick overview of what happened and the impact it had.'}</p>
                    <span class="status-badge ${report.status}">${report.status.charAt(0).toUpperCase() + report.status.slice(1)}</span>
                </div>
                <div class="report-date">${report.submittedDate || 'Oct 25, 2023'}</div>
            </div>
        `;

        return item;
    }

    // Get display text for incident type
    function getIncidentTypeDisplay(type) {
        const typeMap = {
            'flood': 'Flooding',
            'fire': 'Fire Incident',
            'earthquake': 'Earthquake',
            'typhoon': 'Typhoon',
            'landslide': 'Landslide',
            'other': 'Other Incident'
        };
        return typeMap[type] || type;
    }

    // Get status text for display
    function getStatusText(status) {
        const statusMap = {
            'pending': 'Under Review',
            'verified': 'Verified',
            'dismissed': 'Dismissed'
        };
        return statusMap[status] || status;
    }

    // Edit report function
    function editReport(reportId) {
        console.log('Edit report:', reportId);
        // Find the report in the data manager
        const report = window.reportDataManager.reports.find(r => r.id === reportId);
        if (report) {
            // Store the report data for editing
            localStorage.setItem('editingReport', JSON.stringify(report));
            // Redirect to the report form with edit mode
            window.location.href = `report.html?edit=${reportId}`;
        } else {
            alert('Report not found');
        }
    }

    // Make editReport function globally available
    window.editReport = editReport;

    // Filter functionality
    filterTabs.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterTabs.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            filterReports(filter);
        });
    });

    // Filter reports based on status
    function filterReports(status) {
        const reports = window.reportDataManager.getReportsByStatus(status);
        renderReports(reports);
        updateStats();
    }

    // Update statistics
    function updateStats() {
        const stats = window.reportDataManager.getStats();
        
        if (pendingCount) pendingCount.textContent = stats.pending;
        if (verifiedCount) verifiedCount.textContent = stats.verified;
    }

    // Initialize with all reports
    filterReports('all');
});





