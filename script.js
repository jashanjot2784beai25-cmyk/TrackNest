/* ============================================
   TRACKNEST - MAIN JAVASCRIPT
   ============================================ */

// ============================================
// DATA MANAGEMENT (Using LocalStorage)
// ============================================

const UserDB = {
    getUser: function() {
        return JSON.parse(localStorage.getItem('currentUser'));
    },

    setUser: function(user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
    },

    getAllUsers: function() {
        return JSON.parse(localStorage.getItem('users')) || [];
    },

    addUser: function(user) {
        const users = this.getAllUsers();
        users.push(user);
        localStorage.setItem('users', JSON.stringify(users));
    },

    userExists: function(email) {
        return this.getAllUsers().some(user => user.email === email);
    }
};

const ItemDB = {
    getAllItems: function() {
        return JSON.parse(localStorage.getItem('items')) || [];
    },

    addItem: function(item) {
        const items = this.getAllItems();
        item.id = Math.random().toString(36).substr(2, 9);
        item.timestamp = new Date().toISOString();
        items.push(item);
        localStorage.setItem('items', JSON.stringify(items));
        return item;
    },

    getItemsByUser: function(email) {
        return this.getAllItems().filter(item => item.reportedBy === email);
    },

    getItemById: function(id) {
        return this.getAllItems().find(item => item.id === id);
    },

    updateItem: function(id, updates) {
        const items = this.getAllItems();
        const index = items.findIndex(item => item.id === id);
        if (index !== -1) {
            items[index] = { ...items[index], ...updates };
            localStorage.setItem('items', JSON.stringify(items));
        }
    },

    deleteItem: function(id) {
        const items = this.getAllItems().filter(item => item.id !== id);
        localStorage.setItem('items', JSON.stringify(items));
    }
};

// ============================================
// LOGIN & SIGNUP FUNCTIONALITY
// ============================================

function initAuthPages() {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');

    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }

    // User Menu
    const userMenuBtn = document.getElementById('userMenuBtn');
    const userDropdown = document.getElementById('userDropdown');
    if (userMenuBtn) {
        userMenuBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            userDropdown.style.display = userDropdown.style.display === 'none' ? 'block' : 'none';
        });

        document.addEventListener('click', function() {
            userDropdown.style.display = 'none';
        });
    }
}

function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    const users = UserDB.getAllUsers();
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        UserDB.setUser(user);
        alert('Login successful! Welcome ' + user.firstName + '!');
        window.location.href = 'dashboard.html';
    } else {
        alert('Invalid email or password. Please try again or sign up.');
    }
}

function handleSignup(e) {
    e.preventDefault();

    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;


    if (password !== confirmPassword) {
        alert('Passwords do not match!');
        return;
    }


    if (UserDB.userExists(email)) {
        alert('This email is already registered. Please login or use a different email.');
        return;
    }


    // Store all signup info in localStorage (on this device)
    const newUser = {
        id: Math.random().toString(36).substr(2, 9),
        firstName,
        lastName,
        email,
        password,
        joinDate: new Date().toISOString()
    };


    UserDB.addUser(newUser);
    UserDB.setUser(newUser);
    alert('Account created successfully! Welcome ' + firstName + '!');
    window.location.href = 'dashboard.html';
}

function logout() {
    localStorage.removeItem('currentUser');
    alert('Logged out successfully!');
}

function requireLogin() {
    const user = UserDB.getUser();
    if (!user) {
        window.location.href = 'index.html';
        return false;
    }
    return user;
}

// ============================================
// COMMON PAGE INITIALIZATION
// ============================================

function initializeUserInfo() {
    const user = UserDB.getUser();
    if (!user) return;

    // Auto-fill initials in report and matching pages
    const yourInitialsField = document.getElementById('yourInitials');
    const checkInitialsField = document.getElementById('checkInitials');

    if (yourInitialsField) {
        yourInitialsField.value = user.initials || '';
    }
    if (checkInitialsField) {
        checkInitialsField.value = user.initials || '';
    }
}

// ============================================
// MODAL UTILITIES
// ============================================

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

function closeItemModal() {
    closeModal('itemModal');
}

function closeMatchModal() {
    closeModal('matchModal');
}

function closeConfirmModal() {
    closeModal('confirmModal');
}

// ============================================
// DATE & TIME UTILITIES
// ============================================

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

function getTimeSince(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return diffMins + ' mins ago';
    if (diffHours < 24) return diffHours + ' hours ago';
    if (diffDays < 7) return diffDays + ' days ago';
    return formatDate(dateString);
}

// ============================================
// IMAGE UTILITIES
// ============================================

function handleImageUpload(fileInputId, previewContainerId, maxFiles = 3) {
    const fileInput = document.getElementById(fileInputId);
    const previewContainer = document.getElementById(previewContainerId);

    if (fileInput) {
        fileInput.addEventListener('change', function() {
            displayImagePreviews(this.files, previewContainer, maxFiles);
        });
    }

    // Drag and drop
    const uploadArea = document.getElementById('uploadArea');
    if (uploadArea) {
        uploadArea.addEventListener('dragover', function(e) {
            e.preventDefault();
            this.style.backgroundColor = 'rgba(0, 123, 255, 0.05)';
        });

        uploadArea.addEventListener('dragleave', function() {
            this.style.backgroundColor = '';
        });

        uploadArea.addEventListener('drop', function(e) {
            e.preventDefault();
            this.style.backgroundColor = '';
            fileInput.files = e.dataTransfer.files;
            displayImagePreviews(e.dataTransfer.files, previewContainer, maxFiles);
        });

        uploadArea.addEventListener('click', function() {
            fileInput.click();
        });
    }
}

