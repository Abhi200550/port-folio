# OS.PORTFOLIO

Welcome to the **OS.PORTFOLIO** project! 

This is a dynamic, retro-futuristic portfolio application built with **React**, **Vite**, and **Firebase**. The project aims to provide a fast, aesthetically appealing alternative to standard web portfolios by using a terminal/cyberpunk-themed interface. It leverages React's component-based architecture for smooth transitions and Firebase Firestore to securely capture incoming contact requests.

### Key Features
- 🚀 **Modern Tech Stack**: Uses React 19 combined with Vite for incredibly fast builds and hot-module replacement.
- 💻 **Terminal Aesthetic**: Custom brutalist UI components and a monospace-heavy typography setup.
- 🔥 **Firebase Integration**: Built-in cloud database connection mapped in `Contact.jsx` for capturing messages in real time.
- 🎨 **Responsive & Accessible**: Clean navigation structure and scalable CSS for all device sizes.
- 📊 **Architecture Diagrams**: Detailed visual workflows are available. We have included an `architecture.drawio` file mapping the relationship between the React frontend and the Firebase backend for you to inspect!

## Setup Instructions

1. Clone this repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## Usage Examples

Navigate to `http://localhost:5173/` in your browser. You can view the projects, read the about section, and use the contact form to reach out.

## Project Architecture & Workflow

Here is a simple Mermaid flowchart showing how the project components interact:

```mermaid
flowchart TD
    A[User visits OS.PORTFOLIO] --> B{Selects Page?}
    B -->|About| C[Loads About.jsx]
    B -->|Projects| D[Loads Projects.jsx]
    B -->|Contact| E[Loads Contact.jsx]
    E --> F[Submits Form]
    F --> G[(Firebase Backend)]
```

## Community and Contribution

Please see our [CONTRIBUTING.md](./CONTRIBUTING.md) for details on our code of conduct, and the process for submitting pull requests to us.

## License

This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.
