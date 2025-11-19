# Statistical Analysis Web Application

## Overview

This is a web-based statistical analysis tool developed as a final project for the Statistics and Probability course at Universidad de La Guajira. The application provides comprehensive descriptive statistics analysis for both quantitative and qualitative data, featuring interactive visualizations (histograms, pie charts, box plots) and AI-powered contextual analysis using Google's Gemini AI (free tier). Users can input data manually or load demo datasets, and the system calculates key statistical measures including mean, median, mode, range, variance, and standard deviation.

## Recent Changes (November 19, 2025)

### Enhanced AI Features - Narrative Context & Analysis (November 19, 2025 - Latest)
- **Narrative Context Generation**: AI now generates realistic 2-3 sentence scenarios
  - Creates business, educational, or research contexts specific to Riohacha/La Guajira
  - Example: "Una empresa de logística en Riohacha está auditando los tiempos de entrega..."
  - Works for both quantitative and qualitative data
- **Detailed AI-Powered Conclusions**: New "Análisis con IA" section below conclusions
  - Generates narrative-style analysis (3-5 sentences) explaining data patterns
  - Mentions specific frequencies, extremes, and patterns found in data
  - Example style: "Los resultados mostraron que la gran mayoría, un total de seis entregas..."
- **Chatbot Integration**: AI assistant automatically receives analysis context
  - Context includes: scenario description, data values, statistics, and AI conclusion
  - Enables chatbot to provide informed answers about the current analysis
  - User can ask "hazme una conclusión sobre mi información" immediately after executing
- **Interactive Stat Cards**: Click any statistic card to see detailed modal
  - Shows measure type (Tendencia Central / Dispersión)
  - Displays mathematical formula
  - Explains what the statistic means
  - Step-by-step calculation with actual data values
  - Already implemented and fully functional

### Complete UI/UX Redesign (November 19, 2025)
- **Modern Button Animations**: Complete overhaul of all interactive elements
  - Removed circular ripple effects, added cubic-bezier transitions for smooth animations
  - Icon buttons now use gradients and rounded squares (12px border-radius)
  - New icons: eraser (instead of trash) and shuffle (instead of dice)
  - Primary button with gradient overlay and hover effects
  - Navigation buttons with clean rectangular design and subtle borders
- **Redesigned Statistics Cards**: Premium gradient card design
  - Multi-layer gradients with color-mix for modern appearance
  - Rounded corners (16px) with white semi-transparent borders
  - Advanced hover animations with radial light effects
  - Larger values (2.5rem) with tighter letter spacing
  - Dual-layer shadow system for depth
- **Data Type Badge Makeover**: Eye-catching pill design
  - Gradient background (pink to peach)
  - Animated pulsing dot indicator
  - Uppercase text with increased letter spacing
  - Rounded pill shape (25px border-radius)
- **Manual de Usuario Refresh**: Modern system typography
  - Changed from Poppins to system-ui for native feel
  - Square gradient badges for step numbers (40x40px, 12px radius)
  - Arrow bullets (→) replacing traditional disc bullets
  - Increased spacing and font weights for better hierarchy
  - Updated visualization order in manual to match new layout
- **Graph Reordering**: Logical flow for data analysis
  - New order: Histogram → Circular Chart → Box Plot → Frequency Table
  - More intuitive progression from distribution to details
- **Project Organization**: Cleaner file structure
  - Removed duplicate attached_assets folder from estacasi/
  - Deleted backup files (main.js.backup, ai-handlers.js)
  - Created organized assets/fonts directory structure

### Major Update: Migration to Gemini AI (November 19, 2025)
- **FREE AI Integration**: Migrated from OpenAI to Google's Gemini AI (gemini-2.5-flash model)
  - Completely free with generous token limits - perfect for students
  - No costs or subscription required
  - Configured with GEMINI_API_KEY environment variable
  - All AI features working: context generation, analysis, and chat
