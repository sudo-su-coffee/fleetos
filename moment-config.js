import moment from "moment";

moment.updateLocale("en", {
  relativeTime: {
    future: "in %s",
    past: "%s ago",

    // seconds → always show "few minutes ago"
    s: "few minutes",
    ss: "few minutes",

    // 1 minute → normal
    m: "a minute",

    // minutes logic (THIS IS THE IMPORTANT PART)
    mm: function (value) {
      if (value < 1) return "few minutes";
      if (value >= 1 && value < 5) return value + " minutes";
      if (value >= 5 && value < 20) return "few minutes";
      return value + " minutes";
    },

    h: "an hour",
    hh: "%d hours",
    d: "a day",
    dd: "%d days",
    M: "a month",
    MM: "%d months",
    y: "a year",
    yy: "%d years",
  },
});

export default moment;
