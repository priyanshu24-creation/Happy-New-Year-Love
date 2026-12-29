# Sealed with Love

Use Node.js 22.12 or newer. Unzip and open a terminal in the project folder.

    npm start

Open http://127.0.0.1:3000 in a browser. The compiled site is included so this step works offline with Node. Stop with Ctrl+C.

## Making changes

Run npm ci once with internet access. Edit content.json for the recipient, letter and four coupon labels. Edit src/App.jsx for the card wording, screen order and controls. The collage photos and some titles are part of the artwork in public/. Replace the corresponding image at the same aspect ratio to change them.

    npm run build
    npm test
    npm start

Stop the server and rebuild after each change. npm run dev combines build and start. There is no automatic reload.

React renders the screens and Tailwind CSS provides layout utilities. Node's HTTP server runs the same request handler used by the hosted worker. GET /api/gift reads the built copy of content.json. The frontend includes a fallback copy. Navigation and coupon selections are temporary. There is no database or login. Keep personal messages private. The server binds to loopback by default. Set PORT to change the port.
