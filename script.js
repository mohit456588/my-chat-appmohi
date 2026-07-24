// Firebase Config (Firebase Console se Copy karein)
const const firebaseConfig = {
    apiKey: "AIzaSyCjWYhyGaxeTFIpr-88cC-UMQiKguvB3r8",
    authDomain: "mychatapp-f3d0b.firebaseapp.com",
    projectId: "mychatapp-f3d0b",
    storageBucket: "mychatapp-f3d0b.firebasestorage.app",
    messagingSenderId: "353028496228",
    appId: "1:353028496228:web:853a6c4cc6ec62c3ec3871",
    measurementId: "G-81W5DKBZ10"
  };

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const database = firebase.database();

// Message Send karna
function sendMessage() {
    const username = document.getElementById("username").value.trim();
    const message = document.getElementById("messageInput").value.trim();

    if (username === "" || message === "") {
        alert("Naam aur Message dono bharein!");
        return;
    }

    database.ref("messages").push({
        sender: username,
        text: message,
        timestamp: Date.now()
    });

    document.getElementById("messageInput").value = "";
}

// Realtime Messages Receive karna
database.ref("messages").on("child_added", (snapshot) => {
    const data = snapshot.val();
    const messagesDiv = document.getElementById("messages");

    const msgElement = document.createElement("div");
    msgElement.classList.add("message-box");
    msgElement.innerHTML = `<strong>${data.sender}:</strong> ${data.text}`;

    messagesDiv.appendChild(msgElement);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
});
