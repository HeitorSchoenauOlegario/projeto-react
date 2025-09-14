//importações variaveis e configurações 
import express from 'express'
import sequelize from './database.js'
import {Grupo} from './grupo.js'
import type { Request, Response } from 'express';
import { Postagens } from './postagens.js';
const app = express();

app.use(express.json());

//classes

class Grupocontroler {
    static async Enviarnome(req: Request, res: Response) {
        try {
            const nome  = req.body.nome
            if (!nome) {
                return res.status(400).json({ error: "o nome é obrigatorio"})
            }
            const grupo = await Grupo.create({
                nome: nome
            })
            return res.status(201).json(grupo)
        } catch(error) {
            console.log(error)
        }
    }
    static async Listargrupos(req: Request, res: Response) {
        const grupos = await Grupo.findAll()
        res.json(grupos)
        console.log(grupos)
    }
    static async Enviarpostagem(req: Request, res: Response) {
        const post = req.body.conteudo
        const postagensid = req.body.postagensid

        if(!post || !postagensid) {
            return res.status(400).json({error: 'conteudo id são obrigatorios'})
        }

        const novapostagem = await Postagens.create({ conteudo: post, postagensid:  postagensid})
        res.status(201).json(novapostagem)
    } 
    static async Listarposts(req: Request, res: Response) {
        const {postagensid} = req.params
        const posts = await Postagens.findAll({where:  {postagensid: Number(postagensid)} })
        res.json(posts)
    }
}
 
//rotas 

app.post('/enviarnome', Grupocontroler.Enviarnome)
app.get('/grupos', Grupocontroler.Listargrupos)
app.post('/enviarpostagem', Grupocontroler.Enviarpostagem)
app.get('/listarposts/:postagensid', Grupocontroler.Listarposts)
// inicialização do projeto
Postagens.sync().then(() => {
    console.log('postagens syncadas capitão')
})
Grupo.sync().then(() => {
    console.log('postagens syncadas capitão')
})
sequelize.sync().then(() => {
    console.log('sequelize syncado capitão')
})
app.listen(8081, function () {
    console.log('servidor rodando capitão')
})

