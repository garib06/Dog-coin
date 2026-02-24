# 🐕 Dog Coin Wallet

A modern, crypto-style wallet application built to manage Dog Coins, complete with secure transactions, an administrative dashboard, and cross-coin transfers to Cat Coins.

## 🚀 Features

### App Features

- **User Authentication:** Secure login and registration powered by Firebase Authentication.
- **Wallet System:** Real-time reflection of Available Balance, Locked Balance (due to pending transfers), and transaction tracking.
- **Cross-Coin Transfers (Send to Cat):** Transfer your Dog Coins to Cat Coin users! The application uses an integrated local microservice bridge to convert Dog Coins to Cat Coins (Conversion rate: 1 Dog Coin = 5 Cat Coins).
- **Transaction History:** Comprehensive viewing of all sent and received transfers, with clear status indicators (Completed, Pending, Failed).
- **Admin Dashboard:** Specific users with admin privileges can:
  - Add or remove coins from user accounts.
  - Freeze or unfreeze user accounts for security.
  - Approve or reject pending transfers.
  - View all user balances and general transaction history limitlessly.

## 🛠️ Tech Stack

- **Framework:** Next.js 15 (App Router)
- **UI & Styling:** React 19, Tailwind CSS, Radix UI Components
- **Icons:** Lucide React
- **Backend & Database:** Firebase Auth & Firestore
- **State Management:** Zustand
- **Forms & Validation:** React Hook Form, Custom validation with Zod

## ⚙️ Getting Started

### Prerequisites

- Node.js (v18+)
- npm \`yarn\` or \`pnpm\`
- Firebase project configuration

### Installation

1. **Clone the repository:**

   \`\`\`bash
   git clone <repository-url>
   cd dog-coin-wallet
   \`\`\`

2. **Install dependencies:**

   \`\`\`bash
   npm install

   # or

   pnpm install
   \`\`\`

3. **Configure Environment Variables:**

   Rename \`.example.env\` to \`.env.local\` and populate it with your Firebase configuration. Ensure you add values like:

   \`\`\`env
   NEXT_PUBLIC_FIREBASE_API_KEY="..."
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="..."
   NEXT_PUBLIC_FIREBASE_PROJECT_ID="..."
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="..."
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="..."
   NEXT_PUBLIC_FIREBASE_APP_ID="..."
   \`\`\`

4. **Start the Development Server:**

   \`\`\`bash
   npm run dev

   # or

   pnpm dev
   \`\`\`

   The application will be accessible at \`http://localhost:3000\`.

### Dependent Services

The **Send to Cat Coin** feature relies on a \`CoinBridge\` microservice. Ensure that the bridge server is up and running on \`http://localhost:4000\` to successfully initiate cross-coin transfers.

## 📁 Repository Structure

- \`/app\`: Next.js App Router structure, including Dashboard layout, pages, and metadata.
- \`/components\`: Modular UI elements and layout composites.
  - \`/components/ui\`: Base Radix-UI/Tailwind components.
  - \`/components/dashboard\`: Dashobard specific widgets (Wallet Tab, Admin Tab, Transactions Tab, etc.).
- \`/lib\`: Core utilities, Firebase configuration, CoinBridge API handlers, Auth logic, and Zustand stores.
- \`/styles\`: Tailwind directives and global styles.

## 🔐 Authentication & Roles

By default, any user can create an account and access basic wallet features.  
However, the **Admin Dashboard** is conditionally rendered. To grant a user Admin access, update the \`isAdmin\` flag inside their respective User document within Firebase Firestore.

## 📄 License

This project is licensed under the MIT License.
