# GradPredict Style Guide

## Color Palette

### Primary Brand Colors

#### Emerald (Main Brand Color)
- **bg-emerald-50**: Lightest (#ecfdf5) - Backgrounds, hover states
- **bg-emerald-500**: Primary actions, icons (#10b981)
- **bg-emerald-600**: Main buttons, headers (#059669)
- **bg-emerald-700**: Hero card accents (#047857)
- **text-emerald-600**: Icons, links
- **border-emerald-200**: Light borders

#### Teal (Complementary)
- **bg-teal-600**: Headers, gradients (#0d9488)
- **bg-teal-700**: Hero card accents (#0f766e)

#### Green (Supporting)
- **bg-green-600**: Primary buttons, icons (#16a34a)
- **bg-green-700**: Hero card accents (#15803d)
- **text-green-600**: Success text, icons

### Neutral Colors
- **Gray**: `bg-gray-50` (Page backgrounds), `text-gray-700` (Main content), `text-gray-900` (Headings)
- **Slate**: `bg-slate-50` (Card backgrounds), `text-slate-700` (Text)
- **Stone**: `bg-stone-50` (Card backgrounds), `text-stone-600` (Bullets)

### Status Colors
- **Success (Green)**: `bg-green-50`, `text-green-600`, `border-green-200`
- **Warning (Yellow)**: `bg-yellow-50`, `text-yellow-600`, `border-yellow-200`
- **Error/Risk (Red)**: `bg-red-50`, `text-red-600`, `border-red-200`

### Gradient Combinations
- **Hero Card**: `bg-gradient-to-br from-emerald-600 via-teal-600 to-green-600`
- **Light Gradients**: `from-green-50 to-emerald-100`, `from-emerald-50 to-teal-100`

---

## Icons (Lucide React)

### Navigation & Layout
- `Home`: Dashboard
- `Upload`: Upload results
- `BarChart3`: Analysis, ML features
- `Target`: Prediction
- `AlertCircle`: Risk detection
- `FileText`: Reports
- `LogOut`: Logout

### Status & Feedback
- `CheckCircle`: Success, Good status, Low risk
- `TrendingUp`: Improvement, Path to success
- `TrendingDown`: Decline, Peer support
- `Info`: Information, Disclaimer

### Features & Attributes
- `Brain`: ML insights
- `Award`: Achievements, Strengths
- `BookOpen`: Study resources
- `Lightbulb`: Recommendations
- `Zap`: GPA consistency

---

## Typography

- **Weights**: `font-normal` (400) to `font-extrabold` (800)
- **Scale**:
  - `text-xs` (12px): Labels, captions
  - `text-base` (16px): Body text
  - `text-2xl` (24px): Page headings
  - `text-5xl` (48px): CGPA displays

---

## Component-Specific Patterns

### Buttons
- **Primary**: `bg-emerald-600 text-white px-6 py-3 rounded-xl hover:bg-emerald-700`
- **Secondary**: `bg-white text-gray-700 border border-gray-200 px-6 py-3 rounded-xl`

### Cards
- **Standard**: `bg-white rounded-xl p-6 border border-gray-200 shadow-sm`
- **Hero**: `bg-gradient-to-br from-emerald-600 via-teal-600 to-green-600 rounded-2xl p-6 lg:p-8 shadow-lg`

### Badges
- **Status**: `text-xs px-3 py-1 rounded-full bg-emerald-600 text-white uppercase tracking-wide`
