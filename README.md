# INDIA INSIGHTS - Civic Engagement Platform

This is a Next.js application built with Firebase Studio. It's a platform for civic engagement, allowing users to report issues, participate in polls, and track community progress.

## ✨ Features

*   **AI-Assisted Issue Reporting:** Use your camera to report issues and have AI suggest details.
*   **Community Hub:** Join or create local groups to tackle neighborhood problems.
*   **Leaderboards & Leagues:** Earn points and certificates for your contributions.
*   **Interactive Dashboards:** Visualize civic data with interactive charts.
*   **Yukti & Medha AI Assistants:** Get insights and support from specialized chatbots.
*   **Case Studies:** Explore in-depth analyses of key civic issues.

## 🚀 Getting Started

This project is built with Next.js, TypeScript, Tailwind CSS, ShadCN UI, Firebase, and Genkit.

### Prerequisites

*   Node.js (v18 or later recommended)
*   `npm` or your favorite package manager.

### Installation

1.  Clone the repository:
    ```bash
    git clone <your-repo-url>
    cd <your-repo-name>
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Set up your environment variables. Create a `.env.local` file in the root of the project and add your Google Maps API key:
    ```
    NEXT_PUBLIC_GOOGLE_MAPS_API_KEY="your_google_maps_api_key_here"
    ```
    *Note: The Firebase configuration is pre-filled in `src/firebase/config.ts`.*

### Running the Development Server

To run the application in development mode, execute the following command:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

The Genkit AI flows can be run alongside the Next.js server with:
```bash
npm run genkit:dev
```

## 📂 Project Structure

*   `/src/app`: Main application routes (Next.js App Router).
*   `/src/components`: Reusable React components, including UI components from ShadCN.
*   `/src/lib`: Helper functions, static data, and type definitions.
*   `/src/firebase`: Firebase configuration and custom hooks.
*   `/src/ai`: Genkit AI flows and prompt definitions.
*   `/public`: Static assets like images and fonts.
