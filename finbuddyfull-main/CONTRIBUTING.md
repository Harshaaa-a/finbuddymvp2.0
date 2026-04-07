# Contributing to FinBuddy

Thank you for your interest in contributing to FinBuddy! 🎉

## 🤝 How to Contribute

There are many ways to contribute to FinBuddy:

1. **Report bugs** 🐛
2. **Suggest features** 💡
3. **Improve documentation** 📖
4. **Submit code** 💻
5. **Help others** 🤗
6. **Share feedback** 💬

## 🐛 Reporting Bugs

### Before Reporting

1. Check [existing issues](https://github.com/your-repo/issues)
2. Try [troubleshooting guide](./TROUBLESHOOTING.md)
3. Verify it's reproducible
4. Test on latest version

### Bug Report Template

```markdown
**Describe the bug**
A clear description of what the bug is.

**To Reproduce**
Steps to reproduce:
1. Go to '...'
2. Click on '...'
3. See error

**Expected behavior**
What you expected to happen.

**Screenshots**
If applicable, add screenshots.

**Environment:**
- OS: [e.g. iOS 17, Android 13]
- Device: [e.g. iPhone 14, Pixel 7]
- App Version: [e.g. 1.0.0]
- Node Version: [e.g. 18.0.0]

**Additional context**
Any other relevant information.
```

## 💡 Suggesting Features

### Before Suggesting

1. Check [roadmap](./ROADMAP.md)
2. Search [existing issues](https://github.com/your-repo/issues)
3. Consider if it fits the project vision
4. Think about implementation

### Feature Request Template

```markdown
**Is your feature request related to a problem?**
A clear description of the problem.

**Describe the solution you'd like**
What you want to happen.

**Describe alternatives you've considered**
Other solutions you've thought about.

**Additional context**
Mockups, examples, or other details.

**Would you like to implement this?**
Yes/No - If yes, we can guide you!
```

## 💻 Code Contributions

### Getting Started

1. **Fork the repository**
   ```bash
   # Click "Fork" on GitHub
   git clone https://github.com/your-username/finbuddy.git
   cd finbuddy
   ```

2. **Set up development environment**
   ```bash
   npm install
   cp .env.example .env
   # Add your API keys to .env
   ```

3. **Create a branch**
   ```bash
   git checkout -b feature/your-feature-name
   # or
   git checkout -b fix/bug-description
   ```

### Development Workflow

1. **Make your changes**
   - Write clean, readable code
   - Follow existing code style
   - Add comments where needed
   - Keep changes focused

2. **Test your changes**
   ```bash
   # Type check
   npm run typecheck
   
   # Lint
   npm run lint
   
   # Test on multiple platforms
   npm run ios
   npm run android
   npm run web
   ```

3. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: add new feature"
   # or
   git commit -m "fix: resolve bug"
   ```

4. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

5. **Create Pull Request**
   - Go to GitHub
   - Click "New Pull Request"
   - Fill in the template
   - Link related issues

### Commit Message Convention

We follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <description>

[optional body]

[optional footer]
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting)
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Maintenance tasks

**Examples:**
```bash
feat(chat): add voice input support
fix(auth): resolve session persistence issue
docs(readme): update setup instructions
style(components): format with prettier
refactor(api): simplify database queries
test(auth): add login flow tests
chore(deps): update dependencies
```

### Code Style

#### TypeScript
```typescript
// Use TypeScript for type safety
interface User {
  id: string;
  name: string;
  email: string;
}

// Use descriptive names
const getUserProfile = async (userId: string): Promise<User> => {
  // Implementation
};

// Add comments for complex logic
// Calculate compound interest over time
const calculateReturns = (principal: number, rate: number, years: number) => {
  return principal * Math.pow(1 + rate, years);
};
```

#### React Components
```typescript
// Use functional components
export default function MyComponent({ prop1, prop2 }: Props) {
  // Hooks at the top
  const [state, setState] = useState();
  const { user } = useAuth();
  
  // Effects after hooks
  useEffect(() => {
    // Side effects
  }, []);
  
  // Event handlers
  const handlePress = () => {
    // Handle event
  };
  
  // Render
  return (
    <View>
      {/* JSX */}
    </View>
  );
}
```

#### Styling
```typescript
// Use StyleSheet.create
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  // Use design tokens
  text: {
    fontFamily: 'Inter-Regular',
    fontSize: FontSizes.md,
    color: Colors.text,
  },
});
```

### Pull Request Guidelines

#### Before Submitting

- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex code
- [ ] Documentation updated
- [ ] No console.log statements
- [ ] Tested on iOS and Android
- [ ] Type checking passes
- [ ] Linting passes

#### PR Template

```markdown
**Description**
Brief description of changes.

**Type of Change**
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

**Related Issues**
Fixes #123

**Testing**
How to test the changes:
1. Step 1
2. Step 2

