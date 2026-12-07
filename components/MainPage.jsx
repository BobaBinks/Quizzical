import { useEffect, useState } from 'react'
import { decode } from 'html-entities'
import Question from './Question'

// keep track of selected answers in a quiz state
const MainPage = () => {
    const numOfQuestions = 5
    const [quiz, setQuiz] = useState(null)
    const [correctAnswers, setCorrectAnswers] = useState(null)
    const [gameSession, setGameSession] = useState(0)

    const allAnswersSelected = quiz?.every(question => question.selected !== null)

    const answersChecked = Number.isInteger(correctAnswers)


    const randomnizeAnswersOrder = (answers) => {
        try {
            const randomAnswers = []
            let answersCopy = [...answers]
            for(let i = answersCopy.length - 1; i >= 0; i--){
                const index = Math.floor(Math.random() * answersCopy.length)
                const extracted = answersCopy[index]
                
                randomAnswers.push(decode(extracted))

                answersCopy = answersCopy.filter(answer => answer != extracted)
            }

            return randomAnswers
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        fetch(`https://opentdb.com/api.php?amount=${numOfQuestions}&type=multiple`)
        .then(response => response.json())
        .then(data => {
            console.log(data.results)
            const formattedData = data.results.map((questionEl) => {
                const { incorrect_answers, correct_answer, question } = questionEl

                const randomAnswers = randomnizeAnswersOrder([...incorrect_answers, correct_answer])
                return {
                    id: crypto.randomUUID(),
                    question: question,
                    selected: null,
                    answers_options: randomAnswers,
                    correct_answer: decode(correct_answer)
                }
            })
            setQuiz(formattedData)
        })
    }, [gameSession])

    const handleSelectAnswer = (id, answerIndex) =>{
        // find the question in quiz and set selected to the index
        console.log("Clicked answer", answerIndex)

        setQuiz((prevQuiz) => {
            return prevQuiz.map(question => {
                return question.id !== id ? question : {...question, selected: answerIndex}
            })
        })
    }

    const checkAnswers = () => {
        console.log("checking answers")

        const correctCount = quiz.reduce((acc, curr) => {
            const { correct_answer, answers_options, selected } = curr
            if(correct_answer === answers_options[selected])
                acc += 1

            return acc
        }, 0)

        console.log(`${correctCount} / ${numOfQuestions} correct answers`)

        setCorrectAnswers(correctCount)

    }

    const resetGame = () => {
        setCorrectAnswers(null)
        setGameSession(prev => prev + 1)
        setQuiz(null)
    }

    const handleMainButtonClick = () => {
        if(!answersChecked)
            checkAnswers()
        else
            resetGame()
    }

    const questionElements = quiz?.map((question) => {
        return <Question key={question.id}
        id={question.id} 
        question={decode(question.question)}
        answers={question.answers_options} 
        handleSelectAnswer={handleSelectAnswer}
        selected={question.selected}
        correctAnswer={question.correct_answer}
        showResult={answersChecked}/>
    })

  return (
    <>
        <section className='quiz'>
            {questionElements}
            
            {questionElements && (
                <div className='results'>
                    {answersChecked && <span>You scored {correctAnswers} / { numOfQuestions }</span>}
                    <button className='main-btn' onClick={handleMainButtonClick} disabled={!allAnswersSelected}>{!answersChecked ? "Check Answers" : "Play again"}</button>
                </div>
            )}
        </section>

    </>
  )
}

export default MainPage
