document.addEventListener('DOMContentLoaded', function() {
    // Initialiser les Modals Bootstrap
    const alertModalEl = document.getElementById('alertModal');
    const alertModal = new bootstrap.Modal(alertModalEl);
    const successModal = new bootstrap.Modal(document.getElementById('successModal'));

    // Éléments DOM
    const checkAlerte1 = document.getElementById('checkAlerte1');
    const dynamicFields = document.getElementById('dynamicFields');
    const modalSpi = document.getElementById('modalSpi');
    const modalSiren = document.getElementById('modalSiren');
    const mainSpi = document.getElementById('mainSpi');
    const mainSiren = document.getElementById('mainSiren');

    // 1. Sync data when modal opens
    alertModalEl.addEventListener('show.bs.modal', function () {
        modalSpi.value = mainSpi.value;
        modalSiren.value = mainSiren.value;
    });

    // 2. Toggle editable fields based on Checkbox Alerte-1
    checkAlerte1.addEventListener('change', function() {
        dynamicFields.style.display = this.checked ? 'block' : 'none';
    });

    // 3. AJAX Submission
    document.getElementById('btnConfirmAlerte').addEventListener('click', function() {
        const payload = {
            spi: modalSpi.value,
            siren: modalSiren.value,
            typeAlerte1: checkAlerte1.checked,
            typeAlerte3: document.getElementById('checkAlerte3').checked
        };

        fetch('/api/alerte/lever', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        })
        .then(response => {
            if (response.ok) {
                // Succès : Afficher le résultat concaténé
                document.getElementById('resultBox').innerText =
                    (modalSpi.value || "N/A") + " - " + (modalSiren.value || "N/A");

                alertModal.hide();
                successModal.show();
            } else {
                alert("Erreur lors de la levée d'alerte.");
            }
        })
        .catch(error => console.error('Error:', error));
    });
});