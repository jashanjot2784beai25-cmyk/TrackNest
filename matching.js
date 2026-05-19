/* ============================================
   ITEM MATCHING FUNCTIONALITY
   ============================================ */

let currentUser = null;
let userLostItems = [];
let potentialMatches = [];
let selectedItem = null;

document.addEventListener('DOMContentLoaded', function() {
    currentUser = requireLogin();
    if (!currentUser) return;

    loadMatchingPage();
});

function loadMatchingPage() {
    userLostItems = ItemDB.getItemsByUser(currentUser.email).filter(item => item.itemType === 'lost');
    renderLostItems();
    updateVerifiedMatches();
}

function renderLostItems() {
    const lostItemsList = document.getElementById('lostItemsList');
    const lostItemCount = document.getElementById('lostItemCount');

    if (userLostItems.length === 0) {
        lostItemCount.textContent = 'You have 0 lost items reported';
        lostItemsList.innerHTML = `
            <div class="placeholder">
                <p>No lost items reported yet</p>
                <a href="report.html" class="btn btn-primary">Report a Lost Item</a>
            </div>
        `;
        return;
    }

    lostItemCount.textContent = `You have ${userLostItems.length} lost item${userLostItems.length > 1 ? 's' : ''} reported`;

    lostItemsList.innerHTML = userLostItems.map(item => `
        <div class="lost-item" onclick="selectLostItem('${item.id}')">
            <h4>${escapeHtml(item.itemName)}</h4>
            <p>${escapeHtml(item.description.substring(0, 60))}...</p>
            <p style="font-size: 0.75rem; margin: 0.25rem 0 0 0;">
                ${formatDate(item.timestamp)}
            </p>
        </div>
    `).join('');
}

function selectLostItem(itemId) {
    selectedItem = ItemDB.getItemById(itemId);
    if (!selectedItem) return;

    // Show selected item info
    const selectedItemInfo = document.getElementById('selectedItemInfo');
    const noItemSelected = document.getElementById('noItemSelected');
    const credsCheckForm = document.getElementById('credsCheckForm');
    const matchingResults = document.getElementById('matchingResults');

    selectedItemInfo.style.display = 'block';
    noItemSelected.style.display = 'none';
    credsCheckForm.style.display = 'block';
    matchingResults.style.display = 'none';

    document.getElementById('selectedItemImage').src = selectedItem.image || 'placeholder.png';
    document.getElementById('selectedItemName').textContent = selectedItem.itemName;
    document.getElementById('selectedItemDesc').textContent = selectedItem.description.substring(0, 100) + '...';

    // Scroll to form
    setTimeout(() => {
        document.querySelector('.matching-center').scrollIntoView({ behavior: 'smooth' });
    }, 100);
}

function verifyItemMatch() {
    const checkInitials = document.getElementById('checkInitials').value;
    const checkSpecialMarks = document.getElementById('checkSpecialMarks').value;
    const checkColor = document.getElementById('checkColor').value;

    if (!checkSpecialMarks || !checkColor) {
        alert('Please fill in all identification details');
        return;
    }

    // Find potential matches from found items
    potentialMatches = findMatches(selectedItem, checkSpecialMarks, checkColor);

    const matchingResults = document.getElementById('matchingResults');
    const matchesList = document.getElementById('matchesList');
    const potentialMatchCount = document.getElementById('potentialMatchCount');

    if (potentialMatches.length === 0) {
        matchingResults.style.display = 'block';
        potentialMatchCount.textContent = '0';
        matchesList.innerHTML = `
            <div class="placeholder">
                <p>No matches found at this moment.</p>
                <p style="font-size: 0.85rem;">Your report will be checked against newly found items.</p>
            </div>
        `;
        return;
    }

    potentialMatchCount.textContent = potentialMatches.length;
    matchingResults.style.display = 'block';

    matchesList.innerHTML = potentialMatches.map(match => `
        <div class="match-item-result" onclick="viewMatchDetails('${match.id}')">
            <img src="${match.image || 'placeholder.png'}" alt="Found item">
            <div class="match-item-result-title">${escapeHtml(match.itemName)}</div>
            <div class="match-item-result-info">📍 ${escapeHtml(match.location)}</div>
            <div class="match-item-result-info">📅 ${formatDate(match.timestamp)}</div>
            <div style="margin-top: 0.5rem;">
                <small style="color: #28a745; font-weight: 600;">Match Score: ${calculateMatchScore(selectedItem, match)}%</small>
            </div>
        </div>
    `).join('');
}

function findMatches(lostItem, specialMarks, color) {
    const allItems = ItemDB.getAllItems();
    const foundItems = allItems.filter(item =>
        item.itemType === 'found' &&
        item.category === lostItem.category &&
        item.id !== lostItem.id
    );

    // Filter by similar characteristics
    return foundItems.filter(foundItem => {
        const descriptionSimilarity = calculateSimilarity(
            lostItem.description.toLowerCase(),
            foundItem.description.toLowerCase()
        ) > 0.3;

        return descriptionSimilarity;
    }).slice(0, 5); // Return top 5 matches
}

function calculateSimilarity(str1, str2) {
    const longer = str1.length > str2.length ? str1 : str2;
    const shorter = str1.length > str2.length ? str2 : str1;

    if (longer.length === 0) return 1.0;

    const editDistance = getEditDistance(longer, shorter);
    return (longer.length - editDistance) / longer.length;
}

