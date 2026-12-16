/* FRUITE main script (plain JavaScript and DOM).
   Sections: data, modals, simple view, login, cart, flavour cards and quiz,
   product tabs, vending machine, date and time, location search, guestbook.
   Written by the group. jQuery effects are in effects.js. */

const qs = (s, r = document) => r.querySelector(s),
  qsa = (s, r = document) => [...r.querySelectorAll(s)];
/* Product data: one object per flavour */
const P = [
  {
    id: 1,
    n: "Strawberry Bliss",
    img: "strawberry-bliss",
    c: "#e8606a",
    p: 35,
    top: "Sweet strawberry and fresh berries",
    heart: "Strawberry blossom and soft rose",
    base: "Sweet vanilla and subtle musk",
    mood: "Sweet, refreshing and joyful",
    d: "A cheerful, juicy scent that opens with sweet strawberries and berries and settles into a soft vanilla and musk finish.",
  },
  {
    id: 2,
    n: "Blueberry Dream",
    img: "blueberry-dream",
    c: "#6b72c9",
    p: 35,
    top: "Sweet blueberry and fresh blackcurrant",
    heart: "Soft violet and jasmine petals",
    base: "Creamy vanilla and white musk",
    mood: "Calming, sweet and enchanting",
    d: "A calming, sweet fragrance that mixes blueberry and blackcurrant with soft violet and creamy vanilla.",
  },
  {
    id: 3,
    n: "Mango Tango",
    img: "mango-tango",
    c: "#f2b632",
    p: 35,
    top: "Ripe mango and tropical nectar",
    heart: "Passion fruit and frangipani blossom",
    base: "Soft amber and creamy coconut",
    mood: "Exotic, joyful and energetic",
    d: "An exotic, sunny scent of ripe mango and passion fruit, warmed by amber and creamy coconut.",
  },
  {
    id: 4,
    n: "Peach Bloom",
    img: "peach-bloom",
    c: "#f4a98f",
    p: 35,
    top: "Fresh peach and sweet apricot",
    heart: "Peach blossom and white jasmine",
    base: "Soft honey and white musk",
    mood: "Soft, refreshing and romantic",
    d: "A soft and romantic scent of fresh peach and apricot with white jasmine and a touch of honey.",
  },
  {
    id: 5,
    n: "Grape Escape",
    img: "grape-escape",
    c: "#8a52c0",
    p: 35,
    top: "Sweet Kyoho grape and blackberry",
    heart: "Violet blossom and soft rose",
    base: "Warm amber and sweet musk",
    mood: "Fresh, luxurious and alluring",
    d: "A fresh yet luxurious scent of sweet Kyoho grape and blackberry, finished with warm amber.",
  },
  {
    id: 6,
    n: "Watermelon Fresh",
    img: "watermelon-fresh",
    c: "#f08a96",
    p: 35,
    top: "Fresh watermelon and crisp cucumber",
    heart: "Coconut water and lotus blossom",
    base: "Soft musk and cane sugar",
    mood: "Super fresh, cool and breezy",
    d: "A super fresh, cool and breezy scent of watermelon and cucumber with coconut water and cane sugar.",
  },
];

/* Vending machine locations: place, spot, opening hours */
const LOCS = [
  ["Pavilion KL", "Level 3, near the food court", "10am to 10pm"],
  ["Suria KLCC", "Concourse level", "10am to 10pm"],
  ["Sunway Pyramid", "Ground floor concourse", "10am to 10pm"],
  ["1 Utama Shopping Centre", "Old Wing, Level 1", "10am to 10pm"],
  ["Mid Valley Megamall", "Level G, near the entrance", "10am to 10pm"],
  ["UiTM Segamat", "Library lobby", "8am to 10pm"],
  ["KLIA Terminal 1", "Departure hall", "Open 24 hours"],
  ["IOI City Mall, Putrajaya", "Level 1, main atrium", "10am to 10pm"],
  ["Gurney Plaza, Penang", "Level 1, lift lobby", "10am to 10pm"],
  ["Johor Bahru City Square", "Level 2, east wing", "10am to 10pm"],
];
function store(k, d) {
  try {
    return JSON.parse(localStorage.getItem(k)) ?? d;
  } catch (e) {
    return d;
  }
}
function save(k, v) {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch (e) {}
}
function toast(m) {
  const t = document.createElement("div");
  t.className = "toast";
  t.setAttribute("role", "status");
  t.textContent = m;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3000);
}

/*Modals*/
function openModal(id) {
  qs("#" + id).style.display = "flex";
}
qsa(".modal").forEach((m) =>
  m.addEventListener("click", (e) => {
    if (e.target === m || e.target.classList.contains("close")) m.style.display = "none";
  }),
);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") qsa(".modal").forEach((m) => (m.style.display = "none"));
});

