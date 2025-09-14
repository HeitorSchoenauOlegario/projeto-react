import { Table, Column, DataType, Model } from "sequelize-typescript";


@Table({tableName: 'grupos'})
export class Grupo extends Model {
    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    nome!: string
}