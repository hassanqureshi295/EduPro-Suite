document.addEventListener('DOMContentLoaded', () => {
    const subjectSelect = document.getElementById('subject');
    const labContainer = document.getElementById('labContainer');
    const form = document.getElementById('individualGpaForm');
    const resultDiv = document.getElementById('individualResult');

    function clamp(value, max) {
        return value > max ? max : value;
    }

    // Add lab inputs for ICT & PF
    subjectSelect.addEventListener('change', () => {
        const subject = subjectSelect.value;
        labContainer.innerHTML = '';

        if (subject === 'ICT' || subject === 'Programming Fundamentals') {
            const labRow = document.createElement('div');
            labRow.classList.add('course-row');
            labRow.innerHTML = `
                <label>Lab Mid & Final</label>
                <input type="number" placeholder="Lab Mid" min="0" max="50">
                <input type="number" placeholder="Lab Final" min="0" max="50">
            `;
            labContainer.appendChild(labRow);

            const labAssignmentsRow = document.createElement('div');
            labAssignmentsRow.classList.add('course-row');
            labAssignmentsRow.innerHTML = `
                <label>Lab Assignments (4)</label>
                <input type="number" placeholder="Lab Assignment 1" min="0" max="10">
                <input type="number" placeholder="Lab Assignment 2" min="0" max="10">
                <input type="number" placeholder="Lab Assignment 3" min="0" max="10">
                <input type="number" placeholder="Lab Assignment 4" min="0" max="10">
            `;
            labContainer.appendChild(labAssignmentsRow);
        }
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const subject = subjectSelect.value;

        // Max marks
        let quizMax = 10;
        let assignmentMax = 10;
        const midMax = 25;
        const finalMax = 50;

        if (subject === 'Sociology' || subject === 'Civics' || subject === 'Islamiat') {
            quizMax = 15;
            assignmentMax = 10;
        }

        // Collect quizzes & assignments
        const quizzes = Array.from(document.querySelectorAll('input[placeholder^="Quiz"]'))
                            .map(i => clamp(parseFloat(i.value) || 0, quizMax));
        const assignments = Array.from(document.querySelectorAll('input[placeholder^="Assignment"]'))
                            .map(i => clamp(parseFloat(i.value) || 0, assignmentMax));
        const midTerm = clamp(parseFloat(document.getElementById('midTerm').value) || 0, midMax);
        const finalTerm = clamp(parseFloat(document.getElementById('finalTerm').value) || 0, finalMax);

        // Collect lab marks
        let labMarks = [];
        if (subject === 'ICT' || subject === 'Programming Fundamentals') {
            labMarks = Array.from(labContainer.querySelectorAll('input'))
                        .map(i => {
                            const max = i.placeholder.includes("Lab Mid") || i.placeholder.includes("Lab Final") ? 50 : 10;
                            return clamp(parseFloat(i.value) || 0, max);
                        });
        }

        // Calculate percentages
        const quizPercent = quizzes.length ? quizzes.reduce((a,b)=>a+b,0) / (quizzes.length * quizMax) * 100 : 0;
        const assignmentPercent = assignments.length ? assignments.reduce((a,b)=>a+b,0) / (assignments.length * assignmentMax) * 100 : 0;
        const midPercent = (midTerm / midMax) * 100;
        const finalPercent = (finalTerm / finalMax) * 100;

        let labPercent = 0;
        if (labMarks.length) {
            let totalLabMax = 0;
            labMarks.forEach((val, idx) => {
                totalLabMax += labContainer.querySelectorAll('input')[idx].placeholder.includes("Mid") || labContainer.querySelectorAll('input')[idx].placeholder.includes("Final") ? 50 : 10;
            });
            const labTotal = labMarks.reduce((a,b)=>a+b,0);
            labPercent = (labTotal / totalLabMax) * 100;
        }

        // Total weighted percentage
        let totalPercent = 0;
        totalPercent += quizPercent * 0.2;
        totalPercent += assignmentPercent * 0.2;
        totalPercent += midPercent * 0.25;
        totalPercent += finalPercent * 0.35;
        if (labMarks.length) totalPercent += labPercent * 0.1;

        // GPA Conversion
        let gpa = 0, grade = '';
        if (totalPercent >= 85) { gpa = 4.0; grade = 'A'; }
        else if (totalPercent >= 80) { gpa = 3.67; grade = 'A−'; }
        else if (totalPercent >= 75) { gpa = 3.33; grade = 'B+'; }
        else if (totalPercent >= 70) { gpa = 3.0; grade = 'B'; }
        else if (totalPercent >= 65) { gpa = 2.67; grade = 'B−'; }
        else if (totalPercent >= 60) { gpa = 2.33; grade = 'C+'; }
        else if (totalPercent >= 55) { gpa = 2.0; grade = 'C'; }
        else if (totalPercent >= 50) { gpa = 1.67; grade = 'C−'; }
        else if (totalPercent >= 45) { gpa = 1.33; grade = 'D+'; }
        else if (totalPercent >= 40) { gpa = 1.0; grade = 'D'; }
        else { gpa = 0; grade = 'F'; }

        resultDiv.textContent = `GPA: ${gpa.toFixed(2)} | Grade: ${grade} | Total %: ${totalPercent.toFixed(2)}%`;
    });
});
