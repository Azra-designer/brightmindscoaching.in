import './style.css'
import { createIcons, icons } from 'lucide'

// Initialize Lucide icons
createIcons({ icons })

// ===== MOBILE NAVIGATION =====
const navToggle = document.getElementById('navToggle')
const navLinks = document.getElementById('navLinks')

navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('active')
  navLinks.classList.toggle('active')
  document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : ''
})

// Close mobile menu when clicking a link
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('active')
    navLinks.classList.remove('active')
    document.body.style.overflow = ''
  })
})

// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById('navbar')
let lastScroll = 0

window.addEventListener('scroll', () => {
  const currentScroll = window.scrollY
  navbar.classList.toggle('scrolled', currentScroll > 50)
  lastScroll = currentScroll
})

// ===== SCROLL REVEAL ANIMATION =====
const revealElements = () => {
  const reveals = document.querySelectorAll('.card, .section-header, .about-grid, .contact-grid, .hero-content')
  
  reveals.forEach((element, index) => {
    element.classList.add('reveal')
    // Stagger delay for cards
    if (element.classList.contains('card')) {
      const parent = element.parentElement
      const siblings = Array.from(parent.children)
      const delay = siblings.indexOf(element) * 0.1
      element.style.transitionDelay = `${delay}s`
    }
  })

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active')
        observer.unobserve(entry.target)
      }
    })
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  })

  reveals.forEach(el => observer.observe(el))
}

// ===== CONTACT FORM =====
const contactForm = document.getElementById('contactForm')

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault()
  
  const submitBtn = contactForm.querySelector('button[type="submit"]')
  const originalText = submitBtn.textContent
  submitBtn.textContent = 'Sending...'
  submitBtn.disabled = true
  
  const formData = new FormData(contactForm)
  const data = Object.fromEntries(formData)
  
  try {
    const response = await fetch('/api/enquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
    
    if (response.ok) {
      submitBtn.textContent = 'Enquiry Sent!'
      submitBtn.style.background = '#22c55e'
      contactForm.reset()
      
      setTimeout(() => {
        submitBtn.textContent = originalText
        submitBtn.style.background = ''
        submitBtn.disabled = false
      }, 3000)
    } else {
      throw new Error('Failed to submit')
    }
  } catch (err) {
    submitBtn.textContent = 'Try Again'
    submitBtn.disabled = false
    
    setTimeout(() => {
      submitBtn.textContent = originalText
    }, 3000)
  }
})

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute('href'))
    if (target) {
      const offset = 80
      const targetPosition = target.getBoundingClientRect().top + window.scrollY - offset
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      })
    }
  })
})

// ===== INIT =====
revealElements()
