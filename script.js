/* Get URL parameters from the form submission */
let urlParams = new URLSearchParams(window.location.search);

/* Get each form value from the URL */
let firstName = urlParams.get('firstName');
let lastName = urlParams.get('lastName');
let age = urlParams.get('age');
let birthday = urlParams.get('birthday');
let seasons = urlParams.getAll('season');
let username = urlParams.get('username');
let timePreference = urlParams.get('timePreference');
let weekday = urlParams.get('weekday');
let password = urlParams.get('password');
let favoriteColor = urlParams.get('favoriteColor');

/* Build the HTML to display results */
let resultHTML = '';

resultHTML += '<div class="result-item"><strong>First Name:</strong> <span>' + firstName + '</span></div>';
resultHTML += '<div class="result-item"><strong>Last Name:</strong> <span>' + lastName + '</span></div>';
resultHTML += '<div class="result-item"><strong>Age:</strong> <span>' + age + '</span></div>';
resultHTML += '<div class="result-item"><strong>Birthday:</strong> <span>' + birthday + '</span></div>';

/* Check if seasons were selected */
if (seasons.length > 0) {
    resultHTML += '<div class="result-item"><strong>Favorite Season:</strong> <span>' + seasons.join(', ') + '</span></div>';
} else {
    resultHTML += '<div class="result-item"><strong>Favorite Season:</strong> <span>None selected</span></div>';
}

resultHTML += '<div class="result-item"><strong>Username:</strong> <span>' + username + '</span></div>';
resultHTML += '<div class="result-item"><strong>Time Preference:</strong> <span>' + timePreference + '</span></div>';
resultHTML += '<div class="result-item"><strong>Favorite Weekday:</strong> <span>' + weekday + '</span></div>';
resultHTML += '<div class="result-item"><strong>Password:</strong> <span>' + password + '</span></div>';
resultHTML += '<div class="result-item"><strong>Favorite Color:</strong> <span>' + favoriteColor + '</span></div>';

/* Display the results on the page */
document.getElementById('results').innerHTML = resultHTML;

/* Log results to console */
console.log('Form submitted by: ' + firstName + ' ' + lastName);
console.log('Age: ' + age);
console.log('Birthday: ' + birthday);
console.log('Username: ' + username);