
const sosButton = document.getElementById("sosButton");
const statusText = document.getElementById("status");
const alertPanel = document.getElementById("alertPanel");
const alertMessage = document.getElementById("alertMessage");
const mapLink = document.getElementById("mapLink");
const shareButton = document.getElementById("shareButton");

let currentAlertMessage = "";

if (sosButton) {
    sosButton.addEventListener("click", function () {

        statusText.textContent = "Getting your location...";

        if (!navigator.geolocation) {
            statusText.textContent =
                "Location is not supported by this browser.";
            return;
        }

        sosButton.disabled = true;

        navigator.geolocation.getCurrentPosition(
            function (position) {

                const lat = position.coords.latitude;
                const lon = position.coords.longitude;

                const locationURL =
                    `https://www.google.com/maps?q=${lat},${lon}`;

                currentAlertMessage =
                    "Emergency alert! I may need help. My current location: "
                    + locationURL;

                alertMessage.textContent = currentAlertMessage;

                mapLink.href = locationURL;
                alertPanel.hidden = false;

                statusText.textContent =
                    "Location found successfully!";

                sosButton.disabled = false;
            },

            function (error) {
                statusText.textContent =
                    "Unable to get location: " + error.message;

                sosButton.disabled = false;
            }
        );
    });
}

if (shareButton) {
    shareButton.addEventListener("click", async function () {

        if (!currentAlertMessage) {
            statusText.textContent =
                "Please press SOS first.";
            return;
        }

        if (navigator.share) {
            try {
                await navigator.share({
                    title: "SafeSignal Emergency Alert",
                    text: currentAlertMessage
                });

                statusText.textContent =
                    "Alert shared successfully.";
            } catch (error) {
                if (error.name !== "AbortError") {
                    statusText.textContent =
                        "Unable to share the alert.";
                }
            }
        } else {
            try {
                await navigator.clipboard.writeText(currentAlertMessage);
                statusText.textContent =
                    "Alert copied. You can paste and share it.";
            } catch (error) {
                statusText.textContent =
                    "Sharing is not supported on this browser.";
            }
        }
    });
}









































