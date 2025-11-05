// Multi-page form navigation
let currentPage = 1;
const totalPages = 3;

// Sign out function
function signOut() {
    // Clear any user data
    localStorage.removeItem('currentUser');
    // Redirect to login page
    window.location.href = 'login.html';
}

function nextPage() {
    // Allow navigation without blocking on validation; full validation happens on submit
    if (currentPage < totalPages) {
        const current = document.getElementById(`page${currentPage}`);
        if (current) current.classList.remove('active');
        currentPage++;
        const next = document.getElementById(`page${currentPage}`);
        if (next) next.classList.add('active');
        updateProgress();
        // Scroll to top of new page for better UX
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function prevPage() {
    if (currentPage > 1) {
        document.getElementById(`page${currentPage}`).classList.remove('active');
        currentPage--;
        document.getElementById(`page${currentPage}`).classList.add('active');
        updateProgress();
    }
}

function updateProgress() {
    const progressFill = document.getElementById('progressFill');
    const progressPercent = document.getElementById('progressPercent');
    const currentStepText = document.getElementById('currentStep');
    const progress = (currentPage / totalPages) * 100;
    progressFill.style.width = progress + '%';
    
    // Update progress percentage text
    if (progressPercent) {
        progressPercent.textContent = Math.round(progress);
    }
    
    // Update current step text
    if (currentStepText) {
        currentStepText.textContent = currentPage;
    }
    
    // Update step indicators
    for (let i = 1; i <= totalPages; i++) {
        const step = document.getElementById(`step${i}`);
        if (i <= currentPage) {
            step.classList.add('active');
        } else {
            step.classList.remove('active');
        }
    }
}

function validateCurrentPage() {
    const currentPageElement = document.getElementById(`page${currentPage}`);
    const requiredFields = currentPageElement.querySelectorAll('[required]');
    
    for (let field of requiredFields) {
        if (!field.value.trim()) {
            field.style.borderColor = '#ea4335';
            field.focus();
            return false;
        } else {
            field.style.borderColor = '#dadce0';
        }
    }
    return true;
}

function validateAllPages() {
    let allValid = true;
    
    // Validate all pages
    for (let page = 1; page <= totalPages; page++) {
        const pageElement = document.getElementById(`page${page}`);
        const requiredFields = pageElement.querySelectorAll('[required]');
        
        for (let field of requiredFields) {
            if (!field.value.trim()) {
                field.style.borderColor = '#ea4335';
                allValid = false;
            } else {
                field.style.borderColor = '#dadce0';
            }
        }
    }
    
    if (!allValid) {
        // Go to first page with errors
        for (let page = 1; page <= totalPages; page++) {
            const pageElement = document.getElementById(`page${page}`);
            const requiredFields = pageElement.querySelectorAll('[required]');
            let hasErrors = false;
            
            for (let field of requiredFields) {
                if (!field.value.trim()) {
                    hasErrors = true;
                    break;
                }
            }
            
            if (hasErrors) {
                document.getElementById(`page${currentPage}`).classList.remove('active');
                currentPage = page;
                document.getElementById(`page${currentPage}`).classList.add('active');
                updateProgress();
                break;
            }
        }
    }
    
    return allValid;
}

// Report form submission and popup functionality
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('reportForm');
    const popupModal = document.getElementById('popupModal');
    const confirmYesBtn = document.getElementById('confirmYes');
    const confirmNoBtn = document.getElementById('confirmNo');

    // Check if we're in edit mode
    const urlParams = new URLSearchParams(window.location.search);
    const editMode = urlParams.get('edit');
    
    if (editMode) {
        loadReportForEditing();
    }

    // Handle form submission
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevent default form submission
            console.log('Form submit triggered');
            
            // Validate all required fields across all pages
            if (validateAllPages()) {
                console.log('All pages validated, showing popup');
                // Show the popup modal
                popupModal.style.display = 'block';
                
                // Add a subtle animation effect
                setTimeout(() => {
                    popupModal.style.opacity = '1';
                }, 10);
            } else {
                console.log('Validation failed');
            }
        });
    }

    // Also add direct click handler for the submit button
    const submitBtn = document.getElementById('submitBtn');
    if (submitBtn) {
        submitBtn.addEventListener('click', function(e) {
            console.log('Submit button clicked');
            e.preventDefault();
            
            // Validate all required fields across all pages
            if (validateAllPages()) {
                console.log('All pages validated, showing popup');
                // Show the popup modal
                popupModal.style.display = 'block';
                
                // Add a subtle animation effect
                setTimeout(() => {
                    popupModal.style.opacity = '1';
                }, 10);
            } else {
                console.log('Validation failed');
            }
        });
    }

    // Handle "Yes" button click
    if (confirmYesBtn) {
        confirmYesBtn.addEventListener('click', function() {
            // Hide the popup
            popupModal.style.display = 'none';

            // Check if we're in edit mode
            const urlParams = new URLSearchParams(window.location.search);
            const editMode = urlParams.get('edit');
            const reportId = editMode;

            // Collect form data from all pages
            const name = document.getElementById('reporter-name')?.value || 'Anonymous';
            const contact = document.getElementById('contact-number')?.value || '';
            const email = document.getElementById('email')?.value || '';
            const barangay = document.getElementById('barangay')?.value || '';
            const location = document.getElementById('location')?.value || '';
            const areasAffected = document.getElementById('areas-affected')?.value || '';
            const incidentType = document.getElementById('disaster-category')?.value || 'other';
            const date = document.getElementById('date')?.value || '';
            const time = document.getElementById('time')?.value || '';
            const affectedIndividuals = parseInt(document.getElementById('affected-individuals')?.value || '0', 10);
            const affectedFamilies = parseInt(document.getElementById('affected-families')?.value || '0', 10);
            const minors = parseInt(document.getElementById('minors')?.value || '0', 10);
            const seniors = parseInt(document.getElementById('seniors')?.value || '0', 10);
            const pregnant = parseInt(document.getElementById('pregnant')?.value || '0', 10);
            const lactating = parseInt(document.getElementById('lactating')?.value || '0', 10);
            const injured = parseInt(document.getElementById('injured')?.value || '0', 10);
            const damageDescription = document.getElementById('damage-description')?.value || '';
            const evacNeeded = document.querySelector('input[name="evacuation-needed"]:checked')?.value || 'no';
            const evacuationSite = document.getElementById('evacuation-site')?.value || '';
            const additionalInfo = document.getElementById('additional-info')?.value || '';

            // Build comprehensive description
            const descriptionParts = [];
            if (contact) descriptionParts.push(`Contact: ${contact}`);
            if (email) descriptionParts.push(`Email: ${email}`);
            if (date || time) descriptionParts.push(`When: ${date} ${time}`.trim());
            if (barangay) descriptionParts.push(`Barangay: ${barangay}`);
            if (areasAffected) descriptionParts.push(`Areas: ${areasAffected}`);
            if (affectedIndividuals > 0) descriptionParts.push(`Individuals: ${affectedIndividuals}`);
            if (affectedFamilies > 0) descriptionParts.push(`Families: ${affectedFamilies}`);
            if (minors > 0) descriptionParts.push(`Minors: ${minors}`);
            if (seniors > 0) descriptionParts.push(`Seniors: ${seniors}`);
            if (pregnant > 0) descriptionParts.push(`Pregnant: ${pregnant}`);
            if (lactating > 0) descriptionParts.push(`Lactating: ${lactating}`);
            if (injured > 0) descriptionParts.push(`Injured: ${injured}`);
            if (damageDescription) descriptionParts.push(`Damage: ${damageDescription}`);
            if (evacNeeded !== 'no') descriptionParts.push(`Evacuation: ${evacNeeded}`);
            if (evacuationSite) descriptionParts.push(`Evacuation Site: ${evacuationSite}`);
            if (additionalInfo) descriptionParts.push(`Additional: ${additionalInfo}`);
            
            const description = descriptionParts.join(' | ');
            const urgency = evacNeeded === 'yes' || evacNeeded === 'partial' ? ['evacuation'] : [];

            // Handle update vs new report
            if (editMode && reportId) {
                // Update existing report
                if (window.reportDataManager) {
                    const updatedReport = {
                        id: reportId,
                        name,
                        contact: contact || '',
                        location,
                        incidentType,
                        severity: 'medium',
                        description,
                        witnesses: isNaN(affectedIndividuals) ? 0 : affectedIndividuals,
                        urgency,
                        // Preserve original submission date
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
                        }),
                        // Additional fields for comprehensive data
                        email,
                        barangay,
                        areasAffected,
                        affectedIndividuals,
                        affectedFamilies,
                        minors,
                        seniors,
                        pregnant,
                        lactating,
                        injured,
                        damageDescription,
                        evacNeeded,
                        evacuationSite,
                        additionalInfo
                    };
                    
                    window.reportDataManager.updateReport(reportId, updatedReport);
                }
                
                alert('Report updated successfully!');
                window.location.href = 'userReportHistory.html';
            } else {
                // Create new report
                let newReport = null;
                if (window.reportDataManager) {
                    newReport = window.reportDataManager.addReport({
                        name,
                        contact: contact || '',
                        location,
                        incidentType,
                        severity: 'medium',
                        description,
                        witnesses: isNaN(affectedIndividuals) ? 0 : affectedIndividuals,
                        urgency
                    });
                }

                alert('Report submitted successfully! Thank you for your feedback.');

                // Reset the form
                if (form) {
                    form.reset();
                }

                // If a new report was created, go to admin details for that report
                if (newReport && newReport.id) {
                    window.location.href = `userReportHistory.html?id=${encodeURIComponent(newReport.id)}`;
                }
            }
        });
    }

    // Handle "No/Go Back" button click
    if (confirmNoBtn) {
        confirmNoBtn.addEventListener('click', function() {
            // Hide the popup
            popupModal.style.display = 'none';
            
            // Focus back to the form
            const nameInput = document.getElementById('name');
            if (nameInput) {
                nameInput.focus();
            }
        });
    }

    // Close popup when clicking outside of it
    if (popupModal) {
        popupModal.addEventListener('click', function(e) {
            if (e.target === popupModal) {
                popupModal.style.display = 'none';
            }
        });
    }

    // Close popup with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && popupModal && popupModal.style.display === 'block') {
            popupModal.style.display = 'none';
        }
    });

    // Add visual feedback to buttons
    if (submitBtn) {
        submitBtn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });

        submitBtn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    }
});

