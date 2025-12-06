# TheDekte Y2K Portfolio Playground

Welcome to your Neo-Brutalist Y2K portfolio! 

## 📝 How to Edit Content

All the text, links, and images in this website are managed in a single file:

**`config.tsx`**

You do not need to touch the complex React code to update your information.

### 1. Update Profile Info
In `config.tsx`, look for the `profile` object:
```typescript
profile: {
    name: "Your Name",
    role: "Your Job Title",
    avatar: "URL to your image", // You can use a local path or a web link
    // ...
}
```

### 2. Update Social Links
Look for the `socials` array. You can add more links by importing icons from `lucide-react` at the top of the file.

### 3. Update Projects
Look for the `projects` array. Copy and paste an existing project block to add a new one:

```typescript
{ 
  id: 5, 
  title: 'NEW PROJECT', 
  category: 'Design', 
  image: 'https://...', 
  description: 'Description here',
  link: 'https://your-project-url.com' 
},
```

### 4. Update Images
Replace the URL strings (e.g., `'https://picsum.photos/...'`) with your own image URLs.

---

## 💻 Local Development (VS Code)

To run and edit this project on your own computer using Visual Studio Code, follow these steps:

### Prerequisites
1.  **Node.js**: Download and install from [nodejs.org](https://nodejs.org/) (LTS version recommended).
2.  **VS Code**: Download from [code.visualstudio.com](https://code.visualstudio.com/).

### Installation

1.  **Open the Project**:
    Open VS Code, then go to **File > Open Folder** and select the folder containing these files.

2.  **Open Terminal**:
    In VS Code, press `Ctrl + ~` (tilde) or go to **Terminal > New Terminal**.

3.  **Install Dependencies**:
    In the terminal, type the following command and press Enter:
    ```bash
    npm install
    ```
    *This will download React, Framer Motion, and other tools listed in package.json.*

### Running the App

1.  **Start Server**:
    In the terminal, type:
    ```bash
    npm run dev
    ```

2.  **View Site**:
    Hold `Ctrl` and click the link shown in the terminal (usually `http://localhost:5173`).

### Recommended VS Code Extensions
*   **ES7+ React/Redux/React-Native snippets**: For faster coding.
*   **Tailwind CSS IntelliSense**: For autocompletion of styling classes.
*   **Prettier**: To format your code automatically.

## 🎨 Styling
The visual style is handled by Tailwind CSS classes inside the components. If you want to change colors (like the main blue `#60a5fa` or pink `#ff0055`), you will need to edit `components/ProfileCard.tsx` or `App.tsx`.