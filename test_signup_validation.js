// Test script for signup username and password regexes
const usernameRegex = /^[A-Z][A-Za-z0-9_]*$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

function validateSignup(username, password) {
    if (!usernameRegex.test(username)) {
        return "Username must start with a capital letter and contain only letters, digits, or underscores after.";
    }
    if (!passwordRegex.test(password)) {
        return "Password must be at least 8 characters with at least one uppercase, one lowercase, one digit, and one special character.";
    }
    return null; // valid
}

function showValidationMessage(inputId, messageId, message) {
    // Simulate showing message and changing border
    console.log(`For ${inputId}: Message: "${message}", Border: ${message ? 'red' : 'default'}`);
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
    const result = validateSignup(test.username, test.password);
    const passed = (result === test.expected);
    console.log(`Test ${index + 1}: ${passed ? 'PASS' : 'FAIL'} - Username: "${test.username}", Password: "${test.password}"`);
    if (!passed) {
        console.log(`  Expected: ${test.expected}`);
        console.log(`  Got: ${result}`);
    }
});

// Simulate input events
console.log('\nSimulating real-time validation:');
const simulateInput = (inputId, value) => {
    if (inputId === 'new-username') {
        const error = usernameRegex.test(value.trim()) ? null : "Username must start with a capital letter and contain only letters, digits, or underscores after.";
        showValidationMessage(inputId, 'signup-msg', error);
    } else if (inputId === 'new-password') {
        const error = passwordRegex.test(value) ? null : "Password must be at least 8 characters with at least one uppercase, one lowercase, one digit, and one special character.";
        showValidationMessage(inputId, 'signup-msg', error);
    }
};

simulateInput('new-username', 'm'); // Should show error
simulateInput('new-username', 'Manognya'); // Should clear error
simulateInput('new-password', 'pass'); // Should show error
simulateInput('new-password', 'Password1!'); // Should clear error
