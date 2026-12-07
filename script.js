// Mobile Navigation Toggle
const hamburger = document.getElementById("hamburger")
const navMenu = document.getElementById("nav-menu")

hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("active")
  hamburger.classList.toggle("active")
})

// Close mobile menu when clicking on a link
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active")
    hamburger.classList.remove("active")
  })
})

// Navbar scroll effect
const navbar = document.getElementById("navbar")

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled")
  } else {
    navbar.classList.remove("scrolled")
  }
})

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      const offsetTop = target.offsetTop - 70 // Account for fixed navbar
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      })
    }
  })
})

// Enhanced scroll animations with stagger effect
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      // Add stagger delay for multiple elements
      setTimeout(() => {
        entry.target.classList.add("animated")
      }, index * 100)
    }
  })
}, observerOptions)

// Add active class to current navigation item based on scroll position
window.addEventListener("scroll", () => {
  const sections = document.querySelectorAll("section[id]")
  const navLinks = document.querySelectorAll(".nav-link")

  let current = ""

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 100
    const sectionHeight = section.clientHeight

    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
      current = section.getAttribute("id")
    }
  })

  navLinks.forEach((link) => {
    link.classList.remove("active")
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active")
    }
  })
})

// CV Modal functionality with improved error handling
const viewCvBtn = document.getElementById("view-cv-btn")
const cvModal = document.getElementById("cv-modal")
const closeBtn = document.querySelector(".close")
const downloadCvBtn = document.getElementById("download-cv-btn")
const openCvBtn = document.getElementById("open-cv-btn")
const retryCvBtn = document.getElementById("retry-cv-btn")
const cvIframe = document.getElementById("cv-iframe")
const cvEmbed = document.getElementById("cv-embed")
const cvLoading = document.getElementById("cv-loading")
const cvFallback = document.getElementById("cv-fallback")
const cvEmbedFallback = document.getElementById("cv-embed-fallback")

const CV_PATH = "files/Surendar_Resume.pdf"

// Function to show loading state
function showLoading() {
  cvLoading.style.display = "flex"
  cvIframe.style.display = "none"
  cvFallback.style.display = "none"
  cvEmbedFallback.style.display = "none"
}

// Function to show iframe
function showIframe() {
  cvLoading.style.display = "none"
  cvIframe.style.display = "block"
  cvFallback.style.display = "none"
  cvEmbedFallback.style.display = "none"
}

// Function to show embed fallback
function showEmbed() {
  cvLoading.style.display = "none"
  cvIframe.style.display = "none"
  cvFallback.style.display = "none"
  cvEmbedFallback.style.display = "block"
}

// Function to show final fallback
function showFallback() {
  cvLoading.style.display = "none"
  cvIframe.style.display = "none"
  cvFallback.style.display = "flex"
  cvEmbedFallback.style.display = "none"
}

// Function to load CV with multiple fallback methods
function loadCV() {
  showLoading()

  // Method 1: Try iframe first
  cvIframe.onload = () => {
    setTimeout(() => {
      showIframe()
    }, 500)
  }

  cvIframe.onerror = () => {
    console.log("Iframe failed, trying embed...")
    tryEmbedMethod()
  }

  // Set iframe source
  cvIframe.src = CV_PATH + "?v=" + Date.now() // Add cache buster

  // Timeout fallback
  setTimeout(() => {
    if (cvLoading.style.display !== "none") {
      console.log("Iframe timeout, trying embed...")
      tryEmbedMethod()
    }
  }, 3000)
}

// Method 2: Try embed element
function tryEmbedMethod() {
  showEmbed()
  cvEmbed.src = CV_PATH + "?v=" + Date.now()

  // Check if embed loaded
  setTimeout(() => {
    try {
      if (!cvEmbed.contentDocument && !cvEmbed.contentWindow) {
        console.log("Embed failed, showing fallback...")
        showFallback()
      }
    } catch (e) {
      console.log("Embed failed, showing fallback...")
      showFallback()
    }
  }, 2000)
}

// View CV button click
viewCvBtn.addEventListener("click", () => {
  cvModal.style.display = "block"
  document.body.style.overflow = "hidden"
  loadCV()
})

