# TrackNest - Campus Lost & Found System
## Quick Setup Guide

## 📦 Project Files

Here's what each file does:

### HTML Pages
- **index.html** - Login/Home page with authentication
- **signup.html** - User registration page
- **dashboard.html** - Main items listing page (like Amazon)
- **report.html** - Form to report lost/found items
- **matching.html** - Smart matching verification page
- **my-items.html** - User's personal item reports
- **profile.html** - User settings and account management

### Styling & Scripts
- **styles.css** - Complete responsive design (2000+ lines)
- **script.js** - Core functionality (auth, data, utilities)
- **dashboard.js** - Dashboard filtering and display
- **report.js** - Item reporting logic
- **matching.js** - Smart matching algorithm

### Documentation
- **README.md** - Complete documentation
- **SETUP.md** - This file

## 🚀 Getting Started

### Step 1: Download/Clone
Get all these files into a single folder on your computer.
6yy   
### Step 2: Open in Browser
```
Option A: Double-click index.html
Option B: Drag index.html to browser
Option C: Use local server (recommended - see below)
```

### Step 3: Create Account
- Click "Sign up" on login page
- Fill in your details
- Important: Enter your initials correctly (used for matching)

### Step 4: Try It Out
1. Go to Dashboard to see demo items
2. Click + Report Item to create your own
3. Use Item Matching to verify items
4. Explore My Items and Profile

## 🌐 Using Local Server (Recommended)

### For Windows Users:
```cmd
# Using Python 3
python -m http.server 8000

# Or using Node.js
npx http-server

# Or using VS Code Live Server extension
# Right-click index.html > Open with Live Server
```

### For Mac/Linux Users:
```bash
# Using Python 3
python3 -m http.server 8000

# Or using Node.js
npx http-server

# Or using live-server npm package
npm install -g live-server
live-server
```

Then open: `http://localhost:8000`

## 👤 Demo Users

### Pre-loaded Demo Data:
- User ID: demo@college.edu / Password: password123
- Admin: admin@college.edu / Password: password123

Note: Create your own account anytime!

## 🎯 Key Features to Try

### 1. Dashboard
- ✓ Search items by name
- ✓ Filter by status (Lost/Found)
- ✓ Filter by category
- ✓ Sort by recent/oldest/priority
- ✓ Click items to see details

### 2. Report Item
- ✓ Choose Lost or Found
- ✓ Upload photo
- ✓ Fill detailed description
- ✓ Add special identifying marks
- ✓ See item appear on dashboard instantly

### 3. Item Matching
- ✓ Select your lost item
- ✓ Verify with identifying details
- ✓ See potential matches
- ✓ View confidence score
- ✓ Confirm match
- ✓ Contact finder details

### 4. My Items
- ✓ View all your reports
- ✓ Filter by Lost/Found
- ✓ Edit item details
- ✓ Delete reports
- ✓ See match status

### 5. Profile
- ✓ Update personal info
- ✓ Change password
- ✓ View membership info
- ✓ Account deletion option

## 🔐 Login Credentials

**Demo Account 1:**
- Email: `demo@college.edu`
- Password: `password123`
- Initials: JD

**Demo Account 2:**
- Email: `admin@college.edu`
- Password: `password123`
- Initials: AB

## 📱 Responsive Design

TrackNest works perfectly on:
- ✓ Desktop (1366x768 and above)
- ✓ Tablet (iPad, Android tablets)
- ✓ Mobile (iPhone, Android phones)

Try resizing the browser window or opening on mobile!

## 🛠️ Customization

### Change Colors:
Edit `styles.css` - Look for `:root` variables:
```css
--primary-color: #007bff;  /* Change this */
--secondary-color: #6c757d;
```

### Change College Name:
Search and replace "college" with your institution name throughout HTML files.

### Add More Categories:
In `report.html` and `dashboard.html`, add new options to category select:
```html
<option value="newcategory">New Category Name</option>
```

## 📊 Data Storage

Currently uses **LocalStorage** (browser storage):
- ✓ Data persists in same browser
- ✓ Perfect for demos
- ✓ No server needed
- ✓ ~5-10MB limit

### For Real Deployment:
- Replace with Node.js + MongoDB/PostgreSQL
- Use proper file uploading (AWS S3, Cloudinary)
- Implement real authentication (JWT)

## 🐛 Troubleshooting

### Pages not loading?
- Check all files are in same folder
- Make sure file names have correct extensions (.html, .css, .js)
- Try opening from local server instead

### Items not showing?
- Check browser console (F12) for errors
- Click away and back to the page
- Clear browser cookies/cache and reload

### Can't login?
- Try demo account: demo@college.edu / password123
- Create new account
- Check email spelling (case-sensitive is good practice)

### Matching not working?
- Ensure you have items with different status
- Report a "Found" item to test matching with "Lost" item
- Matching works best with detailed descriptions

## 📈 For Production

To deploy this online:

1. **Backend Setup:**
   - Node.js/Express server
   - MongoDB/PostgreSQL database
   - Authentication system (JWT)

2. **File Upload:**
   - AWS S3 or Cloudinary
   - For storing item photos

3. **Hosting:**
   - Heroku, AWS, Azure, or Firebase
   - GitHub Pages (frontend only)

4. **Email:**
   - SendGrid or Nodemailer
   - For notifications

5. **Security:**
   - HTTPS only
   - Password hashing
   - Input validation
   - CORS setup

## 📞 Support

If you encounter issues:
1. Check browser console (F12 > Console tab)
2. Look for red error messages
3. Try in different browser
4. Clear cache and reload
5. Verify file names are correct

## ✨ Features Implemented

✅ User Authentication (Signup/Login)
✅ Item Reporting (Lost & Found)
✅ Dashboard with Filtering
✅ Search Functionality
✅ Image Upload Support
✅ Smart Matching Algorithm
✅ Item Verification System
✅ Profile Management
✅ Responsive Design
✅ Demo Data Population
✅ Local Storage Management
✅ Form Validation

## 🎨 Design Notes

- Modern gradient backgrounds
- Blue primary color (#007bff)
- Card-based layouts
- Smooth animations
- Mobile-first responsive design
- Accessibility features

## 📝 File Sizes

- styles.css: ~70 KB
- script.js: ~20 KB
- dashboard.js: ~8 KB
- report.js: ~6 KB
- matching.js: ~12 KB
- HTML files: ~15-20 KB each

**Total: ~200 KB** (very lightweight!)

## 🎓 Learning Resources

This project demonstrates:
- HTML5 semantic markup
- CSS3 Grid & Flexbox
- Vanilla JavaScript
- DOM manipulation
- Local Storage API
- Form handling
- Modal dialogs
- Search & filter logic
- Responsive design

## 📄 License

Free to use for educational purposes.

---

**Happy using TrackNest! 🏠✨**

Need help? Check the README.md for more details!
