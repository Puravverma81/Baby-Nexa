let btn=document.querySelector('#btn')
let content=document.querySelector('#content')
let voice=document.querySelector("#voice")

function speak(text){
    let text_speak =new SpeechSynthesisUtterance(text)
    text_speak.rate=1
    text_speak.pitch=1
    text_speak.volume=1
    text_speak.lang="hi- GB"
    window.speechSynthesis.speak(text_speak)
}
 
function wishMe(){
    let day=new Date ()
    let hours=day.getHours()
    if(hours>=0 && hours<12){
        speak("GoodMorning Purav")
    }
    else if(hours>=12 && hours < 16){
     speak("GoodAfternoon Purav")
    }else{
        speak("GoodEvening Purav")
    }
}
 
//window.addEventListener('load' ,()=>{
   // wishMe()
//})

let speechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
let recognition = new speechRecognition()
recognition.onresult = (event)=>{
    let currentindex = event.resultIndex
    let transcript = event.results[currentindex][0].transcript
    content.innerText=transcript
  takeCommand(transcript.toLowerCase())
}

btn.addEventListener("click" ,()=>{
    recognition.start()
    btn.style.display="none"
    voice.style.display="block"
})
function takeCommand(message){
    btn.style.display="flex"
    voice.style.display="none"

    if(message.includes("hello") ||message.includes("nexa")|| message.includes("hey")){
        speak("Hello sir , What can I help you ?")
    }
    else if(message.includes("who are you")){
        speak("I m nexa ,a virtual assistant , created by Purav Sir")
    }else if(message.includes("open youtube")){
        speak("opening youtube")
        window.open("https://www.youtube.com/")
    }
    else if(message.includes("open google gemini")){
        speak("opening google gemini")
        window.open("https://gemini.google.com/")
    }
    else if(message.includes("open instagram")){
        speak("opening instagram")
        window.open("https://www.instagram.com/")
    }
    else if(message.includes("good morning")){
        speak("Goodmorning Sir")
    }
    else if(message.includes("good afternoon")){
        speak("Goodafternoon")
    }
    else if(message.includes("good night")){
        speak("goodnight sir , have a sweet dreams")
    }
    else if(message.includes("weather")){
        speak("open weather forecasting")
        window.open("https://www.accuweather.com/")
    }
    else if(message.includes("calculator")){
        speak("opening calculator")
        window.open("calculator://")
    }
    else if(message.includes("time")){
        let time=new Date().toLocaleString(undefined,{hour:"numeric",minute:"numeric"})
        speak(time)
    }
    else if(message.includes("date")){
        let date=new Date().toLocaleString(undefined,{day:"numeric",month:"short",year:"numeric"})
        speak(date)
    }
    else if(message.includes("thank")){
        speak("My pleasure")
    }
    else {
        let finaltext="this is what i found on internet regarding" + message.replace("nexa","")||message.replace("nexa","")
        speak(finaltext)
        window.open(`https://www.google.com/search?q=${message.replace("nexa","")}`,"_blank")
    }
    
}
