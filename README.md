# Zoltan Lucas portfolio

A static portfolio site that GitHub Pages builds automatically. Live address: https://zoltan5000.github.io/ZL-portfolio/

## Update the work

Edit `_data/projects.yml` on GitHub and commit. The site rebuilds in a minute or two.

- **Add a video:** copy an existing item and set `youtube:` to the ID from its YouTube link.
- **Add a graphic:** upload it to `assets/work/`, then set `image:` to its path and `image_alt:` to a short description.
- **Change a credit:** set `credit:` to `individual`, `collaborative` or `newsroom`, and edit `contribution:`.
- **Filters:** `tags:` accepts `video`, `design`, `social`, `direction`, `journalism` and `growth`.

Growth figures are in `_data/results.yml`. The introduction and footer are in `index.html`.

Link to a filtered view by adding `?show=video` (or any other tag) to the address.

## Preview locally

    gem install jekyll -v 3.10.0
    gem install kramdown-parser-gfm webrick
    jekyll serve
