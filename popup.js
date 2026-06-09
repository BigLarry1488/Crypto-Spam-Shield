chrome.storage.sync.get(["filterMode"], function(result) {

    const mode = result.filterMode || "off";

    const radio = document.querySelector(
        'input[value="' + mode + '"]'
    );

    if (radio) {
        radio.checked = true;
    }

});

document
    .getElementById("save")
    .addEventListener("click", function() {

        const selectedMode = document.querySelector(
            'input[name="mode"]:checked'
        );

        if (!selectedMode) {
            return;
        }

        chrome.storage.sync.set({
            filterMode: selectedMode.value
        }, function() {

            window.close();

        });

    });