# Kaustav Kumar — Digital Architect Portfolio

A high-performance, cinematic personal portfolio website designed for a Creative Technologist. This project utilizes advanced motion libraries to create an immersive user experience, featuring smooth scrolling, liquid distortion effects, and a sticky horizontal project gallery.

## 🌟 Features

* **Cinematic Smooth Scroll:** Implemented using [Lenis](https://lenis.studio/) for a "buttery" friction feel.
* **Horizontal Scroll Vault:** A sticky, calculated horizontal scroll section for showcasing projects.
* **Liquid Distortion:** SVG-based typography distortion on the hero section.
* **Custom Lens Cursor:** A physics-based cursor that inverts colors and distorts backgrounds.
* **Responsive Design:** Fully optimized for desktop and mobile (complex animations disable gracefully on touch devices).
* **Performance First:** Built with lightweight CSS and optimized GSAP animations.

## 🛠 Tech Stack

* **HTML5 / CSS3** (Swiss/Brutalist Design Style)
* **JavaScript (ES6+)**
* **GSAP** (GreenSock Animation Platform) + ScrollTrigger
* **Lenis** (Smooth Scrolling Library)

## 🚀 Usage

1.  Clone the repository:
    ```bash
    git clone [https://github.com/Zapperer04/portfolio-v5.git](https://github.com/Zapperer04/portfolio-v5.git)
    ```
2.  Open `index.html` in your browser.
3.  **Note:** For the best experience, run it using a local server (like VS Code's "Live Server" extension) to ensure all assets load correctly, though it works as a static file too.

## 📂 Structure

The project is currently contained within a single HTML file for ease of deployment. 
- `index.html`: The main HTML structure of the portfolio.
- `style.css`: Contains all the styles, including animations and responsive design.
- `script.js`: Handles all the dynamic behavior, animations, and interactivity.

## 🎨 Customization

To update the data, navigate to the `<script>` section in `index.html`:
* **Projects:** Edit the `projectsData` array.
* **Links:** Update the `href` attributes in the Connect section.
* **Resume/Certificate:** Update the Google Drive link in the Experience section.

## 📄 License

© 2026 Kaustav Kumar. All Rights Reserved.