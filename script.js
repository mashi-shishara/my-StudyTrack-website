
/* =================================
   STUDYTRACK - JAVASCRIPT
================================= */


/* =================================
   VARIABLES
================================= */

const assignmentForm = document.getElementById("assignmentForm");
const assignmentList = document.getElementById("assignmentList");

const totalAssignments =
    document.getElementById("totalAssignments");

const completedAssignments =
    document.getElementById("completedAssignments");

const pendingAssignments =
    document.getElementById("pendingAssignments");

const overdueAssignments =
    document.getElementById("overdueAssignments");

const themeBtn =
    document.getElementById("themeBtn");


/* =================================
   ASSIGNMENT DATA
================================= */

let assignments = [
    {
        id: 1,
        name: "Portfolio Website",
        subject: "Web Development",
        deadline: "2026-08-15",
        completed: false
    },

    {
        id: 2,
        name: "Database Design",
        subject: "Database Systems",
        deadline: "2026-08-18",
        completed: false
    },

    {
        id: 3,
        name: "UI/UX Case Study",
        subject: "Human Computer Interaction",
        deadline: "2026-08-22",
        completed: true
    }
];


/* =================================
   LOAD DATA
================================= */

const savedAssignments =
    localStorage.getItem("studyTrackAssignments");

if (savedAssignments) {

    assignments =
        JSON.parse(savedAssignments);

}


/* =================================
   SAVE DATA
================================= */

function saveAssignments() {

    localStorage.setItem(
        "studyTrackAssignments",
        JSON.stringify(assignments)
    );

}


/* =================================
   FORMAT DATE
================================= */

function formatDate(dateString) {

    const date = new Date(dateString);

    return date.toLocaleDateString(
        "en-US",
        {
            month: "short",
            day: "numeric",
            year: "numeric"
        }
    );

}


/* =================================
   CHECK OVERDUE
================================= */

function isOverdue(assignment) {

    if (assignment.completed) {
        return false;
    }

    const today = new Date();

    today.setHours(0, 0, 0, 0);

    const deadline =
        new Date(assignment.deadline);

    deadline.setHours(0, 0, 0, 0);

    return deadline < today;

}


/* =================================
   GET ASSIGNMENT STATUS
================================= */

function getStatus(assignment) {

    if (assignment.completed) {

        return {
            text: "Completed",
            className: "completed"
        };

    }

    if (isOverdue(assignment)) {

        return {
            text: "Overdue",
            className: "overdue"
        };

    }

    return {
        text: "Pending",
        className: "pending"
    };

}


/* =================================
   GET ASSIGNMENT ICON
================================= */

function getSubjectIcon(subject) {

    if (subject === "Web Development") {
        return "💻";
    }

    if (subject === "Database Systems") {
        return "🗄️";
    }

    if (subject === "Human Computer Interaction") {
        return "🎨";
    }

    if (subject === "Computer Graphics") {
        return "🖼️";
    }

    return "📝";

}


/* =================================
   GET ICON COLOR
================================= */

function getIconColor(subject) {

    if (subject === "Web Development") {
        return "blue";
    }

    if (subject === "Database Systems") {
        return "purple";
    }

    if (subject === "Human Computer Interaction") {
        return "green";
    }

    return "blue";

}


/* =================================
   DISPLAY ASSIGNMENTS
================================= */

