# Fisheye · Remotion

[Motion Face reference](https://motionface.cc/?recording=7f6a33d3-83e5-4c41-89fe-0910881e46c6)

1080 × 1102 · 30 fps · 60 frames · H.264 · silent

Use Node.js 22 and npm. Run these commands from the repository root.

```sh
npm ci
npm run check
npm start
npm run render
```

The render is written to `out/Fisheye.mp4`. Stop Studio before rendering if running in the same terminal.

Scene.tsx draws a synthetic message screen and animates the camera and marker. The example sender is masked. Use Microsoft YaHei or install a CJK sans font for Chinese text. Lens.tsx uses inverse radial sampling, a moiré lattice and edge shading.

Original implementation for motion study. No reference footage or remote assets are needed. Remotion is subject to its own [license](https://www.remotion.dev/license).
