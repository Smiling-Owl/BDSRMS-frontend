// User Approvals functionality
document.addEventListener('DOMContentLoaded', function() {
    const filterTabs = document.querySelectorAll('.filter-tab');
    const approvalRows = document.querySelectorAll('.approval-row');
    const searchInput = document.getElementById('searchInput');
    const selectAllCheckbox = document.getElementById('selectAll');
    const pendingCount = document.getElementById('pending-count');
    const approvedCount = document.getElementById('approved-count');
    const rejectedCount = document.getElementById('rejected-count');

    // Sample user data
    const userData = {
        'USR-2024-001': {
            id: 'USR-2024-001',
            name: 'Juan Dela Cruz',
            email: 'juan.delacruz@email.com',
            phone: '+63 912 345 6789',
            location: 'Manila, Philippines',
            regDate: '2024-01-15 09:30 AM',
            status: 'pending'
        },
        'USR-2024-002': {
            id: 'USR-2024-002',
            name: 'Maria Santos',
            email: 'maria.santos@email.com',
            phone: '+63 923 456 7890',
            location: 'Quezon City, Philippines',
            regDate: '2024-01-15 10:15 AM',
            status: 'pending'
        },
        'USR-2024-003': {
            id: 'USR-2024-003',
            name: 'Pedro Rodriguez',
            email: 'pedro.rod@email.com',
            phone: '+63 934 567 8901',
            location: 'Makati, Philippines',
            regDate: '2024-01-15 02:45 PM',
            status: 'pending'
        }
    };

    // Filter functionality
    filterTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            filterTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            filterApprovals(filter);
        });
    });

    // Filter approvals based on status
    function filterApprovals(status) {
        approvalRows.forEach(row => {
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
            
            approvalRows.forEach(row => {
                const userName = row.querySelector('.user-name').textContent.toLowerCase();
                const userEmail = row.querySelector('.user-email').textContent.toLowerCase();
                const userId = row.querySelector('.user-id').textContent.toLowerCase();
                
                if (userName.includes(searchTerm) || 
                    userEmail.includes(searchTerm) || 
                    userId.includes(searchTerm)) {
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
            const checkboxes = document.querySelectorAll('.approval-row input[type="checkbox"]');
            checkboxes.forEach(checkbox => {
                if (checkbox.closest('.approval-row').style.display !== 'none') {
                    checkbox.checked = this.checked;
                }
            });
        });
    }

    // Update statistics
    function updateStats() {
        const allRows = Array.from(approvalRows);
        const pendingRows = allRows.filter(row => row.getAttribute('data-status') === 'pending');
        const approvedRows = allRows.filter(row => row.getAttribute('data-status') === 'approved');
        const rejectedRows = allRows.filter(row => row.getAttribute('data-status') === 'rejected');
        
        if (pendingCount) pendingCount.textContent = pendingRows.length;
        if (approvedCount) approvedCount.textContent = approvedRows.length;
        if (rejectedCount) rejectedCount.textContent = rejectedRows.length;
    }

    // Initialize stats
    updateStats();
});

// Approve user function
function approveUser(userId) {
    if (confirm(`Are you sure you want to approve user ${userId}?`)) {
        const row = document.querySelector(`[data-user-id="${userId}"]`);
        if (row) {
            // Update status badge
            const statusBadge = row.querySelector('.status-badge');
            statusBadge.className = 'status-badge approved';
            statusBadge.innerHTML = '⚫ Approved';
            
            // Update row status
            row.setAttribute('data-status', 'approved');
            
            // Remove edit, approve, and reject buttons
            const editBtn = row.querySelector('.edit-btn');
            const approveBtn = row.querySelector('.approve-btn');
            const rejectBtn = row.querySelector('.reject-btn');
            
            if (editBtn) editBtn.remove();
            if (approveBtn) approveBtn.remove();
            if (rejectBtn) rejectBtn.remove();
            
            // Update counts
            updateCounts();
            
            alert(`User ${userId} has been approved successfully!`);
        }
    }
}

// Reject user function
function rejectUser(userId) {
    const reason = prompt(`Please provide a reason for rejecting user ${userId}:`);
    
    if (reason !== null && reason.trim() !== '') {
        const row = document.querySelector(`[data-user-id="${userId}"]`);
        if (row) {
            // Update status badge
            const statusBadge = row.querySelector('.status-badge');
            statusBadge.className = 'status-badge rejected';
            statusBadge.innerHTML = '⚫ Rejected';
            
            // Update row status
            row.setAttribute('data-status', 'rejected');
            
            // Remove edit, approve, and reject buttons
            const editBtn = row.querySelector('.edit-btn');
            const approveBtn = row.querySelector('.approve-btn');
            const rejectBtn = row.querySelector('.reject-btn');
            
            if (editBtn) editBtn.remove();
            if (approveBtn) approveBtn.remove();
            if (rejectBtn) rejectBtn.remove();
            
            // Update counts
            updateCounts();
            
            alert(`User ${userId} has been rejected.\nReason: ${reason}`);
        }
    }
}

// Open edit modal
function openEditModal(userId) {
    const modal = document.getElementById('editModal');
    const row = document.querySelector(`[data-user-id="${userId}"]`);
    
    if (row) {
        const name = row.querySelector('.user-name').textContent;
        const email = row.querySelector('.user-email').textContent;
        const contactInfo = row.querySelector('.contact-info').textContent;
        
        // Parse phone and location from contact info
        const contactLines = contactInfo.split('\n');
        const phone = contactLines[0].replace('📱 ', '').trim();
        const location = contactLines[1].replace('📍 ', '').trim();
        
        // Populate form
        document.getElementById('editName').value = name;
        document.getElementById('editEmail').value = email;
        document.getElementById('editPhone').value = phone;
        document.getElementById('editLocation').value = location;
        
        // Store current userId for form submission
        modal.setAttribute('data-editing-user', userId);
        
        modal.classList.add('active');
    }
}

// Close edit modal
function closeEditModal() {
    const modal = document.getElementById('editModal');
    modal.classList.remove('active');
}

// View user details
function viewUserDetails(userId) {
    const modal = document.getElementById('viewModal');
    const row = document.querySelector(`[data-user-id="${userId}"]`);
    
    if (row) {
        const name = row.querySelector('.user-name').textContent;
        const email = row.querySelector('.user-email').textContent;
        const contactInfo = row.querySelector('.contact-info').textContent;
        const regDate = row.querySelector('.registration-date').textContent;
        const status = row.querySelector('.status-badge').textContent.trim();
        
        // Parse phone and location from contact info
        const contactLines = contactInfo.split('\n');
        const phone = contactLines[0].replace('📱 ', '').trim();
        const location = contactLines[1].replace('📍 ', '').trim();
        
        // Populate view modal
        document.getElementById('viewUserId').textContent = userId;
        document.getElementById('viewName').textContent = name;
        document.getElementById('viewEmail').textContent = email;
        document.getElementById('viewPhone').textContent = phone;
        document.getElementById('viewLocation').textContent = location;
        document.getElementById('viewRegDate').textContent = regDate;
        document.getElementById('viewStatus').textContent = status;
        
        modal.classList.add('active');
    }
}

// Close view modal
function closeViewModal() {
    const modal = document.getElementById('viewModal');
    modal.classList.remove('active');
}

// Handle edit form submission
document.addEventListener('DOMContentLoaded', function() {
    const editForm = document.getElementById('editUserForm');
    
    if (editForm) {
        editForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const modal = document.getElementById('editModal');
            const userId = modal.getAttribute('data-editing-user');
            const row = document.querySelector(`[data-user-id="${userId}"]`);
            
            if (row) {
                const newName = document.getElementById('editName').value;
                const newEmail = document.getElementById('editEmail').value;
                const newPhone = document.getElementById('editPhone').value;
                const newLocation = document.getElementById('editLocation').value;
                
                // Update row data
                row.querySelector('.user-name').textContent = newName;
                row.querySelector('.user-email').textContent = newEmail;
                row.querySelector('.contact-info').innerHTML = `
                    <div>📱 ${newPhone}</div>
                    <div>📍 ${newLocation}</div>
                `;
                
                alert(`User ${userId} information updated successfully!`);
                closeEditModal();
            }
        });
    }
});

// Update counts helper function
function updateCounts() {
    const approvalRows = document.querySelectorAll('.approval-row');
    const pendingCount = document.getElementById('pending-count');
    const approvedCount = document.getElementById('approved-count');
    const rejectedCount = document.getElementById('rejected-count');
    
    const allRows = Array.from(approvalRows);
    const pendingRows = allRows.filter(row => row.getAttribute('data-status') === 'pending');
    const approvedRows = allRows.filter(row => row.getAttribute('data-status') === 'approved');
    const rejectedRows = allRows.filter(row => row.getAttribute('data-status') === 'rejected');
    
    if (pendingCount) pendingCount.textContent = pendingRows.length;
    if (approvedCount) approvedCount.textContent = approvedRows.length;
    if (rejectedCount) rejectedCount.textContent = rejectedRows.length;
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const editModal = document.getElementById('editModal');
    const viewModal = document.getElementById('viewModal');
    
    if (event.target === editModal) {
        closeEditModal();
    }
    if (event.target === viewModal) {
        closeViewModal();
    }
});
