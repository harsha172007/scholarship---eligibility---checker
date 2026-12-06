function showMessage() {
    alert("Welcome to Scholarship Eligibility Checker!");
    alert("Find scholarships that match your eligibility.");
}

const scholarships = [

    {
        name: "Karnataka SSP Post-Matric Scholarships",
        match: s =>
            s.state === "Karnataka" &&
            ["OBC", "EBC", "SC", "ST"].includes(s.category),
        note: "Check the specific department scheme, income limit and other conditions.",
        link: "https://ssp.postmatric.karnataka.gov.in/"
    },

    {
        name: "PM YASASVI Top Class Education for OBC, EBC and DNT Students",
        match: s =>
            ["OBC", "EBC", "DNT"].includes(s.category) &&
            s.income <= 250000,
        note: "Potential match. Your college must be on the notified institution list, and other scheme conditions apply.",
        link: "https://scholarships.gov.in/"
    },

    {
        name: "Top Class Education for SC Students",
        match: s => s.category === "SC",
        note: "Potential category match. Check the scheme's income rules and notified institution list.",
        link: "https://scholarships.gov.in/"
    },

    {
        name: "National Scholarship for Higher Education of ST Students",
        match: s =>
            s.category === "ST" &&
            s.income <= 600000,
        note: "Potential match. Your course and institution must meet the Ministry's scheme requirements.",
        link: "https://scholarships.gov.in/"
    },

    {
        name: "Post-Matric Scholarship for Students with Disabilities",
        match: s => s.disability === "Yes",
        note: "Potential match. Check the official disability eligibility requirements and other conditions.",
        link: "https://scholarships.gov.in/"
    },

    {
        name: "Top Class Education for Students with Disabilities",
        match: s => s.disability === "Yes",
        note: "Potential match. Additional disability and institution requirements apply.",
        link: "https://scholarships.gov.in/"
    }
];

document.getElementById("scholarshipForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const student = {
        state: document.getElementById("state").value,
        course: document.getElementById("course").value,
        category: document.getElementById("category").value,
        gender: document.getElementById("gender").value,
        disability: document.getElementById("disability").value,
        year: document.getElementById("year").value,
        aicteApproved: document.getElementById("aicteApproved").value,
        entryType: document.getElementById("entryType").value,
        otherScholarship: document.getElementById("otherScholarship").value,
        income: Number(document.getElementById("income").value),
        marks: Number(document.getElementById("marks").value),
        collegeType: document.getElementById("collegeType").value,
        admission: document.getElementById("admission").value
    };

    const eligible = scholarships.filter(s => s.match(student));

    const result = document.getElementById("result");

    if (eligible.length > 0) {

        result.innerHTML = "<h3>Potential Scholarship Matches</h3>";

        eligible.forEach(s => {
            result.innerHTML += `
                <div class="scholarship">
                    <h4>${s.name}</h4>
                    <p>${s.note}</p>
                    <a href="${s.link}" target="_blank">
                        Check Official Scholarship Details
                    </a>
                </div>
            `;
        });

    } else {
        result.innerHTML =
            "<h3>No potential matches found. Check other schemes on the official portal.</h3>";
    }

});
const schemeDirectory = [
    {
        name: "PM-USP Central Sector Scholarship",
        category: "General",
        type: "Merit Based",
        link: "https://scholarships.gov.in/"
    },
    {
        name: "AICTE Pragati Scholarship",
        category: "Technical",
        type: "Girl Students",
        link: "https://scholarships.gov.in/"
    },
    {
        name: "AICTE Saksham Scholarship",
        category: "Disability",
        type: "Technical Education",
        link: "https://scholarships.gov.in/"
    },
    {
        name: "AICTE Swanath Scholarship",
        category: "Technical",
        type: "Technical Education",
        link: "https://scholarships.gov.in/"
    },
    {
        name: "PM YASASVI Top Class Education",
        category: "OBC",
        type: "Merit Based",
        link: "https://scholarships.gov.in/"
    },
    {
        name: "Top Class Education for SC Students",
        category: "SC",
        type: "Merit Based",
        link: "https://scholarships.gov.in/"
    },
    {
        name: "Higher Education Scholarship for ST Students",
        category: "ST",
        type: "Higher Education",
        link: "https://scholarships.gov.in/"
    },
    {
        name: "Post-Matric Scholarship for Students with Disabilities",
        category: "Disability",
        type: "Welfare Based",
        link: "https://scholarships.gov.in/"
    },
    {
        name: "Ishan Uday Scholarship",
        category: "General",
        type: "North Eastern Region",
        link: "https://scholarships.gov.in/"
    },
    {
        name: "National Scholarship for Post Graduate Studies",
        category: "General",
        type: "Post Graduate",
        link: "https://scholarships.gov.in/"
    }
];

function displaySchemes() {
    const search = document.getElementById("schemeSearch")
        .value.toLowerCase();

    const category = document.getElementById("schemeCategory").value;

    const filtered = schemeDirectory.filter(scheme =>
        scheme.name.toLowerCase().includes(search) &&
        (category === "All" || scheme.category === category)
    );

    const list = document.getElementById("schemeList");

    if (filtered.length === 0) {
        list.innerHTML = "<p>No schemes found.</p>";
        return;
    }

    list.innerHTML = filtered.map(scheme => `
        <div class="scholarship">
            <h3>${scheme.name}</h3>
            <p>Category: ${scheme.category}</p>
            <p>Scheme Type: ${scheme.type}</p>
            <a href="${scheme.link}" target="_blank">
                View Official Details
            </a>
        </div>
    `).join("");
}

document.getElementById("schemeSearch")
.addEventListener("input", displaySchemes);

document.getElementById("schemeCategory")
.addEventListener("change", displaySchemes);

displaySchemes();