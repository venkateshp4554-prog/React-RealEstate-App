# LuxeEstate - Premium Real Estate Website

A modern, professional, fully responsive static real estate website built using **React.js** and **Tailwind CSS**.

## 🚀 Key Features

*   **Premium Aesthetic**: Curated color palettes, modern typography (Inter Google Font), smooth transitions, drop shadows, and hover effects.
*   **Sticky Navbar & Mobile Menu**: A blur-backdrop navigation bar that stays fixed as you scroll, with a responsive hamburger drawer for mobile viewports.
*   **Theme Toggle**: Fully integrated dark/light mode toggle with preference persistence in `localStorage`.
*   **Real-time Search & Advanced Filters**: Dynamic search inputs and filter selectors (type, status, price boundaries, beds/baths) with active parameters integration.
*   **Interactive Image Gallery**: Swap main gallery views on detail pages by clicking or hovering on image thumbnails.
*   **Animated Counter Stats**: Visual statistics (Properties Sold, Happy Clients, Expert Agents) animate incrementally on page mount.
*   **FAQ Accordion**: Expandable Q&A accordion list with smooth height expansion.
*   **Loading Skeletons**: Pulse-animated skeleton structures for property lists and detail sheets to mock remote data fetching.
*   **Validation Forms**: Fully responsive Contact Form and Inquiry Form with input checks, submission loaders, and success banners.

---

## 📂 Folder Structure

```text
RealEstate/
├── public/              # Static files
├── src/
│   ├── assets/          # SVG templates
│   ├── components/      # Reusable UI Blocks (Navbar, Footer, Hero, PropertyCard, SearchBar, FilterSidebar, etc.)
│   ├── context/         # ThemeContext.jsx for dark mode management
│   ├── data/            # Dummy real estate dataset (properties.js)
│   ├── pages/           # Page views (Home, Properties, PropertyDetail, About, Services, Contact)
│   ├── App.jsx          # Main layout container & route configurations
│   ├── main.jsx         # Client mount point
│   └── index.css        # Tailwind directives and customized animation rules
├── index.html           # HTML5 wrapper template (SEO optimized)
├── package.json         # Dependencies configurations
├── tailwind.config.js   # Custom Tailwind settings
├── vite.config.js       # Vite bundler parameters
└── README.md            # Operating guide
```

---

## 🛠️ Getting Started

### 1. Install Dependencies
Run the following command in the project directory:
```bash
npm install
```

### 2. Start the Development Server
Run the local dev server:
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173`.

### 3. Production Build
Compile and bundle the project files for deployment:
```bash
npm run build
```
Vite will generate the production-ready assets inside the `dist/` directory.
