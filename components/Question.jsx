import React from 'react'
const Question = (props) => {
  const answers = props.answers.map((answer, index) =>{
    let buttonClass = props.selected === index ? "selected" : null

    if(props.showResult){
      if(props.correctAnswer === answer)
        buttonClass = "correct"
      else if(props.selected === index)
        buttonClass = "wrong"
    }

    return <button
      key={crypto.randomUUID()}
      className={buttonClass}
      onClick={()=> props.handleSelectAnswer(props.id, index)}
      disabled={props.showResult}
    >
      {answer}
    </button>
  })
  return (
    <article className='question'>
      <h2>{props.question}</h2>

      <div className='answers'>
        {answers}
      </div>
    </article>
  )
}

export default Question
