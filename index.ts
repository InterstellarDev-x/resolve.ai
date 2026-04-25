import express, { type Request, type Response } from "express"
const app = express()
app.use(express.json())

let tavily_client = 


app.post("/ask-ai" , async(req : Request , res : Response) => {
    let query = req.body.query;

    // check for credits of user using some middleware layer

    // check for web resources 

    // build the prompt 

    // get the response from ai 

    // stream back the response to client


})


app.listen(3000 , () => {
    console.log("app is listening on port 30000")
})
