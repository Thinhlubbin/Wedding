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
  const [startCount, setStartCount] = useState(0)
  const [giftOpened, setGiftOpened] = useState(false)
  const revealedRef = useRef([false, false, false])
  const audioMusicRef = useRef(null)
  const audioWinRef = useRef(null)

  const startSequence = (number) => {
    setFinalNumber(number)
    setRevealed([false, false, false])
    revealedRef.current = [false, false, false]
    setDisplayValues([getRandomValue(0), getRandomValue(1), getRandomValue(2)])
    setCongrats('')
    setGiftOpened(false)
    setIsRunning(true)
  }

  const playBackgroundMusic = () => {
    if (audioMusicRef.current) {
      audioMusicRef.current.currentTime = 0
      audioMusicRef.current.play().catch(() => { })
    }
  }

  const stopBackgroundMusic = () => {
    if (audioMusicRef.current) {
      audioMusicRef.current.pause()
      audioMusicRef.current.currentTime = 0
    }
  }

  const handleStartSequence = () => {
    if (audioWinRef.current) {
      audioWinRef.current.pause()
      audioWinRef.current.currentTime = 0
    }
    const nextCount = startCount + 1
    const number = nextCount === 3 ? 105 : createRandomNumber()
    setStartCount(nextCount)
    startSequence(number)
    playBackgroundMusic()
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
            setCongrats(String(finalNumber).padStart(3, '0'))
            setGiftOpened(true)
            stopBackgroundMusic()
            if (audioWinRef.current) {
              audioWinRef.current.play().catch(() => { })
            }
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
    stopBackgroundMusic()
    const number = createRandomNumber()
    setFinalNumber(number)
    setDisplayValues(['???', '???', '???'])
    setRevealed([false, false, false])
    revealedRef.current = [false, false, false]
    setCongrats('')
    setGiftOpened(false)
    setIsRunning(false)
  }

  const dismissPrize = () => {
    setCongrats('')
    setGiftOpened(false)
    if (audioWinRef.current) {
      audioWinRef.current.pause()
      audioWinRef.current.currentTime = 0
    }
  }

  return (
    <main className="wedding-page">
      <header className="hero-section">
        <div className="hero-content">
          <span className="hero-badge">HAPPY WEDDING</span>
          <h1 className="wedding-title">
            Thanh Ngọc &nbsp; & &nbsp; Minh Trường
          </h1>
          <h1 className="wedding-date">10.05.2026</h1>
          <button className="start-button" type="button" onClick={handleStartSequence} disabled={isRunning}>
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

            <div className="card-value">
              {revealed[index] ? number : isRunning ? displayValues[index] : '???'}
            </div>

          </button>
        ))}
      </section>

      {congrats && (
        <>
          <div className="prize-modal">
            <div className="prize-frame">
              <button type="button" className="prize-close" onClick={dismissPrize}>
                ×
              </button>
              <div className="prize-title">Chúc Mừng</div>
              <div className="prize-frame-inner">
                <div className="prize-number">{congrats}</div>
              </div>
              <div className="prize-decoration left" />
              <div className="prize-decoration right" />
            </div>
          </div>
          <div className="fireworks">
            {Array.from({ length: 1500 }, (_, i) => {
              const isFromBottom = i % 2 === 0
              const left = Math.random() * 100
              const ty = isFromBottom ? -120 : 120 // Bay lên hoặc rơi xuống hết màn hình
              const tx = (Math.random() - 0.5) * 20 // Độ xiên nhẹ
              const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#f0932b', '#eb4d4b', '#6c5ce7', '#fd79a8', '#fff', '#ffd700', '#00ff00', '#ff00ff']

              return (
                <div
                  key={i}
                  className="firework-particle"
                  style={{
                    '--tx': `${tx}vw`,
                    '--ty': `${ty}vh`,
                    '--color': colors[Math.floor(Math.random() * colors.length)],
                    left: `${left}%`,
                    top: isFromBottom ? '110%' : '-10%',
                    animationDelay: `${Math.random() * 4}s`,
                    animationDuration: `${2 + Math.random() * 3}s`,
                  }}
                >
                  🎉
                </div>
              )
            })}
          </div>
        </>
      )}

      <footer className="footer-note">
        <div className="footer-fireworks">
          {Array.from({ length: 10 }).map((_, i) => (
            <span key={i} className="footer-icon">🎉</span>
          ))}
        </div>
      </footer>

      <audio ref={audioMusicRef} src="/music.mp3" loop preload="auto" />
      <audio ref={audioWinRef} src="/soundpad.mp3" preload="auto" />
    </main>
  )
}

export default App
