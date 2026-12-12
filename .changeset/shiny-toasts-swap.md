---
'react-fcm-playground': minor
---

Replace Chakra UI with the shared `@tyalau/ui` components

- Use `@tyalau/ui` for the page layout, form fields, buttons, color mode button, dialog, message type cards, info tip, links and toasts
- Show toasts at the bottom right, following the app's light or dark mode
- Add a copy button for the registration token
- Give the key and value inputs and the remove buttons accessible names
- Use a violet primary color instead of the library default blue, by overriding the `--primary` and `--ring` tokens

Delivered in #108, #109, #110, #112, #113 and #114.
