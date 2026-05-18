// 1. Create an array of student objects
const students = [
    { name: "Sanjan Sharma", marks: "38%", class: "3rd", address: "India" },
    { name: "Rajnish Sharma", marks: "65%", class: "10th", address: "123, ABC Colony, Delhi" },
    { name: "Rohan Patel", marks: "70%", class: "12th", address: "456, XYZ Street, Mumbai" },
    { name: "Priya Singh", marks: "95%", class: "8th", address: "789, PQR Nagar, Bangalore" },
    { name: "Alvaz Shaikh", marks: "60%", class: "9th", address: "101, LMN Road, Kolkata" },
    { name: "Neha Verma", marks: "80%", class: "11th", address: "222, DEF Avenue, Chennai" },
    { name: "Manoj Kumar", marks: "75%", class: "10th", address: "333, GHI Lane, Hyderabad" },
    { name: "Pooja Mishra", marks: "88%", class: "12th", address: "444, STU Colony, Pune" },
    { name: "Aditya Singhania", marks: "92%", class: "9th", address: "555, VWX Street, Jaipur" }
];

const container = document.getElementById('studentContainer');
const searchInput = document.getElementById('searchInput');

const renderStudents = (dataToRender) => {
    const htmlString = dataToRender.map(student => {
        return `
            <div class="card">
                <p>Student Name: ${student.name}</p>
                <p>Marks: ${student.marks}</p>
                <p>Class: ${student.class}</p>
                <p>Address: ${student.address}</p>
            </div>
        `;
    }).join('');

    container.innerHTML = htmlString;
};

renderStudents(students);

searchInput.addEventListener('input', (e) => {
    const searchString = e.target.value.toLowerCase();
    
    const filteredStudents = students.filter(student => 
        student.name.toLowerCase().includes(searchString)
    );

    renderStudents(filteredStudents);
});