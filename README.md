<div align="center">
  <h1>🚀 Jobify - Job Search App</h1>
  <p>A beautiful and modern React Native job search application built with Expo Router</p>
  
  
</div>

## 📸 Screenshots
![alt text](jobifyss.png)

---

## ✨ Features

- 🔍 **Job Search** - Search for jobs by keywords and location
- 📱 **Responsive Design** - Optimized for both iOS and Android
- 🎯 **Job Details** - View detailed job descriptions, qualifications, and responsibilities
- 💼 **Popular Jobs** - Browse trending job opportunities
- 📍 **Nearby Jobs** - Discover jobs in your area
- 🔄 **Pull to Refresh** - Stay updated with the latest job listings
- 📊 **Type-Safe** - Fully typed with TypeScript for better developer experience
- 🎨 **Custom Fonts** - DM Sans font family for a professional look

---

## 🛠️ Tech Stack

### Core
- **React Native** - Cross-platform mobile framework
- **Expo SDK 54** - Development platform
- **Expo Router v6** - File-based routing
- **TypeScript** - Type safety and better DX

### Libraries
- **Axios** - HTTP client for API requests
- **React Native Safe Area Context** - Handle safe area insets
- **Expo Font** - Custom font loading
- **React Navigation** - Navigation library

### API
- **JSearch API** (RapidAPI) - Job listings data source

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (Mac only) or Android Emulator

### Installation

1. **Clone the repository**
   ```bash
   git clone https://gitlab.com/skp3214/jobify.git
   cd jobify
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Get your RapidAPI key from [JSearch API](https://rapidapi.com/letscrape-6bRBa3QguO5/api/jsearch) and update the API key in:
   - `hooks/useFetch.ts`
   - `app/search/[id].tsx`

4. **Start the development server**
   ```bash
   npm start
   ```

5. **Run on your device**
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app on your phone

---

## 📁 Project Structure

```
jobify/
├── app/                      # App screens (Expo Router)
│   ├── index.tsx            # Home screen
│   ├── _layout.tsx          # Root layout
│   ├── job-details/         # Job details screen
│   └── search/              # Search results screen
├── assets/                   # Images, fonts, icons
│   ├── fonts/
│   ├── icons/
│   └── images/
├── components/               # Reusable components
│   ├── common/              # Common components
│   │   ├── cards/           # Job cards
│   │   └── header/          # Header button
│   ├── home/                # Home screen components
│   │   ├── nearby/
│   │   ├── popular/
│   │   └── welcome/
│   └── jobdetails/          # Job details components
├── constants/                # App constants
│   ├── theme.ts             # Colors, fonts, sizes
│   ├── icons.ts
│   └── images.ts
├── hooks/                    # Custom hooks
│   └── useFetch.ts          # API data fetching hook
├── types/                    # TypeScript type definitions
│   ├── index.ts
│   └── common.ts
├── styles/                   # Global styles
└── utils/                    # Utility functions
```


---

## 🔑 Key Features Implementation

### Type-Safe Architecture
All components, props, and styles are fully typed using TypeScript interfaces stored in the `types/` folder.

### Custom Hook for API Calls
```typescript
const { data, isLoading, error, refetch } = useFetch<JobData>('search', {
  query: 'React developer',
  num_pages: 1
});
```

### File-Based Routing
Using Expo Router for intuitive navigation:
- `/` - Home screen
- `/job-details/[id]` - Dynamic job details
- `/search/[id]` - Search results

---

## 📝 Scripts

```bash
npm start          # Start Expo development server
npm run android    # Run on Android emulator
npm run ios        # Run on iOS simulator
npm run web        # Run on web browser
npm run lint       # Run ESLint
```

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 🙏 Acknowledgments

- [Expo](https://expo.dev) - Amazing development platform
- [RapidAPI](https://rapidapi.com) - Job data API provider

---

<div align="center">
  <p>Made with ❤️ by Sachin</p>
  <p>⭐ Star this repo if you find it helpful!</p>
</div>
