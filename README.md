# FAHIS - Medical Self-Screening Application

FAHIS Self Scan is a web application designed to be installed on kiosk screens integrated with FAHIS thermal imaging machines. The application provides a comprehensive medical self-screening platform for breast health monitoring using advanced thermal imaging technology. It is specifically optimized for touch-screen kiosk interfaces at certified medical facilities, offering a private, secure, and user-friendly experience for early detection screening.

## 🚀 Features

- **Kiosk-Optimized Interface**: Web application designed for installation on touch-screen displays integrated with FAHIS thermal imaging machines
- **Hardware Integration**: Seamlessly interfaces with FAHIS thermal imaging equipment at certified medical facilities
- **Bilingual Support**: Full Arabic and English language support with RTL layout
- **Thermal Imaging Screening**: Professional-grade thermal imaging workflow integrated with FAHIS machine hardware
- **Patient Education**: Comprehensive educational resources about thermal imaging technology
- **Privacy-First Design**: Complete privacy protection with encrypted data handling
- **Touch-Optimized Design**: Large touch targets and full-screen layout optimized for kiosk screens
- **Accessibility**: Full keyboard navigation and screen reader support
- **AI-Powered Guidance**: Farah AI assistant provides personalized wellness guidance throughout the screening process
- **Voice Control**: Integrated voice guidance system with multilingual support
- **Therapeutic Cooling Period**: Guided relaxation and breathing exercises before thermal imaging

## 📸 Application Screenshots

### 1. Cooling Period - Initial Setup Screen

![Cooling Period Setup](screenshots/cooling-period-setup.png)

**Description**: The initial Cooling Period screen introduces users to the guided wellness process. The interface features:

- **Farah AI Introduction**: A speech bubble from the AI wellness guide (Farah) explaining the 1-minute guided wellness period
- **Information Card**: Detailed explanation of the Cooling & Relaxation Period including:
  - Why the cooling period is important (thermal equilibrium for accurate imaging)
  - What activities will be performed (calming sounds, breathing exercises, relaxation techniques)
  - Emphasis on patient comfort and personalized experience
- **Call-to-Action**: Prominent "Start Cooling Period" button to begin the guided session
- **Tip Section**: Helpful guidance for optimal relaxation positioning

**Technical Features**:
- Responsive card-based layout with gradient backgrounds
- AI character integration with speech bubble UI component
- Multi-language support (English/Arabic)
- Voice control toggle visible in header

---

### 2. Cooling Period - Active Session Screen

![Cooling Period Active](screenshots/cooling-period-active.png)

**Description**: The active Cooling Period screen during the guided relaxation session. Key elements include:

- **Timer Display**: Circular countdown timer showing remaining time (e.g., 00:48 seconds)
- **Status Indicator**: "Cooling Period" and "Stay relaxed" text for user guidance
- **Ambient Sound Selection**: Four pill-shaped buttons for sound options:
  - Ocean Waves (selected)
  - Forest Birds
  - Soft Rain
  - Forest Nature
- **Breathing Guide**: Large circular visual guide displaying "BREATHE OUT" with animated breathing instructions
- **AI Feedback**: Speech bubble from Farah AI providing encouragement ("Follow the breathing circle below. You're doing great!")
- **Voice Control**: Active "Voice ON" indicator in header

**Technical Features**:
- Real-time countdown timer with circular progress indicator
- Audio playback controls for ambient sounds
- Animated breathing guide with visual feedback
- Dynamic AI assistant messaging system
- Multi-modal user engagement (visual, audio, haptic feedback)

---

### 3. Thermal Imaging - Position Selection Screen

![Thermal Imaging Positions](screenshots/thermal-imaging-positions.png)

**Description**: The thermal imaging workflow screen showing the three required positions for capture. Features include:

- **Progress Indicator**: "0 / 3" showing current step in the sequence
- **Main Title**: "Thermal Imaging - 3 Positions" with camera icon
- **Position Cards**: Three horizontally arranged cards displaying:
  - **Front Position** (1/3): Person facing forward emoji
  - **Left Side Position** (2/3): Person facing left emoji
  - **Right Side Position** (3/3): Person facing right emoji
- **Navigation**: "Continue" button to proceed to first position capture
- **AI Guidance**: Subtitle indicating "I will guide you through each step"

**Technical Features**:
- Sequential workflow state management
- Progress tracking system (0/3, 1/3, 2/3, 3/3)
- Card-based UI with consistent styling
- Multi-step navigation with state persistence

---

### 4. Thermal Imaging - Front Position Capture Screen

![Front Position Capture](screenshots/front-position-capture.png)

**Description**: The active capture screen for the Front Position thermal imaging. The interface is split into two main sections:

