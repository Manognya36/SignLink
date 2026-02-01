// Test script for username and password regexes
const usernameRegex = /^[A-Z][A-Za-z0-9_]*$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

function validateLogin(username, password) {
    if (!usernameRegex.test(username)) {
        return "Username must start with a capital letter and contain only letters, digits, or underscores after.";
    }
    if (!passwordRegex.test(password)) {
        return "Password must be at least 8 characters with at least one uppercase, one lowercase, one digit, and one special character.";
    }
    return null; // valid
}

// Test cases
const tests = [
    // Username tests
    { username: "User123", password: "ValidPass1!", expected: null },
    { username: "user123", password: "ValidPass1!", expected: "Username must start with a capital letter and contain only letters, digits, or underscores after." },
    { username: "User_123", password: "ValidPass1!", expected: null },
    { username: "@User", password: "ValidPass1!", expected: "Username must start with a capital letter and contain only letters, digits, or underscores after." },
    { username: "U", password: "ValidPass1!", expected: null },
    { username: "", password: "ValidPass1!", expected: "Username must start with a capital letter and contain only letters, digits, or underscores after." },

    // Password tests
    { username: "User123", password: "ValidPass1!", expected: null },
    { username: "User123", password: "invalid", expected: "Password must be at least 8 characters with at least one uppercase, one lowercase, one digit, and one special character." },
    { username: "User123", password: "Validpass1", expected: "Password must be at least 8 characters with at least one uppercase, one lowercase, one digit, and one special character." },
    { username: "User123", password: "validpass1!", expected: "Password must be at least 8 characters with at least one uppercase, one lowercase, one digit, and one special character." },
    { username: "User123", password: "ValidPass!", expected: "Password must be at least 8 characters with at least one uppercase, one lowercase, one digit, and one special character." },
    { username: "User123", password: "ValidPass1", expected: "Password must be at least 8 characters with at least one uppercase, one lowercase, one digit, and one special character." },
    { username: "User123", password: "ValidPass1!", expected: null },
];

tests.forEach((test, index) => {
    const result = validateLogin(test.username, test.password);
    const passed = (result === test.expected);
    console.log(`Test ${index + 1}: ${passed ? 'PASS' : 'FAIL'} - Username: "${test.username}", Password: "${test.password}"`);
    if (!passed) {
        console.log(`  Expected: ${test.expected}`);
        console.log(`  Got: ${result}`);
    }
});
