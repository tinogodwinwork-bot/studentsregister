const express = require("express")
const router = express.Router()

const Student = require("../models/Students");

router.get("/",async(req,res)=>{

const students = await Student.find()

res.json(students)

})

router.post("/add",async(req,res)=>{

const student = new Student(req.body)

await student.save()

res.json(student)

})

module.exports = router