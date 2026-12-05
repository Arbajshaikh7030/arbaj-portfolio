# Arbaj Shaikh – Data Analyst Portfolio

A static portfolio website (HTML, CSS, JavaScript). No build step needed.

## Files
```
index.html          main page (must stay in the root folder)
css/style.css       styles
js/script.js        menu, scroll effects, resume button logic
assets/             put your resume PDF here
```

## Add your resume
1. Name your PDF exactly `Arbaj_Shaikh_Resume.pdf`.
2. Put it in the `assets/` folder.
3. Upload/commit it with the rest of the site.

The **Download Resume** button stays disabled until that file exists on the published site, then enables itself automatically. (It checks only when served over http/https, so it will stay disabled if you open index.html straight from your computer.)

## Publish with GitHub Pages
1. Create a new repository on GitHub (for example `portfolio`, or `Arbajshaikh7030.github.io` for a root URL).
2. Upload all files from this folder so that `index.html` is at the top level of the repository.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**, choose branch **main** and folder **/ (root)**, then click **Save**.
5. Wait a minute or two. Your site will be live at `https://Arbajshaikh7030.github.io/<repository-name>/` (or `https://Arbajshaikh7030.github.io/` if you used the `.github.io` repository name).

## Update the OLA project link
The OLA Ride Booking Analysis button currently links to the GitHub profile. When you have a repository for it, replace the URL in `index.html` (search for `OLA Ride Booking Analysis`).
