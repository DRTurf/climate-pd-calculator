# How to Run the Climate PD Calculator on Any Computer

If you have received this `climate-pd-calculator` folder and want to run it on your own computer, follow these step-by-step instructions. **You do not need to be a programmer**, but you will need to type a few simple commands.

---

### Step 1: Install Node.js (Required once)
The calculator needs a program called Node.js to run in the background.

1. Open your web browser and go to **[https://nodejs.org/](https://nodejs.org/)**
2. You will see a large button that says **"LTS (Recommended for Most Users)"**. Click it to download the installer.
3. Once the download finishes, open the file (it will end in `.msi` on Windows or `.pkg` on Mac).
4. Follow the installation wizard. Keep clicking **"Next"** and accept all the default settings until it finishes.
5. To check if it installed correctly, restart your computer (or just close all open windows).

---

### Step 2: Open the Project Folder
1. Find the `climate-pd-calculator` folder that was shared with you.
2. If it is in a `.zip` file, **extract** or **unzip** it first (Right-click the zip file -> Extract All -> Extract).
3. Open the extracted `climate-pd-calculator` folder so you can see files like `package.json`, `README.md`, and folders like `client` and `server`.

---

### Step 3: Open the Terminal (Command Prompt)
You need to open a terminal exactly in this folder.

**If you are on Windows:**
1. Click in the address bar at the very top of the folder window (where it says something like `C:\Users\Name\Desktop\climate-pd-calculator`).
2. Delete everything in the address bar, type exactly `cmd`, and press **Enter**.
3. A black command prompt window will pop up.

**If you are on Mac:**
1. Open the **Terminal** app (Press `Command + Space`, type "Terminal", and hit Enter).
2. Type `cd ` (make sure there is a space after `cd`).
3. Drag the `climate-pd-calculator` folder from your desktop into the Terminal window and press **Enter**.

---

### Step 4: Install Dependencies (Required once per computer)
The app relies on some pre-packaged code libraries. You need to download them.

1. In the terminal window you just opened, type exactly:
   ```bash
   npm run install:all
   ```
2. Press **Enter**.
3. You will see text scrolling by as it downloads the necessary files. **Wait a few minutes** for this to completely finish. You will know it's done when the text stops moving and it lets you type again. 
   *(Note: You can safely ignore any warnings about "vulnerabilities" or "funding" that might appear).*

---

### Step 5: Start the Calculator
Now you are ready to turn it on!

1. In the same terminal window, type exactly:
   ```bash
   npm run dev
   ```
2. Press **Enter**.
3. You will see some text appear saying things like `Climate PD Calculator API running on port 5000` and `VITE ready`.
4. **Leave this black terminal window open!** If you close it, the calculator will stop working.

---

### Step 6: Use the Calculator
1. Open your web browser (Chrome, Edge, Safari, etc.).
2. In the address bar at the top, type exactly:
   ```
   http://localhost:3000
   ```
3. Press **Enter**. 
4. The Climate PD Calculator should now be visible on your screen!

---

### How to Turn it Off
When you are completely finished using the calculator:
1. Go back to the black terminal window.
2. Press `Ctrl + C` on your keyboard.
3. If it asks "Terminate batch job (Y/N)?", type `Y` and press Enter.
4. You can now close the window.

*Next time you want to use it, you only need to repeat **Step 3**, **Step 5**, and **Step 6**.*
