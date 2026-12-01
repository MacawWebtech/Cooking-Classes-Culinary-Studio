# Where to add your images

All paths are relative to the site root (the folder that holds index.html).

## 1. Banner background images  → assets/images/banners/
Edit **assets/js/data.js**, the `banners` block at the top.

- `default`  – used on every banner that has no page entry. Save your file as `assets/images/banners/default.jpg` and it appears on all banners.
- `pages`    – per-page images. Un-comment a line and point it at your file, e.g. `about: 'assets/images/banners/about.jpg'`.

Page keys: home2, about, classes, class-detail, workshops, pricing, contact, blog, availability, booking, confirmation, chef-details, 404, coming-soon.
Recommended size 1920 × 700 px (JPG/WebP, under 400 KB). A plum overlay is added automatically so the text stays readable.
If a file is missing, the banner simply keeps its plain background.

## 2. Class, chef, recipe, blog and gallery photos
Each item in **assets/js/data.js** has an `image:` field (classes, chefs, recipes, blog posts, gallery).
Replace the Unsplash id with your file path, for example:

    image: 'assets/images/chefs/amara-iyer.jpg'

| Folder                 | Used for                              |
|------------------------|---------------------------------------|
| assets/images/classes/ | class cards and class detail pages    |
| assets/images/chefs/   | chef cards, chef detail, home spotlight |
| assets/images/recipes/ | recipe cards and the recipe notebook  |
| assets/images/dishes/  | cuisine/craving tiles                 |
| assets/images/blog/    | kitchen journal                       |
| assets/images/gallery/ | studio gallery                        |
| assets/images/workshops/ | weekend workshop photos             |
| assets/images/ingredients/ | ingredient photography            |

## 3. Photos written directly in assets/js/main.js
Home 1, Home 2, About, Workshops, Login and Register use `img('photo-…')` calls. Replace the id inside the quotes with your path, e.g.

    img('assets/images/workshops/saturday-feature.jpg', 900)

Both Unsplash ids and local paths work, so you can swap images one at a time.
