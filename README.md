# Quiz Hub - Design Replica

This is a **design-only replica** of the Quiz Hub project for CSS styling work. This version contains:

## ✅ What's Included:
- **Complete UI Structure** - All pages and components with mock data
- **Quiz Gameplay** - Full quiz experience with questions, timer, and results
- **User Profiles** - Profile pages with stats, history, and settings
- **Chat System** - Working chat widget with multiple chat windows
- **Current CSS Styles** - All existing stylesheets to work with
- **Bootstrap Integration** - Bootstrap 5 for base styling
- **Responsive Design** - Mobile-friendly layouts
- **Mock Functionality** - Buttons and interactions work for design testing

## 🚫 What's NOT Included:
- **No Real Database** - All data is mock/dummy data
- **No Firebase** - No real backend functionality
- **No Authentication** - Mock user always logged in
- **No API Calls** - Everything is simulated
- **No AI Quiz Generator** - Removed from design replica

## 🎯 Your Task:
Redesign and improve the CSS styling to make it look modern, professional, and engaging like popular quiz apps (Sway, QuizUp, etc.).

## 📁 Key Files to Style:

### Pages:
- `pages/index.js` - Homepage with quiz cards
- `pages/quiz/[id].js` - **NEW** Quiz gameplay with questions and timer
- `pages/quiz/create.js` - **NEW** Quiz creation form
- `pages/profile/[id].js` - **NEW** User profile with stats and history
- `pages/profile/settings.js` - **NEW** Profile settings page
- `pages/moderation.js` - Admin panel (simplified, no AI generator)
- `pages/friends.js` - Friends management page
- `pages/leaderboards.js` - Leaderboards and rankings

### Components:
- `components/NavBar.js` - Navigation bar
- `components/ChatWidget.js` - Chat widget (bottom right)
- `components/ChatWindow.js` - **NEW** Individual chat windows

### CSS Files:
- `styles/globals.css` - Global styles and Bootstrap overrides
- `styles/homepage.css` - Homepage-specific styles
- `styles/moderation.css` - Admin panel styles

## 🚀 Getting Started:

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Open in browser:**
   ```
   http://localhost:3000
   ```

## 📱 Pages to Design:

1. **Homepage** (`/`) - Quiz cards, sections, hero area
2. **Quiz Gameplay** (`/quiz/1` or `/quiz/2`) - **NEW** Question interface, timer, results
3. **Quiz Creation** (`/quiz/create`) - **NEW** Form for creating quizzes
4. **User Profile** (`/profile/demo-user`) - **NEW** Profile with stats and history
5. **Profile Settings** (`/profile/settings`) - **NEW** Settings and preferences
6. **Moderation Panel** (`/moderation`) - Admin tools and analytics
7. **Friends Page** (`/friends`) - User profiles, friend lists
8. **Leaderboards** (`/leaderboards`) - Rankings and competitions
9. **Navigation** - Top navbar with user info
10. **Chat System** - Bottom right chat widget + individual chat windows

## 🎨 Design Goals:

- **Modern & Clean** - Contemporary UI design
- **Engaging** - Fun and interactive feel
- **Professional** - Polished and high-quality
- **Mobile-First** - Great on all devices
- **Accessible** - Good contrast and usability

## 💡 Notes:

- All functionality is mocked - focus purely on visual design
- **Quiz gameplay works** - Click quiz cards to play with real questions
- **Chat system works** - Click chat widget to open conversations
- **Profile navigation works** - Click username to view profile
- Feel free to modify colors, layouts, animations, etc.
- Bootstrap classes are available but can be overridden
- Mock data will populate automatically
- No need to worry about breaking functionality

## 🔧 Mock Data Available:

- **Users**: Demo admin user with profile
- **Quizzes**: Sample quiz cards with stats + playable quizzes
- **Friends**: Mock friend lists and requests
- **Chat**: Simulated conversations with message history
- **Profiles**: User stats, achievements, quiz history
- **Leaderboards**: Rankings and scores

## 🎮 Interactive Features:

- **Quiz Cards** → Click to play quiz
- **Chat Widget** → Click to expand and start conversations
- **Profile Links** → Click username to view profile
- **Navigation** → All menu items work
- **Forms** → Quiz creation and profile settings work
- **Timers** → Quiz questions have working countdown

Happy designing! 🎨