# DTATools Web

The page at `/software/dtatools/app/`: the DTATools desktop workspace (module tabs, ribbon, model tree, 3D view,
properties, output with the assistant) as a static page.

- `index.html`, `app.css`, `app.js` - the application; no build step.
- `lib/` - three.js 0.160.0 and its OrbitControls (MIT, `lib/three-LICENSE.txt`).
- `data/` - the examples: `index.json` and one JSON per example (the request, the recorded assistant reply, the
  workspace, the monitors, the surface of the result with its fields). They are computed by the DTATools solver,
  not in the browser. Regenerate them from the DTATools repository:

      python3 -I tools/service/make_web_examples.py <build>/apps <this folder>/data --samples 25

- The gear (top right) connects the page to a running DTATools service (`tools/service/dta_service.py` with
  `DTA_SERVICE_ORIGINS=https://jiyess.github.io`); requests typed into the assistant are then built and solved
  there. The server must be reachable over https. Without a server the page shows the examples only.
- When the connected server solves models sent to it (`"direct": true` in its `/api/health`; `DTA_SERVICE_DIRECT=1` on
  a server that runs the examples only), the values of the properties panel can be changed - feature parameters,
  material, boundary values and their boundary groups, degree and subdivisions - and Run solves the changed model
  there, without the assistant. Reset goes back to the opened model.
- `?example=<id>&run=1` opens an example directly.
