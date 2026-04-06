function
createLoginSystem(correctPassword){
    let attemptsLeft = 3;

    return (inputPassword) => {
        if (attemptsLeft === 0) {
            return "Account is locked!";
        }
        if (inputPassword === correctPassword)
            {
                return "Login successful!";
            } else {
                attemptsLeft--;
                return "Account locked after 3 failed attempts!";
            }
            return "Incorrect password. Attempts left: " + attemptsLeft;
    }
}

// Test myLoginSystem
const login = createLoginSystem("admin123");
console.log(login("wrongpass")); // Incorrect password. Attempts left: 2
console.log(login("wrongpass")); // Incorrect password. Attempts left: 1
console.log(login("wrongpass")); // Account locked after 3 failed attempts!
console.log(login("admin123")); // Account is locked!