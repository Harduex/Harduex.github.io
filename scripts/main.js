// Initialize AOS library for animations
AOS.init({
  anchorPlacement: "top-left",
  duration: 1000,
});

// Execute the code when the window has finished loading
window.addEventListener("load", function () {

  const calculateAge = (birthday) => {
    const ageDifMs = Date.now() - birthday.getTime();
    const ageDate = new Date(ageDifMs);
    const age = Math.abs(ageDate.getUTCFullYear() - 1970);
    document.getElementById("years").innerHTML = age;
  };

  const calculateYear = () => {
    document.getElementById("year").innerHTML = new Date().getFullYear();
  };

  const birthday = new Date("1999-11-07");
  calculateAge(birthday);
  calculateYear();

  particlesJS.load("particles-js", "assets/particles.json", function () { });


  const calculateWorkPeriod = () => {
    const dateTextElements = Array.from(this.document.querySelectorAll(".time-period"));
    dateTextElements.forEach(dateTextElement => {
      const dateText = dateTextElement.textContent;
      const [startDateText, endDateText] = dateText.split(" - ").map(text => text.trim());
      const workPeriod = endDateText ? calculateDuration(startDateText, endDateText) : "";

      const periodElement = document.createElement("span");
      periodElement.classList.add("work-period");
      periodElement.textContent = workPeriod ? ` (${workPeriod})` : "";
      dateTextElement.appendChild(periodElement);
    });
  };

  // A bare year ("2020") has no month, and new Date("2020") is UTC midnight,
  // which is still the previous year west of UTC, so read the year as a number.
  const BARE_YEAR = /^\d{4}$/;

  const countBareYearMonths = (startYearText, endYearText) => {
    const endYear = endYearText === "Present" ? new Date().getFullYear() : Number(endYearText);
    return (endYear - Number(startYearText)) * 12;
  };

  // Count the start and the end month both, as LinkedIn does: Jan - Jun is 6 months.
  const countCalendarMonths = (startDate, endDate) =>
    (endDate.getFullYear() - startDate.getFullYear()) * 12 + endDate.getMonth() - startDate.getMonth() + 1;

  const calculateDuration = (startDateText, endDateText) => {
    const endDate = endDateText === "Present" ? new Date() : new Date(endDateText);
    const totalMonths = BARE_YEAR.test(startDateText)
      ? countBareYearMonths(startDateText, endDateText)
      : countCalendarMonths(new Date(startDateText), endDate);
    const years = Math.floor(totalMonths / 12);
    const months = totalMonths % 12;

    let duration = "";
    if (years > 0) {
      duration += years + (years === 1 ? " year" : " years");
    }
    if (months > 0) {
      duration += (years > 0 ? " " : "") + months + (months === 1 ? " month" : " months");
    }
    return duration;
  };

  calculateWorkPeriod();
});
