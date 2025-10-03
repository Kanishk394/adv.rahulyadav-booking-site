# Advocate Rahul Yadav - Professional Legal Services Website

A complete website solution for Advocate Rahul Yadav with booking system, admin dashboard, and WhatsApp integration.

## 🌟 Features

### Client Features:
- **Professional Homepage** - About advocate, services, contact info
- **Online Booking System** - Book consultations and legal services
- **WhatsApp Integration** - Direct chat with advocate (9990631138)
- **Service Categories** - Consultation, Document Drafting, Court Representation, Legal Advisory
- **Responsive Design** - Works on all devices

### Admin Features:
- **Secure Admin Dashboard** - View and manage all bookings
- **Booking Management** - Confirm, cancel, or update booking status
- **Client Communication** - Send WhatsApp messages directly to clients
- **Statistics Dashboard** - View booking stats and analytics
- **Real-time Updates** - Live booking notifications

## 🚀 Quick Start

1. **Download/Clone** the website files
2. **Setup Supabase** (follow `supabase-setup.md`)
3. **Update Configuration** in `booking.js` and `admin.js`
4. **Open** `index.html` in your browser

## 📁 File Structure

```
rahul bhaiya website/
├── index.html          # Homepage
├── booking.html        # Booking form page
├── admin.html          # Admin dashboard
├── styles.css          # All CSS styles
├── script.js           # Homepage JavaScript
├── booking.js          # Booking form functionality
├── admin.js            # Admin dashboard functionality
├── supabase-setup.md   # Database setup guide
└── README.md           # This file
```

## 🔧 Configuration

### Admin Login:
- Username: `admin`
- Password: `rahul123`

### WhatsApp Number:
- **9990631138** (configured throughout the site)

### Supabase Setup:
1. Create account at [supabase.com](https://supabase.com)
2. Follow instructions in `supabase-setup.md`
3. Update credentials in JavaScript files

## 📱 WhatsApp Integration

The website includes multiple WhatsApp touchpoints:
- **Floating Button** - Always visible on all pages
- **Hero Section** - Direct chat button on homepage
- **Booking Confirmation** - Auto-generated booking notifications
- **Admin Dashboard** - Send messages to clients
- **Service Cards** - Quick contact for each service

## 🎨 Customization

### Colors:
- Primary: `#d4af37` (Gold)
- Secondary: `#1a1a1a` (Dark)
- WhatsApp: `#25d366` (Green)

### Services:
Edit the services in `index.html` and `booking.html`:
- Legal Consultation
- Document Drafting  
- Court Representation
- Legal Advisory

## 📊 Database Schema

```sql
bookings (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(255),
    service VARCHAR(100) NOT NULL,
    preferred_date DATE NOT NULL,
    preferred_time VARCHAR(10),
    description TEXT,
    status VARCHAR(20) DEFAULT 'pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
)
```

## 🔒 Security

- Admin authentication with username/password
- Supabase Row Level Security enabled
- Input validation on all forms
- XSS protection in data display

## 📱 Mobile Responsive

- Fully responsive design
- Touch-friendly buttons
- Mobile-optimized forms
- Collapsible navigation

## 🚀 Deployment Options

1. **GitHub Pages** - Free static hosting
2. **Netlify** - Free with form handling
3. **Vercel** - Free with serverless functions
4. **Traditional Web Hosting** - Any hosting provider

## 📞 Support

For technical support or customization:
- WhatsApp: 9990631138
- Email: Contact through the website

## 📄 License

This website is created for Advocate Rahul Yadav. All rights reserved.

---

**Ready to use!** Just follow the Supabase setup guide and your professional legal services website will be live! 🎉# adv.rahulyadav-booking-site
