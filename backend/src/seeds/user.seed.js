import { config } from "dotenv";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import path from "path";
import { fileURLToPath } from "url";
import { connectDB } from "../lib/db.js";
import cloudinary from "../lib/cloudinary.js";
import User from "../models/user.model.js";
import Message from "../models/message.model.js";

config();

const DEMO_PASSWORD = "test12345";
const CONTACT_PASSWORD = "123456";
const __dirname = path.dirname(fileURLToPath(import.meta.url));

const demoUser = {
  email: "demouser@test.com",
  fullName: "Demo User",
  password: DEMO_PASSWORD,
  profilePic: "/demo-avatar.jpg",
};

const seedUsers = [
  {
    email: "louis.bradley@example.com",
    fullName: "Louis Bradley",
    password: CONTACT_PASSWORD,
    profilePic: "https://res.cloudinary.com/dzbr13v9f/image/upload/v1746170137/fzz3el40e0urmygsppig.jpg",
  },
  {
    email: "courtney.simmons@example.com",
    fullName: "Courtney Simmons",
    password: CONTACT_PASSWORD,
    profilePic: "https://res.cloudinary.com/dzbr13v9f/image/upload/v1746171679/jiagfksxhpr1huvrt4bn.jpg",
  },
  {
    email: "paul.woods@example.com",
    fullName: "Paul Woods",
    password: CONTACT_PASSWORD,
    profilePic: "https://res.cloudinary.com/dzbr13v9f/image/upload/v1746172045/j7gq5drzosi5hzmbmaxf.jpg",
  },
  {
    email: "felecia.sutton@example.com",
    fullName: "Felecia Sutton",
    password: CONTACT_PASSWORD,
    profilePic: "https://res.cloudinary.com/dzbr13v9f/image/upload/v1746172522/dxvytedzchy089yeydj1.jpg",
  },
  {
    email: "cameron.gray@example.com",
    fullName: "Cameron Gray",
    password: CONTACT_PASSWORD,
    profilePic: "https://res.cloudinary.com/dzbr13v9f/image/upload/v1746173298/phx45a0in6uarm7gt0cw.jpg",
  },
  {
    email: "vanessa.ruiz@example.com",
    fullName: "Vanessa Ruiz",
    password: CONTACT_PASSWORD,
    profilePic: "https://res.cloudinary.com/dzbr13v9f/image/upload/v1746173555/v24m5gp2jv3npv3cla7h.jpg",
  },
  {
    email: "robin.james@example.com",
    fullName: "Robin James",
    password: CONTACT_PASSWORD,
    profilePic: "https://res.cloudinary.com/dzbr13v9f/image/upload/v1746174391/jf9q1lsloyipxbgwfxji.jpg",
  },
  {
    email: "craig.arnold@example.com",
    fullName: "Craig Arnold",
    password: CONTACT_PASSWORD,
    profilePic: "https://res.cloudinary.com/dzbr13v9f/image/upload/v1746174637/p9pso11pgqcs7attvctt.jpg",
  },
  {
    email: "philip.watkins@example.com",
    fullName: "Philip Watkins",
    password: CONTACT_PASSWORD,
    profilePic: "https://res.cloudinary.com/dzbr13v9f/image/upload/v1746175298/ttfvchphhmgtbm3e1la3.jpg",
  },
];

