const csrfToken = "INSERT_YOUR_CSRF_TOKEN_HERE"

const requestConfig = {
    headers: {
        "accept": "*/*",
        "accept-language": "en-GB,en;q=0.6,en-US;q=0.5",
        "connect-csrf-token": csrfToken,
        "priority": "u=1, i",
        "sec-ch-ua-platform": "\"Windows\"",
        "sec-fetch-dest": "empty",
        "sec-fetch-mode": "cors",
        "sec-fetch-site": "same-origin"
    },
    body: null,
    method: "GET",
    mode: "cors",
    credentials: "include"
};

const pageSize = 100;
const activities = [];
let hasMore = true;

for (let i = 0; hasMore; i += pageSize) {
    const resp = await fetch(`https://connect.garmin.com/gc-api/activitylist-service/activities/search/activities?limit=${pageSize}&start=${i}`, requestConfig);
    const data = await resp.json();

    hasMore = data.length == pageSize;

    for (let j = 0; j < data.length; j++) {
        activities.push(data[j]);
    }
}

const blob = new Blob([JSON.stringify(activities)], { type: 'application/json' });
const anchor = document.createElement('a');
anchor.href = URL.createObjectURL(blob);
anchor.download = "garmin-activities.json";

document.body.appendChild(anchor);

anchor.click();