function displayAssignments() {

    assignmentList.innerHTML = "";

    if (assignments.length === 0) {

        assignmentList.innerHTML = `
            <div class="empty-state">
                <div>📚</div>
                <h4>No assignments yet</h4>
                <p>Add your first assignment above.</p>
            </div>
        `;

        updateStatistics();

        return;
    }


    /*
       Sort assignments by deadline
    */

    const sortedAssignments =
        [...assignments].sort(
            (a, b) =>
                new Date(a.deadline) -
                new Date(b.deadline)
        );


    sortedAssignments.forEach(
        assignment => {

            const status =
                getStatus(assignment);

            const icon =
                getSubjectIcon(
                    assignment.subject
                );

            const iconColor =
                getIconColor(
                    assignment.subject
                );


            const item =
                document.createElement("div");

            item.className =
                "assignment-item";


            item.innerHTML = `

                <div class="assignment-info">

                    <div class="assignment-icon ${iconColor}">
                        ${icon}
                    </div>

                    <div>

                        <h4>
                            ${escapeHTML(
                                assignment.name
                            )}
                        </h4>

                        <p>
                            ${escapeHTML(
                                assignment.subject
                            )}
                        </p>

                    </div>

                </div>


                <div class="assignment-date">

                    <span>Due</span>

                    <strong>
                        ${formatDate(
                            assignment.deadline
                        )}
                    </strong>

                </div>


                <span class="status ${status.className}">
                    ${status.text}
                </span>


                <div class="assignment-actions">

                    ${
                        !assignment.completed
                        ?
                        `
                        <button
                            class="complete-btn"
                            onclick="completeAssignment(${assignment.id})"
                            title="Mark as completed">
                            ✓
                        </button>
                        `
                        :
                        ""
                    }


                    <button
                        class="delete-btn"
                        onclick="deleteAssignment(${assignment.id})"
                        title="Delete assignment">
                        🗑
                    </button>

                </div>

            `;

            assignmentList.appendChild(item);

        }
    );


    updateStatistics();

}


/* =================================
   ADD ASSIGNMENT
================================= */

assignmentForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        const name =
            document.getElementById(
                "assignmentName"
            ).value.trim();


        const subject =
            document.getElementById(
                "subject"
            ).value;


        const deadline =
            document.getElementById(
                "deadline"
            ).value;


        if (
            name === "" ||
            subject === "" ||
            deadline === ""
        ) {

            alert(
                "Please fill in all fields."
            );

            return;

        }


        /*
           Create new assignment
        */

        const newAssignment = {

            id: Date.now(),

            name: name,

            subject: subject,

            deadline: deadline,

            completed: false

        };


        assignments.push(
            newAssignment
        );


        saveAssignments();

        displayAssignments();


        /*
           Clear form
        */

        assignmentForm.reset();


        /*
           Success message
        */

        alert(
            "Assignment added successfully! 🎉"
        );

    }
);


/* =================================
   COMPLETE ASSIGNMENT
================================= */

function completeAssignment(id) {

    const assignment =
        assignments.find(
            item => item.id === id
        );


    if (assignment) {

        assignment.completed = true;

        saveAssignments();

        displayAssignments();

    }

}


/* =================================
   DELETE ASSIGNMENT
================================= */

function deleteAssignment(id) {

    const confirmDelete =
        confirm(
            "Are you sure you want to delete this assignment?"
        );


    if (!confirmDelete) {
        return;
    }


    assignments =
        assignments.filter(
            item => item.id !== id
        );


    saveAssignments();

    displayAssignments();

}


/* =================================
   UPDATE STATISTICS
================================= */

function updateStatistics() {

    const total =
        assignments.length;


    const completed =
        assignments.filter(
            item => item.completed
        ).length;


    const pending =
        assignments.filter(
            item =>
                !item.completed &&
                !isOverdue(item)
        ).length;


    const overdue =
        assignments.filter(
            item => isOverdue(item)
        ).length;


    totalAssignments.textContent =
        total;

    completedAssignments.textContent =
        completed;

    pendingAssignments.textContent =
        pending;

    overdueAssignments.textContent =
        overdue;


    /*
       Update overall progress
    */

    updateProgress(
        total,
        completed
    );

}


/* =================================
   UPDATE PROGRESS
================================= */

function updateProgress(
    total,
    completed
) {

    let percentage = 0;


    if (total > 0) {

        percentage =
            Math.round(
                (completed / total) * 100
            );

    }


    const progressPercentage =
        document.querySelector(
            ".progress-percentage"
        );


    const progressFill =
        document.querySelector(
            ".progress-fill"
        );


    const progressText =
        document.querySelector(
            ".progress-text"
        );


    if (progressPercentage) {

        progressPercentage.textContent =
            percentage + "%";

    }


    if (progressFill) {

        progressFill.style.width =
            percentage + "%";

    }


    if (progressText) {

        progressText.textContent =
            `You have completed ${completed} out of ${total} assignments.`;

    }

}


