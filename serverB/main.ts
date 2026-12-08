import e, { type Application, type Request, type Response } from "express"

const app:Application = e()

const port = process.env.PORT ? process.env.PORT : 9000

app.get('/',(req:Request, res:Response)=>{
    res.json({message : "server B is running on WEB"})
})

app.listen(port, ()=>{
    console.log("server B is running on terminal");
    
})