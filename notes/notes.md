git init
git add .
git commit -m "Initial Angular project"

Create repository:
git remote add origin <repository-url>
git branch -M main
git push -u origin main

Future workflow:
git add .
git commit -m "meaningful message"
git push

Clone from any machine:
git clone <repository-url>
npm install 
ng serve

Flow=>
main.ts when you run application in browser after ng serve then
1. Angular CLI reads [angular.json], finds app configuration , "browser": "src/main.ts" , That tells Angular: start the browser app from src/main.ts.
2. main.ts starts Angular , it bootstrap the application, It creates an angular application and use the app and appconfig for router hydration providers etc, 
3. it loads the angular application, root component app.ts
4. It uses index.html <app-root></app-root> replace with root component
5. It render app.html <router-outlet />
6. It checks for app.route.ts 
npm start
  ↓
Angular CLI reads angular.json
  ↓
Starts from src/main.ts
  ↓
bootstrapApplication(App, appConfig)
  ↓
Loads App component from app.ts
  ↓
Finds <app-root> in index.html
  ↓
Renders app.html
  ↓
<router-outlet> asks router what page to show
  ↓
Router checks app.routes.ts
  ↓
Matched page component appears inside router-outlet

Questions:
1. folder structure, purpose of each file
2. What is SSR
3. Hydration
4. Router outlet
5. 