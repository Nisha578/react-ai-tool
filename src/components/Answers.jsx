import { useEffect, useState } from "react";
import { checkHeading, replaceHeadingStars } from "../helper";
import { dark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import ReactMarkdown from 'react-markdown'
import SyntaxHighlighter from 'react-syntax-highlighter';

const Answer = ({ans, totalResult, index, type}) => {
    console.log(index);

    const [heading,setHeading] = useState(false)
    const [answer, setAnswer] = useState(ans);

    useEffect(() => {
         if(checkHeading(ans)){
            setHeading(true)
            setAnswer(replaceHeadingStars(ans));
         }
    },[])
    
    const renderer = {
        code({node, inline, className,children,...props}) {
            const match = /language-(\w+)/.exec(className || '');
            return !inline && match ? (
                <SyntaxHighlighter>
                    {...props}
                    children={String(children).replace(/%n$/,'')}
                    language={match[1]}
                    style={dark}
                    preTag="div"
                </SyntaxHighlighter>
            ):(
                <code {...props} className={className}>
                    {children}
                </code>
            )
        }
    }

    return (
        <>
        
            {      
                index===0 && totalResult>1?<span className="pt-2 text-xl inline-block text-white">{answer}</span>:
                heading?<span className="pt-2 text-lg inline-block text-white">{answer}</span>
                :<span className={type=='q'?'pl-1 text-white inline-block':'pl-5 text-white inline-block'}>
                   <ReactMarkdown components={renderer}>{answer}</ReactMarkdown></span>
            }
        </>
    )
}

export default Answer;