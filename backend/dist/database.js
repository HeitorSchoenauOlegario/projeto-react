import { DataType, Sequelize } from 'sequelize-typescript';
import path from 'path';
import { Grupo } from './grupo.js';
import { Postagens } from './postagens.js';
const sequelize = new Sequelize({
    dialect: 'mysql', // ou postgres, sqlite, etc.
    database: 'projetochat',
    username: 'root',
    password: 'Heitor@2012',
    host: 'localhost',
    port: 3306,
    models: [Grupo, Postagens]
});
export default sequelize;
