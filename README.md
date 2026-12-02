# veilryn.app

The website for [Veilryn](https://github.com/veilryn/veilryn), served by GitHub Pages at https://veilryn.app.

Plain HTML and CSS: no build step, no JavaScript, no third-party requests. Edit the files and push to `main`.

- `index.html`, `download.html`: the pages
- `assets/style.css`: the stylesheet
- `assets/veilryn-*.png`, `favicon.ico`: the Veilryn logo, from `branding/icons/` in the main repository
- `assets/fonts/ChakraPetch-SemiBold.ttf`: Chakra Petch, SIL Open Font License 1.1 (`assets/fonts/OFL.txt`)
- `CNAME`: the custom domain

This must stay a project repository, not `veilryn.github.io`. A custom domain on the organisation's root site would
also move `veilryn.github.io/veilryn/update/`, which the Windows updater reads.

Site content is under the Mozilla Public License 2.0, like Veilryn.
