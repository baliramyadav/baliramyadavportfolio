
# Baliram Kumar Yadav - QA Automation Engineer Portfolio

A premium, responsive personal portfolio website built using:

- HTML5
- CSS3
- Vanilla JavaScript
- Font Awesome
- Google Fonts
- Intersection Observer API

No React, Vue, Bootstrap or paid libraries required.

---

## 1. Project Structure

```text
baliram-portfolio/
│
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── assets/
│   ├── images/
│   │   └── profile.jpg
│   └── documents/
│       └── resume.pdf
└── README.md
```

## 2. Run the Website Locally

### Option 1: VS Code Live Server

1. Open the project folder in VS Code.
2. Install the Live Server extension.
3. Right-click index.html.
4. Select Open with Live Server.
5. Your portfolio will open in the browser.

### Option 2: Direct Browser

Open index.html directly in Chrome, Edge or Firefox.

For the best experience, use a local development server.

---

## 3. Customize Your Personal Information

Open index.html.

Search and replace:

- Baliram Kumar Yadav
- ballubalrambca@gmail.com
- +91 99xxxxxx00
- Gurugram, India
- LinkedIn profile URL
- GitHub profile URL

Update your professional description and experience where necessary.

Keep the dates and employment details consistent with your actual resume.

## 4. Add Your Profile Photo

Place your professional photograph inside:

```text
assets/images/profile.jpg
```

Recommended specifications:

- Format: JPG or WebP
- Recommended dimensions: 800 x 1000 pixels
- Aspect ratio: 4:5
- Professional background
- Good lighting
- Optimized file size

The website includes an initials fallback if the photo is unavailable.

## 5. Add Your Resume

Export your updated resume as PDF.

Save it here:

```text
assets/documents/resume.pdf
```

The Download Resume button already points to this location.

## 6. Update LinkedIn and GitHub

In index.html, search for:

```html
https://www.linkedin.com/
```

Replace it with your actual LinkedIn profile.

Search for:

```html
https://github.com/
```

Replace it with your GitHub profile.

Also update the project-specific GitHub links to their respective repositories.

## 7. Customize Colors

Open:

```text
css/style.css
```

Find the CSS variables near the beginning.

```css
:root {
  --bg: #0a0e1a;
  --surface: #121829;
  --primary: #22d3ee;
  --secondary: #a78bfa;
  --text: #e2e8f0;
  --muted: #94a3b8;
  --border: #263249;
}
```

Change these values to customize your theme.

The light theme is configured separately using:

```css
html[data-theme="light"]
```

## 8. Customize Typing Animation

Open:

```text
js/main.js
```

Find the roles array:

```javascript
const roles = [
  "QA Automation Engineer",
  "Playwright Specialist",
  "Automation Enthusiast",
  "Software Tester",
  "Quality Advocate"
];
```

Add or remove titles according to your preferences.

## 9. Contact Form Configuration

The current form uses mailto.

It opens the visitor's default email application with the prepared message.

The recipient address is configured in:

```javascript
const recipientEmail = "ballubalrambca@gmail.com";
```

### Optional: Formspree Integration

For direct form submission without requiring the visitor's email application:

1. Visit https://formspree.io/
2. Create an account.
3. Create a new form.
4. Copy your Formspree endpoint.
5. Configure your form's action and JavaScript submission handler.
6. Test submissions before publishing.

Do not configure both mailto and automatic submission for the same submit event.

## 10. Deploy on GitHub Pages

### Step 1: Create a Repository

1. Visit https://github.com/
2. Create a new repository.
3. Name it:

```text
baliram-portfolio
```

### Step 2: Upload Files

Upload:

- index.html
- css/style.css
- js/main.js
- assets/
- README.md

Maintain the original folder structure.

### Step 3: Enable GitHub Pages

1. Open repository Settings.
2. Select Pages.
3. Under Build and deployment, choose Deploy from a branch.
4. Select main.
5. Select the root folder.
6. Click Save.

### Step 4: Access Your Website

Your website will be available at:

```text
https://YOUR-USERNAME.github.io/baliram-portfolio/
```

GitHub Pages documentation:

https://docs.github.com/en/pages

---

## 11. Deploy on Netlify

1. Visit https://www.netlify.com/
2. Create an account.
3. Select Add new site.
4. Choose Import an existing project or deploy manually.
5. Upload your project folder.
6. Wait for deployment.
7. Access your generated website URL.

Netlify documentation:

https://docs.netlify.com/

---

## 12. SEO Customization

Update these fields in index.html:

- Page title
- Meta description
- Meta keywords
- Open Graph title
- Open Graph description
- Open Graph image

When you have your own domain, add a canonical URL and an XML sitemap.

---

## 13. Pre-Launch Checklist

- [ ] Replace profile image.
- [ ] Upload updated resume.pdf.
- [ ] Verify email address.
- [ ] Verify phone number.
- [ ] Add actual LinkedIn URL.
- [ ] Add actual GitHub URL.
- [ ] Connect project repositories.
- [ ] Verify employment dates.
- [ ] Verify all certification details.
- [ ] Test dark mode.
- [ ] Test light mode.
- [ ] Test mobile navigation.
- [ ] Test contact form.
- [ ] Check responsiveness at 320px.
- [ ] Test all navigation links.
- [ ] Check browser console for errors.
- [ ] Test website on mobile and desktop.

---

## 14. Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Semantic website structure |
| CSS3 | Responsive styling and animations |
| JavaScript | Interactivity |
| Font Awesome | Icons |
| Google Fonts | Typography |
| Intersection Observer | Scroll animations |
| Local Storage | Theme preference |

---

## Author

**Baliram Kumar Yadav**

QA Automation Engineer  
Playwright | TypeScript | JavaScript | API Testing

Email: ballubalrambca@gmail.com

Location: Gurugram, India

Tagline:

"I break software so users never have to."