// Retry button
retryCvBtn.addEventListener("click", () => {
  loadCV()
})

// Close modal
closeBtn.addEventListener("click", () => {
  cvModal.style.display = "none"
  document.body.style.overflow = "auto"
  // Reset iframe to prevent auto-loading
  cvIframe.src = ""
  cvEmbed.src = ""
})

// Close modal when clicking outside
window.addEventListener("click", (e) => {
  if (e.target === cvModal) {
    cvModal.style.display = "none"
    document.body.style.overflow = "auto"
    // Reset iframe to prevent auto-loading
    cvIframe.src = ""
    cvEmbed.src = ""
  }
})

// Download CV functionality
downloadCvBtn.addEventListener("click", () => {
  const link = document.createElement("a")
  link.href = CV_PATH
  link.download = "Surendar_Resume.pdf"
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
})

// Open CV in new tab
openCvBtn.addEventListener("click", () => {
  window.open(CV_PATH, "_blank")
})


function openCertificates(type) {
  if (type === "vr") {
    window.open("files/certificates/Surendar_VR_Dakshin_Pvt_Ltd.pdf", "_blank");
  }
  if (type === "ancra") {
    window.open("files/certificates/Surrender_Internship_Certificate_ANCRA.pdf", "_blank");
  }
}

function openHclWeb() {
  window.open(
    "files/certificates/Surendar_HCL_Web.pdf",
    "_blank"
  );
}

function openHclFinalYear() {
  window.open(
    "files/certificates/Surendar_HCL_Final_year_project.pdf",
    "_blank"
  );
}



 // Modern Tic-Tac-Toe game

