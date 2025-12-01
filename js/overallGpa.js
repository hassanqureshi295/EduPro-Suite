document.addEventListener('DOMContentLoaded', () => {
    const subjects = [
        { name: 'ICT', credit: 3 },
        { name: 'English', credit: 3 },
        { name: 'Programming Fundamentals', credit: 4 },
        { name: 'Pre-calculus', credit: 1 },
        { name: 'Civics', credit: 2 },
        { name: 'Islamiyat', credit: 2 },
        { name: 'Sociology', credit: 2 }
    ];

    const coursesContainer = document.getElementById('coursesContainer');
    const addCourseBtn = document.querySelector('.add-course-btn');
    const overallGpaForm = document.getElementById('overallGpaForm');
    const resultDiv = document.getElementById('result');

    function createCourseRow() {
        const courseRow = document.createElement('div');
        courseRow.classList.add('course-row');

        // Subject select
        const subjectSelect = document.createElement('select');
        subjectSelect.innerHTML = `<option value="">Select Subject</option>` + 
            subjects.map(sub => `<option value="${sub.name}" data-credit="${sub.credit}">${sub.name}</option>`).join('');
        courseRow.appendChild(subjectSelect);

        // Credit hours input (auto-fill based on subject)
        const creditInput = document.createElement('input');
        creditInput.type = 'number';
        creditInput.placeholder = 'Credit Hours';
        creditInput.min = 0;
        creditInput.readOnly = true; // user cannot change manually
        courseRow.appendChild(creditInput);

        // GPA input
        const gpaInput = document.createElement('input');
        gpaInput.type = 'number';
        gpaInput.placeholder = 'GPA';
        gpaInput.min = 0;
        gpaInput.max = 4;
        gpaInput.step = 0.01;
        courseRow.appendChild(gpaInput);

        // Remove button
        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.textContent = 'Remove';
        removeBtn.classList.add('remove-course-btn');
        removeBtn.addEventListener('click', () => courseRow.remove());
        courseRow.appendChild(removeBtn);

        // Update credit hours on subject change
        subjectSelect.addEventListener('change', () => {
            const selectedOption = subjectSelect.options[subjectSelect.selectedIndex];
            creditInput.value = selectedOption.dataset.credit || '';
        });

        coursesContainer.appendChild(courseRow);
    }

    addCourseBtn.addEventListener('click', createCourseRow);

    overallGpaForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const rows = coursesContainer.querySelectorAll('.course-row');
        let totalPoints = 0;
        let totalCredits = 0;

        rows.forEach(row => {
            const credit = parseFloat(row.querySelector('input[type="number"]').value);
            const gpa = parseFloat(row.querySelectorAll('input[type="number"]')[1].value);

            if (!isNaN(credit) && !isNaN(gpa)) {
                totalPoints += credit * gpa;
                totalCredits += credit;
            }
        });

        const overallGpa = totalCredits ? (totalPoints / totalCredits).toFixed(2) : 0;
        resultDiv.textContent = `Overall GPA: ${overallGpa}`;
    });

    // Add the first course row by default
    createCourseRow();
});
