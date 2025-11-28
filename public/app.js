// Minimal frontend to interact with the API (vanilla JS)

const apiBase = '/api/students';

const form = document.getElementById('student-form');
const firstNameInput = document.getElementById('firstName');
const lastNameInput = document.getElementById('lastName');
const emailInput = document.getElementById('email');
const ageInput = document.getElementById('age');
const idInput = document.getElementById('student-id');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');
const msgEl = document.getElementById('msg');
const studentsBody = document.getElementById('students-body');
const emptyEl = document.getElementById('empty');
const formTitle = document.getElementById('form-title');

let students = [];

async function fetchStudents() {
  try {
    const res = await fetch(apiBase);
    if (!res.ok) throw new Error('Failed to fetch students');
    students = await res.json();
    renderStudents();
  } catch (err) {
    showMessage(err.message, 'error');
  }
}

function renderStudents() {
  studentsBody.innerHTML = '';
  if (!students || students.length === 0) {
    emptyEl.style.display = 'block';
    return;
  }
  emptyEl.style.display = 'none';
  
  students.forEach((s) => {
    const tr = document.createElement('tr');

    const tdFirst = document.createElement('td');
    tdFirst.textContent = s.firstName || '';
    tr.appendChild(tdFirst);

    const tdLast = document.createElement('td');
    tdLast.textContent = s.lastName || '';
    tr.appendChild(tdLast);

    const tdEmail = document.createElement('td');
    tdEmail.textContent = s.email || '';
    tr.appendChild(tdEmail);

    const tdAge = document.createElement('td');
    tdAge.textContent = s.age != null ? s.age : '-';
    tr.appendChild(tdAge);

    const tdActions = document.createElement('td');
    
    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.className = 'small';
    editBtn.addEventListener('click', () => populateFormForEdit(s));
    tdActions.appendChild(editBtn);

    const delBtn = document.createElement('button');
    delBtn.textContent = 'Delete';
    delBtn.className = 'small danger';
    delBtn.addEventListener('click', () => deleteStudent(s));
    tdActions.appendChild(delBtn);

    tr.appendChild(tdActions);
    studentsBody.appendChild(tr);
  });
}

function populateFormForEdit(student) {
  // [FIX] Removed student._id fallback. MySQL strictly uses student.id
  idInput.value = student.id || '';
  
  firstNameInput.value = student.firstName || '';
  lastNameInput.value = student.lastName || '';
  emailInput.value = student.email || '';
  ageInput.value = student.age != null ? student.age : '';
  submitBtn.textContent = 'Update';
  formTitle.textContent = 'Edit Student';
}

function resetForm() {
  idInput.value = '';
  firstNameInput.value = '';
  lastNameInput.value = '';
  emailInput.value = '';
  ageInput.value = '';
  submitBtn.textContent = 'Create';
  formTitle.textContent = 'Create Student';
  msgEl.textContent = '';
}

function showMessage(text, type = 'info') {
  msgEl.textContent = text;
  msgEl.className = `message ${type}`;
  setTimeout(() => {
    msgEl.className = 'message';
    // keep text for a moment then clear
    setTimeout(() => { msgEl.textContent = ''; }, 500);
  }, 2500);
}

async function deleteStudent(student) {
  // [FIX] Removed student._id fallback. MySQL strictly uses student.id
  const id = student.id;

  if (!id) return showMessage('Missing id', 'error');
  if (!confirm(`Delete ${student.firstName} ${student.lastName}?`)) return;

  try {
    const res = await fetch(`${apiBase}/${id}`, { method: 'DELETE' });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message || 'Delete failed');
    }
    showMessage('Deleted');
    await fetchStudents();
    // if we were editing this student, reset form
    if (idInput.value === String(id)) resetForm();
  } catch (err) {
    showMessage(err.message, 'error');
  }
}

form.addEventListener('submit', async (ev) => {
  ev.preventDefault();
  const payload = {
    firstName: firstNameInput.value.trim(),
    lastName: lastNameInput.value.trim(),
    email: emailInput.value.trim(),
    age: ageInput.value ? Number(ageInput.value) : undefined
  };

  const id = idInput.value;
  try {
    let res;
    if (id) {
      // PUT (update)
      res = await fetch(`${apiBase}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
    } else {
      // POST (create)
      res = await fetch(apiBase, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
    }

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.message || 'Request failed');
    }

    showMessage(id ? 'Updated' : 'Created');
    resetForm();
    await fetchStudents();
  } catch (err) {
    showMessage(err.message, 'error');
  }
});

cancelBtn.addEventListener('click', (e) => {
  e.preventDefault();
  resetForm();
});

window.addEventListener('load', () => {
  fetchStudents();
});