**Screenshots**
If applicable, add screenshots.

**Checklist**
- [ ] Code follows style guidelines
- [ ] Self-reviewed
- [ ] Commented complex code
- [ ] Updated documentation
- [ ] Tested on multiple platforms
- [ ] Type checking passes
- [ ] Linting passes
```

## 📖 Documentation Contributions

### What to Document

- New features
- API changes
- Setup instructions
- Troubleshooting tips
- Code examples
- Best practices

### Documentation Style

- Clear and concise
- Step-by-step instructions
- Code examples included
- Screenshots when helpful
- Keep up to date

### Where to Add Docs

- **Features:** [FEATURES.md](./FEATURES.md)
- **API:** [API_DOCS.md](./API_DOCS.md)
- **Setup:** [SETUP.md](./SETUP.md)
- **Troubleshooting:** [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)
- **Roadmap:** [ROADMAP.md](./ROADMAP.md)

## 🧪 Testing

### Manual Testing

Test on multiple platforms:
- iOS (simulator and device)
- Android (emulator and device)
- Web browser

Test different scenarios:
- New user signup
- Existing user login
- Guest mode
- Network errors
- Edge cases

### Automated Testing (Coming Soon)

```bash
# Run tests
npm test

# Run with coverage
npm test -- --coverage

# Run specific test
npm test -- MyComponent.test.tsx
```

## 🎨 Design Contributions

### Design Guidelines

- Follow existing design system
- Use defined colors and spacing
- Maintain consistency
- Consider accessibility
- Test on multiple screen sizes

### Design Tools

- Figma (preferred)
- Sketch
- Adobe XD

### Submitting Designs

1. Create mockups
2. Share Figma/design file
3. Open issue with designs
4. Discuss with maintainers

## 🌍 Translation Contributions

### Adding Translations

1. Create language file in `locales/`
2. Translate all strings
3. Test in app
4. Submit PR

### Translation Guidelines

- Keep same meaning
- Consider cultural context
- Maintain tone
- Test in UI

## 🤗 Helping Others

### Ways to Help

- Answer questions in issues
- Help in discussions
- Review pull requests
- Improve documentation
- Share knowledge

### Community Guidelines

- Be respectful and kind
- Be patient with beginners
- Provide constructive feedback
- Help others learn
- Follow code of conduct

## 📋 Project Structure

```
finbuddy/
├── app/              # Screens
│   ├── (tabs)/      # Tab screens
│   └── auth.tsx     # Auth screen
├── components/      # Reusable components
├── contexts/        # React contexts
├── lib/            # Core logic
│   ├── supabase.ts # Database
│   └── ai.ts       # AI integration
├── constants/      # Design tokens
├── supabase/       # Database schema
└── docs/           # Documentation
```

## 🔍 Code Review Process

### What We Look For

- Code quality
- Test coverage
- Documentation
- Performance
- Security
- Accessibility

### Review Timeline

- Initial review: 1-3 days
- Follow-up: 1-2 days
- Merge: After approval

### After Review

- Address feedback
- Update PR
- Request re-review
- Merge when approved

## 🎯 Priority Areas

### High Priority

- Bug fixes
- Security issues
- Performance improvements
- Documentation
- Accessibility

### Medium Priority

- New features
- UI improvements
- Code refactoring
- Test coverage

### Low Priority

- Nice-to-have features
- Code style changes
- Minor optimizations

## 📞 Getting Help

### Where to Ask

- **General questions:** [Discussions](https://github.com/your-repo/discussions)
- **Bug reports:** [Issues](https://github.com/your-repo/issues)
- **Feature requests:** [Issues](https://github.com/your-repo/issues)
- **Security issues:** security@finbuddy.app

### Response Time

- Critical bugs: 24 hours
- Other issues: 2-3 days
- PRs: 1-3 days
- Discussions: 1-7 days

## 🏆 Recognition

### Contributors

All contributors are recognized in:
- README.md
- CHANGELOG.md
- GitHub contributors page

### Significant Contributions

- Featured in release notes
- Mentioned in announcements
- Added to hall of fame

## 📜 Code of Conduct

### Our Pledge

We pledge to make participation in our project a harassment-free experience for everyone.

### Our Standards

**Positive behavior:**
- Being respectful
- Being welcoming
- Being constructive
- Being patient

**Unacceptable behavior:**
- Harassment
- Trolling
- Insults
- Discrimination

### Enforcement

Violations can be reported to: conduct@finbuddy.app

## 📄 License

By contributing, you agree that your contributions will be licensed under the MIT License.

## 🙏 Thank You!

Thank you for contributing to FinBuddy! Every contribution, no matter how small, helps make financial education more accessible.

---

**Questions?** Open a [discussion](https://github.com/your-repo/discussions) or email: contribute@finbuddy.app

**Ready to contribute?** Check out [good first issues](https://github.com/your-repo/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22)!
