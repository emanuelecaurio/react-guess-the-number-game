 <details> 
 <summary>🧾 Changelog</summary>

## 🚀 [1.0.0] - 2025-10-27
### 🆕 Added
- Implemented "Guess the Number" game in React.
- Added interactive animations and 3D motion background (`Motion3DWrapper`).
- Implemented hint system after 3 failed attempts.
- Introduced best score feature (tracks lowest number of guesses).
- Added input validation and keyboard “Enter” support.
- Complete test suite for major features.

### 🧪 Tests
- Added integration tests for Guess button and hint behavior.
- Implemented TDD-driven feature for delayed hint after 3 attempts.
- Validated best score updates correctly after each round.

### Notes
- Initial stable release.
- Ready for manual QA and open-source publication on GitHub.

</details>

---

# Guess the Number Game
### [🖥️ Live Demo](https://react-guess-the-number-game.surge.sh)


# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)

## 🤝 Contributing

We welcome contributions! If you'd like to help improve the **Guess the Number Game**, follow these steps:

1. **Fork the repository**  
   Click the "Fork" button at the top-right of this repository to create your own copy.


2. **Clone your fork**
```bash
git clone https://github.com/<your-username>/react-guess-the-number-game.git
cd react-guess-the-number-game
```
3. **Install dependencies**
```bash
npm install
```
4. **Create a new branch**
```bash
git checkout -b feature/your-feature-name
```
5. **Make your changes**
- Follow the existing code style 
- Update or add tests if relevant
6. **Test your changes**
```bash
npm test
```
7. **Commit your changes**
```bash
   git add .
   git commit -m "Add your message here"
```
8. **Push your branch**
```bash
   git push origin feature/your-feature-name
```
9. **Create a Pull Request**
- Go to your fork on GitHub 
- Click "Compare & Pull Request"
- Describe your changes and submit