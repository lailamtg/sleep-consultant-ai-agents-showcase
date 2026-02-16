# Sprint 0 — Wake Window Recommendation UI Specification

**Owner:** Malika (UX)

---

## 1. Required Atoms

- **TextInput**
  - Props: value, onChange, label, placeholder, type, error, disabled
- **Button**
  - Props: children, onClick, type, disabled, loading
- **Label**
  - Props: htmlFor, children
- **ErrorText**
  - Props: children
- **Heading**
  - Props: level, children
- **Paragraph**
  - Props: children

---

## 2. Required Molecules

- **LabeledInput**
  - Composition: Label + TextInput + ErrorText
  - Props: label, value, onChange, error, type, placeholder, disabled
- **FormActions**
  - Composition: Button(s) for submit/reset
  - Props: onSubmit, onReset, loading, disabled

---

## 3. Props Contract for Components

- All atoms/molecules accept only presentational props (no business logic, no API calls).
- Error and loading states are controlled via props.
- No component manages its own data fetching or side effects.

---

## 4. UX States

- **Idle:** Form is empty or ready for input.
- **Loading:** Submit button shows loading, inputs are disabled.
- **Success:** Recommendation and explanation are displayed.
- **Error:** ErrorText is shown (validation or API error).
- **Empty:** No recommendation yet (initial state or after reset).

---

## 5. Minimal UX Structure

- **Heading:** "Wake Window Recommendation"
- **Form:**
  - LabeledInput for "Age (months)"
  - LabeledInput for "Last Wake Time" (ISO string or time picker)
  - FormActions (Submit, Reset)
- **Result Section:**
  - Shows recommendation (start/end time, min/max window, explanation) on success
  - Shows ErrorText on error
  - Shows nothing on empty/idle

---

## 6. Loading, Error, and Empty States

- **Loading:** Submit button shows spinner, all inputs disabled.
- **Error:** ErrorText below the relevant input or at the top of the form.
- **Empty:** Result section is hidden or shows a placeholder message.

---

## 7. Atomic Design & Folder Structure

- Atoms: `src/components/atoms/`
- Molecules: `src/components/molecules/`
- No organisms/templates for this slice (not needed for MVP).
- All presentational, no business logic or API calls.

---

**No implementation, design specification only.**
Ready for component implementation in step 6B.

