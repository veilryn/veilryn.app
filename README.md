# veilryn.app

The website for [Veilryn](https://github.com/veilryn/veilryn), served by GitHub Pages at https://veilryn.app.

Plain HTML and CSS: no build step, no JavaScript, no third-party requests. Edit the files and push to `main`.

- `index.html`: home page
- `installation/`: operating-system picker, and one page each for `windows/`, `linux/`, `arch/` and `macos/`
  with direct download buttons
- `assets/style.css`: the stylesheet
- `assets/veilryn-*.png`, `favicon.ico`: the Veilryn logo, from `branding/icons/` in the main repository
- `assets/fonts/ChakraPetch-SemiBold.ttf`: Chakra Petch, SIL Open Font License 1.1 (`assets/fonts/OFL.txt`)
- `CNAME`: the custom domain

## New release

The download buttons link straight to the files of one release, so after publishing a release replace the old
version everywhere (here `161.0-4` with `161.0-5`), then commit and push:

```powershell
Get-ChildItem -Recurse -Filter *.html | ForEach-Object { (Get-Content $_.FullName -Raw).Replace('161.0-4', '161.0-5') | Set-Content $_.FullName -NoNewline -Encoding utf8 }
```

This only works while the release file names keep the pattern `Veilryn-<version>-setup.exe` and so on.

## Don't move this to veilryn.github.io

This must stay a project repository. A custom domain on the organisation's root site (`veilryn.github.io`) would
also move `veilryn.github.io/veilryn/update/`, which the Windows updater reads.

Site content is under the Mozilla Public License 2.0, like Veilryn.
