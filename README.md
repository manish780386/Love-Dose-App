# ❤️ Love Dose – Romantic Message Generator App

Love Dose is a modern **React Native mobile application** that helps users instantly generate beautiful, romantic, and heartfelt messages for their crush or loved ones.

The user simply enters their **name** and their **crush’s name**, and the app automatically generates **100+ unique love templates** with an advanced UI design.
Each template is dynamically personalized and can be **shared directly** with one tap.

This project focuses on:

* Clean UI
* Smooth animations
* Modern gradients
* Reusable components
* Professional app structure

Perfect for beginners and intermediate developers learning **React Native + UI design + Navigation + Dynamic Templates**.

---

## 🚀 Features

### ✨ Core Features

* User Name Input
* Crush Name Input
* 100+ Unique Love Templates
* Dynamic Name Replacement
* No template repetition
* Instant generation

### 🎨 UI Features

* Advanced Gradient Design
* Glassmorphism Cards
* Smooth Shadows
* Modern Layout
* Responsive UI
* Footer section

### 📲 App Features

* Share messages (WhatsApp, Instagram, etc.)
* Scrollable cards
* Clean typography
* Fast performance
* Works on Android & iOS

---

## 📸 How It Works

### Step 1

Enter:

* Your Name
* Crush Name

### Step 2

Tap **Generate Love Dose**

### Step 3

App shows:

* Personalized romantic templates
* Tap Share → send anywhere

Example:

> "Tumhari ek smile mera poora din bana deti hai, Priya ❤️"

---

## 🛠 Tech Stack

* React Native
* Expo
* React Navigation
* Linear Gradient
* Vector Icons
* Share API
* Modern CSS Styling

---

## 📦 Installation Guide

### 1️⃣ Create project

```bash
npx create-expo-app LoveDose
cd LoveDose
```

### 2️⃣ Install libraries

```bash
npm install @react-navigation/native
npm install @react-navigation/native-stack
npm install react-native-safe-area-context
npm install react-native-screens
npm install react-native-gesture-handler
npm install react-native-reanimated
npm install expo-linear-gradient
npm install react-native-vector-icons
```

### 3️⃣ Start app

```bash
npm start
```

Press:

* a → Android
* i → iOS

---

## 📁 Project Structure

```
LoveDose
│
├── components
│   ├── CustomButton.js
│   ├── Footer.js
│   ├── TemplateCard.js
│
├── navigation
│   └── StackNavigator.js
│
├── screens
│   ├── InputScreen.js
│   └── TemplateScreen.js
│
├── utils
│   └── templates.js
│
├── App.js
└── package.json
```

---

## 🧠 How Templates Work

All templates are stored in:

```
utils/templates.js
```

Example:

```js
"Tumhari ek smile mera poora din bana deti hai, {crush}."
```

The `{crush}` placeholder is automatically replaced with the user’s crush name.

---

## 🎯 Learning Goals

This project helps you learn:

* React Native basics
* Navigation setup
* Reusable components
* Dynamic string replacement
* Advanced styling
* Share functionality
* Clean folder architecture

---

## 🔮 Future Improvements (Optional)

You can add:

* ❤️ Favorite templates
* 🔍 Search messages
* 📂 Categories (Cute / Romantic / Shayari)
* 🌙 Dark mode
* 🎵 Background music
* 📤 Copy to clipboard
* 🖼 Background themes

---

## ❤️ Made With Love

Created to practice React Native and build a fun, modern mobile app for sharing feelings easily.

If you like this project, ⭐ star the repo and share with friends.

Happy Coding 🚀
