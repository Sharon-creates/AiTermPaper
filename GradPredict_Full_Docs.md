# GradPredict - Comprehensive Project Documentation

## Project Overview
**GradPredict** is a "Student Grade Analytics UI" designed to empower university students with insightful analytics on their academic performance. Using simulated machine learning, it helps students from 200 Level to Final Year (500 Level) predict graduation outcomes, detect academic risks, and make data-driven decisions to enhance learning outcomes.

## Design Philosophy
- **Aesthetic**: Soothing emerald, teal, and green tones (#10b981, emerald-600, teal-600).
- **Style**: Clean, minimal, and premium UI with a focus on non-judgmental, supportive communication.
- **User Experience**: Simplified navigation flow with a persistent sidebar.

## Core Features

### 1. Authentication
- **Secure Access**: Login and Signup using Matric Number and Password.
- **Data Persistence**: Student data is stored securely in the browser's `localStorage`.

### 2. Dashboard
- **Performance Overview**: Displays name, current CGPA, and real-time risk status.
- **Quick Links**: Easy access to all major analytic modules.

### 3. Result Management
- **Level-by-Level Upload**: Support for Levels 200 through 500.
- **Course Tracking**: Entry for Course Codes, Titles, Units, and Grades.
- **Automatic GPA Calculation**: Semester-based GPA processing.

### 4. ML Performance Analysis
- **Trend Visualization**: Semester-by-semester performance breakdown.
- **Performance Metrics**: Identification of academic strengths and improvement areas.

### 5. Graduation Prediction
- **Outcome Forecast**: Predicts final class (e.g., First Class, 2:1, 2:2).
- **ML Confidence Score**: Shows the model's certainty level.
- **Key Prediction Factors**:
  - GPA Consistency (35%)
  - Core Course Mastery (25%)
  - Upward Trajectory (20%)
  - Credit Load Balance (12%)
  - Elective Performance (8%)
- **Actionable Path**: Clear steps for students to improve their outcomes (e.g., "Path to First Class").

### 6. Risk Detection
- **Risk Assessment**: Low, Moderate, or High risk classifications.
- **Risk Scoring**: 0-100 score (lower is better).
- **Personalized Support**: Academic recommendations without judgmental language or alarming visuals.

### 7. Comprehensive Reports
- **Full Summary**: Aggregates all uploaded data, ML predictions, and risk assessments.
- **PDF Export**: Allows students to download their full academic report.

## Technical Architecture
- **Framework**: React with TypeScript.
- **Routing**: React Router (Data mode pattern).
- **Styling**: Tailwind CSS v4.
- **Icons**: Lucide React.
- **Storage**: Client-side `localStorage`.

## Design & Style System
- **Comprehensive Style Guide**: Detailed documentation of colors, typography, icons, and components can be found in [GradPredict_Style_Guide.md](file:///c:/Users/USER/.gemini/antigravity/scratch/aitermpaper/aitermpaper/GradPredict_Style_Guide.md).

## User Flow
`Login/Signup` → `Dashboard` → `Upload Results` → `ML Analysis` → `Graduation Prediction` → `Risk Assessment` → `Reports`
