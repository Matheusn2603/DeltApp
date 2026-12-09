import { Pool } from "pg";
import env from 'dotenv';

env.config();

export const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: Number(process.env.DB_PORT),
});

pool.connect().then(() => {
    console.log("Sucesso ao acessar banco!");
});
