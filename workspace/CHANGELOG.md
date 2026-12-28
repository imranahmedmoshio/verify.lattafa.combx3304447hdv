<instructions>
## 🚨 MANDATORY: CHANGELOG TRACKING 🚨

You MUST maintain this file to track your work across messages. This is NON-NEGOTIABLE.

---

## INSTRUCTIONS

- **MAX 5 lines** per entry - be concise but informative
- **Include file paths** of key files modified or discovered
- **Note patterns/conventions** found in the codebase
- **Sort entries by date** in DESCENDING order (most recent first)
- If this file gets corrupted, messy, or unsorted -> re-create it. 
- CRITICAL: Updating this file at the END of EVERY response is MANDATORY.
- CRITICAL: Keep this file under 300 lines. You are allowed to summarize, change the format, delete entries, etc., in order to keep it under the limit.

</instructions>

<changelog>
<!-- NEXT_ENTRY_HERE -->
- 2026-12-28: Removed the footer links and account controls from `src/sections/AuthenticProduct.tsx`.
- 2026-12-28: Updated the status panel in `src/sections/AuthenticProduct.tsx` with a clearly labeled green example result.
- 2026-12-28: Removed the product record lookup and its associated logging from `src/sections/AuthenticProduct.tsx`.
- 2026-12-28: Added an unverified status panel for BX3304447 in `src/sections/AuthenticProduct.tsx`, preserving the existing lookup and official links.
- 2026-12-28: Aligned React, React DOM, and their types with the SDK in `package.json` to address the dispatcher startup error.
- 2026-12-28: Added Anima SDK provider, product lookup, verification logs, and optional authentication in `src/main.tsx` and `src/sections/AuthenticProduct.tsx`.
- Removed the hardcoded authenticity claim; database records are explicitly distinguished from official verification.
</changelog>
