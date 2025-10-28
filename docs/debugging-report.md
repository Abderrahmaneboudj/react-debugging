# Debugging Report

**Project:** React Debugging Sample  
**Date:** October 29, 2025

## Overview

The purpose of this project was to debug a simple React application containing multiple components (`App`, `Counter`, and `Display`).  
The buggy version contained issues with state updates, incorrect prop names, and unused variables.  
Using **React Developer Tools**, I identified and resolved these issues to produce a stable, working version of the app.

## Steps taken

## Steps Taken

1. **Setup and Launch**

   - Created two separate Vite React apps:
     - `/buggy` — contained the intentional errors.
     - `/fixed` — used to apply and test the corrections.
   - Installed dependencies and launched the buggy app:
   - Opened the app at `http://localhost:5173`.

2. **Debugging with React Developer Tools**

   - Opened **React Developer Tools** in Chrome to inspect the component tree.
   - Examined component props and state for `App`, `Counter`, and `Display`.

3. **Issues Identified**

   - The **Increment** button in `Counter` did not change the count.
   - `Counter.jsx` attempted to increment a `const` variable:
     ```js
     const next = count;
     next++; // ❌ cannot modify a const
     ```
   - `App.jsx` passed the wrong prop name to `Display`:
     ```js
     <Display val={42} /> // ❌ 'val' prop does not exist
     ```
   - `App.jsx` contained an unused variable `resetValue`, causing confusion.
   - The reset button in the fixed version didn’t work correctly due to where state was stored.

4. **Fixes Applied**

   - Corrected the increment logic in `Counter.jsx`:
     ```diff
     - const next = count;
     - next++;
     - setCount(next);
     + setCount(count + 1);
     ```
   - Corrected prop name in `App.jsx`:
     ```diff
     - <Display val={42} />
     + <Display value={42} />
     ```
   - Removed unused variables (`resetValue`).
   - **Lifted the `count` state to App** so that both `Counter` and `Display` share the same state:

     ```jsx
     const [count, setCount] = useState(0);

     <Counter count={count} setCount={setCount} />
     <Display value={count} />
     <button onClick={() => setCount(0)}>Reset</button>
     ```

5. **Verification**
   - Relaunched the fixed app
   - Clicked the **Increment** button multiple times → counter updated correctly.
   - Clicked **Reset** → counter returned to zero.
   - Inspected props and state via React Developer Tools:
     - `App` holds `count` state.
     - `Counter` receives and updates `count`.
     - `Display` receives `value` prop and updates correctly.
   - Confirmed `document.title` updates on each increment.

## Conclusion

The debugging process successfully resolved all issues in the sample React application.  
React Developer Tools helped identify incorrect state handling and prop naming errors.  
After fixes, the app now behaves as expected: state updates flow correctly between components, and all buttons perform their intended actions.

---

**Final Status:** ✅ Application debugged and verified successfully.
