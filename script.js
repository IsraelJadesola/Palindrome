
const paliBtn = () => {
    let input = document.getElementById('paliInput').value
    input = input.toLowerCase()
    inputNew = input.split('').reverse().join('')
    if (!input) {
        paliDisplay.textContent = `Please input something`
    } else if (input === inputNew) {
        paliDisplay.textContent = `${input} is a Palindrome`
    } else {
        paliDisplay.textContent = `${input} is not a Palindrome`
    }
    console.log(inputNew)
}