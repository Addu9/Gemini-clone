import { createContext, useState } from "react";
import { main } from "../config/gemini";

export const context = createContext();

const ContextProvider = (props) => {
    const [input,setInput] = useState("");
    const [recentPrompt, setRecentPrompt] = useState("");
    const [prevPrompt, setPrevPrompt] = useState([]);
    const [showResult, setShowResult] = useState(false);
    const [loading, setLoading] = useState(false);
    const [resultData, setResultData] = useState("");

    const delayPara = (index,nextWord) => {
        setTimeout(()=>{
            setResultData(prev=>prev+nextWord)
        },75*index)

    }

    const newChat = () => {

        setLoading(false);
        setShowResult(false);
    }

    const onSend = async(prompt) =>{
        setResultData("");
        setLoading(true);
        setShowResult(true);
        let response;
        if(prompt !== undefined){
            response = await main(prompt);
            setRecentPrompt(prompt);

        }
        else{
            setPrevPrompt(prev=>[...prev,input]);
            setRecentPrompt(input);
            response = await main(input);
        }
        console.log(response);
        let responseArray = response.split("**");
        let newRes = "";
        for(let i=0 ; i < responseArray.length; i++)
        {
            if(i === 0 || i%2 !== 1){
                newRes += responseArray[i];
            }
            else{
                newRes += "<b>"+responseArray[i]+"</b>";
            }
        }
        let newRes2 = newRes.split("*").join("</br>")
        let newResponseArray = newRes2.split(" ");
        for(let i = 0; i<newResponseArray.length; i++)
        {
            const nextWord = newResponseArray[i];
            delayPara(i,nextWord+" ");
        }
        setLoading(false);
        setInput("");

    }
   
    
    const contextValue = {
        prevPrompt,
        setPrevPrompt,
        onSend,
        setRecentPrompt,
        recentPrompt,
        showResult,
        loading,
        resultData,
        input,
        setInput,
        newChat


    }

    return (
      <context.Provider value={contextValue}>
        {props.children}
      </context.Provider>
    )
}
export default ContextProvider;