# Vendored three r187 post addons (MIT)

Source: `three@0.187.0` npm package, `examples/jsm/`:
- `postprocessing/EffectComposer.js`
- `postprocessing/Pass.js`
- `postprocessing/ShaderPass.js`
- `postprocessing/MaskPass.js`
- `shaders/CopyShader.js`

LV-03 uses the custom `BloomPass` in `src-v2/three/post.js` (fixed-radius,
thresholded on HDR luminance); `UnrealBloomPass` was evaluated but its mip
chain washed the night at the practicals' HDR values and is not vendored.

The only change from upstream is rewriting the bare `from 'three'` specifiers
to `from '../../three.module.js'` so the files run from the vendored module
without an import map. License: `THREE-LICENSE.txt` in the parent folder.
