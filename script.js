
function showDetails(itemName) {

    let details = document.getElementById("details");

    details.innerHTML = `
        <h2>${itemName}</h2>
        <p>Category: Electronics</p>
        <p>Status: Lost</p>
        <p>Location: College Campus</p>
        <p>Description: This item was reported on campus.</p>
    `;

}
