import express from 'express'
import { CreateTable, UpdateTable, DeleteTable,GetTable } from '../controller.js'
const Route = express.Router()

Route.post('/add',CreateTable)
    .put("/update/:id",UpdateTable)
    .delete("/delete/:id",DeleteTable)
    .get("/get",GetTable)

export default Route