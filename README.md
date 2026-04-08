# Tree to Command Generator

A fast, minimal, and powerful developer tool that converts **directory tree structures** into executable **Bash / CMD commands** instantly.

---

## 🚀 Features

* 🌳 Convert tree structure → terminal commands
* ⚡ Instant parsing with accurate `cd ..` handling
* 🧹 Ignores comments (`# like this`)
* 📋 One-click copy to clipboard
* 🎨 Clean UI with dark mode support
* 💻 Works for Bash (Linux/macOS) and easily extendable for CMD/PowerShell

---

## 📸 Preview

![App Preview](public/preview.png)

---

## 🧠 Example

### Input

```
Inkpad_Webapp/
├── client/
│   └── public/
│       └── preview.png
├── server/
├── README.md
└── LICENSE
```

### Output

```bash
mkdir Inkpad_Webapp
cd Inkpad_Webapp
mkdir client
cd client
mkdir public
cd public
touch preview.png
cd ..
cd ..
mkdir server
cd server
cd ..
touch README.md
touch LICENSE
cd ..
```

---

## 🛠️ Tech Stack

* HTML5
* CSS3
* Vanilla JavaScript

---

## 📂 Project Structure

```
tree-generator/
├── index.html
├── style.css
├── script.js
└── public/
    ├── preview.png
    ├── favicon-dark.png
    └── favicon-light.png
```

---

## 🌐 Live Demo

> [Live Link](https://thinakaranmanokaran.github.io/tree-generator/)

---

## ⚙️ How to Use

1. Paste your folder tree structure
2. Click **Generate Commands**
3. Copy and run in your terminal

---

## 🔮 Future Improvements

* 🔄 Bash / CMD / PowerShell toggle
* 📦 Download as `.sh` / `.bat`
* 🌳 Visual tree preview UI
* 🧠 AI-based structure generator

---

## 👨‍💻 Author

**Thinakaran Manokaran**
🌐 [https://thinakaran.dev/](https://thinakaran.dev/)

---

## 📄 License

This project is licensed under the MIT License.

---

## ⭐ Support

If you like this project, give it a ⭐ on GitHub and share it with developers 🚀
