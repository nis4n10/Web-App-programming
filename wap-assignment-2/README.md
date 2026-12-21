# WAP Assignment 2: Styling the Profile Page

Web Application Programming, Year III / Part I.

This project styles my profile page from Assignment 1 using only an external stylesheet (`style.css`). There is no JavaScript, no Bootstrap, no inline `style` attributes and no `<style>` block.

## Files

- `profile.html` : the profile page, linked to `style.css`
- `style.css` : all styling for the page
- `images/` : the profile photo

## What the CSS covers

1. **Setup:** `style.css` linked in the `<head>`; `box-sizing: border-box` on all elements.
2. **Typography and colours:** font stack with a fallback, `line-height: 1.6`, page and text colours, navy headings, `h1` larger than `h2`.
3. **Header and navigation:** coloured banner with centred text; nav links in a Flexbox row with `gap`, padding, no underline and a hover colour.
4. **Box model:** each section is a card with background, border, rounded corners, padding and bottom margin. The `main` area is centred with `max-width`. The photo is round (`border-radius: 50%`).
5. **Flexbox layout:** hobbies and goals sit side by side on a wide window and stack on a narrow one (`flex-wrap` with `flex: 1 1 250px`).
6. **Table and form:** `border-collapse`, cell padding and a coloured header row; form fields with padding, border, rounded corners and a `:focus` style; a styled Send button with a hover colour.

## HTML changes made

- Added the `<link>` to `style.css` in the `<head>`.
- Added `class` attributes so the CSS can select elements.
- In the Interests section, each heading and its list are in their own `div`, and both are inside one parent `div`.
- Removed the `|` characters between the nav links.

## How to view

Open `profile.html` in a browser. Narrow the window to see the hobbies and goals lists stack.
