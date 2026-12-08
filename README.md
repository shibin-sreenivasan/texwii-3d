# TEXWII — Interactive 3D Sneaker Experience

Premium sneaker storefront using React, Vite, Tailwind CSS, GSAP, React Three Fiber, Drei and Three.js.

## Run locally

```bash
npm install
npm run dev
```

## 3D experience

- A new TEXWII LAB section is included between the product rotation and campaign story.
- The sneaker is procedurally built from Three.js geometry, so the scene does not depend on a third-party GLB model URL.
- Drag to orbit the sneaker; the model has a subtle automatic rotation, Float movement, red accent lighting, silver highlights and contact shadows.
- The auto-rotation control can pause/resume the motion.
- The section is responsive, with a smaller canvas on mobile. If WebGL is unavailable, the existing store and non-3D content remain available; users may need to disable hardware acceleration or use a supported browser for 3D.
- Existing loading video, full-screen login, product catalogue, filters, cart, wishlist and other store interactions are retained.

## Palette

- Obsidian Black `#080808`
- Signal Red `#F3293B`
- Electric Silver `#C5C7CC`

Note: the 3D sneaker is a stylized procedural concept model, not a manufacturer-accurate model of a specific retail shoe. Replace its geometry with a licensed `.glb`/`.gltf` asset if exact product accuracy is required.
