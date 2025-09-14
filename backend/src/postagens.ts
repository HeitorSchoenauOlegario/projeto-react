import {
  Table,
  Column,
  DataType,
  Model,
  ForeignKey,
  BelongsTo,
  AllowNull,
} from 'sequelize-typescript';
import { Grupo } from './grupo.js';



@Table({tableName: 'postagens'})
export class Postagens extends Model {
    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    conteudo!: string
    @ForeignKey(() => Grupo)
    @Column({
        type: DataType.INTEGER,
        allowNull: false,
        field: 'postagensid'
    })
    postagensid!: number

    @BelongsTo(() => Grupo)
    grupo!: Grupo
}