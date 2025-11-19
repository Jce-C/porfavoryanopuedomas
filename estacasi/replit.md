# Estadística Descriptiva - Uniguajira

## Overview
This is a web-based statistical analysis tool developed as a final project for the Statistics and Probability course at Universidad de La Guajira. The application allows users to analyze both quantitative and qualitative data, generating comprehensive statistical reports with visualizations.

**Current State:** Fully functional static web application running on Python HTTP server in Replit environment. Ready for development and deployment.

## Recent Changes
- **2025-11-18**: Custom Design & Visual Enhancements
  - **Typography**: Changed header title font to "Major Mono Display" (Google Fonts)
  - **Color Scheme Updates**:
    - Info card background: #D9A590 (salmon/peach tone)
    - Info icons: Changed from question marks to arrow icons
    - Histogram bars: #D9A590 on #F5E6D3 background
    - Box plot: Dark green (#476645) for lines, points, and outliers
    - Pie chart background: Light yellow (#FFF9E6)
    - "Back to Results" button: #D9A590
  - **Layout Adjustments**:
    - Info card: Made narrower (0.7fr vs 1fr) for better proportions
    - **Pie chart centered** in container using flexbox alignment
  - **Animated Background Effects**:
    - **Input view**: Added animated dot pattern with multi-colored dots (pink, green, yellow, salmon, cyan, black) floating in 30-second cycle
    - **Input view**: Added transparent wave gradients that move smoothly (20-second animation)
    - **Input view**: Added subtle vertical line patterns that slide horizontally (15-second animation)
    - All animations are subtle and non-intrusive, enhancing visual appeal
  - **Navigation Menu Animations**:
    - Added ripple effect on button hover (circular wave animation)
    - Smooth scale and lift transformation on hover
    - Slide-in animation when button becomes active
    - Enhanced shadow effects for depth
  - **Chart Improvements**:
    - **Pie Chart**: Enhanced with modern design (thicker borders, hover offset effect of 15px, improved tooltips)
    - **Box Plot**: Changed to horizontal orientation (indexAxis: 'y') for better readability
    - Fixed box plot vertical compression (increased height to 300px)
    - Box plot now displays properly with full horizontal range
  - **User Manual Redesign**:
    - Completely redesigned with elegant layout and visual hierarchy
    - Added numbered circular badges for each section (color-coded)
    - Gradient background banner with welcome message
    - Improved typography with better spacing and readability
    - Added emoji icons for visual guidance
    - Enhanced modal styling with rounded corners and shadows
    - Styled confirmation button with rounded edges and proper spacing
  
- **2025-11-18**: GitHub Import Successfully Configured for Replit Environment
  - Installed Python 3.11 runtime environment
  - Configured Python HTTP server with SO_REUSEADDR for serving static files
  - Created "Web Server" workflow running on port 5000 with webview output
  - Server configured with cache-control headers (no-cache) for development
  - Server binds to 0.0.0.0:5000 (required for Replit proxy)
  - Added .gitignore for Python and Replit files
  - Configured static deployment (public_dir: ".")
  - Verified application is fully functional with screenshot test
  - Application ready for development and deployment
  - **UI Improvements - Compact & Modern Design:**
    - Made all containers more square with reduced border-radius (8-10px instead of 18-25px)
    - Significantly reduced vertical spacing throughout for better first-view experience:
      - Header padding reduced (1rem vs 1.5rem)
      - Title size reduced (1.6rem vs 2rem)
      - Main content padding reduced (1.2rem vs 2rem)
      - Section titles reduced (1.6rem vs 1.8rem)
      - All card paddings reduced by ~20%
      - All gaps and margins reduced by 20-30%
    - Content now fully visible without scrolling on first view
    - Chart heights reduced to 260px for better compactness
    - Updated file upload area with improved dashed border styling
    - Refined color palette for statistics cards (Media, Mediana, Moda, Rango, Varianza, Desviación)
    - Added subtle shadows and borders throughout for better depth
    - Improved button styling with smoother hover effects
    - Enhanced input fields with focus states
    - Updated chart containers with cleaner borders
    - Refined table styling with better contrast
    - **Added decorative elements anchored to header:**
      - SVG curved lines (S-shape) on right side
      - Two decorative circles with yellow/beige tones
      - Horizontal wave patterns across header
      - All elements are static and anchored to the header bar
  - **Functional Improvements:**
    - Random data generator (dice button) now asks to replace when data already exists
    - Added confirmation dialog: "¿Reemplazar datos?" when clicking random with existing data
    - Added qualitative data examples to random data generator
    - Now generates examples like: colors, satisfaction levels, ratings, gender, etc.
    - Random data generator now supports quantitative (continuous/discrete) and qualitative data
    - **Educational Info Icons:** Changed download icons to info icons (question marks)
      - Click on ? icon shows detailed modal with:
        - Formula (e.g., "x̄ = Σx / n")
        - Category (Tendencia Central or Dispersión)
        - Meaning and significance
        - Step-by-step calculation with actual data
      - Includes all statistics: media, mediana, moda, rango, varianza, desviación
      - Stores last analysis data globally for detailed explanations
  - **Content Updates:**
    - Corrected team member name to "Maria José Cujia"
  - **Bug Fixes:**
    - **Chart Stretching:** Fixed critical bug where charts would elongate/stretch each time visualizations view was visited
      - Added proper chart destruction (destroy()) before recreation
      - Charts now correctly reset to original size on each visit
      - Affects all charts: histogram, pie chart, and box plot
  - **Layout Improvements:**
    - Moved data type badge to appear above conclusions box (previously below)
    - Better visual hierarchy and information flow

## Project Architecture

### Technology Stack
- **Frontend**: Pure HTML, CSS, JavaScript
- **Styling**: Tailwind CSS (CDN)
- **Charts**: Chart.js with plugins (zoom, boxplot)
- **UI Components**: SweetAlert2 for modals/toasts
- **File Processing**: XLSX.js for Excel file reading
- **Math Rendering**: MathJax for formulas
- **PDF Export**: jsPDF with autotable plugin
- **Server**: Python 3.11 HTTP server (development)

### File Structure
```
.
├── index.html              # Main application page
├── css/
│   └── style.css          # Custom styles and animations
├── js/
│   ├── main.js            # Core application logic and UI handlers
│   ├── statistics.js      # Statistical calculation functions
│   └── charts.js          # Chart.js visualization logic
├── assets/
│   ├── imag/              # Images (logo, backgrounds)
│   └── videos/            # Background videos for dark/light mode
└── server.py              # Python HTTP server with cache control
```

### Key Features
1. **Data Input Methods**:
   - Manual entry (comma/space/newline separated)
   - File upload (CSV, TXT, Excel, JSON sessions)
   - Demo data generator

2. **Data Type Detection**:
   - Automatic detection of quantitative vs qualitative data
   - User confirmation dialog for detected type
   - Support for discrete/continuous quantitative data
   - Support for nominal/ordinal qualitative data

3. **Statistical Calculations**:
   - **Quantitative**: Mean, median, mode, range, variance, standard deviation
   - **Qualitative**: Mode, frequency distribution, category analysis
   - **Ordinal**: Median calculation for ordered categories
   - Population vs Sample calculations (n-1 vs N)

4. **Visualizations**:
   - Frequency histogram (with zoom/pan)
   - Pie/doughnut chart
   - Box plot for quantitative data
   - Interactive charts with tooltips

5. **Additional Features**:
   - Dark/light mode toggle
   - Performance mode (disable videos)
   - Session save/load/export (JSON)
   - PDF report export
   - Formula explanations with MathJax
   - Responsive design

### Development Details
- **Port Configuration**: Frontend runs on 0.0.0.0:5000
- **Cache Control**: Disabled for development (no-cache headers)
- **CDN Dependencies**: All libraries loaded from CDN (no local packages)

## Course Information
- **Institution**: Universidad de La Guajira
- **Faculty**: Facultad de Ingeniería
- **Course**: Estadística y Probabilidad
- **Instructor**: William C. Gutierrez
- **Group**: E2
- **Development Team**:
  - Jhon Mindiola (0182410099)
  - Yeleinys Gomez (0182410068)
- **Location**: Riohacha, 2025

## User Preferences
None recorded yet.

## Notes
- Assets (images/videos) are currently placeholders - original files should be added for full functionality
- Application is fully client-side; no backend database required
- All calculations performed in browser JavaScript
