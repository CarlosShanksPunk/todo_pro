import pkg from "pg";
const { Pool } = pkg;

const pool = new Pool({
  user: "todo_user",       // usuário que você criou
  host: "localhost",
  database: "todo_pro",    // banco que criamos
  password: "carlosforte123",  // senha do usuário
  port: 5432
});

export default pool;
