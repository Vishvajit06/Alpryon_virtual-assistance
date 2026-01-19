let btn = document.querySelector("#btn");

let content = document.querySelector("#content");
let voice = document.querySelector("#voice");

function speak (text){
    let text_speak= new SpeechSynthesisUtterance(text);
    text_speak.rate=1;
    text_speak.pitch=1;
    text_speak.volume=1;
    text_speak.lang="hi-GB"
    window.speechSynthesis.speak(text_speak)
}

function greetMe(){
    let day= new Date();
    let hours = day.getHours();
    // console.log(hours);
    if(hours>=0 && hours<12){
        speak("good morning sir");
    }
    else if(hours>=12 && hours<16){
        speak("good afternoon sir");
    }
    else {
        speak("good evening sir");
    }
}
window.addEventListener('load',()=>{
    greetMe();
});

// function greetMe() {
//     let greeted = localStorage.getItem("greeted");

//     if (greeted) return; // already greeted → stop

//     let hours = new Date().getHours();

//     if (hours >= 0 && hours < 12) {
//         speak("Good morning sir");
//     } 
//     else if (hours >= 12 && hours < 16) {
//         speak("Good afternoon sir");
//     } 
//     else {
//         speak("Good evening sir");
//     }

//     // mark user as greeted
//     localStorage.setItem("greeted", "true");
// }

// // window.addEventListener("load", () => {
// //     greetMe();
// // });
// document.addEventListener("click", function autoGreet() {
//     greetMe();
//     document.removeEventListener("click", autoGreet);
// });

// // localStorage.removeItem("greeted"); 


let speechRecognition= window.SpeechRecognition || window.webkitSpeechRecognition;
let recoginition=  new speechRecognition();
recoginition.onresult=(event=>{
    let currentIndex =event.resultIndex;
   let transcript= event.results[currentIndex][0].transcript;
    content.textContent=transcript;
    takeComand(transcript.toLowerCase());
});
 
btn.addEventListener("click", () => {
    recoginition.start();
    btn.style.display="none";
    voice.style.display="block";
});



// function takeComand(message) {
//     message = message.toLowerCase().trim();
//     btn.style.display = "flex";
//     voice.style.display = "none";

//     if (message.includes("hello") || message.includes("hi")) {
//         speak("Hello sir, how can I help you");
//     } 
//     else if (message.includes("who are you")) {
//         speak("I am your virtual assistant, created by Vishvajit sir");
//     }
//     else if (message.includes("youtube")) {
//         speak("Opening YouTube");
//         window.open("https://www.youtube.com", "_blank");
//     }
//     else if (message.includes("google")) {
//         speak("Opening Google");
//         window.open("https://www.google.com", "_blank");
//     }
//     else if (message.includes("whatsapp")) {
//         speak("Opening WhatsApp Web");
//         window.open("https://web.whatsapp.com", "_blank");
//     }
//     else if (message.includes("time")) {
//         speak(new Date().toLocaleTimeString([], { hour: "numeric", minute: "numeric" }));
//     }
//     else if (message.includes("date")) {
//         speak(new Date().toLocaleDateString([], { day: "numeric", month: "long", year: "numeric" }));
//     }
//     else {
//         speak("This is what I found on Google regarding " + message);
//         window.open(`https://www.google.com/search?q=${encodeURIComponent(message)}`, "_blank");
//     }
// }


// function takeComand(message){
//      btn.style.display="flex";
//       voice.style.display="none";
//     if(message.includes("hello") || message.includes("hi")){
//         speak("hello sir, how can I help you");}
//         else if(message.includes("who are you")){
//             speak("i am your virtual assistant , created by vishvajit sir");
//         } 

//         else if(message.includes("open youtube")){
//             speak("openning youtube`");
//             window.open(`https://www.youtube.com`,"_blank");
//         }
//         else if(message.includes("open google")){
//             speak("openning google");
//             window.open(`https://www.google.com`,"_blank");
//         }
//         else if(message.includes("open facebook")){
//             speak("openning facebook");
//             window.open(`https://www.facebook.com`,"_blank");
//         }
//         else if(message.includes("open instagram")){
//             speak("openning instagram");
//             window.open(`https://www.instagram.com`,"_blank");
//         }
//         else if(message.includes("open github")){
//             speak("openning github");
//             window.open(`https://github.com`,"_blank");
//         }
//         else if(message.includes("open wikipedia")){
//             speak("openning wikipedia");
//             window.open(`https://www.wikipedia.org`,"_blank");
//         }
//         else if(message.includes("open twitter")){
//             speak("openning twitter");
//             window.open(`https://twitter.com`,"_blank");
//         }
//        else if (message.includes("open whatsapp")){
//         speak("opening whatsapp");
//         window.open("whatsapp://");  //open whatsapp application in pc
//        }

//          else if (message.includes("open vs code")){
//         speak("opening visual studio code");
//         window.open("visual studio code://");  //open whatsapp application in pc
//        }
//        else if (message.includes("time")){
//         let time = new Date().toLocaleString(undefined, {hour:"numeric", minute:"numeric"})
//         speak(time);
//     }
//         else if(message.includes("date")){
//             let date = new Date().toLocaleString(undefined, {day:"numeric", month:"long", year:"numeric"});
//             speak(date);
//         }
//         else{
//            let finalText= "this is what i found on google regarding  "+ message;
//               speak(finalText);
//                 window.open(`https://www.google.com/search?q=${message}`, "_blank")
//         }
//     }



    //     //  ONLY SEARCH WEBSITE ON GOOGLE
    //     else if (message.startsWith("open ")) {
    // let site = message.replace("open ", "").trim().toLowerCase();

    // const websites = {
    //     youtube: "https://www.youtube.com",
    //     google: "https://www.google.com",
    //     wikipedia: "https://www.wikipedia.org",
    //     github: "https://github.com",
    //     instagram: "https://www.instagram.com",
    //     facebook: "https://www.facebook.com",
    //     twitter: "https://twitter.com"
    //  };

    // if (websites[site]) {
    //     speak(`Opening ${site}`);
    //     window.open(websites[site], "_blank");
    // } 
    // // else if (site.includes(".")) {
    // //     window.open(`https://${site}`, "_blank");
    // // }
    // else {
    //     let finalText =`this is what i found on google regarding  ${site}`;
    //     speak(finalText);
    //       window.open(
    //         `https://www.google.com/search?q=${encodeURIComponent(site)}`,
    //         "_blank"
    //     );
        // window.open(`https://www.google.com/search?q=${site}`, "_blank");
        // speak(`Searching ${site} on Google`);
        // window.open(`https://www.google.com/search?q=${site}`, "_blank");
//     }

// }




        // HANDLE OPENING WEBSITES WHICH HAVE .COM
    //      else if (message.startsWith("open ")) {
    //     let site = message.replace("open ", "").trim();
    //     speak(`Opening ${site}`);
    //     window.open(`https://www.${site}.com`, "_blank");
    // }

  // IT ONLY OPENS WEBSITES THAT HAVE MENTIONS

        // else if(message.includes("open youtube")|| message.includes("youtube")){
        //     speak("openning youtube`");
        //     window.open(`https://www.youtube.com`,"_blank");
// }
// }

