const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');


const Producto = sequelize.define('Producto', {
   idProducto: {
       type: DataTypes.INTEGER,
       primaryKey: true,
       autoIncrement: true
   },
   nombre: {
       type: DataTypes.STRING(50),
       allowNull: false
   },
   precio: {
       type: DataTypes.DECIMAL(8, 4),
       allowNull: false
   },
   imagen: {
       type: DataTypes.STRING(200),
       allowNull: false
   }
}, {
   tableName: 'productos',
   timestamps: false
});


module.exports = Producto;






