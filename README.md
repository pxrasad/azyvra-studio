# AZYVRA Studio website

A simple website made of HTML, CSS and JavaScript. No installs or build tools needed.

## Open it
1. Extract the ZIP (right-click, **Extract All**).
2. In VS Code choose **File > Open Folder** and select the `azyvra-studio` folder.
3. Preview it in PowerShell:

```powershell
cd $HOME\Downloads\azyvra-studio
start index.html
```
Edit, save, then refresh the browser. (Press F12 then Ctrl+Shift+M to test mobile.)

## What each file does
- `index.html`: all the text and sections
- `style.css`: colours, fonts and layout (colours are at the top)
- `script.js`: mobile menu, copy-email button and footer year
- `assets/icons`: favicon. `assets/images`: put your own images here

## Common edits
- **Change text:** find it in `index.html` with Ctrl+F.
- **Change email:** Ctrl+Shift+H, then replace `azyvrastudio@gmail.com` in `index.html` and `script.js`.
- **Add a real project:** copy one `<article class="project">...</article>` block in the Our Work section, paste it below the last one, then change the title and text. Remove the `Demo Concept` tag only for real work you may show. To use a screenshot, save it in `assets/images` and replace the `<div class="mock ...">...</div>` with:
```html
<div class="mock"><img src="assets/images/my-project.jpg" alt="Describe the project" style="display:block;width:100%"></div>
```

## Publish free on GitHub Pages
Create a public repository, upload everything in this folder (keep the `assets` folder), then open **Settings > Pages**, choose **Deploy from a branch**, `main`, `/ (root)`, and **Save**.
