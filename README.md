# 🎓 BunkBuddy – Smart Attendance Calculator

BunkBuddy is a responsive web-based attendance calculator that helps students track their attendance, calculate safe bunk allowances, and understand how many consecutive classes they need to attend to reach the required 75% attendance.

## 🚀 Features

### Attendance Calculator
- Enter total classes held and classes attended.
- Calculate attendance percentage instantly.
- Calculate the maximum number of classes that can safely be missed while maintaining at least 75% attendance.
- Calculate the number of consecutive classes required to recover to 75% attendance.

### Input Validation
- Prevents empty inputs.
- Rejects negative numbers.
- Rejects decimal values.
- Prevents attended classes from exceeding total classes.
- Rejects zero total classes.

### Multiple Subjects Tracker
- Add multiple subjects.
- Track attendance separately for each subject.
- View individual attendance percentages.
- Get bunk and recovery recommendations for every subject.
- Remove subjects when needed.

### User Interface
- Responsive design for desktop, tablet and mobile.
- Live attendance updates.
- Visual attendance progress bar.
- Interactive buttons and result messages.

## 🛠️ Technologies Used

- HTML5 – Semantic page structure.
- CSS3 – Styling, Flexbox, Grid and responsive design.
- JavaScript – Attendance calculations, validation and DOM manipulation.

## 📂 Project Structure

```text
AscentLabs_BunkBuddy/
│
├── index.html
├── style.css
├── script.js
├── README.md
└── screenshots/
    ├── desktop.png
    └── mobile.png
```

The screenshots folder will contain actual screenshots of the completed application.

## ⚙️ How to Run Locally

1. Clone this repository:

```bash
git clone https://github.com/YOUR-USERNAME/AscentLabs_BunkBuddy.git
```

2. Open the project folder:

```bash
cd AscentLabs_BunkBuddy
```

3. Open the folder in Visual Studio Code.

4. Open `index.html` using the Live Server extension.

5. The BunkBuddy application will open in your browser.

You can also open `index.html` directly in a modern web browser.

## 🧮 Attendance Calculation Logic

The required attendance percentage is 75%.

### Attendance Percentage

```text
Attendance = (Attended Classes / Total Classes) × 100
```

### Safe Bunk Calculation

When attendance is at or above 75%:

```text
Safe Bunks = floor((4 × Attended - 3 × Total) / 3)
```

### Recovery Calculation

When attendance is below 75%:

```text
Required Classes = 3 × Total - 4 × Attended
```

These calculations ensure attendance stays at or reaches the required 75% threshold.

## 🧪 Sample Test Cases

| Total | Attended | Attendance | Expected Result |
|---:|---:|---:|---|
| 40 | 30 | 75% | 0 safe bunks |
| 40 | 20 | 50% | Attend 40 classes |
| 40 | 35 | 87.5% | 6 safe bunks |
| 100 | 74 | 74% | Attend 4 classes |
| 100 | 76 | 76% | 1 safe bunk |
| 50 | 50 | 100% | 16 safe bunks |

## 📸 Screenshots

Screenshots of the desktop and mobile application will be added here after final testing.

## 🎯 Project Objective

This project was developed as part of the Ascent Labs Web Development and Designing Internship.

The objective was to create a practical attendance calculator using HTML, CSS and JavaScript while demonstrating responsive design, input validation, mathematical logic and DOM manipulation.

## 👨‍💻 Author

**Your Name**

GitHub: https://github.com/YOUR-USERNAME

## 📄 License

This project is created for educational and internship purposes.
# level1_attendence_calculator
