/* ============================================
   REPORT ITEM FUNCTIONALITY
   ============================================ */

let currentUser = null;

document.addEventListener('DOMContentLoaded', function() {
    currentUser = requireLogin();
    if (!currentUser) return;

    initializeReportForm();
});

function initializeReportForm() {
    const reportForm = document.getElementById('reportForm');
    const descriptionField = document.getElementById('itemDescription');
    const uploadArea = document.getElementById('uploadArea');
    const itemDateField = document.getElementById('itemDate');

    if (reportForm) {
        reportForm.addEventListener('submit', handleReportSubmit);
    }

    // Set today's date as default
    if (itemDateField) {
        const today = new Date().toISOString().split('T')[0];
        itemDateField.value = today;
    }

    // Character count
    if (descriptionField) {
        descriptionField.addEventListener('input', function() {
            const count = this.value.length;
            const charCount = document.getElementById('charCount');
            if (charCount) {
                charCount.textContent = count + ' / 500 characters';
                if (count > 500) {
                    this.value = this.value.substring(0, 500);
                }
            }
        });
    }

    // Image upload
    if (uploadArea) {
        handleImageUpload('itemImage', 'imagePreview', 5);
    }
}

function handleReportSubmit(e) {
    e.preventDefault();

    const itemName = document.getElementById('itemName').value;
    const itemType = document.querySelector('input[name="itemType"]:checked').value;
    const category = document.getElementById('itemCategory').value;
    const description = document.getElementById('itemDescription').value;
    const specialMarks = document.getElementById('specialMarks').value;
    const itemDate = document.getElementById('itemDate').value;
    const itemTime = document.getElementById('itemTime').value;
    const location = document.getElementById('itemLocation').value;
    const additionalLocation = document.getElementById('additionalLocation').value;
    const yourInitials = document.getElementById('yourInitials').value;
    const allowContact = document.getElementById('allowContact').checked;

    // Validation
    if (!itemName || !category || !description || !itemDate || !location) {
        alert('Please fill in all required fields');
        return;
    }

    // Get image from preview
    let image = null;
    const previewImages = document.querySelectorAll('.preview-item img');
    if (previewImages.length > 0) {
        image = previewImages[0].src;
    }

    // Create item object
    const newItem = {
        itemName,
        itemType,
        category,
        description,
        specialMarks,
        date: itemDate,
        time: itemTime,
        location,
        additionalLocation,
        reportedBy: currentUser.email,
        reportedByInitials: yourInitials || currentUser.initials,
        allowContact,
        image,
        status: 'open'
    };

    // Save to database
    const savedItem = ItemDB.addItem(newItem);

    // Show success message
    const successMessage = `
✓ Item Report Posted Successfully!

Item: ${itemName}
Status: ${itemType === 'lost' ? 'Lost Item' : 'Found Item'}
Location: ${location}

Your item is now visible to other users on the dashboard.
Users can match your item if they have found it.

You can view and manage your reports from "My Items" section.
    `;

    alert(successMessage);

    // Redirect to dashboard
    setTimeout(() => {
        window.location.href = 'dashboard.html';
    }, 1000);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    const userInitialsField = document.getElementById('yourInitials');
    if (userInitialsField && currentUser) {
        userInitialsField.value = currentUser.initials || '';
    }
});
