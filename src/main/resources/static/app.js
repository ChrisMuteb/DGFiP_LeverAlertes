document.addEventListener('DOMContentLoaded', function() {
    const alertModal = new bootstrap.Modal(document.getElementById('alertModal'));
    const successModal = new bootstrap.Modal(document.getElementById('successModal'));

    const radioAlerte1 = document.getElementById('alerte1');
    const radioAlerte3 = document.getElementById('alerte3');
    const extraFields = document.getElementById('extraFields');

    const mainSpi = document.getElementById('mainSpi');
    const mainSiren = document.getElementById('mainSiren');
    const modalSpi = document.getElementById('modalSpi');
    const modalSiren = document.getElementById('modalSiren');

    // 1. When the first modal opens, grab values from the main form
    document.getElementById('alertModal').addEventListener('show.bs.modal', function () {
        modalSpi.value = mainSpi.value;     // Pre-populate SPI
        modalSiren.value = mainSiren.value; // Pre-populate SIREN
    });

    // 2. Toggle visibility of SPI/SIREN based on radio buttons
    document.getElementsByName('alertType').forEach(radio => {
        radio.addEventListener('change', function() {
            extraFields.style.display = radioAlerte1.checked ? 'block' : 'none';
        });
    });

    // 3. Handle the "Confirmer" button click
    document.getElementById('btnConfirmer').addEventListener('click', function() {
        // Concatenate the values
        const resultText = "SPI: " + modalSpi.value + " | SIREN: " + modalSiren.value;

        // Set the text in the second modal
        document.getElementById('concatenatedResult').innerText = resultText;

        // Close first modal and open the second
        alertModal.hide();
        successModal.show();
    });
});