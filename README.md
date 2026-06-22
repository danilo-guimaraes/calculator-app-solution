# Frontend Mentor - Calculator App Solution

This is a solution to the [Calculator app challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/calculator-app-9SgqN12w7). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Overview

### The challenge

Users should be able to:
- See the size of the elements adjust depending on their device's screen size.
- Perform mathematical operations like addition, subtraction, multiplication, and division.
- Delete the last number entered using a dynamic backspace function ("DEL").
- Reset the calculator display using the "RESET" button.
- Switch between three distinct color themes (Dark, Light, and Cyberpunk) using a custom animated slider.

### Screenshot

![Project Preview](./preview.jpg)

### Links

- Solution URL: [View GitHub Repository](https://github.com/danilo-guimaraes/calculator-app-solution)
- Live Site URL: [Check Live Preview](https://danilo-guimaraes.github.io/calculator-app-solution/)

## My Process

### Built with

- Semantic HTML5 markup
- CSS Grid & Flexbox layouts
- [Tailwind CSS v4](https://tailwindcss.com) - For modern utility-first styling
- Vanilla JavaScript (ES6+) - Unobtrusive architecture with zero inline handlers

### What I learned

This project represents a major milestone in my JavaScript learning journey. I shifted from basic logic script manipulation to an architectural approach focused on **Separation of Concerns**.

Key technical advancements in this version:
- **DOM Event Listeners:** Replaced all legacy inline `onclick` attributes inside the HTML with modern, clean `addEventListener` attachments handled directly within the script file.
- **Data Attributes (`data-*`):** Utilized custom dataset handlers to capture values dynamically across the keypads using unified loop queries (`querySelectorAll`), which drastically reduced code repetition (DRY concept).
- **String Manipulations:** Implemented precise `.slice(0, -1)` arrays tracking to build an intuitive backspace deletion functionality without breaking the layout structure when the display goes empty.
- **Dynamic CSS Properties via JS:** Directly re-assigned complex UI variable metrics and styles across several thematic layers to offer seamless theme-switching toggles.

### Continued development

- **Refactoring Safe Evaluators:** Replace the internal core `eval()` processing handler with a custom tokenized parser function to follow strict production security guidelines.
- **Keyboard Support:** Map physical computer keyboard numerical entries directly to the calculator events for better user accessibility.

## Author

- GitHub - [@danilo-guimaraes](https://github.com/danilo-guimaraes)
- Frontend Mentor - [@danilo-guimaraes](https://www.frontendmentor.io/profile/danilo-guimaraes)
