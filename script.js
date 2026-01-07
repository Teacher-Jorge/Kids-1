const letter1 = document.getElementById('letter1')
const letter2 = document.getElementById('letter2')
const letter3 = document.getElementById('letter3')
const letter4 = document.getElementById('letter4')
const letter5 = document.getElementById('letter5')

const appleImg = document.getElementById('apple-img')

appleImg.addEventListener('click', function() {
    const imgSound = document.getElementById('apple-sound')
    imgSound.play()
    
})

letter1.addEventListener('keyup', (e) => {
    if (letter1.value === "A" || letter1.value === "a") {
        letter1.style.backgroundColor = 'lime'
        letter1.style.color = 'fuchsia'
        const audio = document.getElementById('right')
        audio.play()
        letter2.focus()
    }
    else { letter1.style.backgroundColor = 'red'
           letter1.style.color = 'yellow' }
           const audio2 = document.getElementById('wrong')
           audio2.play()
})

letter2.addEventListener('keyup', (e) => {
    if (letter2.value === "P" || letter2.value === "p") {
        letter2.style.backgroundColor = 'lime'
        letter2.style.color = 'fuchsia'
        const audio = document.getElementById('right')
        audio.play()
        letter3.focus()
    }
    else { letter2.style.backgroundColor = 'red'
           letter2.style.color = 'yellow'
             const audio = document.getElementById('wrong')
           audio.play()
        }
})

letter3.addEventListener('keyup', (e) => {
    if (letter3.value === "P" || letter3.value === "p") {
        letter3.style.backgroundColor = 'lime'
        letter3.style.color = 'fuchsia'
        const audio = document.getElementById('right')
        audio.play()
        letter4.focus()
    }
    else { letter3.style.backgroundColor = 'red'
           letter3.style.color = 'yellow' 
           const audio = document.getElementById('wrong')
           audio.play()
        }
})

letter4.addEventListener('keyup', (e) => {
    if (letter4.value === "L" || letter4.value === "l") {
        letter4.style.backgroundColor = 'lime'
        letter4.style.color = 'fuchsia'
        const audio = document.getElementById('right')
        audio.play()
        letter5.focus()
    }
    else { letter4.style.backgroundColor = 'red'
           letter4.style.color = 'yellow'
             const audio = document.getElementById('wrong')
           audio.play()
        }
})

letter5.addEventListener('keyup', (e) => {
    if (letter5.value === "E" || letter5.value === "e") {
        letter5.style.backgroundColor = 'lime'
        letter5.style.color = 'fuchsia'
        const audio = document.getElementById('right2')
        audio.play()
        letter5.disabled = 'true'
    }
    else { letter5.style.backgroundColor = 'red'
           letter5.style.color = 'yellow'
             const audio = document.getElementById('wrong')
           audio.play()
        }
})
