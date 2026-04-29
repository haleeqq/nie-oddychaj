const fabula = {
  start: {
    kto: "system",
    txt: "etap 1. zolte tapety i dzwiek jarzeniowek. dwa wejscia.",
    img: "pics/korytarz-e1.jpg",
    opcje: [
      { t: "pokoj z cieniem", id: "p1" },
      { t: "pokoj z lalka", id: "p2" },
    ],
  },
  p1: {
    kto: "cien",
    txt: "postac bez grubosci. oddaj mi swoje mruganie.",
    img: "pics/cien.jpg",
    opcje: [
      { t: "oddaj", id: "etap2" },
      { t: "uciekaj", id: "start" },
    ],
  },
  p2: {
    kto: "lalka",
    txt: "porcelanowa twarz peka. zostaniesz moja zabawka?",
    img: "pics/lalka.jpg",
    opcje: [
      { t: "zostan", id: "smierc" },
      { t: "uciekaj", id: "etap2" },
    ],
  },
  etap2: {
    kto: "echo",
    txt: "etap 2. zimny beton. kolejne drzwi.",
    img: "pics/korytarz-e2.jpg",
    opcje: [
      { t: "telewizor", id: "p4" },
      { t: "dziura", id: "p5" },
    ],
  },
  p4: {
    kto: "odbiornik",
    txt: "slysze twoje sny. chcesz wiedziec kto cie zabil?",
    img: "pics/radiohead.jpg",
    opcje: [
      { t: "tak", id: "smierc" },
      { t: "rozbij go", id: "etap3" },
    ],
  },
  p5: {
    kto: "byt",
    txt: "cos wisi pod sufitem. daj mi swoje serce.",
    img: "pics/fleshstar.jpg",
    opcje: [
      { t: "daj serce", id: "smierc" },
      { t: "uciekaj", id: "etap3" },
    ],
  },
  etap3: {
    kto: "budynek",
    txt: "etap 3. szczeliny w rzeczywistosci. wejdz glebiej.",
    img: "pics/korytarz-e3.jpg",
    opcje: [{ t: "szczelina", id: "p6" }],
  },
  p6: {
    kto: "dozorca",
    txt: "oddaj wspomnienie o domu, a wyjdziesz.",
    img: "pics/keyman.jpg",
    opcje: [
      { t: "oddaj", id: "wyjscie" },
      { t: "odmow", id: "smierc" },
    ],
  },
  smierc: {
    kto: "koniec",
    txt: "zostajesz tu na zawsze.",
    img: "pics/korytarz-e1.jpg",
    opcje: [{ t: "od nowa", id: "start" }],
  },
  wyjscie: {
    kto: "nikt",
    txt: "bialy piasek i cisza. uciekles.",
    img: "pics/wyjscie.jpg",
    opcje: [{ t: "wolnosc... dokad teraz?", id: "start" }],
  },
};

function graj(id) {
  const s = fabula[id];
  document.getElementById("speaker").innerText = s.kto;
  document.getElementById("text").innerText = s.txt;
  document.getElementById("scene-img").src = s.img;

  const box = document.getElementById("choices");
  box.innerHTML = "";

  s.opcje.forEach((o) => {
    const btn = document.createElement("button");
    btn.innerText = o.t;
    btn.onclick = () => graj(o.id);
    box.appendChild(btn);
  });
}

window.onload = () => graj("start");
