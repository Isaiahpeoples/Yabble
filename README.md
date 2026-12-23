<p align="center">
  <img src="https://online-project-images.s3.us-east-2.amazonaws.com/yabble/Yabble.svg" height="55%" width="55%" alt="Yabble Logo"/>
</p>

<div align="center" id="toc">
  <ul style="list-style: none">
	<summary>
  	<h1>💬 Yabble</h1>
	</summary>
  </ul>
</div>

<div align="center">

[![Version](https://img.shields.io/badge/version-6.0.0-white.svg)](https://github.com/Isaiahpeoples/Yabble)
[![Built With](https://img.shields.io/badge/Built_with-MERN_Stack-white)](https://www.mongodb.com/mern-stack)
[![Socket.io](https://img.shields.io/badge/Realtime-Socket.io-white)](https://socket.io/)
[![Tailwind CSS](https://img.shields.io/badge/Styled_with-TailwindCSS-white)](https://tailwindcss.com/)
[![DaisyUI](https://img.shields.io/badge/UI-DaisyUI-white)](https://daisyui.com/)
[![JWT](https://img.shields.io/badge/Auth-JWT-white)](https://jwt.io/)
[![State](https://img.shields.io/badge/State-Zustand-white)](https://github.com/pmndrs/zustand)

[![Maintenance](https://img.shields.io/badge/Maintained-yes-brightgreen.svg)](https://github.com/Isaiahpeoples/Yabble/graphs/commit-activity)
[![Live](https://img.shields.io/badge/Live-Demo-brightgreen)](https://yabble-production.up.railway.app/)

</div>
<br/>

## 🗨️ Project Overview

**Yabble** is a full-stack chat application with real-time messaging, online indicators, image sharing, and JWT authentication. The inbox shows recent conversations, unread counts, and contact search.

<br/>

## 🚀 Technologies Used

| Technology     	| Purpose                                                                  	|
|--------------------|------------------------------------------------------------------------------|
| **MongoDB**    	| Database for users, messages, and conversation state.                   	|
| **Express.js** 	| REST API for auth, profiles, and messages.                              	|
| **React**      	| Frontend library for the chat interface.                                	|
| **Node.js**    	| Backend runtime.                                                        	|
| **Socket.io**  	| Real-time messages and online presence.                                 	|
| **TailwindCSS**	| Utility-first styling.                                                  	|
| **DaisyUI**    	| UI components and themes.                                               	|
| **JWT**        	| Cookie-based authentication.                                            	|
| **Zustand**    	| Client state for auth, chat, and theme.                                 	|
| **Cloudinary** 	| Profile photo and chat image uploads.                                   	|

<br/>

## 📑 Key Features

- 🔐 **Authentication** — Sign up, sign in, and a one-click Demo User login.
- 💬 **Real-time messaging** — Live updates, image attachments, and date-grouped history.
- 👥 **Inbox** — Contact search, last-message previews, unread counts, and online status.
- 📱 **Responsive chat** — Contact list on small screens, then a full-width conversation view.
- 🖼️ **Profiles** — Update your photo and display name.
- 🎨 **Themes** — Light, dark, sunset, night, forest, and luxury.

<br/>

## 📸 Screenshot

![Yabble Screenshot](https://online-project-images.s3.us-east-2.amazonaws.com/yabble/Yabble-1.png)

<br/>

## 🧪 Try the demo

1. Open the [live demo](https://yabble-production.up.railway.app/).
2. Click **Demo User** under Sign in.
3. Open a conversation, send a message, and try search, themes, and the profile page.

You can also sign in manually with `demouser@test.com` / `test12345`.

<br/>

## 🔧 Installation & Setup

1. **Clone the repository**:
```bash
git clone https://github.com/Isaiahpeoples/Yabble.git
cd Yabble
```

2. **Install dependencies**:
```bash
npm install --prefix backend
npm install --prefix frontend
```

3. **Copy `backend/.env.example` to `backend/.env` and fill in the values**:
```bash
MONGODB_URI=...
PORT=5001
JWT_SECRET=...

CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...

NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

4. **Seed demo users and conversations**:
```bash
npm run seed
```

5. **Start the backend and frontend in separate terminals**:
```bash
npm run dev:backend
npm run dev:frontend
```

The app runs at [http://localhost:5173](http://localhost:5173).

For Railway, keep the service root at the repository root so the frontend can be built and served by the backend. Set `NODE_ENV=production` and `CLIENT_URL` to the public Railway URL.

<br/>

## 📂 Project Structure

- **/backend** — Express API, Socket.io, MongoDB models, and seed data
- **/frontend** — React client with Zustand, Tailwind, and DaisyUI

<br/>

## 🌐 Live Demo

Check out the live version:  
👉 [Yabble Live Demo](https://yabble-production.up.railway.app/)

<br/>

## ⭐️ Support

If you found this project helpful or interesting, please consider giving it a **⭐️ Star**!  
Your support boosts the project’s visibility and helps it grow.
**Thank You! 🙏**