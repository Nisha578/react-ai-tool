import Answer from "./Answers";

const QuestionAns = ({item,index}) => {
    return (
        <>
            <div
                  key={index + Math.random()}
                  className={item.type == "q" ? "flex justify-end" : "flex"}
                >
                  {item.type === "q" ? (
                    <li className="text-right p-1 border-8 dark:bg-zinc-700 dark:border-zinc-700 bg-red-100 border-red-100 rounded-tl-3xl rounded-br-3xl rounded-bl-3xl w-fit">
                      <Answer
                        ans={item.text}
                        index={index}
                        totalResult={1}
                        type={item.type}
                      />
                    </li>
                  ) : (
                    <div
                      className="text-left p-1 flex flex-wrap gap-2"
                      key={index}
                    >
                      {item.text.map((ansItem, ansIndex) => (
                        <Answer
                          key={`${index}-${ansIndex}`}
                          ans={ansItem}
                          index={ansIndex}
                          totalResult={item.text.length}
                          type={item.type}
                        />
                      ))}
                    </div>
                  )}
                </div>
        </>
    )
}

export default QuestionAns