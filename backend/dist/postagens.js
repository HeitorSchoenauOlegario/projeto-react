var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Table, Column, DataType, Model, ForeignKey, BelongsTo, AllowNull, } from 'sequelize-typescript';
import { Grupo } from './grupo.js';
let Postagens = class Postagens extends Model {
    conteudo;
    postagensid;
    grupo;
};
__decorate([
    Column({
        type: DataType.STRING,
        allowNull: false
    }),
    __metadata("design:type", String)
], Postagens.prototype, "conteudo", void 0);
__decorate([
    ForeignKey(() => Grupo),
    Column({
        type: DataType.INTEGER,
        allowNull: false,
        field: 'postagensid'
    }),
    __metadata("design:type", Number)
], Postagens.prototype, "postagensid", void 0);
__decorate([
    BelongsTo(() => Grupo),
    __metadata("design:type", Grupo)
], Postagens.prototype, "grupo", void 0);
Postagens = __decorate([
    Table({ tableName: 'postagens' })
], Postagens);
export { Postagens };
