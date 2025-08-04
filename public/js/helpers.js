function getDefaultLang() {
  const storedLang = localStorage.getItem("lang");
  if (storedLang) return storedLang;
  return navigator.language.startsWith("ru") ? "ru" : "en";
}

function isValidPhoneByCountry(phone, countryCode) {
  try {
    const parsed = libphonenumber.parsePhoneNumber(
      phone,
      countryCode.toUpperCase()
    );
    return parsed.isValid();
  } catch (e) {
    return false;
  }
}