function displayImagePreviews(files, container, maxFiles = 3) {
    container.innerHTML = '';
    let count = 0;

    for (let file of files) {
        if (count >= maxFiles) break;
        if (file.type.startsWith('image/')) {
            count++;
            const reader = new FileReader();
            reader.onload = function(e) {
                const div = document.createElement('div');
                div.className = 'preview-item';
                div.innerHTML = `
                    <img src="${e.target.result}" alt="Preview">
                    <button type="button" class="preview-remove" onclick="this.parentElement.remove()">×</button>
                `;
                container.appendChild(div);
            };
            reader.readAsDataURL(file);
        }
    }
}

// ============================================
// FORM UTILITIES
// ============================================

function handleCharCount(textareaId, maxLength = 500) {
    const textarea = document.getElementById(textareaId);
    const countDisplay = document.getElementById('charCount');

    if (textarea && countDisplay) {
        textarea.addEventListener('input', function() {
            countDisplay.textContent = this.value.length + ' / ' + maxLength + ' characters';
        });
    }
}

// ============================================
// SEARCH & FILTER UTILITIES
// ============================================

function searchItems(items, query) {
    if (!query) return items;
    const q = query.toLowerCase();
    return items.filter(item =>
        item.itemName.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q)
    );
}

function filterItems(items, status = '', category = '') {
    let filtered = items;

    if (status) {
        filtered = filtered.filter(item => item.itemType === status);
    }

    if (category) {
        filtered = filtered.filter(item => item.category === category);
    }

    return filtered;
}

function sortItems(items, sortBy = 'recent') {
    const sorted = [...items];

    switch (sortBy) {
        case 'recent':
            sorted.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
            break;
        case 'oldest':
            sorted.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
            break;
        case 'priority':
            sorted.sort((a, b) => {
                const priorityOrder = { 'phone': 0, 'documents': 1, 'accessory': 2, 'bag': 3, 'other': 4 };
                return (priorityOrder[a.category] || 5) - (priorityOrder[b.category] || 5);
            });
            break;
    }

    return sorted;
}

// ============================================
// CONTACT UTILITIES
// ============================================

function contactReporter() {
    alert('Contact details will be shared with you if you verify the item.\n\nFor now, please report the item first to enable matching.');
}

// ============================================
// GENERATE DUMMY DATA (for demo purposes)
// ============================================

function generateDemoData() {
    // Check if data already exists
    if (ItemDB.getAllItems().length > 0) return;

    const items = [
        {
            itemName: 'Black iPhone 13',
            itemType: 'lost',
            category: 'phone',
            description: 'Black iPhone 13 with a cracked screen at the bottom right corner. Last seen near the library.',
            specialMarks: 'Broken screen corner, slight dent on side',
            date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            time: '14:30',
            location: 'library',
            additionalLocation: 'Near the reading section, 3rd floor',
            reportedBy: 'demo@college.edu',
            reportedByInitials: 'JD',
            image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="300"%3E%3Crect fill="%23000" width="200" height="300" rx="10"/%3E%3Crect fill="%23333" x="5" y="5" width="190" height="290" rx="8"/%3E%3Crect fill="%23888" x="80" y="10" width="40" height="8"/%3E%3C/svg%3E'
        },
        {
            itemName: 'Red Backpack',
            itemType: 'found',
            category: 'bag',
            description: 'Red backpack with multiple compartments found near the cafeteria. Contains no personal items.',
            specialMarks: 'Small tear on the left side pocket, red Adidas logo',
            date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            time: '12:45',
            location: 'cafeteria',
            additionalLocation: 'Outside the main entrance',
            reportedBy: 'admin@college.edu',
            reportedByInitials: 'AB',
            image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="200"%3E%3Crect fill="%23cc0000" width="200" height="200"/%3E%3Crect fill="%23990000" x="20" y="20" width="160" height="160"/%3E%3Ccircle cx="100" cy="180" r="10" fill="%23666"/%3E%3C/svg%3E'
        },
        {
            itemName: 'Silver Airpods Pro',
            itemType: 'lost',
            category: 'accessory',
            description: 'Silver AirPods Pro in charging case, lost in the classroom building or on the way back.',
            specialMarks: 'Left earbud has a small scratch, original charging case',
            date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            time: '15:20',
            location: 'classroom',
            additionalLocation: 'Building A, somewhere between 2nd and 3rd floor',
            reportedBy: 'demo@college.edu',
            reportedByInitials: 'JD',
            image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100"%3E%3Cellipse cx="30" cy="50" rx="15" ry="25" fill="%23ccc"/%3E%3Cellipse cx="70" cy="50" rx="15" ry="25" fill="%23ccc"/%3E%3Crect x="30" y="75" width="40" height="15" fill="%23999" rx="5"/%3E%3C/svg%3E'
        },
        {
            itemName: 'Student ID Card - Rahul Verma',
            itemType: 'found',
            category: 'documents',
            description: 'Student ID card found in the library reading room. Valid from 2023-2024.',
            specialMarks: 'Name: Rahul Verma, Blue ID card with hologram',
            date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            time: '10:30',
            location: 'library',
            additionalLocation: 'Ground floor, near the study tables',
            reportedBy: 'admin@college.edu',
            reportedByInitials: 'AB',
            image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="120"%3E%3Crect fill="%231a5fb8" width="200" height="120" rx="5"/%3E%3Crect fill="%23fff" x="10" y="20" width="50" height="60"/%3E%3Crect fill="%23fff" x="100" y="20" width="90" height="80" stroke="%23999"/%3E%3C/svg%3E'
        }
    ];

    items.forEach(item => {
        item.timestamp = item.date + 'T' + item.time;
        ItemDB.addItem(item);
    });
}

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    initAuthPages();
    initializeUserInfo();
    generateDemoData();
});
