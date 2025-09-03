# Task Completion Checklist

## Before Committing Code
1. **Run linting**: `npm run lint`
2. **Check TypeScript**: Ensure no TypeScript errors
3. **Test functionality**: Verify feature works as expected
4. **Check responsiveness**: Test on different screen sizes
5. **Verify dark mode**: Ensure theme switching works

## Code Quality Checks
- [ ] Components follow Server Component pattern (unless interactivity needed)
- [ ] Props are properly typed
- [ ] Error handling is implemented
- [ ] CSS classes use cn() utility for conditional styling
- [ ] Imports are organized correctly
- [ ] No unused imports or variables

## Authentication Related Tasks
- [ ] Verify Supabase client setup
- [ ] Test authentication flow
- [ ] Ensure proper error messages for auth failures
- [ ] Check redirect behavior after authentication
- [ ] Verify session management

## UI/UX Verification
- [ ] Components match design expectations
- [ ] Loading states are handled
- [ ] Error states provide clear feedback
- [ ] Accessibility considerations (aria labels, keyboard navigation)
- [ ] Mobile responsiveness

## Performance
- [ ] Use next/image for images
- [ ] Implement proper loading states
- [ ] Check for unnecessary re-renders
- [ ] Verify bundle size impact

## Documentation
- [ ] Update component documentation if needed
- [ ] Add comments for complex logic
- [ ] Update type definitions if schemas changed