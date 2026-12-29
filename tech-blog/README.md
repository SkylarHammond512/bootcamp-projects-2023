# Tech Blog

A blog site where people sign up, write posts and comment on each other's. Everyone can read the home page, and you log in to open a post, comment, or edit and delete your own posts.

Built with Node, Express, Sequelize, MySQL and Handlebars. Passwords are hashed with bcrypt.

## Run it on your computer

You need Node.js and MySQL.

1. In this folder, run `npm install`.
2. Create the database by running `db/schema.sql` in MySQL. It deletes any existing database named `blog_db` first.
3. Make a file named `.env` with your own MySQL login:

   ```
   DB_NAME=blog_db
   DB_USER=your_mysql_user
   DB_PASSWORD=your_mysql_password
   ```

4. Run `node seeds/seeds.js` to add sample users, posts and comments.
5. Run `npm start`, then open `http://localhost:3001`.

I wrote it in 2023 for the UT Austin full-stack bootcamp. In December 2026 I went back and fixed the file paths, the delete button and who can edit a post, with AI help.

## License

[MIT](LICENSE)