/*Simple (text-only) view*/
if (store("plain", false)) document.body.classList.add("plain");
qs("#plainBtn").onclick = () => {
  document.body.classList.toggle("plain");
  save("plain", document.body.classList.contains("plain"));
};

/*Login*/
let user = null;
try {
  user = sessionStorage.getItem("user");
} catch (e) {}
const showUser = () => {
  qs("#loginBtn").textContent = user ? "Log out" : "Log in";
};
showUser();
qs("#loginBtn").onclick = () => {
  if (user) {
    user = null;
    try {
      sessionStorage.removeItem("user");
    } catch (e) {}
    showUser();
    toast("You are logged out.");
  } else window.location.href = "login.html";
};
if (qs("#loginForm")) {
  if (user) qs("#loginMsg").textContent = "You are logged in as " + user + ".";
  qs("#loginForm").onsubmit = (e) => {
    e.preventDefault();
    const em = qs("#le").value.trim(),
      pw = qs("#lp").value;
    if (!/^\S+@\S+\.\S+$/.test(em) || pw.length < 6) {
      qs("#lerr").textContent = "Enter any valid email (*****@gmail.com) and any password with at least 6 characters.";
      return;
    }
    user = em;
    try {
      sessionStorage.setItem("user", em);
    } catch (x) {}
    showUser();
    toast("Welcome, " + em.split("@")[0] + "!");
    setTimeout(() => {
      window.location.href = "index.html";
    }, 1200);
  };
}

/*Cart*/
let cart = store("cart", {});
function drawCart() {
  let n = 0,
    t = 0,
    h = "";
  for (const id in cart) {
    const p = P.find((x) => x.id == id);
    n += cart[id];
    t += p.p * cart[id];
    h += `<tr><td>${p.n}</td><td>${cart[id]}</td><td>RM ${p.p * cart[id]}</td></tr>`;
  }
  qs("#cartCount").textContent = n;
  qs("#cartBody").innerHTML = n ? h : '<tr><td colspan="3">Your cart is empty.</td></tr>';
  qs("#cartTotal").textContent = n ? "Total: RM " + t : "";
}
function addCart(id) {
  cart[id] = (cart[id] || 0) + 1;
  save("cart", cart);
  drawCart();
  toast("Added to cart.");
}
qs("#cartBtn").onclick = () => openModal("cartModal");
qs("#clearCart").onclick = () => {
  cart = {};
  save("cart", cart);
  drawCart();
};
qs("#checkout").onclick = () =>
  alert(Object.keys(cart).length ? "Thank you. You're ordered has been submitted." : "Add a perfume first.");
drawCart();

/*Quiz: shows the matching flavour card (flavour cards on the pages are written in the HTML)*/
const card = (p) =>
  `<div class="card"><img class="pimg" src="images/${p.img}.jpg" alt="${p.n} perfume bottle"><div class="container card-actions"><h3>${p.n}</h3><span class="tag">${p.mood}</span><p><b>RM ${p.p}</b> · 15 ml eau de parfum</p><a class="experience-btn small" href="product.html#p${p.id}">Details</a><button class="experience-btn small" onclick="addCart(${p.id})">Add to cart</button></div></div>`;
if (qs("#grid")) {
  const o = P.map((p) => p.n.split(" ")[0] + ":" + p.id),
    ask = () => {
      const z = qs("#quiz");
      z.innerHTML = "<h3>Which fruit sounds best today?</h3><div></div>";
      o.forEach((x) => {
        const [l, v] = x.split(":"),
          b = document.createElement("button");
        b.className = "experience-btn";
        b.textContent = l;
        b.onclick = () => {
          z.innerHTML =
            '<h3>Your match</h3><div class="card-container">' +
            card(P.find((p) => p.id == v)) +
            '</div><button class="experience-btn" id="again">Try again</button>';
          qs("#again").onclick = ask;
        };
        z.lastChild.appendChild(b);
      });
    };
  ask();
}

/*Product details: the six tabs are written in product.html. Tab switching is below.*/
/*Tabs*/
qsa(".tab-btn").forEach(
  (b) =>
    (b.onclick = () => {
      const w = b.closest(".tabs");
      qsa(".tab-btn", w).forEach((x) => {
        x.classList.remove("on");
        x.setAttribute("aria-selected", "false");
      });
      qsa(".tab-panel", w).forEach((x) => (x.style.display = "none"));
      b.classList.add("on");
      b.setAttribute("aria-selected", "true");
      qs("#" + b.dataset.t).style.display = "block";
    }),
);
if (qs("#pd") && /^#p\d$/.test(location.hash)) {
  const b = qs(`[data-t="pt${location.hash.slice(2)}"]`);
  if (b) b.click();
}

