# Pet Adoption Platform

A modern, responsive web application for browsing and adopting pets built with Next.js and Tailwind CSS. This platform connects loving families with pets in need of homes, featuring a clean design and comprehensive filtering capabilities.

## 🚀 Features

- **Browse Pets**: View available pets with detailed information including photos, breed, age, and health status
- **Advanced Filtering**: Filter by pet type, breed, location, age range, and price
- **Search Functionality**: Search pets by name, breed, or location
- **Sorting Options**: Sort by newest, age, price, and name
- **Responsive Design**: Mobile-first design that works seamlessly on all devices
- **Pet Profiles**: Detailed individual pet pages with contact information
- **Accessibility**: WCAG compliant with semantic HTML and keyboard navigation
- **Static Export**: Optimized for deployment to Vercel with zero additional dependencies

## 🛠 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Deployment**: Vercel (static export)
- **Language**: TypeScript

## 📁 Project Structure

```
pet-adoption-platform/
├── app/                          # Next.js App Router pages
│   ├── globals.css              # Global styles and Tailwind imports
│   ├── layout.tsx               # Root layout component
│   ├── page.tsx                 # Homepage
│   ├── not-found.tsx            # 404 error page
│   ├── browse/
│   │   └── page.tsx             # Pet catalog page
│   └── pet/
│       └── [id]/
│           └── page.tsx        # Individual pet profile
├── components/                   # Reusable React components
│   ├── ErrorMessage.tsx         # Error display component
│   ├── FilterBar.tsx            # Pet filtering sidebar
│   ├── Footer.tsx               # Site footer
│   ├── Header.tsx               # Navigation header
│   ├── LoadingSpinner.tsx       # Loading animation
│   ├── PetCard.tsx              # Pet listing card
│   └── SearchInput.tsx          # Search input field
├── data/                        # Application data
│   └── pets.js                  # Mock pet data and utility functions
├── public/                      # Static assets
├── package.json                 # Dependencies and scripts
├── next.config.js              # Next.js configuration
├── tailwind.config.js          # Tailwind CSS configuration
├── postcss.config.js           # PostCSS configuration
├── vercel.json                 # Vercel deployment configuration
└── README.md                   # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repository-url>
   cd pet-adoption-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to view the application.

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🌐 Deployment to Vercel

This application is configured for seamless deployment to Vercel with static export:

### Automatic Deployment (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Connect to Vercel**
   - Sign in to [Vercel Dashboard](https://vercel.com/dashboard)
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will automatically detect the Next.js framework and use the provided configuration

3. **Deploy**
   - Click "Deploy" - Vercel will build and deploy your application
   - Your app will be live at a `.vercel.app` domain

### Manual Deployment

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Deploy to Vercel CLI**
   ```bash
   npm install -g vercel
   vercel --prod
   ```

## 📱 Features in Detail

### Homepage
- Hero section with call-to-action
- Featured pets carousel
- Platform statistics
- Search functionality
- Feature highlights

### Browse Page
- Grid/List view toggle
- Advanced filtering sidebar
- Search bar
- Sorting options
- Responsive pet cards
- Empty state handling

### Pet Profile Page
- High-quality pet images
- Detailed pet information
- Health status badges
- Contact information
- Related pets suggestions
- Share functionality

### Responsive Design
- Mobile-first approach
- Touch-friendly interfaces
- Optimized images
- Adaptive layouts
- Accessible navigation

## 🎨 Design System

### Color Palette
- **Primary**: Red shades (#ef4444 to #7f1d1d)
- **Secondary**: Blue shades (#0ea5e9 to #0c4a6e)
- **Neutral**: Gray scale (#f9fafb to #111827)
- **Success**: Green shades (#10b981 to #064e3b)

### Typography
- **Font Family**: Inter (system-ui fallback)
- **Headings**: Bold weights with proper hierarchy
- **Body**: Regular weight for readability

### Components
- **Cards**: Rounded corners, subtle shadows, hover effects
- **Buttons**: Primary/secondary variants, proper focus states
- **Forms**: Consistent input styling, validation states
- **Navigation**: Sticky header, mobile hamburger menu

## ♿ Accessibility Features

- Semantic HTML5 structure
- Proper heading hierarchy
- ARIA labels and roles
- Keyboard navigation support
- Focus indicators
- Screen reader compatibility
- Color contrast compliance
- Alt text for all images
- Reduced motion support

## 📊 Data Structure

The application uses mock data stored in `data/pets.js`. Each pet object includes:

```javascript
{
  id: number,
  name: string,
  type: string,        // dog, cat, bird, other
  breed: string,
  age: number,
  ageUnit: string,     // years, months
  location: string,
  price: number,
  isForSale: boolean,
  healthCondition: string,
  vaccinated: boolean,
  neutered: boolean,
  description: string,
  image: string,
  contactEmail: string,
  addedDate: string
}
```

## 🔧 Configuration

### Next.js Configuration
- Static export enabled for optimal performance
- Image optimization configured
- Trailing slash handling
- Output directory set to 'out'

### Tailwind Configuration
- Custom color palette
- Extended spacing and typography
- Responsive breakpoints
- Component utilities

### Vercel Configuration
- Build command: `npm run build`
- Output directory: `out`
- Install command: `npm install`

## 🚀 Performance Optimizations

- Static site generation (SSG)
- Image optimization with Next.js Image component
- Component code splitting
- CSS optimization with Tailwind
- Minimal JavaScript bundle
- SEO-friendly meta tags

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the [Issues](../../issues) page
2. Create a new issue with detailed information
3. Include steps to reproduce any bugs
4. Provide browser and environment information

## 🔄 Future Enhancements

- User authentication system
- Real-time chat with pet owners
- Advanced search with location-based results
- Pet comparison tool
- Saved searches and favorites
- Application tracking system
- Integration with pet shelters
- Mobile app development

---

**Built with ❤️ for pet lovers everywhere**
