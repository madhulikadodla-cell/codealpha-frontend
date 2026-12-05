# Stillframe — Image Gallery

A responsive photography gallery built with HTML, CSS, and vanilla JavaScript. Browse a curated set of photographs, filter by category, search by title or place, and open images in an accessible, keyboard-friendly lightbox.

## Features

- Responsive navigation, editorial hero, masonry-inspired gallery, and footer
- Five category filters: Nature, Architecture, Animals, Travel, and Technology
- Live search across image titles, categories, and locations
- Full-screen image viewer with previous/next controls and an image counter
- Keyboard support: `←` / `→` to navigate and `Esc` to close
- Lazy-loaded gallery images, loading indicators, hover effects, and reduced-motion support
- Mobile navigation and a back-to-top button

## Project structure

```text
ImageGallery/
├── index.html
├── style.css
├── script.js
├── README.md
└── images/
    └── README.md
```

The sample gallery photographs load from the Unsplash image CDN, so the browser needs an internet connection to display them. The `images/` folder is included for replacing those remote examples with your own local photographs.

## Create and open the project in VS Code

1. Create a folder named `ImageGallery` wherever you keep your projects.
2. In VS Code, choose **File → Open Folder...** and select `ImageGallery`.
3. Create `index.html`, `style.css`, and `script.js` in that folder, then paste in the matching source code. Create an `images` folder for local photographs if you want to use your own.
4. Save all files. The stylesheet and script are already connected from `index.html`.

If you are using the files from this repository, open the repository's project folder directly instead of creating a second copy.

## Run with Live Server

1. In VS Code, open **Extensions** (`Ctrl+Shift+X`) and install **Live Server** by Ritwick Dey.
2. Open `index.html`.
3. Right-click inside the editor and select **Open with Live Server** (or click **Go Live** in the status bar).
4. Your browser opens the site. Keep VS Code open while you work; saving a file refreshes the page.

You can also open `index.html` directly in a browser, but Live Server is more convenient during development.

## Use your own images

The image list is near the top of `script.js`. Every entry contains a title, category, location, descriptive alt text, and an Unsplash photo ID. To use a local photograph:

1. Copy your image into `images/` (for example, `images/forest.jpg`).
2. In `script.js`, replace that entry's `image` value with its file path, such as `images/forest.jpg`.
3. Update the `imageUrl` helper so it returns the local path instead of building an Unsplash URL:

   ```js
   const imageUrl = (image) => image;
   ```

Use photographs you own or have permission to publish, and write meaningful alt text for accessibility.

## Upload to GitHub

1. Create a new, empty repository on GitHub (for example, `image-gallery`).
2. In VS Code, open **Source Control**, select **Initialize Repository**, stage the project files, and commit them with a message such as `Build responsive image gallery`.
3. Add the GitHub repository as the remote and push the `main` branch. Alternatively, use **Publish to GitHub** in VS Code.
4. To publish a live demo, open the repository's **Settings → Pages**, choose the `main` branch and `/ (root)` folder, then save. GitHub Pages will provide a public URL after deployment.

Do not upload photographs or other assets unless you have the right to share them.

Before publishing, replace the sample phone number (`+91 XXXX-XXX-XXX`) in the footer with your own contact number, or remove it if you do not want to share a number.

## Suggested LinkedIn project description

> **Built Stillframe — a responsive image gallery** using HTML, CSS, and vanilla JavaScript. The photography-inspired experience includes category filters, live search, a keyboard-accessible lightbox, responsive navigation, and thoughtful loading and reduced-motion states. This project helped me practice semantic HTML, responsive layouts, DOM interactions, and accessibility.  
>  
> **Demo:** [add your live project URL] · **Source:** [add your GitHub repository URL]  
>  
> #FrontendDevelopment #HTML #CSS #JavaScript #WebDevelopment

## Short project demo video script (about 45 seconds)

1. **0–5 sec:** Show the page at desktop width. “Hi, this is Stillframe, a responsive photography gallery I built with HTML, CSS, and vanilla JavaScript.”
2. **5–13 sec:** Scroll through the hero and gallery. “The layout uses an editorial-style hero and a flexible image grid that adapts to smaller screens.”
3. **13–23 sec:** Select a category, then search for a place or image. “You can filter by five categories and search the titles, places, and categories instantly.”
4. **23–34 sec:** Open a photograph. Use next/previous, then the arrow keys and Escape. “The lightbox includes image details, a counter, navigation buttons, and keyboard controls.”
5. **34–41 sec:** Show the mobile layout and back-to-top button. “I also added mobile navigation, loading feedback, and a back-to-top control.”
6. **41–45 sec:** Show the repository or live URL. “Thanks for watching — the source code and live demo are linked below.”

## Image source

Sample photographs are served by [Unsplash](https://unsplash.com/) through its image CDN. They are remote demo assets, not included in this repository. Replace them with appropriately licensed assets before using the gallery as a commercial portfolio.
