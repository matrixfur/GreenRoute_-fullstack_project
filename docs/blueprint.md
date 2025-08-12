# **App Name**: GreenRoute Optimizer

## Core Features:

- User Authentication: User authentication via email and password using Firebase Authentication.
- KPI Dashboard: Dashboard displaying key performance indicators (KPIs) such as total profit, efficiency score, on-time delivery rate, and late delivery count, along with visual charts for performance tracking.
- Route Simulation: Simulation engine to calculate optimal routes and resource allocation based on driver availability, order parameters, and company rules; returns JSON with KPIs and per-order details, saves to Firestore.
- AI-Powered Optimization Suggestions: AI tool that analyzes the simulation data to suggest improvements for the next simulation run (e.g., optimal number of drivers, adjustments to delivery schedules).
- Data Management UI: Management interfaces for drivers, routes and orders, with table UI for CRUD operations.
- Data Visualization: Display real-time simulation results through charts using Chart.js within React components, visualizing key metrics and insights.
- Mobile Responsive Layout: The whole user interface adapts to the screen size (mobile, tablet, desktop)

## Style Guidelines:

- Primary color: Forest Green (#228B22) to convey the eco-friendly focus.
- Background color: Light Green (#F0FFF0), a desaturated version of forest green.
- Accent color: Lime Green (#32CD32), an analogous color, creating contrast with a brighter tone.
- Font pairing: 'Poppins' (sans-serif) for headlines and short chunks of text, with 'Alegreya' (serif) for longer body text to create a balance of modern and readable aesthetics.
- Use Material Design icons to provide a consistent, clean and modern visual experience.
- Implement a clean and modern card layout using Material UI to present information in an organized and visually appealing way.
- Incorporate subtle animations for KPI updates on the dashboard, enhancing user engagement without being distracting.