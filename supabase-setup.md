# Supabase Setup Guide for Advocate Website

## Step 1: Create Supabase Account
1. Go to [https://supabase.com](https://supabase.com)
2. Sign up for a free account
3. Create a new project

## Step 2: Create Database Table
Run this SQL in your Supabase SQL Editor:

```sql
-- Create bookings table
CREATE TABLE bookings (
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
);

-- Create services table
CREATE TABLE services (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    price VARCHAR(100) NOT NULL,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert default services
INSERT INTO services (name, price, description) VALUES
('Legal Consultation', '₹2,000/hour', 'Expert legal advice'),
('Document Drafting', '₹5,000+', 'Professional documents'),
('Court Representation', '₹10,000+', 'Skilled advocacy'),
('Legal Advisory', '₹15,000/month', 'Ongoing guidance');

-- Enable Row Level Security
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;

-- Create policies to allow all operations (for demo purposes)
CREATE POLICY "Allow all operations on bookings" ON bookings FOR ALL USING (true);
CREATE POLICY "Allow all operations on services" ON services FOR ALL USING (true);
```

## Step 3: Get Your Credentials
1. Go to Settings > API in your Supabase dashboard
2. Copy your Project URL and anon public key

## Step 4: Update Configuration
Replace the placeholders in both `booking.js` and `admin.js`:

```javascript
const SUPABASE_URL = 'YOUR_SUPABASE_URL';
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY';
```

With your actual Supabase credentials:

```javascript
const SUPABASE_URL = 'https://your-project-id.supabase.co';
const SUPABASE_ANON_KEY = 'your-anon-key-here';
```

## Step 5: Admin Credentials
Default admin login:
- Username: `admin`
- Password: `rahul123`

To change these, edit the `ADMIN_CREDENTIALS` object in `admin.js`.

## Step 6: Test the Website
1. Open `index.html` in your browser
2. Try booking a consultation
3. Login to admin panel to view bookings

## Features Included:
- ✅ Booking form with Supabase integration
- ✅ Admin dashboard with login
- ✅ WhatsApp integration (9990631138)
- ✅ Responsive design
- ✅ Real-time booking management
- ✅ Status updates (pending/confirmed/cancelled)

## WhatsApp Integration:
- Direct chat links to 9990631138
- Floating WhatsApp button
- Pre-filled messages for bookings
- Admin can send WhatsApp messages to clients

## Security Notes:
- In production, implement proper authentication
- Use environment variables for sensitive data
- Enable proper RLS policies in Supabase
- Consider using Supabase Auth for admin login