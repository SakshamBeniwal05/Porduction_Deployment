import e, { type Application, type Request, type Response } from "express"

const app:Application = e()

const port = process.env.PORT ?  process.env.PORT :  8000

app.get('/',(req:Request,res:Response,)=>{
    res.json({message: "server A is running on WEB"})
})

app.listen(port,()=>{
    console.log("server a is started terminal level");
    
})