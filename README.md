# React Dog 3D Experience

An immersive 3D web application built with React, Three.js, and GSAP. This project features a high-quality 3D dog model that interacts with user input, set against a dynamic deep-space background, all wrapped in a premium, responsive glassmorphism UI.

## Features

- **Interactive 3D Model**: A realistic 3D dog model that subtly follows your cursor movement using React Three Fiber.
- **Premium Animations**: Smooth page transitions and complex scroll-triggered animations powered by GSAP and Framer Motion.
- **Dynamic Background**: A rich, particle-based starfield background that adds depth to the scene.
- **Responsive Design**: A fully responsive layout that adapts gracefully to mobile and tablet devices, featuring a custom navigation bar and glassmorphism panels.
- **Multi-Page Routing**: Seamless navigation between Home, Work, About, and Contact pages without reloading the heavy 3D scene, thanks to a persistent layout architecture.

## Tech Stack

- **Core**: [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- **3D Graphics**: [Three.js](https://threejs.org/) + [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) + [Drei](https://github.com/pmndrs/drei)
- **Animations**: [GSAP](https://gsap.com/) (with ScrollTrigger) + [Framer Motion](https://www.framer.com/motion/)
- **Routing**: [React Router v6](https://reactrouter.com/)
- **Styling**: Modern CSS3 with CSS Variables and Flexbox

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/your-username/react-dog.git
    cd react-dog
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```
    *Note: If you encounter peer dependency warnings due to React 19, use the legacy peer deps flag:*
    ```bash
    npm install --legacy-peer-deps
    ```

3.  **Start the development server**:
    ```bash
    npm run dev
    ```

4.  **Open the application**:
    Navigate to [http://localhost:5173](http://localhost:5173) in your browser.

## Scripts

- `npm run dev`: Starts the development server with HMR.
- `npm run build`: Builds the application for production to the `dist` folder.
- `npm run preview`: Locally previews the production build.
- `npm run lint`: Runs ESLint to check for code quality issues.

## Project Structure

```
src/
├── components/      # Reusable UI and 3D components
│   ├── Dog.jsx      # The main 3D model component with interactions
│   └── Layout.jsx   # Persistent layout wrapper (Canvas + Nav)
├── pages/           # Individual page views
│   ├── Home.jsx     # Landing page
│   ├── Work.jsx     # Project showcase with hover effects
│   ├── About.jsx    # Studio description
│   └── Contact.jsx  # Contact information
├── App.jsx          # Main application entry with Routing
├── App.css          # Global styles and responsive definitions
└── main.jsx         # React entry point
```

## Attribution

- 3D Model: Dog model provided in `public/models/dog.drc.glb`.
- Design Inspiration: Based on premium agency portfolio sites.

---

Built with ❤️ using React and Three.js.


## Suggested GitHub Topics

~~~text
react vite frontend web-app
~~~

## License

This project is available under the MIT License. See [LICENSE](LICENSE).
