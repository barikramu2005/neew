fetch("/visit")
    .then(res => res.json())
    .then(data => {
        document.getElementById("visitorCount").innerText = data.visits;
    });
