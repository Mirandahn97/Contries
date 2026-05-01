# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.




I dette projekt fik vi følgenede kravsspefikationer:
* Jeres app skal kunne hente og vise alle lande
* Den skal indeholde en modal der viser detaljer om landet når man klikker på den
* Under detaljer skal; sprog og valuta fremgå
* Appen skal vise et flag ud fra hvert land
* Der skal fremgå en footer med dit navn og link til API.
* Den skal fungere på både desktop og mobile. Det er op til jer at finde på et design for appen.

Man kan klikke på det land man ønsker at få information om, og der vil dukke en modal op hvor i der står hvilken valuta, og hvilket sprog det valgte land bruger. 
Den er stylet i scss, ikke noget fancy, men en lille style skal der da til. 
Nede i footerer såtr der at hvem der har lavet siden og der er et link til det API der er brugt til denne opgave.