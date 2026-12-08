# My TypeScript Notes

## Current TypeScript setup

This project is using a modern TypeScript configuration with NodeNext and ESNext targets.

### Key compiler settings
- `module`: `nodenext`
- `target`: `esnext`
- `sourceMap`: `true`
- `declaration`: `true`
- `declarationMap`: `true`
- `strict`: `true`
- `jsx`: `react-jsx`
- `verbatimModuleSyntax`: `true`
- `isolatedModules`: `true`
- `moduleDetection`: `force`
- `skipLibCheck`: `true`
- `noUncheckedIndexedAccess`: `true`
- `exactOptionalPropertyTypes`: `true`
- `noUncheckedSideEffectImports`: `true`

### Notes
- `strict` enables strong type-checking.
- `moduleDetection: "force"` helps TypeScript treat files as modules in more cases.
- `noUncheckedIndexedAccess` makes array/object lookups safer by returning `undefined` for missing entries.
- `exactOptionalPropertyTypes` distinguishes between `property: undefined` and property omitted.
- `verbatimModuleSyntax` preserves import/export syntax and helps avoid accidental runtime changes.

## Useful reminders
- Prefer explicit types for public APIs.
- Use union types and discriminated unions for clearer domain modeling.
- Keep configs minimal but strict.
- Run `tsc --noEmit` during development to catch type issues early.

## Quick commands
```bash
npx tsc --noEmit
npx tsc --watch
```
--A. What does [...products] mean?

This is called the Spread Operator in TypeScript/JavaScript.

const sortedProducts = [...products].sort();

--Price
--(a, b) => a - b  // Low to high

(a, b) => b - a  // High to low

1. price.map()
- map() loops through every item in the array.
- It transforms each item and creates a new array.
2. p =>
- p represents the current item in the array.
- => is called an arrow function.
3. p.replace('$', '')
- replace() removes the $ symbol.
- '' means replace it with nothing.


Command	Purpose
git status	Check modified files
git add .	Stage changes
git commit -m "message"	Save changes
git push	Upload changes
git pull	Download latest changes
git log --oneline	View commit history
git branch	View branches
git diff	See code changes