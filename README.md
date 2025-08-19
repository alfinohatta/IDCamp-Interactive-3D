# IDCamp Interactive 3D

This is a Next.js-based web application for IDCamp, featuring interactive 3D elements to create an engaging user experience. The project is built with a modern tech stack and is designed to be easily extendable.

## Project Structure

The project follows a standard Next.js App Router structure:

- **`/src/app`**: Contains the core application, including pages and layouts.
  - **`layout.tsx`**: The root layout for the application.
  - **`page.tsx`**: The main page of the application.
  - **`globals.css`**: Global styles for the application, including Tailwind CSS and theme variables.
- **`/src/components`**: Contains all React components used in the application.
  - **`3d-character.tsx`**: A component for rendering 3D graphics using `three.js`.
  - **`layout`**: Components related to the overall page structure, like the header and footer.
  - **`sections`**: Components for each of the different content sections on the main page (e.g., About, Services, Contact).
  - **`ui`**: Reusable UI components from `shadcn/ui`, such as buttons, cards, and dialogs.
- **`/src/hooks`**: Custom React hooks for shared logic.
- **`/src/lib`**: Utility functions and libraries.
- **`/public`**: Static assets like images and fonts.
- **`next.config.ts`**: Configuration file for Next.js.
- **`tailwind.config.ts`**: Configuration file for Tailwind CSS.

## Frameworks and Tools

This project is built with the following technologies:

- **[Next.js](https://nextjs.org/)**: A React framework for building server-side rendered and static web applications.
- **[React](https://reactjs.org/)**: A JavaScript library for building user interfaces.
- **[TypeScript](https://www.typescriptlang.org/)**: A typed superset of JavaScript that enhances code quality.
- **[Tailwind CSS](https://tailwindcss.com/)**: A utility-first CSS framework for rapid UI development.
- **[shadcn/ui](https://ui.shadcn.com/)**: A collection of reusable UI components.
- **[three.js](https://threejs.org/)**: A 3D graphics library for creating and displaying animated 3D computer graphics in a web browser.
- **[Framer Motion](https://www.framer.com/motion/)**: A library for creating animations in React.

## Local Development

To run this project locally, follow these steps:

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/your-repo/idcamp-interactive-3d.git
    cd idcamp-interactive-3d
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Run the development server**:
    ```bash
    npm run dev
    ```

The application will be available at `http://localhost:3000`. You can now start making changes to the code, and the browser will automatically update to reflect them.
