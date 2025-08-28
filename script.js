window.onload = () => {
// Get the form
const form = document.getElementById('contact-form');
// When form is submitted
form.onsubmit = (e) => {
e.preventDefault(); // Stop form from sending
// Get values
const name = document.getElementById('name').value;
const email = document.getElementById('email').value;
const message = document.getElementById('message').value;
// Check if name is empty
if (name === '') {
alert('Please enter your name!');
return;
}
// Check if email is empty
if (email === '') {
alert('Please enter your email!');
return;
}
// Success message
alert(`Thank you ${name}! Message received.`);
// Clear form
form.reset();
};
};
javascript
document.addEventListener('DOMContentLoaded', function() {
// Get the form
var form = document.getElementById('contact-form');
// When form is submitted
form.addEventListener('submit', function(e) {
e.preventDefault(); // Stop form from sending
// Get values
var name = document.getElementById('name').value;
var email = document.getElementById('email').value;
var message = document.getElementById('message').value;
// Check if name is empty
if (name === '') {
alert('Please enter your name!');
return;
}
// Check if email is empty
if (email === '') {
alert('Please enter your email!');
return;
}
// Success message
alert('Thank you ' + name + '! Message received.');
// Clear form
form.reset();
});
});