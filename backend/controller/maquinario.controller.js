const Maquinario = require('../models/Maquinario')

const cadastrar = async (req, res) => {
    const valores = req.body
    console.log(valores)

    precoFinal = 0

    if(valores.porte === 'pequeno'){
        precoFinal = valores.precoCusto * 1.18
    }
    if(valores.porte === 'medio'){
        precoFinal = valores.precoCusto * 1.24
    }
    if(valores.porte === 'grande'){
        precoFinal = valores.precoCusto * 1.32
    }

    const valores2 = {
        nome: valores.nome,
        marca: valores.marca,
        porte: valores.porte,
        ano: valores.ano,
        precoCusto: valores.precoCusto,
        precoFinal: precoFinal,
    }
    try{
        await Maquinario.create(valores2)
        res.status(201).json({message: 'Dados de maquinario cadastrado!'})

    }catch(err){
        res.status(500).json({message:'Não foi possível cadastrar o maquinario'})
        console.error('Não foi possível cadastrar o maquinario')
    }
}
module.exports = {cadastrar}

