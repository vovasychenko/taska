$(document).ready(() => {
  const form_2 = document.getElementById("contact_form_2");

  form_2?.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(form_2);

    const entries = {};
    for (const [key, value] of formData.entries()) {
      if (value !== "") {
        entries[key] = value;
      }
    }

    const itiData = window.iti2.getSelectedCountryData();

    const countryName = itiData.name;
    const countryIso2 = itiData.iso2;

    const data = {
      country: countryName,
      fullName: entries.name,
      phone: entries.phone,
    };

    const input = $(".adsoyad", form_2);
    if (!isValidPhoneByCountry(data.phone, countryIso2)) {
      console.log("invalid phone");
      $(".admessage").hide();
      $(".ad2message").hide();
      $(".phmessage").show();
      return;
    } else {
      $(".error_Msg").hide();
      input.removeClass("error");
      $("button", form_2).attr("disabled", "disabled");
    }

    console.log("Form 2 submission data:", data);

    function createStyledHeading() {
      const h3 = document.createElement("h3");
      h3.textContent = t.fillDetails;
      h3.style.color = "#66CDAA";
      h3.style.textAlign = "center";
      return h3;
    }

    if (form) {
      headingRef = createStyledHeading();

      form.parentNode.insertBefore(headingRef, form);

      if (form.elements["country"]) {
        form.elements["country"].value = countryName || "";
      }
      if (form.elements["name"]) {
        form.elements["name"].value = data.fullName || "";
      }
      if (form.elements["phone"]) {
        form.elements["phone"].value = data.phone || "";
        window.iti2.setCountry(countryIso2);
        window.iti.setCountry(countryIso2);
      }

      try {
        document.querySelectorAll(".popform").forEach((el) => {
          el.classList.remove("active");
        });
      } catch (error) {}

      const offsetTop =
        document.getElementById("contact_form_wrapper").getBoundingClientRect()
          .top + window.scrollY;

      if (offsetTop !== undefined) {
        window.scrollTo({
          top: offsetTop,
          behavior: "smooth",
        });
      }
    }
  });
});
