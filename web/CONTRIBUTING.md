# Contributing to Tabibi

Thank you for contributing to the Tabibi landing page! We follow a strict quality-first approach to ensure a premium user experience.

## Quality Gates

Every Pull Request must pass the following checks before merging:

1. **Linting**: No ESLint warnings or errors.
2. **Typechecking**: No TypeScript errors.
3. **Unit Tests**: 100% pass rate in Vitest.
4. **E2E Tests**: 100% pass rate in Playwright (including accessibility audits).
5. **Lighthouse**: Minimum score of 95 across Performance, Accessibility, Best Practices, and SEO.
6. **Token Audit**: No raw hex codes allowed in components; use the design system tokens.

## Development Workflow

1. **Setup**: Follow the instructions in [README.md](./README.md).
2. **Feature Branches**: Create a new branch for each feature or bugfix.
3. **Verification**: Run `pnpm validate` (or individual test commands) before pushing.
4. **Pull Requests**: Provide a clear description and include screenshots for UI changes.

## Design Principles

- **Mobile First**: All layouts must be fully responsive.
- **RTL Native**: Ensure Arabic support is never an afterthought.
- **Performance**: Keep the bundle size small and images optimized.
- **Accessibility**: Follow WCAG 2.1 AA standards at a minimum.

For more details on our architectural decisions, refer to the [Project Constitution](../specs/001-scaffold/constitution.md).
