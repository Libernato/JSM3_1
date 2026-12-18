const gmailInput = document.querySelector('#gmail_input')
const gmailButton = document.querySelector('#gmail_button')
const gmailResult = document.querySelector('#gmail_result')

const gmailRegex = /^[a-zA-z0-9._%+-]+@gmail\.com$/

gmailButton.addEventListener('click', () => {
  if(gmailRegex.test(gmailInput.value.trim())) {
    gmailResult.textContent = "OK"
    gmailResult.style.color = 'green'
  } else {
    gmailResult.textContent = "NOT OK"
    gmailResult.style.color = 'red'
    
  }
})

const childBlock = document.querySelector('.child_block')
const parentBlock = document.querySelector('.parent_block')

let blockPos = 0

const moveBlock = () => {
  if(blockPos < 448) {
    blockPos++
    childBlock.style.left = `${blockPos}px`
    requestAnimationFrame(moveBlock)
  }
}

moveBlock()