# Product Inventory Display - React.js

A modern React.js application that displays product inventory with real-time stock status indicators. This project demonstrates the use of React hooks (useState) and Bootstrap styling to create an elegant product showcase.

## 📸 Project Screenshot

![Product Inventory Display](Screenshot.png)

## 🚀 Features

- **Product Display Cards**: Clean and responsive product card layout
- **Dynamic Stock Status**: Color-coded badges indicating stock availability
  - 🟢 **Green (In Stock)**: Quantity > 5
  - 🟡 **Yellow (Low Stock)**: Quantity 1-5
  - 🔴 **Red (Out of Stock)**: Quantity = 0
- **Product Details**: Shows product image, name, and price
- **Responsive Design**: Built with Bootstrap 5 for mobile-friendly display
- **React State Management**: Uses React hooks for data management

## 🛠️ Technologies Used

- **React.js** (v19.2.4)
- **Bootstrap** (v5.3.8)
- **JavaScript (ES6+)**
- **CSS3**
- **HTML5**

## 📦 Project Structure

```
project10/
├── public/
│   ├── index.html
│   ├── manifest.json
│   └── robots.txt
├── src/
│   ├── Components/
│   │   ├── Navbar.js
│   │   ├── Product.js
│   │   └── Footer.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## 💻 Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Steps to Run

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd project10
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm start
   ```

4. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000) to view the application.

## 📋 Available Scripts

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

## 🎯 Product Data Structure

The application uses the following data structure for products:

```javascript
{
  sno: 1,
  image: "image-url",
  name: "Product Name",
  price: 120000,
  qnt: 5
}
```

## 👨‍💻 Author

**Tusharkanta Behera**

## 📄 License

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## 📚 Learn More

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
