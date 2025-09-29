# 📦 Content Authoring

The **Content Authoring** module supports the creation and structuring of technical content across after-sales domains such as **Parts**, **Service**, and **Training**. It processes inputs in varied formats and converts them into structured, user-friendly outputs for publication.

<br />

## 📁 Project Structure

### `cnp2398-frontend/`

```
├── public/                    # Static assets
├── src/
│   ├── assets/                # Images and media
│   ├── components/            # Reusable React components
│   ├── hooks/                 # Custom hooks
│   ├── lib/                   # Shared libraries
│   ├── pages/                 # Page components
│   ├── redux/                 # Redux store and slices
│   ├── routes/                # App route definitions
│   ├── theme/                 # Theming setup
│   ├── types/                 # TypeScript types
│   ├── utils/                 # Utility functions
│   ├── App.tsx                # Root component
│   └── main.tsx               # Entry point
├── .env.example               # Env variable template
├── .env                       # Default environment config
├── .env.prod                  # Production environment config
├── vite.config.ts             # Vite configuration
```

<br />

## 🛠️ Tech Stack

| Category               | Tools / Libraries                                                                                                |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------- |
| **Framework**          | React (with Hooks)                                                                                               |
| **Styling**            | Tailwind CSS, `tailwindcss-animate`, `tw-animate-css`, `tailwind-merge`                                          |
| **State Management**   | Redux Toolkit, React Redux                                                                                       |
| **API Handling**       | RTK Query, Fetch                                                                                                 |
| **Routing**            | React Router (v7)                                                                                                |
| **Forms & Validation** | react-hook-form, @hookform/resolvers, zod                                                                        |
| **Table/Data Grid**    | @tanstack/react-table                                                                                            |
| **UI Components**      | @radix-ui/react-\*, lucide-react, react-icons                                                                    |
| **Utilities**          | clsx, class-variance-authority, date-fns                                                                         |
| **Misc. Tools**        | react-hot-toast, react-spinners, react-easy-panzoom, react-simple-captcha, react-player, jwt-decode, xlsx, slate |
| **Build Tools**        | Vite, TypeScript, ESLint, PostCSS, Autoprefixer                                                                  |

<br />

## 📦 Installation

### 1. Clone the Repository

```bash
git clone http://ec2-52-7-13-83.compute-1.amazonaws.com/deepkumarsaha/cnp2398-frontend.git
```

> 🔧 Always take the `develpment` branch for latest code.

### 2. Navigate to the Project

```bash
cd cnp2398-frontend
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Setup Environment Variables

```bash
cp .env.example .env
cp .env.example .env.prod
```

> 🔧 Update the `.env` and `.env.prod` files with your environment-specific values.

### 5. Run the Development Server

```bash
npm run dev
```

### 6. Run the Production Server

```bash
npm run prod
```

<br />

## 🚀 Build for Production

```bash
npm run build
```

The optimized production build will be available in the `dist/` folder.
