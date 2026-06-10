let activities =
JSON.parse(localStorage.getItem("activities")) || [];

function displayActivities() {
    const list = document.getElementById("activityList");
    list.innerHTML = "";

    activities.forEach(activity => {
        const li = document.createElement("li");
        li.innerHTML =
        `${activity.name} - ${activity.duration} mins - ${activity.calories} calories`;

        list.appendChild(li);
    });
}

function addActivity() {

    const name =
    document.getElementById("activity").value;

    const duration =
    document.getElementById("duration").value;

    const calories =
    document.getElementById("calories").value;

    if(name === "" || duration === "" || calories === ""){
        alert("Please fill all fields");
        return;
    }

    activities.push({
        name,
        duration,
        calories
    });

    localStorage.setItem(
        "activities",
        JSON.stringify(activities)
    );

    displayActivities();

    document.getElementById("activity").value = "";
    document.getElementById("duration").value = "";
    document.getElementById("calories").value = "";
}

displayActivities();