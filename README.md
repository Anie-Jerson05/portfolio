# Anie Jerson — React Portfolio

## Start the project
1. Install Node.js.
2. Open this folder in VS Code.
3. Run `npm install`.
4. Run `npm run dev`.

## Make the contact form send email
The form uses EmailJS. Create an EmailJS account, connect your email service, and create a template with these variables: `{{from_name}}`, `{{reply_to}}`, `{{subject}}`, `{{message}}`. Set the recipient to your email inbox. Copy `.env.example` to `.env`, then fill in your EmailJS Service ID, Template ID and Public Key. Restart Vite after changing `.env`.

The frontend uses only the EmailJS public key. Do not place email passwords or private tokens in the React app.

## Build and deploy
Run `npm run build`. Deploy the `dist` folder to Vercel or Netlify. Add the three `VITE_EMAILJS_*` variables in the hosting provider's environment settings and redeploy.


## Personalize contact links
Before publishing, replace the example email address, phone number and LinkedIn profile URL in `src/App.jsx` with your real contact details. The EmailJS template recipient must be set to the inbox where you want to receive messages.