/* =================================
   DARK / LIGHT MODE
================================= */

themeBtn.addEventListener(
    "click",
    function () {

        document.body.classList.toggle(
            "dark-mode"
        );


        const isDark =
            document.body.classList.contains(
                "dark-mode"
            );


        if (isDark) {

            themeBtn.textContent = "☀️";

            localStorage.setItem(
                "studyTrackTheme",
                "dark"
            );

        } else {

            themeBtn.textContent = "🌙";

            localStorage.setItem(
                "studyTrackTheme",
                "light"
            );

        }

    }
);


/* =================================
   LOAD THEME
================================= */

const savedTheme =
    localStorage.getItem(
        "studyTrackTheme"
    );


if (savedTheme === "dark") {

    document.body.classList.add(
        "dark-mode"
    );

    themeBtn.textContent = "☀️";

}



/* =================================
   NAVIGATION ACTIVE STATE
================================= */

const navLinks =
    document.querySelectorAll(".nav-link");

navLinks.forEach(link => {

    link.addEventListener(
        "click",
        function () {

            /*
               Remove active class
            */

            navLinks.forEach(item => {

                item.classList.remove("active");

            });


            /*
               Add active class
            */

            this.classList.add("active");

        }
    );

});



/* =================================
   VIEW ALL BUTTON
================================= */

const viewButton =
    document.querySelector(
        ".view-btn"
    );


if (viewButton) {

    viewButton.addEventListener(
        "click",
        function () {

            alert(
                "All assignments are displayed below."
            );

        }
    );

}


/* =================================
   LOGOUT BUTTON
================================= */

const logoutButton =
    document.querySelector(
        ".logout-btn"
    );


if (logoutButton) {

    logoutButton.addEventListener(
        "click",
        function () {

            const logout =
                confirm(
                    "Are you sure you want to logout?"
                );


            if (logout) {

                alert(
                    "You have been logged out."
                );

            }

        }
    );

}


/* =================================
   SECURITY HELPER
================================= */

function escapeHTML(text) {

    const div =
        document.createElement("div");

    div.textContent = text;

    return div.innerHTML;

}


/* =================================
   INITIAL LOAD
================================= */

displayAssignments();

/* =================================
   ADD ASSIGNMENT FORM
================================= */

const showAddForm =
    document.getElementById("showAddForm");

const addAssignmentBox =
    document.getElementById("addAssignmentBox");

const cancelAdd =
    document.getElementById("cancelAdd");


/* Open Form */

showAddForm.addEventListener(
    "click",
    function () {

        addAssignmentBox.classList.add("show");

        addAssignmentBox.scrollIntoView({
            behavior: "smooth"
        });

    }
);


/* Close Form */

cancelAdd.addEventListener(
    "click",
    function () {

        addAssignmentBox.classList.remove("show");

    }
);
/* =================================
   MANAGEMENT FORM - ADD ASSIGNMENT
================================= */

const managementForm =
    document.getElementById("managementForm");


managementForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        const name =
            document.getElementById(
                "managementName"
            ).value.trim();


        const subject =
            document.getElementById(
                "managementSubject"
            ).value;


        const deadline =
            document.getElementById(
                "managementDeadline"
            ).value;


        /* Check fields */

        if (
            name === "" ||
            subject === "" ||
            deadline === ""
        ) {

            alert(
                "Please fill in all fields."
            );

            return;
        }


        /* Create new assignment */

        const newAssignment = {

            id: Date.now(),

            name: name,

            subject: subject,

            deadline: deadline,

            completed: false

        };


        /* Add to array */

        assignments.push(
            newAssignment
        );


        /* Save */

        saveAssignments();


        /* Update dashboard */

        displayAssignments();


        /* Clear form */

        managementForm.reset();


        /* Close form */

        addAssignmentBox.classList.remove(
            "show"
        );


        /* Success message */

        alert(
            "Assignment added successfully! 🎉"
        );

    }
);

