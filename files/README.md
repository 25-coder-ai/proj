# Madurai Pandiyan Restaurant - Digital Menu & Order System

A modern, full-stack restaurant ordering application built with React, Vite, Tailwind CSS, and Supabase.

## Features

- 🍽️ Beautiful digital menu interface
- 🛒 Real-time shopping cart
- 🔐 User authentication with Supabase
- 💾 Order management system
- 🌓 Dark mode support
- 📱 Fully responsive design
- ⚡ Fast performance with Vite

## Tech Stack

- **Frontend**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Database & Auth**: Supabase
- **Icons**: Material Symbols

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- A Supabase account (free tier works)

## Getting Started

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd madurai-pandiyan-restaurant
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up Supabase

1. Go to [Supabase](https://supabase.com) and create a new project
2. Once your project is created, go to Project Settings > API
3. Copy your project URL and anon/public key

### 4. Configure environment variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` and add your Supabase credentials:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 5. Set up Supabase database

Run these SQL commands in your Supabase SQL Editor:

```sql
-- Create menu_items table
CREATE TABLE menu_items (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  price NUMERIC(10, 2) NOT NULL,
  category TEXT NOT NULL,
  image TEXT,
  tag TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create orders table
CREATE TABLE orders (
  id BIGSERIAL PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id),
  items JSONB NOT NULL,
  subtotal NUMERIC(10, 2) NOT NULL,
  gst NUMERIC(10, 2) NOT NULL,
  total NUMERIC(10, 2) NOT NULL,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE menu_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- Create policies for menu_items (public read)
CREATE POLICY "Anyone can view menu items"
  ON menu_items FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Authenticated users can insert menu items"
  ON menu_items FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Create policies for orders
CREATE POLICY "Users can view their own orders"
  ON orders FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own orders"
  ON orders FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Insert sample menu items
INSERT INTO menu_items (name, description, price, category, image, tag) VALUES
('Madurai Chicken Chettinad', 'Authentic village style chicken slow-cooked with 18 roasted spices.', 280, 'Signature Curries', 'https://lh3.googleusercontent.com/aida-public/AB6AXuBuqD1iRTpwT1hH22NGHklvpd6CKKS_JDSpYOvekIVgi4nUNWejuT6opzMRD1WImUdXC0q5t3ZVwWxnCuxjwn89XlLEtBeqFg25QlxZyi1Z0mBLc2VxCDwU2O0cDLh9sV-iL3JMnP_HPp-09bN1lM8dWoqCsvjRU2nFQTq4MmouhIXzRObpRXRd0Cd0RPCC-Mjv3EOQ6hqbd9z45IyMDMjbg61ghonQZ87lfUA4tykKdrzgsdtlawXPGPL8YFIVCD8BP8hgJ6XUBZU', 'Spicy'),
('Classic Mutton Chukka', 'Tender pieces of mutton pan-fried with caramelized onions and pepper.', 320, 'Signature Curries', 'https://lh3.googleusercontent.com/aida-public/AB6AXuBDgBKu33vs1ofBUcBRQbktOo_qCPIfWNn-xxUGELIA7FEQ7fJAqJQB973uR3MS58hX8bIJfs_MiMcpxlmnYsfp8i53tr7lmJIl3zIuDAY3z-5eAd3Eb7_4znRNVqJoiUJYPGlJq0tOVgKu-EZSuckIn6jNL9Pe4ziiszJcekqXzOtthYU2TMX7zdQCbFcAQpa9iWFevIDOMTXMmGcf2QsrOrnS1CBGyl-8lQpOqxEBpeqRO1rzXcmkhfpEs5lgTITP_wb-ALn3gx0', 'Bestseller'),
('Charcoal Grilled Tandoori', 'Half chicken marinated in special Pandiyan yogurt sauce.', 240, 'Grilled Meats', 'https://lh3.googleusercontent.com/aida-public/AB6AXuBMYuiTKHUOao_qFtruNbd4sEH6gPnWJ6vRG8sfo1ylmMcAGmkWo3MuJ_BTfZurf5IOVE3jXZdkA0hPoNYDdI52b9ZNqdGVujp6BnW32hICNolPm9rGXjMEQHhvpxah3wxsylkLXMsyKeH4Jr5T_RPTC8diLxUYDHx4pogybucztUYklYxOsrGVVAHUF37iTiMympFgd_yGsE9jZAtxR2-xl6j4WG6BaXr3KJndpdeNKl_CirsqRR4Ex9ya2jz-KXj8A9xlfBuoBmE', NULL),
('Paneer Tikka Grill', 'Malai paneer cubes with roasted peppers and onions.', 190, 'Grilled Meats', 'https://lh3.googleusercontent.com/aida-public/AB6AXuBcN6__Yvh8z_S6IIpDPckXkLWuUA_surk7sg8qhXhuuWtc3k92T3elduBF4-6bqIRVJsnhIQbpyyB2dtYXiBemUWOQrMyTMxJJdVZLix2DESl_V8EfyptdsCF1t7oN2yLSLEkcbHaf9W2yr2NJKSsIW2s06HVAmH8RbTV9XwG9kQAvha6_i3TbQzI2cXnFkU4QlPNPeB5rctYRrqxdAy4bHfGWocDsQc3-8ZEIHJ4baBpZ6Ol8rqPBZ1G1oTAd4z5Ocx0xRkUCYfw', NULL);
```

### 6. Enable Authentication

In your Supabase dashboard:
1. Go to Authentication > Providers
2. Enable the providers you want (Email, Google, etc.)
3. Configure redirect URLs if using OAuth

### 7. Run the development server

```bash
npm run dev
```

The application will open at `http://localhost:5173`

## Project Structure

```
madurai-pandiyan-restaurant/
├── src/
│   ├── App.jsx              # Main application component
│   ├── supabaseClient.js    # Supabase configuration
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── public/                  # Static assets
├── index.html               # HTML template
├── package.json             # Dependencies
├── tailwind.config.js       # Tailwind configuration
├── vite.config.js           # Vite configuration
└── .env                     # Environment variables (create this)
```

## Key Features Implementation

### Authentication
- Sign in with Google OAuth
- Session management with Supabase Auth
- Protected checkout functionality

### Menu Management
- Dynamic menu items from Supabase
- Fallback to default items if database is not configured
- Category-based filtering

### Shopping Cart
- Add/remove items
- Quantity management
- Real-time price calculation
- GST calculation (5%)

### Order Processing
- Save orders to Supabase
- User-specific order history
- Order status tracking

## Building for Production

```bash
npm run build
```

The build output will be in the `dist` folder.

## Deployment

You can deploy this application to:
- **Vercel**: `vercel deploy`
- **Netlify**: Connect your Git repository
- **Supabase**: Use Supabase hosting (coming soon)

Remember to set your environment variables in your deployment platform.

## Customization

### Colors
Edit `tailwind.config.js` to customize the color scheme:

```javascript
colors: {
  "primary": "#ec4913",
  "heritage-maroon": "#5d1410",
  "heritage-gold": "#d4af37",
}
```

### Menu Items
Add more items directly in Supabase or modify the default items in `App.jsx`.

## Troubleshooting

### Supabase connection issues
- Verify your `.env` file has correct credentials
- Check if your Supabase project is active
- Ensure RLS policies are set up correctly

### Build errors
- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Update dependencies: `npm update`

## License

MIT

## Support

For issues and questions, please create an issue in the repository.
