# Shodh-a-Code Contest Frontend

A modern competitive programming platform frontend built with Next.js, React, and Tailwind CSS. This application provides an intuitive interface for participating in coding contests, solving problems, and tracking performance through real-time leaderboards.

## 🚀 Features

- **Contest Management**: Join contests using contest ID and username
- **Problem Solving**: View problem statements and solve coding challenges
- **Code Editor**: Built-in Java code editor with syntax highlighting
- **Real-time Submissions**: Submit code solutions and track submission status
- **Leaderboard**: View contest rankings and participant scores
- **Responsive Design**: Mobile-friendly interface built with Tailwind CSS

## 🛠️ Tech Stack

- **Framework**: Next.js 15.5.3 with App Router
- **Frontend**: React 19.1.0
- **Styling**: Tailwind CSS 4
- **HTTP Client**: Axios
- **Language**: JavaScript (ES6+)
- **Build Tool**: Turbopack

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.js           # Root layout component
│   ├── page.js             # Landing page (Join Contest)
│   ├── components/
│   │   ├── CodeEditor.js   # Code editor component
│   │   ├── Leaderboard.js  # Contest leaderboard
│   │   ├── ProblemView.js  # Problem statement viewer
│   │   └── SubmissionStatus.js # Submission tracking
│   └── contest/
│       └── [contestId]/
│           └── page.js     # Contest participation page
└── lib/
    └── api.js              # API configuration and client
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- Backend API server running on `http://localhost:8080`

### Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd contest-frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** and navigate to `http://localhost:3000`

### Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build the application for production
- `npm start` - Start the production server
- `npm run lint` - Run ESLint for code quality

## 🎯 Usage Guide

### Joining a Contest

1. Navigate to the home page
2. Enter your **Contest ID** (defaults to "1")
3. Enter your **Username**
4. Click "Join Contest" to enter the contest environment

### Participating in Contest

Once in a contest, you can:

- **View Problems**: Browse available problems in the left sidebar
- **Read Problem Statements**: Click on any problem to view its description
- **Write Code**: Use the built-in Java editor to write your solution
- **Submit Solutions**: Click submit to send your code for evaluation
- **Track Submissions**: Monitor your submission status in real-time
- **View Leaderboard**: Check your ranking against other participants

## 🔌 API Integration

The frontend communicates with a backend API server expected to run on `http://localhost:8080/api`. Key endpoints include:

- `GET /contests/{contestId}` - Fetch contest details and problems
- `POST /submissions` - Submit code solutions
- `GET /leaderboard/{contestId}` - Retrieve contest leaderboard

### API Configuration

The API client is configured in `src/lib/api.js`:

```javascript
const API_BASE_URL = 'http://localhost:8080/api';
```

To change the backend URL, modify this configuration file.

## 🎨 Styling

The application uses Tailwind CSS for styling with a focus on:

- **Dark Theme**: Professional coding environment aesthetic
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Accessibility**: Proper color contrast and keyboard navigation
- **Modern UI**: Clean, intuitive interface for competitive programming

## 📱 Components Overview

### Core Components

1. **JoinPage** (`app/page.js`)
   - Landing page for contest entry
   - Handles username and contest ID input
   - Manages navigation to contest environment

2. **ContestPage** (`app/contest/[contestId]/page.js`)
   - Main contest interface
   - Orchestrates all contest-related components
   - Manages state for problems, submissions, and user data

3. **ProblemView** (`app/components/ProblemView.js`)
   - Displays list of contest problems
   - Shows problem statements and details
   - Handles problem selection

4. **CodeEditor** (`app/components/CodeEditor.js`)
   - Java code editor with syntax highlighting
   - Code submission functionality
   - Pre-filled template code

5. **Leaderboard** (`app/components/Leaderboard.js`)
   - Real-time contest rankings
   - Participant scores and statistics

6. **SubmissionStatus** (`app/components/SubmissionStatus.js`)
   - Tracks submission processing status
   - Displays results and feedback

## 🔧 Configuration

### Environment Variables

You may want to add environment variables for:

```env
NEXT_PUBLIC_API_URL=http://localhost:8080/api
```

### Next.js Configuration

The project uses Next.js 15 with:
- **App Router**: Modern file-based routing
- **Turbopack**: Fast development and build tool
- **Client-side rendering**: For dynamic contest interactions

## 🚀 Deployment

### Build for Production

```bash
npm run build
npm start
```

## 🐛 Troubleshooting

### Common Issues

1. **API Connection Failed**
   - Ensure backend server is running on `http://localhost:8080`
   - Check CORS configuration on the backend
   - Verify network connectivity

2. **Build Errors**
   - Clear node_modules and reinstall: `rm -rf node_modules package-lock.json && npm install`
   - Check Node.js version compatibility

3. **Styling Issues**
   - Ensure Tailwind CSS is properly configured
   - Check PostCSS configuration