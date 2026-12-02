# veilryn.app

The website for [Veilryn](https://github.com/veilryn/veilryn), served at https://veilryn.app by a Cloudflare Worker that only
serves these static files (`wrangler.jsonc`). Each push to `main` redeploys it.

Plain HTML and CSS: no build step and no third-party requests. Edit the files and push to `main`. The only script,
`assets/floor.js`, draws the moving grid at the bottom of each page; without JavaScript the site works the same, minus
the grid.

- `index.html`: home page
- `installation/`: operating-system picker, and one page each for `windows/`, `linux/`, `arch/` and `macos/`
  with direct download buttons
- `assets/style.css`: the stylesheet
- `assets/floor.js`: the moving grid floor (canvas)
- `assets/veilryn-*.png`, `favicon.ico`: the Veilryn logo, from `branding/icons/` in the main repository
- `assets/fonts/ChakraPetch-SemiBold.ttf`: Chakra Petch, SIL Open Font License 1.1 (`assets/fonts/OFL.txt`)
- `assets/os/`: operating-system logos, copied from [librewolf.net](https://librewolf.net/installation/). They
  remain the trademarks of their owners (Microsoft, the Arch Linux project, Apple); Tux is by Larry Ewing, made with
  The GIMP
- `wrangler.jsonc`, `.assetsignore`: the Cloudflare config, and the files it must not publish
- `_headers`: security headers Cloudflare sends with every file. The content security policy allows only the
  site's own files and no inline code or styles, so keep scripts and styles in `assets/`
- `404.html`: shown for any missing address; its links start at the site root

## New release

The download buttons link straight to the files of one release, so after publishing a release replace the old
version everywhere (here `161.0-4` with `161.0-5`), then commit and push:

```powershell
Get-ChildItem -Recurse -Filter *.html | ForEach-Object { (Get-Content $_.FullName -Raw).Replace('161.0-4', '161.0-5') | Set-Content $_.FullName -NoNewline -Encoding utf8 }
```

This only works while the release file names keep the pattern `Veilryn-<version>-setup.exe` and so on.

## Updates are not served from here

The Windows updater reads `https://veilryn.github.io/veilryn/update/`, from the main repository's `gh-pages` branch.
This site has nothing to do with it. Never set a custom domain on a `veilryn.github.io` repository: GitHub would
redirect that update path too.

Site content is under the Mozilla Public License 2.0, like Veilryn.
