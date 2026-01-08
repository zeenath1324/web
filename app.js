function searchStudent() {
  const value = document.getElementById("searchInput").value.toLowerCase();

  if (value === "dilli rani" || value === "cs2023xxx") {
    window.location.href = "student.html";
  } else {
    alert("Student not found");
  }
}
