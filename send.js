    // Grab elements
    const sendButton = document.getElementById("send-btn");
    const inputField = document.getElementById("user-input");
    const chatBox = document.getElementById("chat-container");
    const heroTitle = document.getElementById("hero-title");
    let firstMessageSent = false;
   


    // Predefined keyword responses
    const responses = [
        {
    keywords: ["about me", "tell me about yourself", "who are you", "who"],
    reply: ` <img src="images/Roro.jpeg" class="profile-2">
   👋 Rovince Marin, 23 years old
    🎓 From Batangas State University – JPLPC Malvar Campus
    📚 Currently a 4th-year BS Information Technology student, majoring in Business Analytics.
    💻 He has worked as a freelance web developer, helping students with their capstone projects. He specializes in responsive design and interactive user experiences, and enjoys building websites with creativity and personality.
    🎬 He also has extensive experience in the creative industry as a Senior Video Editor, with years of hands-on work and countless videos produced. He has collaborated with international content creators, a WNBA star, and CEOs, helping grow their brands through strong visuals and engaging content.    `
},
    {
  keywords: ["work experience", "work", "experience", "trabaho"],
  reply: ` <b> YourSalonSupport (Remote) | 2025 </b>
     <b> Senior Video Editor & Junior Quality Assurance </b>
    • Edit long-form videos, podcasts, and daily social media content to enhance audience engagement and brand presence.
    • Develop and implement video strategies that align with client goals and platform trends.
    • Collaborate with the team to maintain a consistent content pipeline and ensure timely delivery of high-quality edits.
    • Test and document features before and after deployment to ensure that the feature is working as intended.
    • Use QA testing software to ensure features are well-documented, clean, and organized.

     <b>Website Developer </b> (Remote) | 2022 - Current </b>
    • Designed and developed a full-featured web application as part of a capstone project.
    • Developed and designed all types of funnel content for clients.
    • Developed and designed websites using low/no-code platforms such as Framer and WordPress.

    MonsterTask Agency (Remote) | 2024 - 2026 </b>
    <b> Virtual Assistant</b>
    • Provide virtual assistance and video editing services for multiple client brands, focusing on growth and audience engagement.
    • Create, repurpose, and optimize video content tailored for social media platforms to help brands scale their online presence.
    • Collaborate with clients and internal teams to ensure consistent branding, timely delivery, and content strategy alignment.
    
    <b> Freelance Video Editor </b>
    • Created and edited short-form video clips for social media platforms to boost client engagement.
    • Worked directly with the agency owner to craft content strategies tailored to each client’s goals.
    • Edited and repurposed video clips into platform-specific content to boost brand presence.
    • Ensured consistent tone, pacing, and branding across all social media deliverables.

    <b>Sereni Parenting (Remote) | 2022-2024 </b>
    <b>Social Media Ads Video Editor </b>
    • Edit and produce engaging video and graphic content for a parenting brand focused on supporting families with ADHD kids in Australia.
    • Develop compelling hooks and storytelling strategies to educate, inspire, and retain viewers while enhancing brand growth.
    • Collaborate with the marketing team to align video content with overall campaign goals and audience targeting.
   `
},
 {
    keywords: ["skills", "expertise", "programming"],
    reply: `
    <b>💡 Technical Skills:</b>
    <img src="https://api.iconify.design/mdi-briefcase.svg" width="20" class="icon"> Project Management &nbsp;&nbsp;
    <img src="https://api.iconify.design/mdi-account-group.svg" width="20" class="icon"> Team Work &nbsp;&nbsp;
    <img src="https://api.iconify.design/mdi-video-outline.svg" width="20" class="icon"> Video & Creative Skills &nbsp;&nbsp;
    <img src="https://api.iconify.design/mdi-timer-outline.svg" width="20" class="icon"> Time Management &nbsp;&nbsp;
    <img src="https://api.iconify.design/mdi-adobe.svg" width="20" class="icon"> Creative Cloud Products &nbsp;&nbsp;
    <img src="https://api.iconify.design/mdi-file-document-outline.svg" width="20" class="icon"> Documentation &nbsp;&nbsp;
    <img src="https://api.iconify.design/mdi-account-tie.svg" width="20" class="icon"> Team Leadership &nbsp;&nbsp;
    <img src="https://api.iconify.design/mdi-lightbulb-on-outline.svg" width="20" class="icon"> Solution-oriented & Adaptable &nbsp;&nbsp;
    <img src="https://api.iconify.design/mdi-clipboard-text.svg" width="20" class="icon"> Attention to Detail<br>
    <b>🎓 Certifications:</b>
    <img src="https://api.iconify.design/mdi-school.svg" width="20" class="icon"> BITCON 
    <img src="https://api.iconify.design/mdi-school.svg" width="20" class="icon"> Networking Academy 
    <img src="https://api.iconify.design/mdi-school.svg" width="20" class="icon"> Pitch to the World
    <img src="https://api.iconify.design/mdi-school.svg" width="20" class="icon"> Zuitt Bootcamp<br>
    <b>🏆 Activities:</b>
    <img src="https://api.iconify.design/mdi-star.svg" width="20" class="icon"> Dean’s Lister &nbsp;&nbsp;
    <img src="https://api.iconify.design/mdi-map-marker-radius.svg" width="20" class="icon"> 25 badges in Trailhead Salesforce<br>
    <b>💻 Programming & Markup Languages:</b>
    <img src="https://api.iconify.design/mdi-language-html5.svg" width="20" class="icon"> HTML &nbsp;&nbsp;
    <img src="https://api.iconify.design/mdi-language-css3.svg" width="20" class="icon"> CSS &nbsp;&nbsp;
    <img src="https://api.iconify.design/mdi-tailwind.svg" width="20" class="icon"> Tailwind &nbsp;&nbsp;
    <img src="https://api.iconify.design/mdi-bootstrap.svg" width="20" class="icon"> Bootstrap
    <img src="https://api.iconify.design/mdi-language-javascript.svg" width="20" class="icon"> JavaScript &nbsp;&nbsp;
    <img src="https://api.iconify.design/mdi-react.svg" width="20" class="icon"> ReactJS (.jsx / TypeScript)
    <img src="https://api.iconify.design/mdi-nodejs.svg" width="20" class="icon"> Node.js &nbsp;&nbsp;
    <img src="https://api.iconify.design/mdi-language-javascript.svg" width="20" class="icon"> Vanilla JS
    <img src="https://api.iconify.design/mdi-language-php.svg" width="20" class="icon"> PHP &nbsp;&nbsp;
    <img src="https://api.iconify.design/mdi-language-python.svg" width="20" class="icon"> Python &nbsp;&nbsp;
    <img src="https://api.iconify.design/mdi-database.svg" width="20" class="icon"> SQL (DBMS)
    <img src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/openai.svg" width="20" class="icon"> GPT ( Assitance & Integration ) &nbsp;&nbsp;
    <img src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/n8n.svg" width="20" class="icon"> N8N ( basic workflows )
    `
  },
  {
  keywords: ["contact", "reach", "email", "phone"],
  reply: `
    <div style="display:flex; gap:20px; align-items:flex-start; padding:12px; border-radius:12px; max-width:400px;
            box-shadow:0 4px 20px rgba(0,0,0,0.5); background-color:#141414; color:#fff;">

    <!-- Profile Picture -->
    <div style="flex-shrink:0;">
        <img src="images/random.png" alt="Profile" class="profile">
    </div>

    <!-- Contact Info -->
    <div style="flex:1; display:flex; flex-direction:column; gap:10px; color:#fff; font-family:system-ui, sans-serif;">

        <!-- Header -->
        <div style="font-weight:bold; font-size:18px; color:#00e1ff;">Rovince L. Marin</div>
        <!-- Email -->
        <div style="display:flex; align-items:center; gap:8px;">
        <span style="font-size:18px;">📧</span>
        <span>rovincemarin09@gmail.com</span>
        </div>
        <!-- Phone -->
        <div style="display:flex; align-items:center; gap:8px;">
        <span style="font-size:18px;">📞</span>
        <span>0956-377-9060</span>
        </div>
        <!-- LinkedIn -->
        <div style="display:flex; align-items:center; gap:8px;">
        <span style="font-size:18px;">🔗</span>
        <a href="https://www.linkedin.com/in/rovince-marin-885727245/" target="_blank" 
            style="color:#00e1ff; text-decoration:none;">LinkedIn</a>
        </div>
        <!-- Resume -->
        <div style="display:flex; align-items:center; margin:0; padding:0;">
        <a href="Rovince_Marin_Resume.pdf" download style="padding:20px 10px; background:#00e1ff; color:#111; border-radius:8px; text-decoration:none; font-weight:bold; box-shadow:0 4px 12px rgba(0,0,0,0.3); line-height:0;">
            Download my Resume
        </a>
        </div>

    </div>
    </div>
    
  `
},
{
    keywords: ["projects", "websites", "develop"],
    reply: `<b>🚀 Projects</b>
        <b>IntelliHire – Capstone Project</b>
        <span style="opacity:0.8;">MERN Stack</span>
        <a href="https://intellihire-client.vercel.app/" target="_blank">
        https://intellihire-client.vercel.app/
        </a>
        <b>Project Overview</b>
        • AI-powered web-based recruitment system
        • Allows job seekers to apply for job openings easily
        • Uses AI to analyze and rank applications
        • Helps administrators manage hiring workflows efficiently
        • Improves decision-making using data-driven insights

        <hr style="border:0; border-top:1px solid #333;">
        <b>CIMS – Cemetery Information Management System</b>
        <span style="opacity:0.8;">PHP | JavaScript</span>
        <a href="http://marin-cims.infinityfreeapp.com/" target="_blank">
        Cemetery Information Management System For Sto Tomas City
        </a>
        <b>Project Overview</b>
        • Manages cemetery records digitally
        • Displays grave plots using an interactive Leaflet map
        • Shows plot location, status, and occupant details
        • Allows admins to update and maintain records easily
        • Improves record accuracy and operational efficiency
        <hr style="border:0; border-top:1px solid #333;">
        <b>PhotoStudio – Booking & Scheduling System</b>
        <span style="opacity:0.8;">PHP | JavaScript</span>
        <a href="https://moonlight-studio.rf.gd" target="_blank">
        PhotoStudio – Booking & Scheduling System
        </a>
        <b>Project Overview</b>
        • Web-based scheduling and booking system
        • Allows clients to schedule photo sessions online
        • Secure payment processing via PayPal integration
        • Admins manage bookings through an interactive dashboard
        • Improves workflow efficiency and payment handling

        <hr style="border:0; border-top:1px solid #333;">

        Would you like to get the credentails to access some of these projects?

    `,


    
    
  }
];


    // Function to add chat bubbles
    function addChatBubble(content, sender, isImage = false) {
        const bubble = document.createElement("div");
        bubble.classList.add("chat-bubble", sender === "user" ? "user-message" : "ai-message");

        if (isImage) {
            const img = document.createElement("img");
            img.src = content;
            img.classList.add("profile-2");
            bubble.appendChild(img);
        
        } else {
            // bubble.textContent = content;
            // bubble.innerHTML = content.replace(/\n/g, "<br>");
             bubble.innerHTML = content;
        }

        chatBox.appendChild(bubble);
        chatBox.scrollTop = chatBox.scrollHeight;
    }

    let lastTopic = null;
    
    const projectCredentials = {
    intellihire: `
    🔐 <b>IntelliHire – Demo Access</b><br><br>

    <b>User</b><br>
    Email: coffeescripttech@gmail.com<br>
    Password: MirandaFam@123<br>

    <b>Admin</b><br>
    Email: rovincemarin09@gmail.com<br>
    Password: Rovincemarin#14<br>
    `,
    cims: `
    🔐 <b>CIMS – Demo Access</b><br><br>

    <b>Admin</b><br>
    Email: ccis.santotomas@gmail.com<br>
    Password: Admin#123<br>
    `,
    photostudio: `
    🔐 <b>PhotoStudio – Demo Access</b><br><br>

    <b>User</b><br>
    Email: marinrovince3@gmail.com<br>
    Password: 123123<br><br>

    <b>Admin</b><br>
    Email: vincevince547@gmail.com<br>
    Password: 123qwe<br>
    `
};

  function generateAIResponse(userMessage) {
    const text = userMessage.toLowerCase().trim();

    // 1️⃣ Handle YES safely
    if (text === "yes" || text === "sure" || text === "okay" || text === "yep" || text === "yes please" || text === "yeah") {
        if (lastTopic === "projects") {
            return {
                content: `
                Which project would you like to see?
                <br>• IntelliHire
                <br>• CIMS
                <br>• PhotoStudio
                `,
                isImage: false
            };
        }

        return {
            content: "Got it 👍 What would you like to explore?",
            isImage: false
        };
    }

    // 2️⃣ Handle project selection
    if (lastTopic === "projects") {
        if (text.includes("intellihire")) {
            lastTopic = "intellihire_selected";
            return {
                content: `
                🔐 <b>IntelliHire Access</b><br><br>
                Demo credentials are available.<br>
                Type <b>reveal</b> to continue.
                `,
                isImage: false
            };
        }

        if (text.includes("cims")) {
            lastTopic = "cims_selected";
            return {
                content: `
                🔐 <b>CIMS Access</b><br><br>
                Demo credentials are available.<br>
                Type <b>reveal</b> to continue.
                `,
                isImage: false
            };
        }

        if (text.includes("photo")) {
            lastTopic = "photostudio_selected";
            return {
                content: `
                🔐 <b>PhotoStudio Access</b><br><br>
                Demo credentials are available.<br>
                Type <b>reveal</b> to continue.
                `,
                isImage: false
            };
        }
    }

    // 3️⃣ Reveal credentials (explicit action)
    if (text === "reveal") {
        if (lastTopic === "intellihire_selected") {
            lastTopic = null;
            return { content: projectCredentials.intellihire, isImage: false };
        }

        if (lastTopic === "cims_selected") {
            lastTopic = null;
            return { content: projectCredentials.cims, isImage: false };
        }

        if (lastTopic === "photostudio_selected") {
            lastTopic = null;
            return { content: projectCredentials.photostudio, isImage: false };
        }
    }

    // 4️⃣ Keyword-based responses (your existing logic)
    for (let item of responses) {
        for (let keyword of item.keywords) {
            if (text.includes(keyword)) {

                // set context only for projects/work
                if (
                    keyword.includes("project") ||
                    keyword.includes("work") ||
                    keyword.includes("develop")
                ) {
                    lastTopic = "projects";
                } else {
                    lastTopic = null;
                }

                return { content: item.reply, isImage: false };
            }
        }
    }

    // 5️⃣ Fallback
    return { content: `AI says: "${userMessage}"`, isImage: false };
}



    // Show typing indicator
    function showTyping() {
        const typingBubble = document.createElement("div");
        typingBubble.id = "typing-indicator";
        typingBubble.classList.add("chat-bubble", "ai-message");
        typingBubble.textContent = "AI is typing...";
        chatBox.appendChild(typingBubble);
        chatBox.scrollTop = chatBox.scrollHeight;
    }

    function hideTyping() {
        const bubble = document.getElementById("typing-indicator");
        if (bubble) bubble.remove();
    }

    // Handle sending messages
    function handleSendMessage(msg = null) {
        const message = msg || inputField.value.trim();
        if (!message) return;

        addChatBubble(message, "user");
        inputField.value = "";

        // First message: expand chat & change header
        if (!firstMessageSent) {
            firstMessageSent = true;
            heroTitle.textContent = "Welcome to my Portfolio";
            chatBox.style.transition = "max-height 0.5s ease";
            chatBox.style.maxHeight = "500px";
        }

        // Show typing
        showTyping();

        // AI response
        setTimeout(() => {
            hideTyping();
            const aiResponse = generateAIResponse(message);
            addChatBubble(aiResponse.content, "ai", aiResponse.isImage);
        }, 1000);
    }

    // Event listeners
    sendButton.addEventListener("click", () => handleSendMessage());
    inputField.addEventListener("keypress", (e) => {
        if (e.key === "Enter") handleSendMessage();
    });


// <-- Add this here -->
const suggestionButtons = document.querySelectorAll(".suggestions button");
suggestionButtons.forEach(button => {
    button.addEventListener("click", () => {
        const text = button.textContent.trim();
        handleSendMessage(text);
    });
});
