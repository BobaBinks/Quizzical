import React from 'react'

const Question = (props) => {
  const answers = props.answers.map((answer) => <button>{answer}</button>)
  return (
    <article className='question'>
      <h2>{props.question}</h2>
      {answers}
    </article>
  )
}

export default Question
