const BASE_URL = "http://localhost:8080/api/students";

export const getStudents = () => fetch(BASE_URL).then((res) => res.json());

export const addStudent = (student) =>
  fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student),
  }).then((res) => res.json());

export const updateStudent = (id, student) =>
  fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student),
  }).then((res) => res.json());

export const deleteStudent = (id) =>
  fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
