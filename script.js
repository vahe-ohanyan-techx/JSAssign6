// Task1
const profileName = document.getElementById("name");
const email = document.getElementById("email");
const submit = document.getElementById("submit");

document.addEventListener("DOMContentLoaded", () => {
  let profileData = localStorage.getItem("profile");

  if (profileData) {
    console.log(JSON.parse(profileData));
  }
  submit.addEventListener("click", (e) => {
    e.preventDefault();
    let data = JSON.stringify({ name: profileName.value, email: email.value });
    localStorage.setItem("profile", data);
  });
});

// Task2
const textArea = document.getElementById("textArea");
const saveNote = document.getElementById("saveNote");

document.addEventListener("DOMContentLoaded", () => {
  let note = sessionStorage.getItem("note");
  if (note) {
    textArea.value = note;
  }
  saveNote.addEventListener("click", () => {
    sessionStorage.setItem("note", textArea.value);
  });
});

// Task3

const cookieSection = document.getElementById("cookie-banner");
const cookieAcceptBtn = document.getElementById("cookieAcceptBtn");

document.addEventListener("DOMContentLoaded", () => {
  const getCookie = (name) => {
    return document.cookie
      .split("; ")
      .find((row) => row.startsWith(name + "="))
      ?.split("=")[1];
  };
  const setCookie = (name, value, days) => {
    const expires = new Date(Date.now() + days * 864e5).toUTCString();
    document.cookie = `${name}=${value}; expires = ${expires}; path=/`;
  };

  if (getCookie("consent") !== "true") {
    cookieSection.style.display = "flex";
  }

  cookieAcceptBtn.addEventListener("click", () => {
    setCookie("consent", true, 7);
    cookieSection.style.display = "none";
  });
});

// Task4
const clearAllBtn = document.getElementById("clearAllBtn");
document.addEventListener("DOMContentLoaded", () => {
  clearAllBtn.addEventListener("click", () => {
    localStorage.clear();
    sessionStorage.clear();
    document.cookie =
      "consent=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    console.log("All Storage cleared!");
  });
});

// Task5
const showJoke = document.getElementById("showJoke");
const getJoke = document.getElementById("getJoke");
document.addEventListener("DOMContentLoaded", () => {
  getJoke.addEventListener("click", async () => {
    try {
      const request = await fetch("https://icanhazdadjoke.com/", {
        headers: { Accept: "application/json" },
      });
      if (!request.ok) console.log("Network Error.");
      const data = await request.json();
      showJoke.textContent = data.joke;
    } catch (error) {
      showJoke.textContent = "Failed to fetch joke";
      console.log("Failed to fetch joke");
    }
  });
});

// Task6
const countDownBtn = document.getElementById("countDownBtn");
const count = document.getElementById("count");

// document.addEventListener("DOMContentLoaded", () => {
//   const startCounter = () => {
//     let x = 5;
//     const timer = setInterval(() => {
//       x--;
//       if (x == 0) {
//         count.textContent = "GO!";
//         clearInterval(timer);
//       } else {
//         count.textContent = x;
//       }
//     }, 1000);
//   };

//   countDownBtn.addEventListener("click", () => {
//     startCounter();
//     console.log("abeh");
//   });
// });

document.addEventListener("DOMContentLoaded", () => {
  const startCounter = () => {
    let x = 5;
    const go = () => {
      if (x >= 0) {
        count.textContent = x === 0 ? "GO!" : x;
        x--;
        setTimeout(go, 1000);
      }
    };
    go();
  };
  countDownBtn.addEventListener("click", () => {
    startCounter();
  });
});

// Task7
const startTicking = document.getElementById("startTicking");
const stopTicking = document.getElementById("stopTicking");
const context = document.getElementById("context");

document.addEventListener("DOMContentLoaded", () => {
  let timer = null;
  startTicking.addEventListener("click", () => {
    if (timer) return;
    setInterval(() => {
      context.textContent = "Tick";
      console.log("Tick");
    }, 1000);
  });
  stopTicking.addEventListener("click", () => {
    clearInterval(timer);
    timer = null;
    context.textContent = "Stopped!";
  });
});
