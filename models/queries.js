const mysql = require("mysql2/promise");

// create connection pool
const pool = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "",
    database:"registros",
    multipleStatements: true
});

// funcion recibe parametrps e inserta en la base de datos
async function add_subject(tema, enlace){
    const conn = await pool.getConnection();

    const [result] = await conn.query(
        `INSERT INTO record (tema,enlace) VALUES (?,?)`,
        [tema, enlace]
    );

    conn.release();
    return result.affectedRows > 0;
}

// recibe parametros y actualiza
async function update_subject(record_id, tema, enlace){
    const conn = await pool.getConnection();

    const [result] = await conn.query(
        `UPDATE record SET tema=?, enlace=? WHERE id=?`,
        [tema, enlace, record_id]
    );

    conn.release();
    return result.affectedRows > 0;
}

// agrega un voto
async function add_vote(record_id){
    const conn = await pool.getConnection();

    const [result] = await conn.query(
        `INSERT INTO votes (record_id) VALUES (?)`,
        [record_id]
    );

    conn.release();
    return result.affectedRows > 0;
}
// selecciona los datos y los ordena
async function display_data(){
    const conn = await pool.getConnection();

    const [rows] = await conn.query(`
        SELECT r.id, r.tema, r.enlace, COUNT(v.id) AS votos
        FROM record r
        LEFT JOIN votes v ON v.record_id = r.id
        GROUP BY r.id, r.tema, r.enlace
        ORDER BY votos DESC
    `);

    conn.release();
    return rows;
}

// elimina voto
async function remove_vote(record_id){
    const conn = await pool.getConnection();

    const [result] = await conn.query(
        `DELETE FROM votes WHERE record_id=? LIMIT 1`,
        [record_id]
    );

    conn.release();
    return result.affectedRows > 0;
}

// permite que se pueda usar fuera del file
module.exports = {
    add_subject,
    display_data,
    update_subject,
    add_vote,
    remove_vote
};
