// Filter and search functionality
document.addEventListener('DOMContentLoaded', function() {
    const filterTabs = document.querySelectorAll('.filter-tab');
    const reportRows = document.querySelectorAll('.report-row');
    const searchInput = document.getElementById('searchInput');
    const selectAllCheckbox = document.getElementById('selectAll');
    const pendingCount = document.getElementById('pending-count');
    const verifiedCount = document.getElementById('verified-count');

    // Filter functionality
    filterTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs
            filterTabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            filterReports(filter);
        });
    });

    // Filter reports based on status
    function filterReports(status) {
        reportRows.forEach(row => {
            const rowStatus = row.getAttribute('data-status');
            
            if (status === 'all' || rowStatus === status) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        });
        
        updateStats();
    }

    // Search functionality
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            
            reportRows.forEach(row => {
                const reportId = row.querySelector('.report-id').textContent.toLowerCase();
                const incidentTitle = row.querySelector('.incident-title').textContent.toLowerCase();
                const incidentLocation = row.querySelector('.incident-location').textContent.toLowerCase();
                
                if (reportId.includes(searchTerm) || 
                    incidentTitle.includes(searchTerm) || 
                    incidentLocation.includes(searchTerm)) {
                    row.style.display = '';
                } else {
                    row.style.display = 'none';
                }
            });
        });
    }

    // Select all checkbox functionality
    if (selectAllCheckbox) {
        selectAllCheckbox.addEventListener('change', function() {
            const checkboxes = document.querySelectorAll('.report-row input[type="checkbox"]');
            checkboxes.forEach(checkbox => {
                if (checkbox.closest('.report-row').style.display !== 'none') {
                    checkbox.checked = this.checked;
                }
            });
        });
    }

    // Action buttons functionality
    const verifyButtons = document.querySelectorAll('.verify-btn');
    const dismissButtons = document.querySelectorAll('.dismiss-btn');

    verifyButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const row = this.closest('.report-row');
            const reportId = row.querySelector('.report-id').textContent;
            
            if (confirm(`Verify report ${reportId}?`)) {
                // Update status badge
                const statusBadge = row.querySelector('.status-badge');
                statusBadge.className = 'status-badge verified';
                statusBadge.innerHTML = '⚫ Verified';
                
                // Update row status
                row.setAttribute('data-status', 'verified');
                
                // Remove action buttons
                this.remove();
                row.querySelector('.dismiss-btn').remove();
                
                updateStats();
                
                alert(`Report ${reportId} has been verified.`);
            }
        });
    });

    dismissButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const row = this.closest('.report-row');
            const reportId = row.querySelector('.report-id').textContent;
            
            if (confirm(`Dismiss report ${reportId}?`)) {
                row.remove();
                updateStats();
                
                alert(`Report ${reportId} has been dismissed.`);
            }
        });
    });

    // Update statistics
    function updateStats() {
        const visibleRows = Array.from(reportRows).filter(row => row.style.display !== 'none' && row.parentElement);
        const pendingRows = visibleRows.filter(row => row.getAttribute('data-status') === 'pending');
        const verifiedRows = visibleRows.filter(row => row.getAttribute('data-status') === 'verified');
        
        if (pendingCount) pendingCount.textContent = pendingRows.length;
        if (verifiedCount) verifiedCount.textContent = verifiedRows.length;
    }

    // Initialize stats
    updateStats();
});