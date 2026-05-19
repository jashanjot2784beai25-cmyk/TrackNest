/* ============================================
   DASHBOARD FUNCTIONALITY
   ============================================ */

let currentUser = null;
let allItems = [];
let filteredItems = [];
let selectedItemId = null;

document.addEventListener('DOMContentLoaded', function() {
    currentUser = requireLogin();
    if (!currentUser) return;

    loadDashboard();
    initializeFilters();
});

function loadDashboard() {
    allItems = ItemDB.getAllItems();
    filteredItems = [...allItems];
    renderItems();
}

function renderItems() {
    const itemsGrid = document.getElementById('itemsGrid');
    const itemsCount = document.getElementById('itemsCount');

    // Always update the count to match filteredItems
    itemsCount.textContent = filteredItems.length;

    if (filteredItems.length === 0) {
        itemsGrid.innerHTML = `
            <div class="loading">
                <p>No items found. Try adjusting your filters.</p>
            </div>
        `;
        return;
    }

    // Only show the first item (if any)
    const item = filteredItems[0];
    if (item) {
        itemsGrid.innerHTML = `
            <div class="item-card" onclick="openItemDetail('${item.id}')">
                <img src="${item.image || 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22180%22%3E%3Crect fill=%22%23e9ecef%22 width=%22200%22 height=%22180%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dy=%22.3em%22 fill=%22%236c757d%22 font-size=%2216%22%3ENo Image%3C/text%3E%3C/svg%3E'}" alt="Item image" class="item-image">
                <span class="item-status-badge ${item.itemType === 'found' ? 'found' : ''}">
                    ${item.itemType === 'found' ? 'Found' : 'Lost'}
                </span>
                <div class="item-content">
                    <h4 class="item-title">${escapeHtml(item.itemName)}</h4>
                    <p class="item-location">📍 ${escapeHtml(item.location)}</p>
                    <p class="item-date">${formatDate(item.timestamp)}</p>
                    <p><span class="initials-badge">${escapeHtml(item.reportedByInitials)}</span></p>
                </div>
            </div>
        `;
    }
}

// Utility for testing: clear all items from localStorage
function clearAllItems() {
    localStorage.removeItem('items');
    loadDashboard();
}
}

function openItemDetail(itemId) {
    const item = ItemDB.getItemById(itemId);
    if (!item) return;

    document.getElementById('modalImage').src = item.image || 'placeholder.png';
    document.getElementById('modalTitle').textContent = item.itemName;
    document.getElementById('modalDate').textContent = formatDate(item.timestamp);
    document.getElementById('modalCategory').textContent = item.category;
    document.getElementById('modalLocation').textContent = item.location + (item.additionalLocation ? ' - ' + item.additionalLocation : '');
    document.getElementById('modalDescription').textContent = item.description;
    document.getElementById('modalInitials').textContent = item.reportedByInitials;
    document.getElementById('modalStatus').textContent = item.itemType === 'found' ? 'Found' : 'Lost';
    selectedItemId = itemId;
    document.getElementById('modalStatus').className = 'item-status-badge ' + (item.itemType === 'found' ? 'found' : '');

    openModal('itemModal');
}

function deleteCurrentItem() {
    if (!selectedItemId) return;
    if (!confirm('Are you sure you want to delete this item report?')) return;
    ItemDB.deleteItem(selectedItemId);
    selectedItemId = null;
    closeItemModal();
    loadDashboard();
    alert('Item report deleted successfully.');
}

function initializeFilters() {
    const searchInput = document.getElementById('searchItems');
    const filterStatus = document.getElementById('filterStatus');
    const filterCategory = document.getElementById('filterCategory');
    const sortBy = document.getElementById('sortBy');

    if (searchInput) {
        searchInput.addEventListener('input', applyFilters);
    }

    if (filterStatus) {
        filterStatus.addEventListener('change', applyFilters);
    }

    if (filterCategory) {
        filterCategory.addEventListener('change', applyFilters);
    }

    if (sortBy) {
        sortBy.addEventListener('change', applyFilters);
    }
}

function applyFilters() {
    const searchQuery = document.getElementById('searchItems').value;
    const statusFilter = document.getElementById('filterStatus').value;
    const categoryFilter = document.getElementById('filterCategory').value;
    const sortByValue = document.getElementById('sortBy').value;

    // Start with all items
    filteredItems = [...allItems];

    // Apply search
    if (searchQuery) {
        filteredItems = searchItems(filteredItems, searchQuery);
    }

    // Apply status filter
    if (statusFilter) {
        filteredItems = filterItems(filteredItems, statusFilter, '');
    }

    // Apply category filter
    if (categoryFilter) {
        filteredItems = filteredItems.filter(item => item.category === categoryFilter);
    }

    // Apply sorting
    filteredItems = sortItems(filteredItems, sortByValue);

    renderItems();
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
