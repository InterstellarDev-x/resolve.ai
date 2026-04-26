import { tavily, type TavilySearchResponse } from "@tavily/core"
import express, { type Request, type Response } from "express"
import { buildUserPrompt, PROMPT_BUILDER, SYSTEM_PROMPT } from "./prompt";
import OpenAI from "openai";
const PORT = process.env.PORT ?? 3000




const app = express()
app.use(express.json())

let tavily_client = tavily({apiKey : process.env.TAVILY_API_KEY});
let openai_client = new OpenAI({apiKey : process.env.OPENAI_KEY})


app.post("/ask-ai" , async(req : Request , res : Response) => {
    let query = req.body.query;


 


    // check for credits of user using some middleware layer

    // check for web resources 

    let webSearchResponse  : TavilySearchResponse = await tavily_client.search(query, {
        searchDepth: "advanced"
    })

    
    // build the prompt 

    const generated_prompt = buildUserPrompt({query : query ,  webSources :  webSearchResponse.results})

    // get the response from ai
    const model_response = await  openai_client.responses.create({
        model : "gpt-5-nano",

        input : [
            {
                role : "system",
                content : SYSTEM_PROMPT
            },
            {
                role : "user",
                content : generated_prompt
            },
            
        ]
        
    }) 


    // stream back the response to client
     return res.json({"output" : model_response.output_text});


})


app.listen(PORT , () => {
    console.log(`app is listening on ${PORT} `)
})
