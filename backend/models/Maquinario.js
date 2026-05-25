const { DataTypes} = require('sequelize')
const db = require('../db/conn')
const Maquinario = db.define('maquinario',{
    codMaquinario:{
        type : DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nome:{
        type: DataTypes.STRING,
        allowNull: false,
    },
    marca:{
        type: DataTypes.STRING,
        allowNull: false,
    },
    porte:{
        type: DataTypes.STRING,
        allowNull: false,
    },
    ano:{
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    precoCusto:{
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    precoFinal:{
        type: DataTypes.INTEGER,
        allowNull: false,
    },
},{
    timestamps: false
})
module.exports = Maquinario