(() => {
    const board = document.getElementById("xo-board");
    if (!board || board.dataset.aiInitialized === "true") return;

    board.dataset.aiInitialized = "true";

    const cells = [...board.querySelectorAll(".xo-cell")];
    const status = document.getElementById("xo-status");
    const restart = document.getElementById("xo-restart");
    const scoreHuman = document.getElementById("xo-score-x");
    const scoreAI = document.getElementById("xo-score-o");
    const playerXCard = document.getElementById("xo-player-x");
    const playerOCard = document.getElementById("xo-player-o");

    const HUMAN = "You";
    const BOT = "ME";

    let humanSymbol = "X";
    let aiSymbol = "O";
    let humanWins = 0;
    let aiWins = 0;
    let gameOver = false;
    let roundId = 0;

    const lines = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
    ];

    // Create the victory popup.
    let overlay = document.getElementById("xo-win-overlay");

    if (!overlay) {
        overlay = document.createElement("div");
        overlay.id = "xo-win-overlay";
        overlay.className = "xo-win-overlay";

        overlay.innerHTML = `
            <div class="xo-confetti-layer"></div>
            <div class="xo-win-card" role="status" aria-live="polite">
                <div class="xo-win-icon">🏆</div>
                <h3 class="xo-win-title">Amazing!</h3>
                <p class="xo-win-message"></p>
                <div class="xo-win-next">
                    <p class="xo-next-message"></p>
                </div>
            </div>
        `;

        board.closest(".xo-game").appendChild(overlay);
    }

    const confettiLayer = overlay.querySelector(".xo-confetti-layer");
    const winIcon = overlay.querySelector(".xo-win-icon");
    const winTitle = overlay.querySelector(".xo-win-title");
    const winMessage = overlay.querySelector(".xo-win-message");
    const winNext = overlay.querySelector(".xo-win-next");

    // Support an existing popup as well.
    let nextMessage = overlay.querySelector(".xo-next-message");

    if (!nextMessage && winNext) {
        nextMessage = document.createElement("p");
        nextMessage.className = "xo-next-message";
        winNext.prepend(nextMessage);
    }

    // Put the existing Play Again button inside the popup.
    if (restart && winNext) {
        restart.classList.add("xo-popup-restart");
        winNext.appendChild(restart);
    }

    function getWinner(state) {
        return lines.find(([a, b, c]) =>
            state[a] &&
            state[a] === state[b] &&
            state[b] === state[c]
        );
    }

    // Keep player names AND scores attached to the actual player.
    function renderRoles() {
        const xSymbol = playerXCard.querySelector(".xo-symbol");
        const oSymbol = playerOCard.querySelector(".xo-symbol");
        const xLabel = playerXCard.querySelectorAll("span")[1];
        const oLabel = playerOCard.querySelectorAll("span")[1];

        xSymbol.textContent = "×";
        oSymbol.textContent = "○";

        // Identify who is currently playing each symbol.
        xLabel.textContent = humanSymbol === "X" ? HUMAN : BOT;
        oLabel.textContent = humanSymbol === "O" ? HUMAN : BOT;

        // The score follows the player, not the X/O symbol.
        scoreHuman.textContent =
            humanSymbol === "X" ? humanWins : aiWins;

        scoreAI.textContent =
            humanSymbol === "O" ? humanWins : aiWins;

        playerXCard.classList.toggle(
            "active",
            !gameOver && humanSymbol === "X"
        );

        playerOCard.classList.toggle(
            "active",
            !gameOver && humanSymbol === "O"
        );
    }

    // Unbeatable AI using minimax.
    function minimax(state, maximizing, depth = 0) {
        const line = getWinner(state);

        if (line) {
            const winner = state[line[0]];

            if (winner === aiSymbol) return 10 - depth;
            if (winner === humanSymbol) return depth - 10;
        }

        if (state.every(Boolean)) return 0;

        let best = maximizing ? -Infinity : Infinity;
        const symbol = maximizing ? aiSymbol : humanSymbol;

        for (let i = 0; i < 9; i++) {
            if (state[i]) continue;

            state[i] = symbol;
            const score = minimax(state, !maximizing, depth + 1);
            state[i] = "";

            best = maximizing
                ? Math.max(best, score)
                : Math.min(best, score);
        }

        return best;
    }

    function getBestMove() {
        const state = cells.map(cell => cell.textContent);
        let bestScore = -Infinity;
        let choices = [];

        for (let i = 0; i < 9; i++) {
            if (state[i]) continue;

            state[i] = aiSymbol;
            const score = minimax(state, false);
            state[i] = "";

            if (score > bestScore) {
                bestScore = score;
                choices = [i];
            } else if (score === bestScore) {
                choices.push(i);
            }
        }

        return choices[
            Math.floor(Math.random() * choices.length)
        ];
    }

    function makeMove(index, symbol) {
        const cell = cells[index];

        cell.textContent = symbol;
        cell.classList.toggle("xo-o", symbol === "O");
        cell.setAttribute(
            "aria-label",
            `Cell ${index + 1}: ${symbol}`
        );
    }

    function burstConfetti() {
        confettiLayer.innerHTML = "";

        const colors = [
            "#1769ff", "#805ad5", "#f6b73c",
            "#ff6685", "#21b8a6", "#8ab8ff"
        ];

        for (let i = 0; i < 65; i++) {
            const piece = document.createElement("span");
            piece.className = "xo-confetti";

            piece.style.setProperty("--x", `${Math.random() * 100}%`);
            piece.style.setProperty("--w", `${5 + Math.random() * 6}px`);
            piece.style.setProperty("--h", `${8 + Math.random() * 9}px`);

            piece.style.setProperty(
                "--c",
                colors[Math.floor(Math.random() * colors.length)]
            );

            piece.style.setProperty(
                "--duration",
                `${1.6 + Math.random() * 1.4}s`
            );

            piece.style.setProperty(
                "--delay",
                `${Math.random() * 0.45}s`
            );

            piece.style.setProperty(
                "--drift",
                `${-100 + Math.random() * 200}px`
            );

            piece.style.setProperty(
                "--rotation",
                `${360 + Math.random() * 900}deg`
            );

            confettiLayer.appendChild(piece);
        }
    }

    function showVictory(title, message, icon, nextText) {
        winTitle.textContent = title;
        winMessage.textContent = message;
        winIcon.textContent = icon;
        nextMessage.textContent = nextText;

        overlay.classList.remove("show");
        burstConfetti();

        requestAnimationFrame(() => {
            overlay.classList.add("show");
        });
    }

    function finishRound(winnerLine, winner) {
        gameOver = true;

        if (winnerLine) {
            winnerLine.forEach(index => {
                cells[index].classList.add("xo-winning");
            });

            if (winner === humanSymbol) {
                humanWins++;

                status.textContent = "😤 You beat the ME!";

                showVictory(
                    "YOU WIN!",
                    "Brilliant move! You outplayed the bot.",
                    "🏆",
                    `Next round: You play ${aiSymbol}`
                );
            } else {
                aiWins++;

                status.textContent = "Haa haa I won!";

                showVictory(
                    "Haa haa... I WON!",
                    "I got you this time. Ready for a rematch?",
                    "😉",
                    `Next round: You play ${aiSymbol}`
                );
            }
        } else {
            status.textContent = "It's a draw! Try another round.";

            showVictory(
                "IT'S A DRAW!",
                "A close match! Give it another shot.",
                "🤝",
                `Next round: You play ${aiSymbol}`
            );
        }

        // Switch symbols for the next round.
        [humanSymbol, aiSymbol] = [aiSymbol, humanSymbol];

        // Refresh labels and scores after switching symbols.
        renderRoles();
    }

    function checkGameEnd() {
        const state = cells.map(cell => cell.textContent);
        const line = getWinner(state);

        if (line) {
            finishRound(line, state[line[0]]);
            return true;
        }

        if (state.every(Boolean)) {
            finishRound(null, null);
            return true;
        }

        return false;
    }

    function humanMove(index) {
        if (gameOver || cells[index].textContent) return;

        makeMove(index, humanSymbol);

        if (checkGameEnd()) return;

        status.textContent = "🤔 Hmm... Let me think...";
        playerXCard.classList.remove("active");
        playerOCard.classList.remove("active");

        const thisRound = roundId;

        setTimeout(() => {
            if (thisRound !== roundId || gameOver) return;

            const move = getBestMove();
            if (move === undefined) return;

            makeMove(move, aiSymbol);

            if (checkGameEnd()) return;

            status.textContent = "Your turn — make your move!";
            renderRoles();
        }, 350);
    }

    function resetGame() {
        roundId++;
        gameOver = false;

        overlay.classList.remove("show");
        confettiLayer.innerHTML = "";

        cells.forEach((cell, index) => {
            cell.textContent = "";
            cell.classList.remove("xo-o", "xo-winning");
            cell.setAttribute("aria-label", `Cell ${index + 1}`);
        });

        status.textContent = `Your turn — you play ${humanSymbol}`;

        renderRoles();
    }

    cells.forEach((cell, index) => {
        cell.addEventListener("click", () => humanMove(index));
    });

    if (restart) {
        restart.addEventListener("click", resetGame);
    }

    overlay.addEventListener("click", event => {
        if (event.target === overlay) {
            overlay.classList.remove("show");
        }
    });

    renderRoles();
    resetGame();
})();



