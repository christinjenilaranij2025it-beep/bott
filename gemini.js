const { GoogleGenAI }= require("@google/genai");

let callai=async (query)=>{
    try{
const ai = new GoogleGenAI({apiKey:process.env.APIKEY});

const stream = await ai.interactions.create({

  model: "gemini-3.5-flash-lite",
  input:query,
  stream: true//res is broken into chunks
});
let text=" "
    for await (const event of stream) {
    if (event.event_type === "step.delta") {
        if (event.delta.type === "text") {
            process.stdout.write(event.delta.text);
            text+=event.delta.text
        }
    }

    
}
return text
    }
catch(error){
    console.log(error.message)
}
}

module.exports=callai