import { useEffect, useState } from 'react'
import { decode } from 'html-entities'
import Question from './Question'

const MainPage = () => {
    const numOfQuestions = 5

    const [quiz, setQuiz] = useState(null)
    const [selectedAnswers, setSelectedAnswers] = useState(() => Array(numOfQuestions).fill(null))

    // keep track of selected answers in a state
    // array of index

    useEffect(() => {
        fetch("https://opentdb.com/api.php?amount=5&type=multiple")
        .then(response => response.json())
        .then(data => {
            setQuiz(data.results)
            console.log(data)
        })
    }, [])

    const randomnizeAnswersOrder = (answers) => {
        try {
            const randomAnswers = []
            let answersCopy = [...answers]
            for(let i = answersCopy.length - 1; i >= 0; i--){
                const index = Math.floor(Math.random() * answersCopy.length)
                const extracted = answersCopy[index]
                
                randomAnswers.push(extracted)

                answersCopy = answersCopy.filter(answer => answer != extracted)
                console.log("answersCopy" , answersCopy)
            }

            return randomAnswers
        } catch (error) {
            console.log(error)
        }
    }

    const questionElements = quiz?.map((question) => {
        // create a new array of answers from correct_answer and incorrect_answers
        // should be in random order
        const answers = [...question.incorrect_answers, question.correct_answer].map((answer) => decode(answer))

    

        return <Question key={question.question} 
        question={decode(question.question)}
        answers={randomnizeAnswersOrder(answers)} />
    })

  return (
    <section className='quiz'>
        {questionElements}
    </section>
  )
}

export default MainPage