function getEditDistance(s1, s2) {
    const costs = [];
    for (let i = 0; i <= s1.length; i++) {
        let lastValue = i;
        for (let j = 0; j <= s2.length; j++) {
            if (i === 0) {
                costs[j] = j;
            } else if (j > 0) {
                let newValue = costs[j - 1];
                if (s1.charAt(i - 1) !== s2.charAt(j - 1)) {
                    newValue = Math.min(Math.min(newValue, lastValue), costs[j]) + 1;
                }
                costs[j - 1] = lastValue;
                lastValue = newValue;
            }
        }
        if (i > 0) costs[s2.length] = lastValue;
    }
    return costs[s2.length];
}

function calculateMatchScore(lostItem, foundItem) {
    let score = 50; // Base score

    // Category match
    if (lostItem.category === foundItem.category) score += 15;

    // Location match (same general area)
    if (lostItem.location === foundItem.location) score += 15;

    // Description similarity
    const similarity = calculateSimilarity(
        lostItem.description.toLowerCase(),
        foundItem.description.toLowerCase()
    );
    score += Math.round(similarity * 20);

    return Math.min(100, score);
}

function viewMatchDetails(foundItemId) {
    const foundItem = ItemDB.getItemById(foundItemId);
    if (!foundItem || !selectedItem) return;

    // Populate comparison modal
    document.getElementById('yourItemImage').src = selectedItem.image || 'placeholder.png';
    document.getElementById('yourItemName').textContent = selectedItem.itemName;
    document.getElementById('yourItemDesc').textContent = selectedItem.description;
    document.getElementById('yourSpecialMarks').textContent = document.getElementById('checkSpecialMarks').value || 'Not specified';

    document.getElementById('foundItemImage').src = foundItem.image || 'placeholder.png';
    document.getElementById('foundItemName').textContent = foundItem.itemName;
    document.getElementById('foundItemDesc').textContent = foundItem.description;
    document.getElementById('foundSpecialMarks').textContent = foundItem.specialMarks || 'Not specified';
    document.getElementById('foundInitials').textContent = foundItem.reportedByInitials;

    const matchScore = calculateMatchScore(selectedItem, foundItem);
    document.getElementById('matchScore').textContent = matchScore;
    document.getElementById('scoreFill').style.width = matchScore + '%';

    // Store for confirmation
    window.selectedFoundItem = foundItem;

    openModal('matchModal');
}

function confirmMatch() {
    if (!window.selectedFoundItem) return;

    // Add to verified matches
    const verified = {
        lostItemId: selectedItem.id,
        foundItemId: window.selectedFoundItem.id,
        timestamp: new Date().toISOString(),
        status: 'matched'
    };

    const verifiedMatches = JSON.parse(localStorage.getItem('verifiedMatches')) || [];
    verifiedMatches.push(verified);
    localStorage.setItem('verifiedMatches', JSON.stringify(verifiedMatches));

    // Update item status
    ItemDB.updateItem(selectedItem.id, { status: 'matched' });
    ItemDB.updateItem(window.selectedFoundItem.id, { status: 'matched' });

    closeMatchModal();
    openModal('confirmModal');

    // Reload page after confirmation
    setTimeout(() => {
        loadMatchingPage();
    }, 2000);
}

function requestMoreInfo() {
    alert('A request for more information has been sent to the item finder. They will contact you soon if they have additional details.');
}

function updateVerifiedMatches() {
    const verifiedItemsList = document.getElementById('verifiedItemsList');
    const verifiedCount = document.getElementById('verifiedCount');

    const allMatches = JSON.parse(localStorage.getItem('verifiedMatches')) || [];
    const userMatches = allMatches.filter(m => {
        const lostItem = ItemDB.getItemById(m.lostItemId);
        return lostItem && lostItem.reportedBy === currentUser.email;
    });

    verifiedCount.textContent = userMatches.length + ' item' + (userMatches.length !== 1 ? 's' : '') + ' verified';

    if (userMatches.length === 0) {
        verifiedItemsList.innerHTML = `
            <div class="placeholder">
                <p>No verified matches yet</p>
            </div>
        `;
        return;
    }

    verifiedItemsList.innerHTML = userMatches.map(match => {
        const lostItem = ItemDB.getItemById(match.lostItemId);
        const foundItem = ItemDB.getItemById(match.foundItemId);

        return `
            <div class="verified-item">
                <h4 style="margin: 0 0 0.25rem 0;">${escapeHtml(lostItem.itemName)}</h4>
                <p style="margin: 0; font-size: 0.8rem;">✓ Matched with found item</p>
                <p style="margin: 0.5rem 0 0 0; font-size: 0.75rem; color: #28a745;">
                    ${formatDate(match.timestamp)}
                </p>
            </div>
        `;
    }).join('');
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Add navigation menu toggle
document.addEventListener('DOMContentLoaded', function() {
    const userMenuBtn = document.getElementById('userMenuBtn');
    const userDropdown = document.getElementById('userDropdown');

    if (userMenuBtn && userDropdown) {
        userMenuBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            userDropdown.style.display = userDropdown.style.display === 'none' ? 'block' : 'none';
        });

        document.addEventListener('click', function() {
            if (userDropdown) userDropdown.style.display = 'none';
        });
    }
});
