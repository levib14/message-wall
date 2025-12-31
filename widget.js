// 1. CONFIGURATION
// Replace the URL below with your own Firebase Realtime Database URL.
// IMPORTANT: Your URL MUST end with "/message.json" for the widget to read it correctly.
const url = "https://YOUR_PROJECT_ID-default-rtdb.firebaseio.com/message.json";

// 2. FETCH DATA
// This connects to the cloud and downloads the current message text.
const req = new Request(url);
const rawData = await req.loadString(); 

// 3. CLEAN THE TEXT
// This logic removes JSON formatting (like quotes and brackets) 
// to ensure only the plain message is displayed on the screen.
let message = rawData.replace(/[{}":]/g, "").replace("message", "").trim();

// Fallback if no message is found in the database
if (!message || message === "null") {
  message = "Waiting for a message... ❤️";
}

// 4. CREATE THE WIDGET UI
const w = new ListWidget();

// Background Color: Using a bright blue hex code
w.backgroundColor = new Color("#4facfe");

// Vertical Centering: Add flexible space at the top
w.addSpacer(); 

// Header Section
const header = w.addText("MESSAGE FROM NAME");
header.font = Font.systemFont(10);
header.textColor = Color.white();
header.textOpacity = 0.6;
header.centerAlignText();

// Message Section
const t = w.addText(message);
t.font = Font.boldSystemFont(22); 
t.textColor = Color.white();
t.centerAlignText();
t.minimumScaleFactor = 0.5; // Shrinks text if the message is too long

// Vertical Centering: Add flexible space at the bottom
w.addSpacer(); 

// 5. FINALIZE
// This hands the layout over to the iOS Home Screen.
Script.setWidget(w);
Script.complete();

// Preview the widget when running inside the Scriptable app
w.presentSmall();
