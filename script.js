let btn = document.querySelector("#btn")
let content = document.querySelector("#content")
let voice = document.querySelector("#voice")

function speak(text) {
    let text_speak = new SpeechSynthesisUtterance(text)
    text_speak.rate = 1
    text_speak.pitch = 1
    text_speak.volume = 1
    text_speak.lang = "hi-IN"
    window.speechSynthesis.speak(text_speak)
}

let hasGreeted = false

function wish() {
    if (hasGreeted) return
    let day = new Date()
    let hours = day.getHours()
    
    if (hours >= 0 && hours < 12) {
        speak("Good Morning Sir")
    } 
    else if (hours >= 12 && hours < 16) {
        speak("Good Afternoon Sir")
    } 
    else {
        speak("Good Evening Sir")
    }
    hasGreeted = true
}

let speechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
let recognition = speechRecognition ? new speechRecognition() : null

if (recognition) {
    recognition.onresult = (event) => {
        let currentIndex = event.resultIndex
        let transcript = event.results[currentIndex][0].transcript
        content.innerText = transcript
        takeCommand(transcript.toLowerCase())
    }

    recognition.onend = () => {
        btn.style.display = "flex"
        voice.style.display = "none"
    }
}

btn.addEventListener("click", () => {
    if (!recognition) {
        content.innerText = "Speech recognition is not supported"
        return
    }

    wish()
    recognition.start()
    btn.style.display = "none"
    voice.style.display = "block"
})

function takeCommand(message) {
    btn.style.display = "flex"
    voice.style.display = "none"

    if (message.includes("hello") || message.includes("hey")) {
        speak("hello sir, how can i help you ?")
    } 
    else if (message.includes("who are you") || message.includes("hu r u") || message.includes("who r u")) {
        speak("i am virtual assistant, created by you")
    } 
    else if (message.includes("open youtube")) {
        speak("opening youtube...")
        window.open("https://www.youtube.com/", "_blank")
    } 
    else if (message.includes("open google")) {
        speak("opening google...")
        window.open("https://www.google.com/", "_blank")
    } 
    else if (message.includes("open facebook")) {
        speak("opening facebook...")
        window.open("https://www.facebook.com/", "_blank")
    } 
    else if (message.includes("open whatsapp")) {
        speak("opening whatsapp...")
        window.open("https://web.whatsapp.com/", "_blank")
    } 
    else {
        speak(`this is what i found on internet regarding ${message}`)
        window.open(`https://www.google.com/search?q=${message}`, "_blank")
    }
}