const seedConversations = [
  {
    email: "louis.bradley@example.com",
    unread: true,
    messages: [
      { from: "them", text: "Hey" },
      {
        from: "them",
        text: "Were you still interested in buying the PS5? Selling price is still $300 w/ Spider-Man 2 included. Let me know if you're still interested.",
      },
    ],
  },
  {
    email: "courtney.simmons@example.com",
    messages: [
      { from: "them", text: "Hey I am running late. Major traffic... I will meet up with y'all in a few." },
      { from: "demo", text: "Okay. No rush drive safely. See you soon." },
    ],
  },
  {
    email: "paul.woods@example.com",
    messages: [
      {
        from: "them",
        text: "Can you swing by the store and get some cups and some ice? More people are showing up. Looks like it is going to be packed tonight.",
      },
      { from: "demo", text: "Yeah. I can grab them on the way. I am about to head there soon." },
      { from: "them", text: "Perfect. Tonight is going to be so fun. Call me when you're close" },
    ],
  },
  {
    email: "felecia.sutton@example.com",
    unread: true,
    messages: [
      { from: "them", text: "Just woke up" },
      { from: "them", text: "Are you already there? I am getting ready now" },
      {
        from: "demo",
        text: "I have been getting ready as well. I am about to head there now. It just started so you are good on time.",
      },
      {
        from: "them",
        text: "K 'll be a bit late but I'll be there. I was so tired after work I have to tell you what happened today later lol",
      },
    ],
  },
  {
    email: "cameron.gray@example.com",
    messages: [
      { from: "them", text: "He" },
      { from: "them", text: "Hey*" },
      { from: "them", text: "Typo... But did you catch the new episode last night? I can't believe that ending!" },
      { from: "demo", text: "I haven't watched it yet. No spoilers until I find time to look at it!" },
    ],
  },
  {
    email: "vanessa.ruiz@example.com",
    messages: [
      { from: "them", text: "Okay, we’ve got one week until Zoe’s birthday. Are we still doing the surprise party?" },
      { from: "demo", text: "100% yes! She has no clue 😎 Did we land on a theme?" },
      { from: "them", text: "Throwback 90s??! Think neon, mixtapes, and terrible boy band posters 😂" },
      { from: "demo", text: "YES! I’m bringing a disposable camera and a boombox" },
      { from: "them", text: "Perfect 😂 I’ll handle decorations and snacks. Can you grab the cake?" },
      { from: "demo", text: "On it. I’ll order one with “Zoe, you’re da bomb 💣” in icing lol" },
      { from: "them", text: "kk I’ll text her roommate to make sure she brings Zoe to the park at 4:30 sharp." },
      { from: "demo", text: "Got it. I’ll rally the group chat and tell everyone to get there by 4." },
      { from: "them", text: "Teamwork 🙌 Let’s make this the birthday she never forgets!" },
      { from: "demo", text: "Operation Surprise Zoe is officially in motion" },
    ],
  },
  {
    email: "robin.james@example.com",
    messages: [
      {
        from: "them",
        text: "Hey… do you have a minute? I’m just really overwhelmed right now. Everything feels like it’s falling apart.",
      },
      { from: "demo", text: "Of course. I’m here for you. What’s going on?" },
      {
        from: "them",
        text: "Work is insane, my finances are a mess, and I just feel like I can’t breathe lately. I keep praying but… I’m not hearing anything back.",
      },
      {
        from: "demo",
        text: "That’s so hard. I’m really sorry you're feeling this way. Just know you’re not alone in this—God is still holding you even in the silence. One verse that helps me when everything feels like too much is Jeremiah 29:11",
      },
      {
        from: "demo",
        text: "\"‘For I know the plans I have for you,’ declares the Lord, ‘plans to prosper you and not to harm you, plans to give you a hope and a future.’\"",
      },
      {
        from: "them",
        text: "That’s actually the verse I had on my wall in college. I kind of forgot about it. Thanks for reminding me. That hit me more than I expected!",
      },
    ],
  },
  {
    email: "craig.arnold@example.com",
    messages: [
      {
        from: "them",
        text: "Okay, I finally got that sorting algorithm to work 🙌 Why is debugging so satisfying once it actually runs? lol",
      },
      { from: "demo", text: "That feeling when the error disappears is better than coffee lol" },
      { from: "demo", text: "What language are you working in?" },
      {
        from: "them",
        text: "Python! I’ve been playing around with data structures lately. It’s like solving puzzles every time I try something.",
      },
      { from: "demo", text: "Totally agree 😂 I’ve been doing some front-end stuff—React is actually kind of fun once you get into it." },
      { from: "them", text: "Oooh nice. I want to learn more JavaScript eventually" },
      { from: "demo", text: "We should build something together? Even just a fun little app or game." },
      { from: "them", text: "I’m down. Let's build like a motivational quote generator that roasts you at the same time 😂" },
      { from: "demo", text: "Deal" },
    ],
  },
  {
    email: "philip.watkins@example.com",
    messages: [
      { from: "them", text: "Random thought: ducks are wildly underrated" },
      { from: "demo", text: "Where did that come from?" },
      { from: "them", text: "I saw one just chilling in a puddle like it owned the world. No stress. Just vibes. Ducks have it figured out." },
      { from: "demo", text: "Honestly… you're not wrong" },
      { from: "demo", text: "They can swim, fly, AND walk. That’s like the duck version of a triple threat." },
      { from: "them", text: "Exactly! And have you seen how they waddle?? It’s like watching someone in flip-flops trying to look cool." },
      { from: "demo", text: "No argument." },
      { from: "them", text: "I’m telling you. Ducks are the philosophers of the animal kingdom. Unbothered and deeply whimsical." },
      { from: "demo", text: "New life goal: be more like ducks." },
      { from: "them", text: "Quack wisely, my friend." },
    ],
  },
];

