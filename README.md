# Portfolio site

A static site (plain HTML, CSS, JS, no build step) built for GitHub Pages.

## Edit your content
Almost everything is in **`js/content.js`**: your name, intro, links, skills, about text,
and the list of projects (summary, tags, carousel images). Each long write-up is a normal HTML
file in `projects/`; edit the text between the `<article class="prose">` tags.

Yellow **TODO** boxes mark spots that need your details. Search for `todo` to find them all.
When you're done, set `showTodos: false` in `js/content.js` to hide any that remain.

## Swap the placeholder images
1. Put your screenshots in `assets/img/<project-id>/` (PNG or JPG, roughly 16:10 looks best).
2. Update the `src`, `alt`, and `caption` lines in that project's `images` list in `js/content.js`.

## Add a project
1. Add an entry to `PROJECTS` in `js/content.js` (copy an existing one).
2. Copy `projects/_template.html` to `projects/<id>.html` and set `data-project="<id>"`.
3. Add images under `assets/img/<id>/`.

## Change the look
Colors, fonts, and widths are variables at the top of `css/style.css`. Dark mode follows the
visitor's system setting.

## Preview locally
```
python3 -m http.server 8000
```
then open http://localhost:8000

## Publish on GitHub Pages
1. Create a repo (name it `<your-username>.github.io` for a root URL, or any name for a project URL).
2. Upload everything in this folder to the repo's `main` branch.
3. Repo **Settings → Pages → Build and deployment → Deploy from a branch → `main` / root**.
4. Your site appears at the URL shown there after a minute or two.

## Privacy checklist
- Only your school email is listed. Add or remove contact links in `js/content.js`.
- Use a résumé PDF **without** your home address and phone number if you link one.
- Check the HEVT write-up with your team lead if any detail should stay internal.
