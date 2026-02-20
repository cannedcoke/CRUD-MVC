const mysql = require("mysql2/promise");

// create connection pool
const pool = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "",
    multipleStatements: true
});


// INITIAL SETUP 
(async () => {
    const conn = await pool.getConnection();

    await conn.query("CREATE DATABASE IF NOT EXISTS registros");
    await conn.query("USE registros");

    await conn.query(`
        CREATE TABLE IF NOT EXISTS record (
            id INT AUTO_INCREMENT PRIMARY KEY,
            tema VARCHAR(100),
            enlace VARCHAR(100)
        )
    `);

    await conn.query(`
        CREATE TABLE IF NOT EXISTS votes (
            id INT AUTO_INCREMENT PRIMARY KEY,
            record_id INT NOT NULL,
            FOREIGN KEY (record_id) REFERENCES record(id)
        )
    `);

    conn.release();
})();
