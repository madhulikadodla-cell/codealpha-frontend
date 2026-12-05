# Local gallery images

The demo currently loads sample photographs from the Unsplash CDN. Put photographs you own or are licensed to use in this folder if you want to serve them locally.

To switch a gallery item to a local file, update its `image` value in `../script.js` (for example, `images/forest.jpg`) and change the `imageUrl` helper there to `const imageUrl = (image) => image;`.