// Enhanced typing animation for hero title
function typeWriter(element, text, speed = 50) {
  let i = 0
  element.innerHTML = ""

  function type() {
    if (i < text.length) {
      if (text.charAt(i) === "<") {
        // Handle HTML tags
        const tagEnd = text.indexOf(">", i)
        element.innerHTML += text.substring(i, tagEnd + 1)
        i = tagEnd + 1
      } else {
        element.innerHTML += text.charAt(i)
        i++
      }
      setTimeout(type, speed)
    }
  }

  type()
}

// Initialize animations when page loads
window.addEventListener("load", () => {
  document.body.classList.add("loaded")

  // Add animate-on-scroll class to various elements
  const elementsToAnimate = [
    ".about-text",
    ".about-stats .stat",
    ".timeline-item",
    ".skill-category",
    ".project-card",
    ".contact-info",
    ".contact-form",
  ]

  elementsToAnimate.forEach((selector) => {
    document.querySelectorAll(selector).forEach((el, index) => {
      el.classList.add("animate-on-scroll")
      el.style.animationDelay = `${index * 0.1}s`
    })
  })

  // Re-observe new elements
  document.querySelectorAll(".animate-on-scroll").forEach((el) => {
    observer.observe(el)
  })

  // Initialize typing animation
  const heroTitle = document.querySelector(".hero-title")
  if (heroTitle) {
    const originalText = heroTitle.innerHTML
    setTimeout(() => {
      typeWriter(heroTitle, originalText, 30)
    }, 500)
  }
})

