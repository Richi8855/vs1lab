// File origin: VS1LAB A2

/* eslint-disable no-unused-vars */

// This script is executed when the browser loads index.html.

// "console.log" writes to the browser's console. 
// The console window must be opened explicitly in the browser.
// Try to find this output in the browser...
console.log("The geoTagging script is going to start...");

//fills the forms and shows the map for the current location (old updateLocation functions body)
function showLocation(helper) {
    document.getElementById("latitude").value = helper.latitude;
    document.getElementById("longitude").value = helper.longitude;
    document.getElementById("latitudeD").value = helper.latitude;
    document.getElementById("longitudeD").value = helper.longitude;

    const mapManager = new MapManager();
    mapManager.initMap(helper.latitude, helper.longitude);
    mapManager.updateMarkers(helper.latitude, helper.longitude);
    document.getElementById("mapView").remove();
    document.querySelector("#map span").remove();
}

/**
 * TODO: 'updateLocation'
 * A function to retrieve the current location and update the page.
 * It is called once the page has been fully loaded.
 */
// ... your code here ...
function updateLocation() {
    const latitude = document.getElementById("latitude").value;
    const longitude = document.getElementById("longitude").value;

    if (latitude && longitude) {
        showLocation(new LocationHelper(latitude, longitude));
    } else {
        LocationHelper.findLocation(showLocation);
    }
}

// Wait for the page to fully load its DOM content, then call updateLocation
document.addEventListener("DOMContentLoaded", () => {
    updateLocation();
});