import { useEffect, useRef, useState } from 'react'
import './App.css'

function App() {
  const createRandomNumber = () => Math.floor(Math.random() * 299) + 1
  const formatDigits = (num) => String(num).padStart(3, '0').split('')
  const getRandomValue = (index) =>
    index === 0 ? String(Math.floor(Math.random() * 3)) : String(Math.floor(Math.random() * 10))

  const [finalNumber, setFinalNumber] = useState(createRandomNumber)
  const [displayValues, setDisplayValues] = useState(['???', '???', '???'])
  const [revealed, setRevealed] = useState([false, false, false])
  const [isRunning, setIsRunning] = useState(false)
  const [congrats, setCongrats] = useState('')
  const revealedRef = useRef([false, false, false])

  const startSequence = () => {
    const number = createRandomNumber()
    setFinalNumber(number)
    setRevealed([false, false, false])
    revealedRef.current = [false, false, false]
    setDisplayValues([getRandomValue(0), getRandomValue(1), getRandomValue(2)])
    setCongrats('')
    setIsRunning(true)
  }

  useEffect(() => {
    if (!isRunning) {
      return undefined
    }

    const finalDigits = formatDigits(finalNumber)
    const interval = setInterval(() => {
      setDisplayValues((current) =>
        current.map((value, index) =>
          revealedRef.current[index] ? value : getRandomValue(index),
        ),
      )
    }, 80)

    const timers = []
    for (let index = 0; index <= 2; index += 1) {
      const delay = (index + 1) * 5000
      timers.push(
        window.setTimeout(() => {
          setRevealed((current) => {
            const next = [...current]
            next[index] = true
            revealedRef.current = next
            return next
          })
          setDisplayValues((current) => {
            const next = [...current]
            next[index] = finalDigits[index]
            return next
          })
          if (index === 2) {
            setIsRunning(false)
            setCongrats(`Chúc mừng số ${String(finalNumber).padStart(3, '0')}`)
          }
        }, delay),
      )
    }

    return () => {
      clearInterval(interval)
      timers.forEach((timer) => clearTimeout(timer))
    }
  }, [finalNumber, isRunning])

  const revealCard = (index) => {
    setRevealed((current) => current.map((value, i) => (i === index ? true : value)))
  }

  const resetCards = () => {
    const number = createRandomNumber()
    setFinalNumber(number)
    setDisplayValues(['???', '???', '???'])
    setRevealed([false, false, false])
    revealedRef.current = [false, false, false]
    setCongrats('')
    setIsRunning(false)
  }

  return (
    <main className="wedding-page">
      <header className="hero-section">
        <div className="hero-content">
          <span className="hero-badge">HAPPY WEDDING</span>
          <h1 className="wedding-title">Thanh Ngọc & Minh Trường</h1>
          <h1 className="wedding-date">
            10.05.2026
          </h1>
          <button className="start-button" type="button" onClick={startSequence} disabled={isRunning}>
            {isRunning ? 'Đang chạy...' : 'Bắt đầu'}
          </button>
        </div>
      </header>

      <section className="card-grid">
        {formatDigits(finalNumber).map((number, index) => (
          <button
            key={index}
            type="button"
            className={`card ${revealed[index] ? 'revealed' : ''}`}
            onClick={() => revealCard(index)}
            disabled={isRunning}
          >
            <div className="card-label">Hộp bí mật {index + 1}</div>
            <div className="card-value">
              {revealed[index] ? number : isRunning ? displayValues[index] : '???'}
            </div>
            <div className="card-note">Nhấp để mở</div>
          </button>
        ))}
      </section>

      {congrats && (
        <>
          <div className="congrats-banner">{congrats}</div>
          <div className="fireworks">
            {Array.from({ length: 80 }, (_, i) => (
              <div
                key={i}
                className="firework-particle"
                style={{
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                  animationDuration: `${2 + Math.random() * 2}s`,
                  backgroundColor: ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#f0932b', '#eb4d4b', '#6c5ce7', '#fd79a8'][Math.floor(Math.random() * 8)],
                  transform: `rotate(${Math.random() * 360}deg)`,
                }}
              />
            ))}
          </div>
        </>
      )}

      <footer className="footer-note">
        <p>Chúc đôi lứa trăm năm hạnh phúc và lộc may tràn đầy.</p>
      </footer>
    </main>
  )
}

export default App