const upsertUser = async (userData) => {
  const hashedPassword = await bcrypt.hash(userData.password, 10);
  return User.findOneAndUpdate(
    { email: userData.email },
    {
      email: userData.email,
      fullName: userData.fullName,
      password: hashedPassword,
      profilePic: userData.profilePic,
    },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );
};

const seedDatabase = async () => {
  try {
    await connectDB();

    try {
      const avatarPath = path.join(__dirname, "../../../frontend/public/demo-avatar.jpg");
      const uploadResponse = await cloudinary.uploader.upload(avatarPath);
      demoUser.profilePic = uploadResponse.secure_url;
    } catch (error) {
      console.log("Could not upload demo avatar, using local fallback:", error.message);
    }

    const demo = await upsertUser(demoUser);
    const contacts = [];

    for (const user of seedUsers) {
      contacts.push(await upsertUser(user));
    }

    const contactByEmail = Object.fromEntries(contacts.map((user) => [user.email, user]));
    let startTime = Date.now() - 1000 * 60 * 60 * 30;

    for (const conversation of seedConversations) {
      const contact = contactByEmail[conversation.email];
      const existingCount = await Message.countDocuments({
        $or: [
          { senderId: demo._id, receiverId: contact._id },
          { senderId: contact._id, receiverId: demo._id },
        ],
      });

      if (existingCount > 0) {
        await Message.updateMany(
          {
            $or: [
              { senderId: demo._id, receiverId: contact._id },
              { senderId: contact._id, receiverId: demo._id },
            ],
          },
          { $set: { seen: true } }
        );

        if (conversation.unread) {
          const lastIncoming = await Message.findOne({
            senderId: contact._id,
            receiverId: demo._id,
          }).sort({ createdAt: -1 });

          if (lastIncoming) {
            lastIncoming.seen = false;
            await lastIncoming.save();
          }
        }

        continue;
      }

      const docs = conversation.messages.map((message, index) => {
        const fromDemo = message.from === "demo";
        const isLast = index === conversation.messages.length - 1;
        return {
          senderId: fromDemo ? demo._id : contact._id,
          receiverId: fromDemo ? contact._id : demo._id,
          text: message.text,
          seen: conversation.unread && isLast && !fromDemo ? false : true,
          createdAt: new Date(startTime + index * 1000 * 60 * 4),
          updatedAt: new Date(startTime + index * 1000 * 60 * 4),
        };
      });

      await Message.insertMany(docs);
      startTime += conversation.messages.length * 1000 * 60 * 4 + 1000 * 60 * 20;
    }

    console.log("Database seeded successfully");
  } catch (error) {
    console.error("Error seeding database:", error);
  } finally {
    await mongoose.connection.close();
  }
};

seedDatabase();
