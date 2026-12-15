const sosButton = document.getElementById("sosButton");
const statusText = document.getElementById("status");
const alertPanel = document.getElementById("alertPanel");
const alertMessage = document.getElementById("alertMessage");
const mapLink = document.getElementById("mapLink");

if (sosButton) {
    sosButton.addEventListener("click", function () {

        statusText.textContent = "Getting your location...";

        if (!navigator.geolocation) {
            statusText.textContent = "Location is not supported.";
            return;
        }

        navigator.geolocation.getCurrentPosition(
            function (position) {

                const lat = position.coords.latitude;
                const lon = position.coords.longitude;

                const locationURL =
                    `https://www.google.com/maps?q=${lat},${lon}`;

                alertMessage.textContent =
                    "Your location: " + lat + ", " + lon;

                mapLink.href = locationURL;
                alertPanel.hidden = false;

                statusText.textContent =
                    "Location found successfully!";
            },

            function (error) {
                statusText.textContent =
                    "Location error: " + error.message;
            }
        );
    });
}
