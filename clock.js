const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
const pad = (n) => String(n).padStart(2, "0");

function currentTime() {
    const date = new Date();

    const day = pad(date.getDate());
    const month = pad(date.getMonth() + 1);
    const year = date.getFullYear();

    const rawHours = date.getHours();
    const session = rawHours >= 12 ? "PM" : "AM";
    const hh = pad(rawHours % 12 || 12);
    const mm = pad(date.getMinutes());
    const ss = pad(date.getSeconds());

    const time = `${hh}:${mm}:${ss} ${session}`;
    const time_date = `${day}/${month}/${year}`;

    document.getElementById("clock").innerText =
        `Date : ${time_date}\n` +
        `Time : ${time}\n` +
        `UNIX : ${date.valueOf()}\n` +
        `MJD  : ${MJD(date)}\n` +
        `Age  : ${Age(date)}\n` +
        `TZ   : ${tz}`;
}

function MJD(date) {
    return (date.valueOf() / 86400000 + 2440587.5 - 2400000.5).toFixed(5);
}

function Age(date) {
    const birth_date = new Date("1996-03-17T06:00:00.000Z");
    const years = (date - birth_date) / (365.25 * 24 * 60 * 60 * 1000);
    return years.toFixed(6);
}

currentTime();
setInterval(currentTime, 1000);
