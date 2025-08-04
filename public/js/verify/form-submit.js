const apiUrl = "https://medical.cmaffs-postback.org";

const formatPhoneNumberToDigits = (phone) => phone.replace(/\D/g, "");

const isValidCode = (code) => /^[0-9]{6}$/.test(code);

const formDataToData = (formData) => {
  const entries = {};

  for (const [key, value] of formData.entries()) {
    if (value !== "") {
      entries[key] = value;
    }
  }

  const itiData = window.iti.getSelectedCountryData();

  const countryName = itiData.name;

  return {
    isFamilyBold: entries.aile,
    gender: entries.cinsiyet,
    country: countryName,
    boldType: entries.dokulme,
    yearsOfBold: entries.dokulmeyil,
    fullName: entries.name,
    phone: entries.phone,
    age: entries.yas,
    lang: getDefaultLang(),
    ...(entries.code && { code: entries.code }),
  };
};

$(document).ready(() => {
  const t = translations[getDefaultLang()];

  const queryString = window.location.search || "";

  const form = document.querySelector("form.contact_form");

  const step4Button = document.getElementById("verify-form-button-step-4");

  step4Button.addEventListener("click", (e) => {
    const data = formDataToData(new FormData(form));

    console.log(data);

    fetch(`${apiUrl}/checkNumber`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        phone: formatPhoneNumberToDigits(data.phone),
      }),
    })
      .then(async (response) => {
        console.log(response);

        if (!response.ok) {
          alert("incorect number");
          return;
        }

        const d = await response.json();

        console.log({ d });

        fetch(`${apiUrl}/contactUs/sendConfirmation${queryString}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...data,
            phone: formatPhoneNumberToDigits(data.phone),
          }),
        })
          .then(async (resp) => {
            if (!resp.ok) {
              alert("incorect number");
              return;
            }

            document.getElementById("verify-form-button-step-4-hidden").click();
          })
          .catch((error) => {
            alert(error);
          });
      })
      .catch((error) => {
        alert(error);
      });
  });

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

    const itiData = window.iti.getSelectedCountryData();

    const countryIso2 = itiData.iso2;

    const data = formDataToData(new FormData(form));

    if (!data.isFamilyBold) return;
    if (!data.gender) return;
    if (!data.country) return;
    if (!data.boldType) return;
    if (!data.yearsOfBold) return;
    if (!data.fullName) return;
    if (!data.age) return;
    if (!data.phone) return;
    if (!data.code) return;

    if (!isValidCode(data.code)) {
      return;
    }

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

    console.log("fetch here");
    console.log({
      ...data,
      phone: formatPhoneNumberToDigits(data.phone),
    });
    fetch(`${apiUrl}/contactUs/verify${queryString}`, {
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
