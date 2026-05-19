# 🏫 TrackNest - Campus Lost & Found System

A modern, user-friendly web application for college campuses to help students report lost items, find found items, and match them using smart verification.

## 📋 Overview

TrackNest is a comprehensive lost and found management system designed specifically for college campuses. It allows users to:

- **Report Lost Items** - Post details of items they've lost
- **Report Found Items** - Share details of items they've found
- **Browse Dashboard** - View all lost and found items with filters
- **Smart Matching** - Match items based on descriptions and identifying features using initials
- **User Authentication** - Secure signup and login system
- **Credibility System** - Verify items through initials and special characteristics

## 🚀 Features

### 1. **Authentication System**
- User signup with email, phone, and initials
- Secure login with email and password
- User profile information stored locally

### 2. **Dashboard**
- View all lost and found items in a grid layout (like Amazon)
- Search functionality to find specific items
- Filter by:
  - Item Status (Lost/Found)
  - Category (Phone, Bag, Documents, etc.)
  - Sort by (Recent, Oldest, Priority)
- Click on any item to view full details in a modal

### 3. **Report Item Page**
- Easy-to-use form to report items
- Choose between "Lost Item" or "Found Item"
- Fill in details:
  - Item name and category
  - Description and special marks
  - Date and location
  - Upload item photos
- Your initials auto-populate from profile
- Items appear immediately on dashboard

### 4. **Item Matching Page**
- Lists all your reported lost items
- Search for potential matches from found items
- Verify items using:
  - Special identifying marks
  - Color and design details
  - Approximate value
- View side-by-side comparison of lost vs found items
- Match confidence score
- Contact finder once verified

### 5. **Categories**
- Phone & Electronics
- Bag & Luggage
- Accessories (Watch, Earbuds, etc.)
- Documents & Cards (ID, Keys, etc.)
- Clothing & Shoes
- Other Items

## 📁 File Structure

```
TrackNest/
├── index.html              # Login page
├── signup.html             # User registration page
├── dashboard.html          # Main items listing page
├── report.html             # Report new item page
├── matching.html           # Item matching & verification page
├── styles.css              # Main stylesheet (responsive design)
├── script.js               # Core JavaScript (auth, utilities)
├── dashboard.js            # Dashboard functionality
├── report.js               # Report form handling
├── matching.js             # Matching and verification logic
└── README.md               # This file
```

## 🔧 Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Responsive design with CSS Grid and Flexbox
- **Vanilla JavaScript** - No dependencies required
- **LocalStorage** - Client-side data management (for demo)

## 💾 Data Storage

Currently, the application uses **LocalStorage** for data storage. This is perfect for:
- Testing and development
- Demo purposes
- Single-device usage

### For Production, Replace With:
- NodeJS + Express backend
- MongoDB or PostgreSQL database
- JWT authentication
- File upload service (AWS S3, Cloudinary, etc.)

## 🎨 Design Highlights

### 1. **Professional UI**
- Modern gradient backgrounds
- Consistent color scheme (Blue primary)
- Clean typography
- Smooth animations and transitions

### 2. **Responsive Design**
- Works seamlessly on desktop, tablet, and mobile
- Touch-friendly buttons and forms
- Adaptive layouts using CSS Grid and Flexbox

### 3. **User Experience**
- Intuitive navigation
- Clear visual hierarchy
- Helpful placeholders and instructions
- Success/error notifications

### 4. **Accessibility**
- Proper form labels
- ARIA attributes
- Keyboard navigation support
- Color contrast compliance

## 🚀 Getting Started

### Simple Setup

1. **Download/Clone the files** to your computer
2. **Open `index.html`** in your web browser
3. **Start using TrackNest!**

### Using a Local Server (Recommended)

```bash
# Using Python 3
python -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js (http-server)
npx http-server

# Using VS Code Live Server
# Right-click index.html > Open with Live Server
```

Then open `http://localhost:8000` in your browser.

## 👤 Demo Account

To test the application without signing up:

**Note:** The application has demo data pre-loaded:
- Demo user: `demo@college.edu` / `password123`
- Admin user: `admin@college.edu` / `password123`

Or create your own account by clicking "Sign up" on the login page.

## 📝 How to Use

### 1. **Create Account**
- Click "Sign up here" on login page
- Enter your details including:
  - First and Last Name
  - College Email
  - Your Initials (important for matching!)
  - Phone Number
  - Password

### 2. **Report an Item**
- Click "+ Report Item" button
- Choose "Lost Item" or "Found Item"
- Fill in item details
- Upload a photo
- Click "Post Item Report"
- Your item appears on dashboard

### 3. **Search Dashboard**
- Use search bar to find items
- Use filters to narrow results
- Click any item to view details
- See reporter's initials and location

### 4. **Verify Match**
- Go to "Item Matching" from menu
- Select your lost item
- Enter identifying features
- System finds potential matches
- View side-by-side comparison
- Confirm if it's your item
- Get contact details of finder

## 🔒 Privacy & Security

- **Initials-based Matching**: Ensures legitimate verification
- **Contact Privacy**: Phone/email only shared after verification
- **User Control**: Can edit or delete reports anytime
- **Data Isolation**: Each user only sees their own items' details until match is confirmed

## 💡 Key Features Explained

### Initials Verification
- Your initials are required during signup
- Used as a credential when matching lost items
- Provides quick identification without revealing full name initially
- Shown as badges next to each item report

### Smart Matching Algorithm
- Compares item descriptions and categories
- Calculates similarity using string matching
- Assigns confidence scores (0-100%)
- Considers special marks and identifying features
- Location and date proximity boost confidence

### Responsive Dashboard
- Instagram/Amazon-style grid layout
- Lazy loading of images
- Infinite scroll capability (can be added)
- Real-time filtering
- Category-based sorting

## 🚀 Future Enhancements

Potential features to add:

1. **Backend Integration**
   - Node.js/Express server
   - MongoDB database
   - User authentication with JWT

2. **Advanced Features**
   - Email notifications
   - SMS alerts
   - QR codes for items
   - Wishlist functionality
   - User ratings/reviews
   - Real-time chat between users

3. **Mobile App**
   - React Native app
   - Push notifications
   - Offline support
   - Camera integration

4. **Analytics**
   - Dashboard for administrators
   - Statistics on lost/found items
   - Peak loss times/locations
   - Category trends

5. **AI Integration**
   - Image recognition for item matching
   - Automated description generation
   - Spam detection
   - Recommendation system

## 🐛 Troubleshooting

### Items Not Showing?
- Check browser's LocalStorage is enabled
- Clear browser cache and reload
- Open Developer Console (F12) to check for errors

### Filter Not Working?
- Ensure you have items reported
- Check filter values are properly set
- Try resetting filters

### Can't Login?
- Verify email and password match
- Create a new account if needed
- Check browser console for errors

## 📞 Contact & Support

For issues or suggestions:
- Check the console (F12) for error messages
- Verify all required fields are filled
- Try a different browser
- Clear browser cache

## 📄 License

This project is open source and available for educational purposes.

## ✨ Credits

- **Designed & Developed** for college campus needs
- **Icons & Emojis** for visual clarity
- **Modern CSS** for responsive design

---

**Made with ❤️ for college campuses where lost items find their way home!**

## 🎯 Getting Started - Quick Checklist

- [ ] Download all files
- [ ] Open `index.html` in browser
- [ ] Create an account
- [ ] Try reporting an item
- [ ] Browse the dashboard
- [ ] Test the matching feature
- [ ] Explore the responsive design on mobile

---

Enjoy using **TrackNest**! 🏠✨
