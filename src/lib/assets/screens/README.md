App screenshots for the "See the app" section.

Name: NN-slug.light.jpg and NN-slug.dark.jpg (png or webp also work), for example 01-home.light.jpg and 01-home.dark.jpg. Slots show in file-name order.
A slot shows only when both the light and the dark file exist, so the row has the same shape in both themes. A file with no .light or .dark suffix is used for both.
Visitors get the dark or light image from their prefers-color-scheme setting, in plain HTML (picture element), no JavaScript.
Captions come from `shots.captions` in `src/lib/content.ts`, matched by position (edit EN and AR).
To swap an image, overwrite the file with the same name. If the extension changes, delete the old one.
The frame is 576:1220 (a 576x1280 phone shot with the 60px status bar cropped off). Crop new shots the same way.