// Parallax effect for hero section (subtle)
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset
  const hero = document.querySelector(".hero")

  if (hero && scrolled < window.innerHeight) {
    hero.style.transform = `translateY(${scrolled * 0.3}px)`
  }
})

// Enhanced hover effects for project cards
document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("mouseenter", function () {
    this.style.transform = "translateY(-10px) scale(1.02)"
    this.style.transition = "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
  })

  card.addEventListener("mouseleave", function () {
    this.style.transform = "translateY(0) scale(1)"
  })
})

// Skills animation on scroll with stagger
const skillItems = document.querySelectorAll(".skill-item")

const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const skillCategory = entry.target
        const skills = skillCategory.querySelectorAll(".skill-item")

        skills.forEach((skill, index) => {
          setTimeout(() => {
            skill.style.opacity = "1"
            skill.style.transform = "translateY(0) scale(1)"
          }, index * 100)
        })
      }
    })
  },
  { threshold: 0.5 },
)

document.querySelectorAll(".skill-category").forEach((category) => {
  const skills = category.querySelectorAll(".skill-item")
  skills.forEach((skill) => {
    skill.style.opacity = "0"
    skill.style.transform = "translateY(20px) scale(0.8)"
    skill.style.transition = "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)"
  })
  skillObserver.observe(category)
})

// Timeline animation
const timelineObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateX(0)"
      }
    })
  },
  { threshold: 0.3 },
)

document.querySelectorAll(".timeline-item").forEach((item, index) => {
  item.style.opacity = "0"
  item.style.transition = "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)"
  item.style.transitionDelay = `${index * 0.2}s`

  if (index % 2 === 0) {
    item.style.transform = "translateX(-50px)"
  } else {
    item.style.transform = "translateX(50px)"
  }

  timelineObserver.observe(item)
})

// Add smooth reveal animation for sections
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("section-visible")
      }
    })
  },
  { threshold: 0.1 },
)

document.querySelectorAll("section").forEach((section) => {
  section.classList.add("section-hidden")
  sectionObserver.observe(section)
})

// Add CSS for section animations
const sectionStyle = document.createElement("style")
sectionStyle.textContent = `
    .section-hidden {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
    }
    
    .section-visible {
        opacity: 1;
        transform: translateY(0);
    }
`
document.head.appendChild(sectionStyle)

// Keyboard navigation for accessibility
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && cvModal.style.display === "block") {
    cvModal.style.display = "none"
    document.body.style.overflow = "auto"
    cvIframe.src = ""
    cvEmbed.src = ""
  }
})

// Add focus management for modal
cvModal.addEventListener("keydown", (e) => {
  if (e.key === "Tab") {
    const focusableElements = cvModal.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
    )
    const firstElement = focusableElements[0]
    const lastElement = focusableElements[focusableElements.length - 1]

    if (e.shiftKey) {
      if (document.activeElement === firstElement) {
        lastElement.focus()
        e.preventDefault()
      }
    } else {
      if (document.activeElement === lastElement) {
        firstElement.focus()
        e.preventDefault()
      }
    }
  }
})

// Performance optimization: Throttle scroll events
function throttle(func, wait) {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

// Apply throttling to scroll events
window.addEventListener(
  "scroll",
  throttle(() => {
    // Navbar scroll effect
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled")
    } else {
      navbar.classList.remove("scrolled")
    }
  }, 10),
)

// Handle image loading errors with fallback
document.addEventListener("DOMContentLoaded", () => {
  const images = document.querySelectorAll('img[src*="files/"]')

  images.forEach((img) => {
    img.addEventListener("error", function () {
      // If image fails to load, show placeholder
      if (this.closest(".profile-img")) {
        this.src = "/placeholder.svg?height=300&width=300"
      } else if (this.closest(".project-image")) {
        this.src = "/placeholder.svg?height=250&width=400"
      }
    })

    img.addEventListener("load", function () {
      // Image loaded successfully
      this.style.opacity = "1"
    })
  })
})

console.log("Portfolio website loaded successfully! 🚀")