**Left Section - Camera View**:
- **Privacy Indicator**: "Thermal Mode (Privacy Protected)" badge with lock icon
- **Live Camera Feed**: Gradient background (green to blue) representing thermal visualization
- **Positioning Guide**: Dashed purple rectangular overlay showing optimal positioning area
- **Visual Avatar**: Cartoon human figure demonstrating correct posture (facing forward)

**Right Section - Instructions**:
- **Position Title**: "Front Position" with human icon
- **Primary Instruction**: "Face the camera directly" highlighted in purple
- **Step-by-Step Checklist**:
  - Stand straight facing the camera
  - Place both hands behind your head
  - Keep your elbows out to the sides
  - Look straight ahead
- **Capture Button**: Large purple "I'm Ready - Capture" button with camera icon

**Technical Features**:
- Split-screen responsive layout (camera view + instructions)
- Real-time camera feed integration via MediaDevices API
- Privacy-protected thermal visualization mode
- Visual positioning guides with overlay graphics
- Interactive capture button with state management

---

### 5. Screening Complete - Success Screen

![Screening Complete](screenshots/screening-complete.png)

**Description**: The completion screen confirming successful submission of thermal images. Elements include:

- **Success Icon**: Large green checkmark indicating completion
- **Completion Message**: "Screening Complete!" in bold typography
- **Process Explanation**: Text explaining that thermal images will be analyzed by specialized software and reviewed by healthcare professionals
- **AI Confirmation**: Speech bubble from Farah AI stating "Great job! Your results will be reviewed by medical professionals."
- **Farah Avatar**: Glowing purple-pink gradient avatar with shield icon overlay
- **Navigation**: Back button to return to previous screens

**Technical Features**:
- Success state visualization with animated checkmark
- Data transmission confirmation UI
- AI assistant feedback system
- Secure data handling indicators
- Compliance badges (SFDA, MOH, ISO 27001) in footer

---

