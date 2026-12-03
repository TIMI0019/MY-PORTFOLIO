# Joshua Ajiboye — Developer Portfolio

Personal developer portfolio for **Ajiboye Joshua Oluwatimilehin (Joshua Ajiboye)**, a software and web developer and aspiring AI engineer based in Ado-Ekiti, Ekiti State, Nigeria.

Built strictly with **HTML5**, **CSS3**, and **Vanilla JavaScript** — no frameworks, no build tools, and no external JavaScript dependencies required.

---

## Project Structure

```text
my-portfolio/
├── index.html          # Semantic single-page portfolio markup
├── style.css           # Responsive dark-theme stylesheet (mobile-first)
├── script.js           # Navigation, active section highlight, scroll reveal, utilities
├── assets/
│   ├── profile.jpg     # Add your portrait photo here
│   └── resume.pdf      # Add your resume PDF here (optional)
└── README.md           # Setup, customization, and deployment guide
```

---

## 1. Adding Your Profile Photo

1. Save your portrait photo (wearing your black suit, white shirt, and black tie) inside the `assets/` folder.
2. Rename the file to **`profile.jpg`** so the path is:
   ```text
   assets/profile.jpg
   ```
3. Make sure the image uses the `.jpg` extension (lowercase). If your photo is a `.png` or `.webp`, either convert it to `.jpg` or update the `src="assets/profile.jpg"` attribute in `index.html`.
4. Reload the page. Your photograph will automatically replace the placeholder frame in the hero section with `object-fit: cover` and top-aligned framing.

---

## 2. Adding Your Resume (Optional)

The **Download Resume** button in the hero section stays hidden until a real PDF file is available at `assets/resume.pdf`.

1. Export your resume as a PDF file.
2. Place it inside the `assets/` folder and name it **`resume.pdf`**:
   ```text
   assets/resume.pdf
   ```
3. When hosted on a local server (such as VS Code Live Server) or deployed on Netlify, `script.js` checks for `assets/resume.pdf` and automatically displays the **Download Resume** button.

*(Note: Because browsers restrict `fetch` checks on `file://` URLs, test via Live Server or Netlify to preview the automatic resume button check.)*

---

## 3. Running the Website in VS Code

1. Open VS Code and select **File → Open Folder...**, then choose your `my-portfolio` folder.
2. Place your photo at `assets/profile.jpg` (and optionally `assets/resume.pdf`).
3. **Recommended:** Install the **Live Server** extension by Ritwick Dey in VS Code.
   - Right-click `index.html` in the Explorer sidebar.
   - Click **Open with Live Server**.
   - Your portfolio will open in your browser at `http://127.0.0.1:5500` and refresh whenever you save edits.
4. **Alternative:** Double-click `index.html` to open it directly in your browser.

---

## 4. Deploying to Netlify (Static Hosting)

Because this portfolio uses pure HTML, CSS, and JavaScript, **no build command or environment variables are required**.

### Option A: Drag-and-Drop (Fastest)
1. Log in to [Netlify](https://app.netlify.com/).
2. Go to **Sites** and click **Add new site → Deploy manually**.
3. Drag and drop your entire `my-portfolio` folder (containing `index.html`, `style.css`, `script.js`, and `assets/`) into the upload area.
4. Netlify will publish your site immediately and provide a live `.netlify.app` URL.

### Option B: GitHub Repository Integration
1. Push `index.html`, `style.css`, `script.js`, `assets/`, and `README.md` to a GitHub repository.
2. In Netlify, click **Add new site → Import an existing project** and select your repository.
3. Configure the build settings as follows:
   - **Build command:** *(leave blank)*
   - **Publish directory:** `.` (or leave as default root)
4. Click **Deploy site**. Every push to your main branch will automatically redeploy the portfolio.

---

## Adding Real Projects Later

When you finish your first projects, open `index.html`, find the `#projects` section, and replace the `.projects-empty-state` block with your real project cards (title, short description, technologies used, live URL, and GitHub link).
