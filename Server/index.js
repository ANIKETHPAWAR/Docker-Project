import express from "express"
import cors from "cors"
let app =express()
app.use(express.json())
app.use(cors())

app.get('/api/message',(req,res)=>{
    res.json({message:"hello world"})
})
const PORT = 3000
app.listen(PORT,()=>{
    console.log('listening on port 3000')
})