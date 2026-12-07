# Andrew Medford — Display Room Portfolio

A complete static website: open `index.html` to view it locally. No installation or build step is needed. Keep all files together with `assets/` intact.

## Publish with GitHub Pages

1. Extract this ZIP on your computer.
2. Create a GitHub repository for the portfolio.
3. In that repository choose **Add file → Upload files**. Drag the extracted contents into the upload area, including the entire `assets` folder and its contents. Do not upload the ZIP or the enclosing folder. `index.html` must be at the repository root.
4. Commit the uploaded files.
5. Open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then choose **main** and **/(root)** and save.
6. GitHub will provide the website address when deployment finishes.

GitHub's interface may change; these are general upload instructions. The web video copies are reduced in size to stay under 25 MB per file. Keep your original full-quality exports separately. The ZIP includes your supplied résumé unchanged, including the contact information printed inside it.

## Files

- `index.html`: gallery-wall homepage with two project frames and a personal display.
- `bible-edit.html`: video, project description, and creative-decision reflection.
- `film-recreation-edit.html`: video, editing role, interactive workspace/timeline evidence, and reflection.
- `about.html`: introduction, values, purpose, email, LinkedIn, and résumé.
- `styles.css`: layout, colors, responsive behavior, and focus styles.
- `script.js`: active navigation and editing screenshot switch.
- `assets/`: videos, extracted stills, portrait, screenshots, résumé, and favicon.

## Edit later

Use GitHub's file editor to change text in the relevant HTML file, then commit. Colors are defined at the beginning of `styles.css`. The poster images are actual frames extracted from the supplied videos. To update a video, replace its matching MP4 and JPG in `assets/`, keeping the same filenames. New filenames also require updating the matching HTML paths.

Student copy is preserved as provided, including informal phrasing and spelling; the work-values statement is the reworded version authorized in the conversation. Role labels and interface headings organize that supplied material. No filming credit is claimed for Film Recreation Edit.

## Before a public release

- Confirm workshop collaborators' names and add appropriate filming/source credits to the project page.
- Confirm that the stock footage, recorded audio, music, and recreated scenes may be shown publicly; free footage can still have license conditions.
- Add accurate WebVTT captions to each video. Insert `<track kind="captions" src="assets/video-name.en.vtt" srclang="en" label="English" default>` within its `<video>` element. Add a transcript or descriptive text for information conveyed only by visuals. Captions/transcripts have not been invented or automatically supplied.
- Review all text, résumé details, and public contact information before publishing.

## Accessibility and behavior

Native video controls; no autoplay or audio on load; keyboard-accessible links and screenshot buttons; visible focus; skip link; responsive layouts; reduced-motion support. All essential project and identity copy is readable without JavaScript. Both process screenshots are also available as files in `assets/`.

## Validation for this version

Checked all internal file links and image paths, document structure, image alternative text, video metadata, and screenshot-switch behavior. Browser rendering was unavailable in the build environment; visually review desktop/mobile layouts and playback after opening the site. Captions and full collaborator/source credits remain to be added.
