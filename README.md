# Pocket calculator

A static calculator with basic arithmetic, decimal entry, and keyboard input.
There is no backend or required environment variable. The `public/` directory
is the complete site. For Revolte deployment, `npm run build` copies it to `dist/`.

Use Python 3 to serve it locally:

```sh
python3 -m http.server 3000 --bind 127.0.0.1 --directory public
```

Open `http://localhost:3000`. Use the number and operator keys, `Enter` or `=`
to calculate, `Backspace` to delete, and `Escape` to clear. Operators are applied
left to right, as on a basic pocket calculator.

Development checks (Node.js 22.13+ on the 22.x line):

```sh
npm ci
npm test
npm run lint
npm run format:check
```