// Clear form function
function clearForm() {
    const form = document.getElementById('reportForm');
    if (form) {
        form.reset();
        // Clear any custom styling or validation states
        const inputs = form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.style.borderColor = '#dadce0';
        });
    }
}

// Load report data for editing
function loadReportForEditing() {
    const editingReport = localStorage.getItem('editingReport');
    if (editingReport) {
        try {
            const reportData = JSON.parse(editingReport);
            console.log('Loading report for editing:', reportData);
            
            // Update form title
            const formHeader = document.querySelector('.form-header h1');
            if (formHeader) {
                formHeader.textContent = 'Edit Disaster Report';
            }
            
            // Update submit button text
            const submitBtn = document.getElementById('submitBtn');
            if (submitBtn) {
                submitBtn.textContent = 'Update Report';
            }
            
            // Populate form fields with existing data
            populateFormFields(reportData);
            
            // Clear the stored editing data
            localStorage.removeItem('editingReport');
            
        } catch (error) {
            console.error('Error loading report for editing:', error);
            alert('Error loading report data for editing');
        }
    }
}

// Populate form fields with report data
function populateFormFields(reportData) {
    // Basic reporter information
    const reporterName = document.getElementById('reporter-name');
    if (reporterName) reporterName.value = reportData.name || '';
    
    const contactNumber = document.getElementById('contact-number');
    if (contactNumber) contactNumber.value = reportData.contact || '';
    
    const email = document.getElementById('email');
    if (email) email.value = reportData.email || '';
    
    const barangay = document.getElementById('barangay');
    if (barangay) barangay.value = reportData.barangay || '';
    
    // Incident details
    const location = document.getElementById('location');
    if (location) location.value = reportData.location || '';
    
    const areasAffected = document.getElementById('areas-affected');
    if (areasAffected) areasAffected.value = reportData.areasAffected || '';
    
    const disasterCategory = document.getElementById('disaster-category');
    if (disasterCategory) disasterCategory.value = reportData.incidentType || '';
    
    // Parse date and time from submittedAt if available
    if (reportData.submittedAt) {
        const date = new Date(reportData.submittedAt);
        const dateField = document.getElementById('date');
        if (dateField) {
            dateField.value = date.toISOString().split('T')[0];
        }
        
        const timeField = document.getElementById('time');
        if (timeField) {
            const timeString = date.toTimeString().split(' ')[0].substring(0, 5);
            timeField.value = timeString;
        }
    }
    
    // Affected population
    const affectedIndividuals = document.getElementById('affected-individuals');
    if (affectedIndividuals) affectedIndividuals.value = reportData.affectedIndividuals || '';
    
    const affectedFamilies = document.getElementById('affected-families');
    if (affectedFamilies) affectedFamilies.value = reportData.affectedFamilies || '';
    
    const minors = document.getElementById('minors');
    if (minors) minors.value = reportData.minors || '';
    
    const seniors = document.getElementById('seniors');
    if (seniors) seniors.value = reportData.seniors || '';
    
    const pregnant = document.getElementById('pregnant');
    if (pregnant) pregnant.value = reportData.pregnant || '';
    
    const lactating = document.getElementById('lactating');
    if (lactating) lactating.value = reportData.lactating || '';
    
    const injured = document.getElementById('injured');
    if (injured) injured.value = reportData.injured || '';
    
    // Damage assessment
    const damageDescription = document.getElementById('damage-description');
    if (damageDescription) damageDescription.value = reportData.damageDescription || '';
    
    const evacuationSite = document.getElementById('evacuation-site');
    if (evacuationSite) evacuationSite.value = reportData.evacuationSite || '';
    
    const additionalInfo = document.getElementById('additional-info');
    if (additionalInfo) additionalInfo.value = reportData.additionalInfo || '';
    
    // Handle evacuation needed radio buttons
    const evacuationNeeded = reportData.evacuationNeeded || reportData.evacNeeded;
    if (evacuationNeeded) {
        const radioButton = document.querySelector(`input[name="evacuation-needed"][value="${evacuationNeeded}"]`);
        if (radioButton) radioButton.checked = true;
    }
    
    console.log('Form populated with existing data');
}

// Test function to check if button is clickable (for debugging)
function testSubmitButton() {
    console.log('Testing submit button...');
    const submitBtn = document.getElementById('submitBtn');
    if (submitBtn) {
        console.log('Submit button found:', submitBtn);
        console.log('Button disabled:', submitBtn.disabled);
        console.log('Button visible:', submitBtn.offsetParent !== null);
    } else {
        console.log('Submit button not found!');
    }
}

