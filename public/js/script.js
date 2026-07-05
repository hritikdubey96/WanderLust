(() => {
  'use strict'

  // Fetch all the forms we want to apply custom Bootstrap validation styles to
  const forms = document.querySelectorAll('.needs-validation')

  // Loop over them and prevent submission
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault()
        event.stopPropagation()
      }

      form.classList.add('was-validated')
    }, false)
  })
})()

const taxSwitch = document.getElementById("flexSwitchCheckDefault");
const taxInfo = document.querySelectorAll(".tax-info");

taxSwitch.addEventListener("change", () => {
    for (let info of taxInfo) {
        if (taxSwitch.checked) {
            info.style.display = "inline";
        } else {
            info.style.display = "none";
        }
    }
});