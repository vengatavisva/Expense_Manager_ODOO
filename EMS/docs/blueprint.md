# **App Name**: ExpensaFlow

## Core Features:

- User Authentication: Secure user authentication using Firebase Auth with signup, login, and forgot password functionality.
- Expense Submission: Employees can submit expenses with details like amount, category, description, date, tags, and receipt upload.
- Currency Conversion: Automatically convert expense amounts to the company's default currency using the exchangerate-api.
- Receipt OCR: Automatically extract data from receipts using OCR via Tesseract.js and Google Vision API; make it a tool for admins.
- Approval Workflow: Managers and admins can approve or reject expenses with comments based on pre-configured sequential or conditional rules.
- Role-Based Dashboards: Admin, Manager, and Employee dashboards with analytics and key information relevant to their roles.
- Notifications: In-app and email notifications for new submissions, approvals, rejections, and pending reminders using Firebase.

## Style Guidelines:

- Primary color: Soft blue (#A0D2EB) to create a calm, trustworthy environment. This references the need for clear and transparent financial processes.
- Background color: Light gray (#F5F5F5), nearly white, provides a clean and spacious backdrop.
- Accent color: Muted purple (#C3B1E1), analogous to blue, to highlight interactive elements.
- Headline font: 'Poppins', a geometric sans-serif font. It will lend a precise and fashionable look, so it is good for an interface with less text.
- Body font: 'Inter' (sans-serif). This font offers a neutral, modern look suitable for long-form body text.
- Use consistent and professional icons for navigation and actions. Icons should align with the pastel color scheme.
- Employ a vertical sidebar navigation with role-based icons for easy access to different sections. Use glassmorphic cards with rounded corners to create a modern, visually appealing interface.
- Implement smooth Framer Motion animations for page transitions, submission progress bars, and approval flow step indicators.