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


  const calculateWorkPeriod = (today) => {
    const dateTextElements = Array.from(this.document.querySelectorAll(".time-period"));
    dateTextElements.forEach(dateTextElement => {
      const range = parseMonthRange(dateTextElement.textContent, today);
      const workPeriod = range ? formatDuration(countMonths(range)) : "";

      const periodElement = document.createElement("span");
      periodElement.classList.add("work-period");
      periodElement.textContent = workPeriod ? ` (${workPeriod})` : "";
      dateTextElement.appendChild(periodElement);
    });
  };

  const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const MONTH_DATE = new RegExp(`^(${MONTH_NAMES.join("|")}),? (\\d{4})$`);
  const BARE_YEAR = /^\d{4}$/;

  const toMonthIndex = (year, month) => year * 12 + month;

  // Read "Jun, 2023" and "Oct 2023" by hand: Firefox's date parser rejects both formats.
  const parseMonthDate = (dateText, today) => {
    if (dateText === "Present") {
      return toMonthIndex(today.getFullYear(), today.getMonth());
    }
    const match = dateText.match(MONTH_DATE);
    return match ? toMonthIndex(Number(match[2]), MONTH_NAMES.indexOf(match[1])) : null;
  };

  // A range covers its first and its last month both, as LinkedIn counts: Jan - Jun is 6 months.
  // A bare-year range such as "2018 - 2021" covers whole years, January 2018 to December 2020.
  const parseMonthRange = (dateText, today) => {
    const [startText, endText] = dateText.split(" - ").map(text => text.trim());
    if (!endText) {
      return null;
    }
    if (BARE_YEAR.test(startText)) {
      const endYear = endText === "Present" ? today.getFullYear() : Number(endText);
      return { first: toMonthIndex(Number(startText), 0), last: toMonthIndex(endYear, 0) - 1 };
    }
    const first = parseMonthDate(startText, today);
    const last = parseMonthDate(endText, today);
    return first === null || last === null ? null : { first, last };
  };

  const countMonths = range => range.last - range.first + 1;

  // Jobs can overlap (one ends in the month the next one starts), so count each calendar month once.
  const countDistinctMonths = ranges =>
    new Set(ranges.flatMap(range => Array.from({ length: countMonths(range) }, (_, offset) => range.first + offset))).size;

  const calculateTotalExperience = (today) => {
    const ranges = Array.from(document.querySelectorAll("#experience .time-period"))
      .map(dateTextElement => parseMonthRange(dateTextElement.textContent, today))
      .filter(Boolean);
    document.getElementById("total-experience").textContent = formatDuration(countDistinctMonths(ranges));
  };

  const formatDuration = totalMonths => {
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

  const today = new Date();
  // Read the dates before calculateWorkPeriod appends a duration to each of them.
  calculateTotalExperience(today);
  calculateWorkPeriod(today);
});