## 🛠️ Tech Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Linting**: ESLint

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (version 16.0 or higher)
- npm or yarn package manager

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/FahmBioTech/FAHIS_self_screen.git
   cd FAHIS_self_screen
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── FarahCharacter.tsx
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── VoiceControl.tsx
│   ├── SelfScanCapture.tsx
│   ├── SelfScanInstructions.tsx
│   ├── CountdownTimer.tsx
│   └── ...
├── pages/              # Main application pages
│   ├── HomePage.tsx
│   ├── ScreeningPage.tsx
│   ├── EducationPage.tsx
│   └── SelfScanPage.tsx
├── utils/              # Utility functions
│   ├── translations.ts
│   └── voice-guidance.ts
├── types/              # TypeScript type definitions
│   └── index.ts
└── App.tsx            # Main application component
```

## 🌐 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎨 Design System

### Colors
- **Primary**: Pink to Purple gradient (`from-pink-500 to-purple-600`)
- **Secondary**: Blue tones for informational content
- **Success**: Green tones for completed states
- **Warning**: Yellow/Orange for important notices
- **Error**: Red tones for error states

### Typography
- **Headings**: Bold weights with responsive sizing
- **Body**: Regular weight with good line spacing
- **UI Text**: Medium weight for buttons and labels

## 🌍 Internationalization

The application supports both English and Arabic languages:
- English (LTR layout)
- Arabic (RTL layout with proper text direction)

Language switching is available in the header component via the language selector dropdown.

## 🔒 Privacy & Security

- **Kiosk Privacy**: Application designed for private kiosk environments at medical facilities
- All thermal imaging is processed at certified medical facilities using FAHIS hardware
- Privacy-protected thermal mode obscures facial features while maintaining anatomical data
- **Session Management**: Automatic session clearing on kiosk screens to protect patient privacy
- Data encryption and secure transmission
- GDPR compliant data processing
- Saudi healthcare regulation compliance (SFDA, MOH)
- ISO 27001 information security standards
- **Hardware Integration**: Secure communication protocols between web application and FAHIS thermal imaging machines

## 📱 Responsive Design

The application is fully responsive and optimized for:
- **Kiosk Screens**: Primary target - large touch-screen displays (1920x1080 and up) integrated with FAHIS machines
- Desktop displays (1024px and up)
- Tablets (768px and up)
- Mobile devices (320px and up) - for testing and development purposes

## 🖥️ Kiosk Installation & Integration

### Kiosk-Specific Features

- **Full-Screen Interface**: Optimized for kiosk displays with no browser chrome
- **Touch-Optimized Controls**: Large buttons (72px minimum) designed for touch interaction
- **Hardware Integration**: Seamless communication with FAHIS thermal imaging machine hardware
- **Session Management**: Automatic session reset after completion for patient privacy
- **Offline Capability**: Core functionality works without internet (data syncs when available)
- **Auto-Launch**: Configured to launch automatically on kiosk system startup
- **Error Recovery**: Built-in error handling and recovery for unattended operation

### FAHIS Machine Integration

The application interfaces with FAHIS thermal imaging machines through:
- **Camera API**: Direct access to thermal imaging hardware via browser MediaDevices API
- **Data Transmission**: Secure encrypted communication with healthcare provider systems
- **Room Code System**: Integration with facility room management for patient identification
- **Hardware Status**: Real-time monitoring of thermal imaging equipment status

## 🎯 User Workflow

### Self-Screening Process (Kiosk-Based)

1. **Welcome & Consent**: Patient interacts with kiosk screen, accepts terms and conditions
2. **Instructions**: Review safety guidelines and preparation steps on touch screen
3. **Preparation**: Environment setup and FAHIS machine readiness check
4. **Cooling Period**: 1-minute guided relaxation with breathing exercises
5. **Thermal Imaging**: Sequential capture of three positions (Front, Left, Right) using FAHIS hardware
6. **Processing**: Image analysis and data transmission to healthcare provider
7. **Completion**: Confirmation of successful submission, automatic session reset

### Professional Screening Process

1. **Room Code Entry**: Patient enters 6-digit room code at facility kiosk
2. **Preparation Phase**: Initial assessment and room assignment
3. **Cooling Period**: 10-minute therapeutic relaxation period
4. **Positioning Guidance**: Video-guided instructions for each position on kiosk screen
5. **Thermal Capture**: Professional-grade thermal imaging via FAHIS machine at three angles
6. **Secure Transmission**: Encrypted data transfer to healthcare provider
7. **AI Analysis**: Automated preliminary analysis
8. **Medical Review**: Healthcare professional review and report finalization

## 🧪 Testing

To run tests (when implemented):
```bash
npm run test
```

## 🚀 Deployment

### Kiosk Installation (Primary Deployment Method)

FAHIS Self Scan is designed to be installed on kiosk screens integrated with FAHIS thermal imaging machines at medical facilities.

#### Installation Steps:

1. **Build the Application**
   ```bash
   npm run build
   ```
   This creates the production-ready `dist/` folder.

2. **Deploy to Kiosk Screen**
   - Copy the `dist/` folder contents to the kiosk screen's web server
   - Configure the web server to serve the application as the default page
   - Ensure the kiosk browser is set to fullscreen/kiosk mode
   - Configure the browser to auto-launch on system startup

3. **Hardware Integration**
   - Connect the kiosk screen to the FAHIS thermal imaging machine
   - Configure camera permissions for thermal imaging capture
   - Test the integration between the web application and FAHIS hardware
   - Ensure network connectivity for data transmission

4. **Kiosk Browser Configuration**
   - Set browser to fullscreen mode (F11 or kiosk mode)
   - Disable browser navigation controls
   - Configure auto-refresh or session management
   - Set up error handling and recovery mechanisms

#### Kiosk Requirements:
- **Display**: Touch-screen display (minimum 1920x1080 resolution)
- **Browser**: Modern browser with WebRTC support (Chrome, Edge, or Firefox)
- **Network**: Stable internet connection for data transmission
- **Hardware**: Integration with FAHIS thermal imaging machine
- **OS**: Windows, Linux, or Chrome OS kiosk mode

### Web Deployment (Alternative Method)

For testing or remote access, the application can also be deployed to web hosting:

#### Deploy to Netlify

1. **Drag & Drop Method**:
   - Go to [app.netlify.com](https://app.netlify.com)
   - Drag the `dist` folder to the deploy area
   - Get instant live URL

2. **Git Integration**:
   - Connect your GitHub repository
   - Netlify auto-detects build settings from `netlify.toml`
   - Automatic deployments on every push

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 Development Guidelines

### Code Style
- Use TypeScript for all new components
- Follow the existing component structure
- Maintain consistent naming conventions
- Add proper TypeScript types for all props and state

### Component Guidelines
- Keep components focused and single-purpose
- Use proper prop interfaces
- Implement proper error boundaries
- Follow accessibility best practices

### Styling Guidelines
- Use Tailwind CSS classes
- Maintain consistent spacing (8px grid system)
- Follow the established color palette
- Ensure responsive design for all components

## 🐛 Known Issues

- Camera initialization may timeout on some devices (fallback mode available)
- Some older browsers may not support all features
- macOS security restrictions may prevent localhost server startup (use direct file access or deploy to Netlify)

## 📞 Support

For technical support or questions:
- Create an issue in this repository
- Contact the development team
- Check the documentation in the `/docs` folder

## 📄 License

This project is proprietary software. All rights reserved.

## 🏥 Medical Disclaimer

This application is for informational and screening purposes only. It should not be used as a substitute for professional medical advice, diagnosis, or treatment. Always consult with qualified healthcare professionals for medical concerns.

---

**FAHIS** - Early Detection Saves Lives 💗
