// Smooth scroll for navigation
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault()
    const targetId = link.getAttribute("href")
    const target = document.querySelector(targetId)

    document.querySelectorAll(".nav-link").forEach((l) => l.classList.remove("active"))
    link.classList.add("active")

    target.scrollIntoView({ behavior: "smooth" })
  })
})

// Moon parallax effect
const moonContainer = document.getElementById("moonContainer")
let scrollY = 0
let mouseX = 0

window.addEventListener("scroll", () => {
  scrollY = window.scrollY
  updateMoonPosition()
})

window.addEventListener("mousemove", (e) => {
  mouseX = e.clientX
  updateMoonPosition()
})

function updateMoonPosition() {
  if (moonContainer) {
    moonContainer.style.transform = `translate(${scrollY * 0.1}px, ${mouseX * 0.02}px)`
  }
}

// Floating hearts
const floatingHeartsContainer = document.getElementById("floatingHearts")
if (floatingHeartsContainer) {
  for (let i = 0; i < 8; i++) {
    const heart = document.createElement("div")
    heart.innerHTML =
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="rgba(226, 170, 150, 0.3)" stroke="rgba(226, 170, 150, 0.4)"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>'
    heart.className = "floating-heart"
    heart.style.left = `${15 + i * 12}%`
    heart.style.animationDelay = `${i * 1.5}s`
    heart.style.animationDuration = `${8 + i * 2}s`
    floatingHeartsContainer.appendChild(heart)
  }
}

// Countdown timer
function updateCountdown() {
  const newYear = new Date("January 1, 2026 00:00:00").getTime()
  const now = new Date().getTime()
  const difference = newYear - now

  if (difference <= 0) {
    triggerNewYearCelebration()
    return
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24))
  const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
  const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60))
  const seconds = Math.floor((difference % (1000 * 60)) / 1000)

  document.getElementById("days").textContent = String(days).padStart(2, "0")
  document.getElementById("hours").textContent = String(hours).padStart(2, "0")
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0")
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0")
}

setInterval(updateCountdown, 1000)
updateCountdown()

function triggerNewYearCelebration() {
  const overlay = document.getElementById("newYearOverlay")
  overlay.classList.add("active")

  // Start fireworks
  startFireworks()

  // Create falling hearts/confetti
  createConfetti()

  // Hide countdown, show message
  document.getElementById("countdown").style.display = "none"
}

// Fireworks animation
function startFireworks() {
  const canvas = document.getElementById("fireworksCanvas")
  const ctx = canvas.getContext("2d")

  canvas.width = window.innerWidth
  canvas.height = window.innerHeight

  class Particle {
    constructor(x, y, color) {
      this.x = x
      this.y = y
      this.color = color
      this.velocity = {
        x: (Math.random() - 0.5) * 8,
        y: (Math.random() - 0.5) * 8,
      }
      this.alpha = 1
      this.decay = Math.random() * 0.015 + 0.015
    }

    draw() {
      ctx.save()
      ctx.globalAlpha = this.alpha
      ctx.fillStyle = this.color
      ctx.beginPath()
      ctx.arc(this.x, this.y, 3, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    }

    update() {
      this.velocity.y += 0.1
      this.x += this.velocity.x
      this.y += this.velocity.y
      this.alpha -= this.decay
    }
  }

  let particles = []
  const colors = ["#e2aa96", "#f5f5dc", "#ff69b4", "#ffd700", "#ffffff"]

  function createFirework(x, y) {
    const color = colors[Math.floor(Math.random() * colors.length)]
    for (let i = 0; i < 100; i++) {
      particles.push(new Particle(x, y, color))
    }
  }

  function animate() {
    ctx.fillStyle = "rgba(26, 15, 46, 0.1)"
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    particles = particles.filter((p) => p.alpha > 0)

    particles.forEach((p) => {
      p.update()
      p.draw()
    })

    if (Math.random() < 0.05) {
      createFirework(Math.random() * canvas.width, Math.random() * canvas.height * 0.5)
    }

    requestAnimationFrame(animate)
  }

  animate()
}

// Confetti/Hearts falling
function createConfetti() {
  const container = document.getElementById("confettiContainer")
  const colors = ["#e2aa96", "#f5f5dc", "#ff69b4", "#ffd700"]

  setInterval(() => {
    for (let i = 0; i < 3; i++) {
      const confetti = document.createElement("div")
      confetti.className = "confetti"

      // Create heart shape
      confetti.innerHTML =
        '<svg width="10" height="10" viewBox="0 0 24 24" fill="' +
        colors[Math.floor(Math.random() * colors.length)] +
        '"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>'

      confetti.style.left = Math.random() * 100 + "%"
      confetti.style.animationDuration = Math.random() * 3 + 3 + "s"
      confetti.style.animationDelay = Math.random() * 2 + "s"

      container.appendChild(confetti)

      setTimeout(() => confetti.remove(), 6000)
    }
  }, 300)
}

// Letter typing effect
const letterText = document.getElementById("letterText")
const fullText = `My Love,

As this year comes to an end, I find myself thinking about you more than ever. Even though miles separate us,the distance may keep us apart physically but it will never weak my love towards you.
There were days when i wished i could hold your hands instead of phone and see you smile instead of imagining it.
As the New Year begins, I want you to know how grateful I am for your patience, your trust, and your love.You make the distance feel temporary.
I'm stepping into this New Year with hope in my heart and your name in my prayers. I promise to keep believing in us, to keep loving you fiercely, and to keep holding on until distance becomes just a memory. One day, we won’t have to say goodnight through screens—we’ll say it side by side.

Btw you are my favourite part of this year and all i want this new year is you.
Happy New Year, my love.

Forever yours,
Akhil`

if (letterText) {
  let index = 0
  function typeWriter() {
    if (index < fullText.length) {
      letterText.textContent = fullText.slice(0, index + 1)
      index++
      setTimeout(typeWriter, 20)
    }
  }

  // Start typing when section is visible
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && index === 0) {
        typeWriter()
      }
    })
  })

  observer.observe(document.getElementById("messages"))
}

// Intersection observer for timeline animations
const timelineObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
      }
    })
  },
  { threshold: 0.2 },
)

document.querySelectorAll(".timeline-item").forEach((item) => {
  timelineObserver.observe(item)
})