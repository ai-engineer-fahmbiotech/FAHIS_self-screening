# Contributing to FAHIS

Thank you for your interest in contributing to FAHIS! This document provides guidelines and information for developers working on this project.

## 🚀 Getting Started

### Development Environment Setup

1. **Clone and Install**
   ```bash
   git clone https://github.com/your-username/fahis-app.git
   cd fahis-app
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Open Browser**
   Navigate to `http://localhost:5173`

## 📋 Development Workflow

### Branch Strategy
- `main` - Production-ready code
- `develop` - Integration branch for features
- `feature/*` - Individual feature branches
- `hotfix/*` - Critical bug fixes

### Commit Convention
Use conventional commits format:
```
type(scope): description

feat(auth): add user authentication
fix(camera): resolve initialization timeout
docs(readme): update installation instructions
style(ui): improve button hover states
refactor(components): extract reusable hooks
test(utils): add translation utility tests
```

## 🏗️ Architecture Guidelines

### Component Structure
```typescript
// ComponentName.tsx
import React from 'react';
import { motion } from 'framer-motion';

interface ComponentNameProps {
  language: 'en' | 'ar';
  onAction?: () => void;
}

export const ComponentName: React.FC<ComponentNameProps> = ({
  language,
  onAction
}) => {
  const isRTL = language === 'ar';
  
  return (
    <div className={`component-container ${isRTL ? 'rtl' : 'ltr'}`}>
      {/* Component content */}
    </div>
  );
};
```

### File Organization
- Keep components under 300 lines
- Extract complex logic into custom hooks
- Use proper TypeScript interfaces
- Maintain consistent naming conventions

## 🎨 Design System

### Colors
```css
/* Primary Colors */
--primary-pink: #ec4899
--primary-purple: #8b5cf6

/* Secondary Colors */
--blue: #3b82f6
--green: #10b981
--yellow: #f59e0b
--red: #ef4444

/* Neutral Colors */
--gray-50: #f9fafb
--gray-900: #111827
```

### Typography
- Headings: `text-4xl font-bold` (main), `text-2xl font-bold` (section)
- Body: `text-base` with `leading-relaxed`
- UI Text: `text-sm font-medium`

### Spacing
- Use 8px grid system
- Common spacing: `space-y-4`, `space-y-6`, `space-y-8`
- Padding: `p-4`, `p-6`, `p-8`
- Margins: `mb-4`, `mb-6`, `mb-8`

## 🌍 Internationalization

### Adding New Translations
1. Add keys to `src/utils/translations.ts`:
```typescript
export const translations = {
  en: {
    newKey: 'English text',
    // ...
  },
  ar: {
    newKey: 'النص العربي',
    // ...
  }
};
```

2. Use in components:
```typescript
const { t, isRTL } = useTranslation(language);
return <p>{t('newKey')}</p>;
```

### RTL Support
- Always use `isRTL` for conditional styling
- Use `flex-row-reverse` and `space-x-reverse` for RTL
- Test both LTR and RTL layouts

## 🧪 Testing Guidelines

### Component Testing
```typescript
// ComponentName.test.tsx
import { render, screen } from '@testing-library/react';
import { ComponentName } from './ComponentName';

describe('ComponentName', () => {
  it('renders correctly', () => {
    render(<ComponentName language="en" />);
    expect(screen.getByText('Expected Text')).toBeInTheDocument();
  });
});
```

### Testing Checklist
- [ ] Component renders without errors
- [ ] Props are handled correctly
- [ ] Event handlers work as expected
- [ ] Accessibility requirements met
- [ ] Both English and Arabic languages tested

## 📱 Responsive Design

### Breakpoints
- Mobile: `default` (320px+)
- Tablet: `md:` (768px+)
- Desktop: `lg:` (1024px+)
- Large: `xl:` (1280px+)

### Mobile-First Approach
```typescript
// Always start with mobile styles
<div className="p-4 md:p-6 lg:p-8">
  <h1 className="text-2xl md:text-3xl lg:text-4xl">
    Responsive Heading
  </h1>
</div>
```

## 🔒 Security Guidelines

### Data Handling
- Never store sensitive data in localStorage
- Use proper encryption for data transmission
- Validate all user inputs
- Implement proper error boundaries

### Camera Access
- Always request permissions properly
- Provide fallback options
- Handle permission denials gracefully
- Clear camera streams on component unmount

## 🚀 Performance Guidelines

### Code Splitting
```typescript
// Lazy load heavy components
const HeavyComponent = React.lazy(() => import('./HeavyComponent'));

// Use with Suspense
<Suspense fallback={<LoadingSpinner />}>
  <HeavyComponent />
</Suspense>
```

### Image Optimization
- Use appropriate image formats (WebP when possible)
- Implement lazy loading for images
- Provide proper alt text for accessibility

### Bundle Size
- Monitor bundle size with `npm run build`
- Use dynamic imports for large dependencies
- Remove unused dependencies regularly

## 🐛 Debugging

### Common Issues
1. **Camera Timeout**: Check browser permissions and device compatibility
2. **Translation Missing**: Verify key exists in both language objects
3. **RTL Layout Issues**: Ensure proper `isRTL` conditional styling

### Debug Tools
- React Developer Tools
- Browser DevTools
- Network tab for API calls
- Console for error messages

## 📝 Code Review Checklist

### Before Submitting PR
- [ ] Code follows style guidelines
- [ ] All tests pass
- [ ] No console errors or warnings
- [ ] Responsive design tested
- [ ] Both languages tested
- [ ] Accessibility requirements met
- [ ] Performance impact considered

### Review Criteria
- Code quality and readability
- Proper TypeScript usage
- Component reusability
- Error handling
- Security considerations
- Performance implications

## 🔄 Release Process

### Version Numbering
- Major: Breaking changes
- Minor: New features
- Patch: Bug fixes

### Release Checklist
- [ ] All tests passing
- [ ] Documentation updated
- [ ] Changelog updated
- [ ] Version bumped
- [ ] Build successful
- [ ] Deployment tested

## 📞 Getting Help

### Resources
- Project documentation in `/docs`
- Component examples in Storybook (if available)
- Design system documentation
- API documentation

### Contact
- Create GitHub issues for bugs
- Use discussions for questions
- Contact team leads for architectural decisions

## 🏥 Medical Compliance

### Important Considerations
- Follow medical device regulations
- Ensure data privacy compliance
- Maintain audit trails
- Document security measures
- Regular security assessments

Remember: This is a medical application. Patient safety and data privacy are paramount.

---

Thank you for contributing to FAHIS! 💗