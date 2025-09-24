# ContentHub Pro

## Overview

ContentHub Pro is a full-stack web application designed to deliver premium digital resources, guides, and content to users. The platform features a modern React frontend with a Node.js/Express backend, focusing on user engagement through content delivery and contact management. The application is built with a strong emphasis on SEO optimization, performance, and user experience, incorporating Google AdSense integration for monetization.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript, using Vite as the build tool
- **Routing**: Wouter for client-side routing with pages for Home, About, Contact, Privacy Policy, Terms & Conditions, and Refund Policy
- **UI Library**: Radix UI components with shadcn/ui design system
- **Styling**: Tailwind CSS with custom CSS variables for theming and responsive design
- **State Management**: TanStack Query for server state management and data fetching
- **Form Handling**: React Hook Form with Zod validation schemas
- **Component Structure**: Modular component architecture with reusable UI components, custom hooks, and page-specific components

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ESM modules
- **API Design**: RESTful API endpoints for contact form submission and data retrieval
- **Data Storage**: In-memory storage implementation with interface-based design for easy database integration
- **Error Handling**: Centralized error handling with proper HTTP status codes and validation
- **Development Setup**: Hot reloading with Vite integration for development environment

### Database Design
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Schema**: Defined schemas for users and contacts with proper type safety
- **Validation**: Zod schemas for runtime validation matching database schema
- **Migrations**: Drizzle Kit for database migrations and schema management
- **Connection**: Configured for Neon Database with connection pooling

### UI/UX Design Decisions
- **Design System**: Consistent design tokens with CSS custom properties
- **Responsive Design**: Mobile-first approach with Tailwind CSS breakpoints
- **Accessibility**: Radix UI primitives ensure ARIA compliance and keyboard navigation
- **Performance**: Component lazy loading, optimized images, and efficient re-renders
- **SEO Optimization**: Meta tags, structured data, Open Graph, and Twitter cards
- **User Engagement**: Countdown timer functionality and interactive elements

### Security and Performance
- **Form Validation**: Client and server-side validation with Zod schemas
- **Error Boundaries**: Comprehensive error handling and user feedback
- **Performance Optimization**: Vite build optimization, code splitting, and asset optimization
- **SEO Features**: Robots.txt, sitemap preparation, and semantic HTML structure

## External Dependencies

### Core Technologies
- **Database**: PostgreSQL via Neon Database serverless platform
- **Hosting**: Replit hosting platform with development tooling integration
- **Build Tools**: Vite for frontend bundling, esbuild for backend compilation

### Third-Party Services
- **Google AdSense**: Integrated for content monetization with policy compliance
- **Google Fonts**: Inter font family for typography consistency
- **External Content**: Google Presentations integration for premium content delivery

### Development Tools
- **Replit Plugins**: Cartographer for development mapping, dev banner, and runtime error modal
- **Monitoring**: Development logging and error tracking
- **Code Quality**: TypeScript strict mode, ESLint configuration, and proper type definitions

### API Integrations
- **Form Processing**: Contact form submission with email validation
- **Content Management**: Link sharing functionality with copy-to-clipboard features
- **Analytics Preparation**: Schema.org structured data for search engine optimization