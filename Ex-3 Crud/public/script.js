const form = document.getElementById('studentForm');
const tableBody = document.querySelector('#studentsTable tbody');
let editId = null;

// Fetch Students
async function fetchStudents() {
  const res = await fetch('/api/students');
  const data = await res.json();
  renderTable(data);
}

function renderTable(students) {
  tableBody.innerHTML = '';
  students.forEach(stu => {
    const row = `
      <tr>
        <td>${stu.name}</td>
        <td>${stu.rollNo}</td>
        <td>${stu.department}</td>
        <td>${stu.email}</td>
        <td>
          <button onclick="editStudent('${stu._id}')">Edit</button>
          <button onclick="deleteStudent('${stu._id}')">Delete</button>
        </td>
      </tr>
    `;
    tableBody.innerHTML += row;
  });
}

// Add or Update Student
form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const student = {
    name: form.name.value,
    rollNo: form.rollNo.value,
    department: form.department.value,
    email: form.email.value
  };

  if (editId) {
    await fetch(`/api/students/${editId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(student)
    });
    editId = null;
  } else {
    await fetch('/api/students', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(student)
    });
  }

  form.reset();
  fetchStudents();
});

// Edit Student
async function editStudent(id) {
  const res = await fetch(`/api/students`);
  const data = await res.json();
  const stu = data.find(s => s._id === id);

  form.name.value = stu.name;
  form.rollNo.value = stu.rollNo;
  form.department.value = stu.department;
  form.email.value = stu.email;
  editId = id;
}

// Delete Student
async function deleteStudent(id) {
  if (confirm('Are you sure you want to delete this student?')) {
    await fetch(`/api/students/${id}`, { method: 'DELETE' });
    fetchStudents();
  }
}

fetchStudents();
