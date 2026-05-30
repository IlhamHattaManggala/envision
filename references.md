# References - eNVision Website Project

Below are the references, libraries, design frameworks, and academic theories utilized during the design and development of the **eNVision** optical store website.

---

## 1. Typography & Design System

*   **Poppins Google Font**
    *   **Source:** [Google Fonts](https://fonts.google.com/specimen/Poppins)
    *   **Description:** Clean geometric sans-serif typeface used for modern brand layout, superb readability, and geometric layout consistency.

---

## 2. Styling & Grid Layout (CSS Box Positioning)

*   **MDN Web Docs: CSS Grid Layout**
    *   **Source:** [MDN Web Docs - CSS Grid](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout)
    *   **Description:** Used to design the grid displays for Showcase Products, Available Rewards, and Philosophy cards without relying on table layouts.
*   **MDN Web Docs: CSS Flexbox Layout**
    *   **Source:** [MDN Web Docs - CSS Flexbox](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Flexible_Box_Layout)
    *   **Description:** Employed for navigation alignment, card inner structures, header/footer spacing, and form field distribution.
*   **Responsive Web Design & Viewport Metadata**
    *   **Source:** [MDN Web Docs - Viewport Meta Tag](https://developer.mozilla.org/en-US/docs/Web/HTML/Viewport_meta_tag)
    *   **Description:** Provided core instructions for meta viewport tags and mobile `@media` screen rules for breakpoints under 768px.

---

## 3. Programming & Form Validation (Vanilla JavaScript)

*   **MDN Web Docs: String Operations (`indexOf`, `charCodeAt`, `trim`, `length`)**
    *   **Source:** [MDN Web Docs - JavaScript String](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String)
    *   **Description:** Leveraged to build regex-free forms validation handlers (verifying valid email structures, alphabetic characters, and phone digit structures via index and character-code loop checks).
*   **MDN Web Docs: Window.localStorage API**
    *   **Source:** [MDN Web Docs - Web Storage API](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
    *   **Description:** Used to persist and manage the shopping cart states seamlessly between the home page, product display page, and checkout screens.

---

## 4. Academic & HCI Principles

*   **Shneiderman's Eight Golden Rules of Interface Design**
    *   **Source:** *"Designing the User Interface"* by Ben Shneiderman
    *   **Description:** Applied to maintain design consistency across all 5 pages, offer informative feedback on cart actions, clear validation warning prompts, and reduce short-term memory load through a multi-state step checkout.
*   **Gestalt Principles of Visual Perception**
    *   **Source:** [Interaction Design Foundation - Gestalt Principles](https://www.interaction-design.org/literature/topics/gestalt-principles)
    *   **Description:** Employed the laws of Proximity and Similarity to design card structures, aligning products, badges, and pricing layouts to feel intuitive.
