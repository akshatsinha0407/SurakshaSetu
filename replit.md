# SurakshaSetu - Safety Management Platform

## Overview

SurakshaSetu is a comprehensive safety management platform designed for industrial and workplace safety monitoring. The application focuses on tracking safety metrics, managing safety observations, and implementing Corrective and Preventive Action (CAPA) processes. The platform provides real-time safety dashboards with key performance indicators like "Days Without Lost Time Injury" and "Million Man Hours Without LTI" to help organizations maintain and improve their safety standards.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The application uses a traditional multi-page web architecture with vanilla HTML, CSS, and JavaScript. The frontend is structured as a static single-page application (SPA) that handles client-side interactions and animations.

**Key Design Decisions:**
- **Vanilla JavaScript approach**: Chosen for simplicity and minimal dependencies, avoiding framework overhead for this focused safety management tool
- **Static file serving**: All frontend assets are served directly from the root directory, enabling fast load times and simple deployment
- **Responsive design**: CSS uses flexbox and modern layout techniques to ensure usability across different devices
- **Animated counters**: JavaScript provides smooth counter animations for safety metrics to create engaging user experience

### Backend Architecture
The backend uses a minimal Express.js server setup focused on static file serving and basic routing.

**Key Design Decisions:**
- **Express.js framework**: Lightweight Node.js framework chosen for simplicity and quick setup
- **Static file serving**: Server configured to serve all static assets from the root directory
- **SPA routing**: Catch-all route handler ensures all requests serve the main index.html file
- **Cache control**: Disabled caching for development environment to ensure latest changes are always served

### Data Management
Currently implements client-side data storage with plans for future database integration.

**Current Approach:**
- **In-memory storage**: Safety data stored in JavaScript objects during session
- **Local state management**: Form data and safety metrics managed through vanilla JavaScript
- **No persistence**: Data resets on page refresh (intended for demonstration/development)

**Future Considerations:**
- Database integration ready for implementation when data persistence is required
- Form handling prepared for backend API integration

### User Interface Design
The interface follows modern web design principles with a focus on safety-critical information display.

**Design Principles:**
- **Professional color scheme**: Blue gradient navigation with high contrast for safety-critical applications
- **Clear information hierarchy**: Important safety metrics prominently displayed with large, animated counters
- **Form-based interactions**: Safety observation reporting through structured forms
- **Dashboard layout**: Statistics cards for quick overview of key safety metrics

## External Dependencies

### Core Dependencies
- **Express.js (^4.21.2)**: Web application framework for Node.js, providing the server foundation and static file serving capabilities

### Development Environment
- **Node.js runtime**: Required for running the Express server
- **NPM package management**: Standard Node.js package manager for dependency management

### Browser Compatibility
- **Modern web browsers**: Application designed for current browsers supporting ES6+ JavaScript features
- **CSS Grid/Flexbox support**: Layout depends on modern CSS features for responsive design

### Future Integration Points
The architecture is prepared for integration with:
- **Database systems**: Ready for implementing data persistence layer
- **Authentication services**: Structure supports user management system integration
- **External safety APIs**: Form handling designed for backend service integration
- **Reporting systems**: Dashboard framework ready for advanced analytics integration