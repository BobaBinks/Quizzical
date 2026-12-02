import React from 'react'

const IntroPage = (props) => {
  return (
    <section className='intro'>
      <h1>Quizzical</h1>
      <p>Quick quizzes for curious minds.</p>
      <button onClick={props.startQuiz}>Start quiz</button>
    </section>
  )
}

export default IntroPage
