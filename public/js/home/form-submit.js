$(document).ready(() => {
  const t = translations[getDefaultLang()];

  const form = document.querySelector("form.contact_form");

  let headingRef = null;

  const showSuccessMessage = (formEl) => {
    const h1 = document.createElement("h1");
    h1.classList.add("form-heading");
    h1.textContent = t.successMessage;
    formEl.replaceWith(h1);
  };

  form?.addEventListener("click", () => {
    if (headingRef) {
      headingRef.remove();
    }
  });

  form?.addEventListener("submit", (e) => {
    e.preventDefault();

    const formData = new FormData(form);

    const entries = {};
    for (const [key, value] of formData.entries()) {
      if (value !== "") {
        entries[key] = value;
      }
    }

    const itiData = window.iti.getSelectedCountryData();

    const countryName = itiData.name;
    const countryIso2 = itiData.iso2;

    const data = {
      isFamilyBold: entries.aile,
      gender: entries.cinsiyet,
      country: countryName,
      boldType: entries.dokulme,
      yearsOfBold: entries.dokulmeyil,
      fullName: entries.name,
      phone: entries.phone,
      url: entries.url,
      age: entries.yas,
      lang: getDefaultLang(),
    };

    if (!data.isFamilyBold) return;
    if (!data.gender) return;
    if (!data.country) return;
    if (!data.boldType) return;
    if (!data.yearsOfBold) return;
    if (!data.fullName) return;
    if (!data.age) return;
    if (!data.phone) return;

    const input = $(".adsoyad", form);
    if (!isValidPhoneByCountry(data.phone, countryIso2)) {
      console.log("invalid phone");
      $(".admessage").hide();
      $(".ad2message").hide();
      $(".phmessage").show();
      return;
    } else {
      $(".error_Msg").hide();
      input.removeClass("error");
      $("button", form).attr("disabled", "disabled");
    }

    const formatPhoneNumberToDigits = (phone) => phone.replace(/\D/g, "");

    const apiUrl = "https://medical.cmaffs-postback.org";
    const endpoint = "/contactUs";
    const queryString = window.location.search || "";

    console.log("fetch here");
    console.log({
      ...data,
      phone: formatPhoneNumberToDigits(data.phone),
    });

    fetch(`${apiUrl}${endpoint}${queryString}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...data,
        phone: formatPhoneNumberToDigits(data.phone),
      }),
    }).then((response) => {
      if (response.ok) {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          event: "form_submit",
        });
        showSuccessMessage(form);
      }
    });
  });
});
