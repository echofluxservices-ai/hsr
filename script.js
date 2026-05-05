document.querySelector('button').addEventListener('click', () => {
    const uid = document.querySelector('input').value;
    if(uid.length < 9) {
        alert("Please enter a valid HSR UID!");
    } else {
        // In a real app, you would fetch data here
        console.log("Fetching data for UID: " + uid);
        alert("Searching for Trailblazer " + uid + "... (Backend connection required for real data)");
    }
});