const form = document.getElementById('studentForm');
const nameInput = document.getElementById('name');
const ageInput = document.getElementById('age');
const courseInput = document.getElementById('course');
const emailInput = document.getElementById('email');
const bloodgroupInput = document.getElementById('blood group');
const message = document.getElementById('message');
const studentList = document.getElementById('studentList');

form.addEventListener('submit', function(e) {
  e.preventDefault();

  if(
    nameInput.value === '' ||
    ageInput.value === '' ||
    courseInput.value === '' ||
    emailInput.value === ''
  ) {
    message.textContent = 'Please fill all fields';
    message.style.color = 'red';
  }
  else {

    message.textContent = 'Registration Successful';
    message.style.color = 'green';

    const studentCard = document.createElement('div');
    studentCard.classList.add('student-card');

    studentCard.innerHTML = `
      <h3>${nameInput.value}</h3>
      <p><strong>Age:</strong> ${ageInput.value}</p>
      <p><strong>Course:</strong> ${courseInput.value}</p>
      <p><strong>Email:</strong> ${emailInput.value}</p>
      <p><strong>blood group:</strong> ${bloodgroupInput.value}</p>
  ;

    studentList.appendChild(studentCard);

    form.reset();
  }
  )}: