# Small Card App

A simple user management web application built with Node.js, Express, and MongoDB. This app allows you to create, read, update, and delete user cards with basic information like name, email, and image URL.

## Features

- **Create Users**: Add new users with name, email, and image URL.
- **Read Users**: View a list of all users.
- **Edit Users**: Update user information.
- **Delete Users**: Remove users from the database.
- **Responsive UI**: Styled with Tailwind CSS for a modern look.

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Frontend**: EJS templating engine, Tailwind CSS
- **Other**: dotenv for environment variables, nodemon for development

## Prerequisites

Before running this application, make sure you have the following installed:

- [Node.js](https://nodejs.org/) (version 14 or higher)
- [MongoDB](https://www.mongodb.com/) (running locally or a connection string)

## Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Ra533-c/small_card_app.git
   cd small_card_app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables** (optional, if using dotenv):
   Create a `.env` file in the root directory and add your MongoDB connection string if needed. By default, it connects to `mongodb://localhost:27017/cardapp`.

4. **Start MongoDB**:
   Ensure MongoDB is running on your local machine.

5. **Run the application**:
   ```bash
   npm start
   ```

   The app will start on `http://localhost:3000`.

## Usage

- Navigate to `http://localhost:3000` to create a new user.
- Go to `/read` to view all users.
- Click on edit/delete links to modify or remove users.

## Project Structure

```
small_card_app/
├── models/
│   └── user.js          # User model schema
├── public/
│   └── stylesheets/
│       └── style.css    # Additional styles
├── views/
│   ├── index.ejs        # Create user form
│   ├── read.ejs         # List all users
│   └── edit.ejs         # Edit user form
├── index.js             # Main server file
├── package.json         # Dependencies and scripts
└── README.md            # This file
```

## Contributing

Contributions are welcome! Please fork the repository and submit a pull request.

## License

This project is licensed under the ISC License.</content>
<parameter name="filePath">c:\Users\rajni\card app\README.md