- **Simplified AI Outputs**: Streamlined AI responses for cleaner user experience
  - Context generation now returns single-line descriptions (e.g., "Calificaciones de estudiantes")
  - Analysis conclusions are concise 2-3 sentence summaries
  - Removed verbose explanations for cleaner interface
- **UI Cleanup**: Removed all animated background elements
  - Eliminated wave pattern animations from input panels
  - Removed ::before and ::after pseudo-elements with moving gradients
  - Cleaner, distraction-free data entry interface
- **Solid Backgrounds**: Replaced all transparent backgrounds with solid colors
  - Data input textarea: white (#FFFFFF)
  - Upload area: soft pink (#F8E6E9)
  - Tab buttons: light pink (#F5E8EA)
  - Upload icon background: dusty pink (#E8D4D7)

### Replit Environment Setup (November 19, 2025)
- **GitHub Import Successfully Configured**: Complete setup for Replit environment
- **Python Environment**: Python 3.12 runtime installed and configured
- **Dependencies Installed**: Flask 3.1.2, Flask-CORS 6.0.1, google-genai 1.51.0, gunicorn 23.0.0
- **Workflow Configured**: "Flask Server" workflow running on port 5000 with webview output
- **Environment Variables**: GEMINI_API_KEY configured in Replit Secrets
- **Deployment Configuration**: Autoscale deployment configured for production
  - Production server: Gunicorn with worker reuse on port 5000
  - Development server: Flask development server on 0.0.0.0:5000
  - Server properly configured to work with Replit's proxy system
- **Project Structure**: 
  - Created .gitignore for proper dependency management
  - requirements.txt updated with all dependencies including gunicorn
  - All static assets properly served from estacasi directory
- **Status**: Fully functional and ready for use - development server running and deployment configured

### Previous Changes
- Added animated transparent SVG background figures in the main menu for visual enhancement
- Improved data analysis confirmation dialogs with emoji-free, cleaner design
- Removed all emojis from user manual while maintaining clear structure
- Implemented context input field for data analysis with AI-powered context generation
- Added floating chatbot assistant button in bottom-right corner for help and queries
- Integrated AI features: automatic context generation, statistical analysis interpretation, and conversational chat
- Migrated all AI functionality to secure Flask backend to protect API keys
- Backend now handles all OpenAI API calls server-side through dedicated endpoints
- Frontend refactored to consume backend API endpoints instead of direct OpenAI calls

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack**: Pure HTML5, CSS3, and vanilla JavaScript with no frontend framework dependencies. The application uses a multi-view SPA (Single Page Application) pattern with client-side routing between three main views: input, results, and visualizations.

**Design System**: Custom CSS design system with CSS variables for consistent theming. Uses Google Fonts (Lora for titles, Poppins for body text, Major Mono Display for headers) and a carefully curated color palette centered around warm tones (#BC8389 header, #EFEBCE background, #D9A590 accents).

**UI Components**:
- **Navigation**: View-based navigation system with active state management
- **Data Input**: Supports both manual data entry and demo data loading with textarea-based input (solid white backgrounds)
- **Context Integration**: Optional AI context field for generating contextual analysis with "Generate with AI" button
- **Floating Chat**: Always-visible chat bubble in bottom-right corner for AI assistant access
- **Animations**: Clean CSS animations including:
  - Animated transparent background figures (SVG shapes) in main menu
  - Ripple effects on buttons
  - Smooth transitions throughout the interface
  - Chat bubble pulse animation and hover effects
  - No distracting background patterns in input areas

**Charting Solution**: Chart.js library for rendering statistical visualizations:
- Histogram with custom color scheme (#D9A590 bars on #F5E6D3 background)
- Pie chart with modern design (centered layout, hover effects, thick borders)
- Horizontal box plot (#476645 dark green theme, 300px height for proper display)

### Backend Architecture

**Server Framework**: Flask (Python) serving as both a static file server and API endpoint provider. The server binds to `0.0.0.0:5000` to work with Replit's proxy system.

**API Endpoints** (All AI calls handled server-side for security):
- `GET /` - Serves the main index.html
- `GET /<path>` - Static file serving for assets
- `POST /api/generate-context` - Generates single-line context descriptions for datasets using Gemini 2.5 Flash (FREE)
- `POST /api/generate-analysis` - Creates concise statistical analysis interpretation (2-3 sentences) using Gemini 2.5 Flash (FREE)
- `POST /api/chat` - Conversational AI interface for user assistance and data queries using Gemini 2.5 Flash (FREE)

**CORS Configuration**: Enabled via Flask-CORS to allow cross-origin requests during development.

**Statistical Engine**: Pure JavaScript implementation in `statistics.js` with functions for:
- Mean, median, mode calculations
- Range, variance (both population and sample), and standard deviation
- Support for both quantitative and qualitative data types
- Proper handling of population vs. sample variance (n vs. n-1 divisor)

**State Management**: Global `ultimoAnalisis` object stores the current analysis results including raw data, calculated statistics, data type, and population/sample flag. Additional `analysisContext` variable maintains AI-generated context for chat continuity.

### Data Storage Solutions

**No Persistent Storage**: This is a client-side application with no database. All data is stored in memory during the session:
- User input data stored in DOM elements and JavaScript variables
- Analysis results stored in global JavaScript objects
- Chat history maintained in-memory array (`chatHistory`)
- No server-side session management or data persistence

**Data Flow**: User input → JavaScript parsing → Statistical calculations → Results rendering → Optional AI enhancement → Chart generation

### Authentication and Authorization

**No Authentication**: The application is completely public with no user authentication, authorization, or access control mechanisms. It's designed as a single-user educational tool running in a Replit environment.

### External Dependencies

**Gemini AI Integration** (Server-Side Only - Secure & FREE):
- **Library**: `google-genai` Python package (latest version)
- **API Key**: Securely stored in environment variable `GEMINI_API_KEY`, never exposed to frontend
- **Model**: Gemini 2.5 Flash (`gemini-2.5-flash`) for all AI features - completely free tier
- **Security**: All API calls execute server-side through Flask endpoints; frontend never receives API key
- **Cost**: FREE with generous token limits (perfect for students - no subscription needed)
- **Usage**: 
  - Generates single-line context descriptions for statistical datasets (e.g., "Calificaciones de estudiantes")
  - Creates concise statistical analysis interpretations (2-3 sentences)
  - Provides conversational AI chatbot for help and data queries (maintains last 10 message history)
  - Chat includes system instruction for statistical assistance and can access current analysis context
- **API Key Setup**: Get free key at https://aistudio.google.com/apikey

**Chart.js**: Client-side charting library loaded via CDN for creating interactive visualizations. Custom configuration with horizontal box plots, centered pie charts, and custom color schemes.

**Font Awesome**: Icon library (v6.4.0) loaded via CDN for UI iconography throughout the application.

**Google Fonts**: Typography system using three font families (Lora, Poppins, Major Mono Display) loaded from Google Fonts CDN.

**SweetAlert2**: Modal/alert library for user notifications and the user manual display, providing elegant styled popups.

**Flask & Flask-CORS**: Python web framework dependencies (Flask 3.1.2, Flask-CORS 6.0.1) for serving the application, handling CORS, and providing secure AI API endpoints.

**Gunicorn**: Production-grade WSGI server (v23.0.0) for deployment. Configured with:
- Worker reuse for efficient resource management
- Binding to 0.0.0.0:5000 for Replit proxy compatibility
- Working directory set to estacasi folder

**Replit Environment**: 
- Python 3.12 runtime
- Flask Server workflow on port 5000 with webview output
- Environment variables for API keys (GEMINI_API_KEY)
- Autoscale deployment configured for production publishing