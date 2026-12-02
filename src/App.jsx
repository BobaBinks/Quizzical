import { useState, useEffect } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import IntroPage from '../components/IntroPage'
import MainPage from '../components/MainPage'

function App() {

  const [startQuiz, setStartQuiz] = useState(false)

  const handleStartQuizClick = () =>{
    setStartQuiz(true)
  }

  return (
    <main>
      {
        !startQuiz ?
          <IntroPage startQuiz={handleStartQuizClick}/> : <MainPage />
      }
    </main>
  )
}

export default App