/*Vending machine with sound*/
function beep() {
  try {
    const c = new (window.AudioContext || window.webkitAudioContext)(),
      o = c.createOscillator(),
      g = c.createGain();
    o.connect(g);
    g.connect(c.destination);
    o.frequency.value = 660;
    g.gain.setValueAtTime(0.15, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.4);
    o.start();
    o.stop(c.currentTime + 0.4);
  } catch (e) {}
}
if (qs("#shelf")) {
  P.forEach((p) => {
    const b = document.createElement("button");
    b.className = "bottle";
    b.style.setProperty("--c", p.c);
    b.setAttribute("aria-label", "Dispense " + p.n);
    b.innerHTML = "<i></i><span></span>";
    b.lastChild.textContent = p.n;
    b.onclick = () => {
      b.classList.remove("fall");
      void b.offsetWidth;
      b.classList.add("fall");
      beep();
      setTimeout(() => {
        const o = qs("#out");
        o.style.background = p.c;
        o.classList.remove("show");
        void o.offsetWidth;
        o.classList.add("show");
        toast(p.n + " dispensed (demo).");
      }, 550);
    };
    qs("#shelf").appendChild(b);
  });
}

/*Date and time*/
if (qs("#dateTime")) {
  const tick = () => {
    qs("#dateTime").textContent = new Date().toLocaleString("en-MY", {
      dateStyle: "full",
      timeStyle: "medium",
    });
  };
  tick();
  setInterval(tick, 1000);
}

/*Location search (only search bar on the site)*/
if (qs("#locSearch")) {
  const dl = () => {
    const v = qs("#locSearch").value.toLowerCase(),
      r = LOCS.filter((l) => l.join(" ").toLowerCase().includes(v));
    qs("#locBody").innerHTML = r.length
      ? r.map((l) => `<tr><td>${l[0]}</td><td>${l[1]}</td><td>${l[2]}</td></tr>`).join("")
      : '<tr><td colspan="3">No machine found. Try another name.</td></tr>';
  };
  qs("#locSearch").oninput = dl;
  dl();
}

/*Guestbook*/
if (qs("#gb")) {
  let g = store("gb", []);
  const dg = () => {
    qs("#gl").innerHTML = "";
    g.slice()
      .reverse()
      .forEach((e) => {
        const li = document.createElement("li");
        li.textContent = `${e.n} (${e.r}/5): ${e.m}`;
        qs("#gl").appendChild(li);
      });
    if (!g.length) qs("#gl").innerHTML = "<li>No messages yet. Be the first to sign.</li>";
  };
  dg();
  qs("#gb").onsubmit = (e) => {
    e.preventDefault();
    const n = qs("#gn").value.trim(),
      m = qs("#gm").value.trim();
    if (!n || !m) {
      qs("#gerr").textContent = "Please enter your name and a message.";
      return;
    }
    g.push({ n, r: qs("#gr").value, m });
    save("gb", g);
    e.target.reset();
    qs("#gerr").textContent = "";
    dg();
    toast("Thanks! Your message is on the guestbook.");
  };
}

 /* Leave-us-a-message form: sends the buyer's question to the admin's email using FormSubmit.co */
  var ADMIN_EMAIL = "YOUR-ADMIN-EMAIL@gmail.com"; /* CHANGE THIS to the admin's real email address */

  document.getElementById("msgForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("mn").value.trim();
    var email = document.getElementById("me").value.trim();
    var topic = document.getElementById("ms").value;
    var message = document.getElementById("mm").value.trim();
    var err = document.getElementById("merr");

    if (!name || !/^\S+@\S+\.\S+$/.test(email) || message.length < 5) {
      err.textContent = "Please enter your name, a valid email and your message.";
      return;
    }
    if (ADMIN_EMAIL.indexOf("YOUR-ADMIN") === 0) {
      err.textContent = "The admin email is not set up yet.";
      return;
    }
    err.textContent = "";

    fetch("https://formsubmit.co/ajax/" + ADMIN_EMAIL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        name: name,
        email: email,
        topic: topic,
        message: message,
        _subject: "FRUITÉ website question: " + topic,
        _template: "table"
      })
    })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (d.success === true || d.success === "true") {
          e.target.reset();
          toast("Thank you! Your message was sent to our team.");
        } else {
          throw new Error("not sent");
        }
      })
      .catch(function () {
        err.textContent = "Sorry, the message could not be sent. Please email us directly at " + ADMIN_EMAIL + ".";
      });
  });
