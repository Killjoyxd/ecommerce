const menu = document.querySelector(".menu");
const closeBtn = document.querySelector(".close");
const box = document.querySelector(".header1");
const cart = document.querySelector(".cartimg");
const dropdwn = document.querySelector(".dropdown");
const minus = document.querySelector(".minus");
const plus = document.querySelector(".plus");
const input = document.querySelector(".input");

const prev = document.querySelector(".previous");
const next = document.querySelector(".next");

const images = document.querySelectorAll(".slides img");
const minImg = document.querySelectorAll(".img");

const cartBtn = document.querySelector(".cart-btn");
const message = document.querySelector(".dropdown-title");
const cartItem = document.querySelector(".cart-item");
const itemPrice = document.querySelector(".cart-price");
const deleteBtn = document.querySelector(".delete");
const checkoutBtn = document.querySelector(".checkout");

const priceInput = document.querySelector("#special");
const discount = document.querySelector("#special1");

const lightbox = document.querySelector(".lightbox");
const lbImg = document.querySelector(".lb-pic");
const lbClose = document.querySelector(".lb-close");
const lbPrev = document.querySelector(".lb-prev");
const lbNext = document.querySelector(".lb-next");
const thumbnail = document.querySelectorAll(".thumbnail");

const openHam = () => {
  closeBtn.style.display = "block";
  menu.style.display = "none";
  box.style.display = "block";
};
const closeHam = () => {
  closeBtn.style.display = "none";
  menu.style.display = "block";
  box.style.display = "none";
};

//sidebar
menu.addEventListener("click", openHam);
closeBtn.addEventListener("click", closeHam);

const keydown = (e) => {
  if (e.key === "Escape") closeHam();
};

document.addEventListener("keydown", keydown);

const reset = () => {
  menu.style.display = "";
  closeBtn.style.display = "";
  box.style.display = "";
};
window.addEventListener("resize", () => {
  if (window.innerWidth > 768) reset();
});
//header cart

const dropdown = () => {
  if (dropdwn.style.display === "block") {
    dropdwn.style.display = "none";
  } else {
    dropdwn.style.display = "block";
  }
};
cart.addEventListener("click", dropdown);

let zero = 0;
let price = 125.0;
let dis = 250;
let countPrice = 0;

let count = 1;
const min = 1;
const max = 50;

//plus and minus action
const fix = () => {
  discount.textContent = (dis * count).toFixed(2);
  priceInput.textContent = (price * count).toFixed(2);
};
plus.addEventListener("click", () => {
  if (input.textContent < max) {
    count++;
    input.textContent = count;
    fix();
  }
});
minus.addEventListener("click", () => {
  if (input.textContent > min) {
    count--;
    input.textContent = count;
    fix();
  }
});

//mobile view(previous and next button)
const slide = () => {
  for (let i = 0; i < images.length; i++) {
    images[i].classList.remove("add");
    minImg[i].classList.remove("border");
  }
  images[zero].classList.add("add");
  minImg[zero].classList.add("border");
};

minImg.forEach((thumb, i) => {
  thumb.addEventListener("click", () => {
    zero = i;
    slide();
  });
});
const nextt = () => {
  zero++;
  if (zero > images.length - 1) {
    zero = 0;
  }

  slide();
};

const prevv = () => {
  zero--;
  if (zero < 0) {
    zero = images.length - 1;
  }

  slide();
};
next.addEventListener("click", nextt);
prev.addEventListener("click", prevv);

slide();

//Add to cart button

const addToCart = () => {
  message.style.display = "none";
  cartItem.style.display = "flex";
  checkoutBtn.style.display = "block";
  dropdwn.style.display = "block";
  itemPrice.textContent = `$${price} x ${input.textContent} =  ${priceInput.textContent}`;
};
cartBtn.addEventListener("click", addToCart);

const del = () => {
  message.style.display = "block";
  cartItem.style.display = "none";
  checkoutBtn.style.display = "none";
};

deleteBtn.addEventListener("click", del);

document.addEventListener("click", (e) => {
  if (
    !dropdwn.contains(e.target) &&
    !cart.contains(e.target) &&
    !cartBtn.contains(e.target)
  ) {
    dropdwn.style.display = "none";
  }
});
//lightbox
let lb = 0;

const openLb = () => {
  lightbox.classList.add("open");
};
const closeLb = () => {
  lightbox.classList.remove("open");
};

const show = () => {
  lbImg.src = images[lb].src;
  for (let i = 0; i < thumbnail.length; i++) {
    thumbnail[i].classList.remove("active");
  }
  thumbnail[lb].classList.add("active");
};

const lbNextt = () => {
  lb++;
  if (lb > images.length - 1) {
    lb = 0;
  }
  show();
};

const lbPrevv = () => {
  lb--;
  if (lb < 0) {
    lb = images.length - 1;
  }
  show();
};

lbNext.addEventListener("click", lbNextt);
lbPrev.addEventListener("click", lbPrevv);

thumbnail.forEach((thumb, i) => {
  thumb.addEventListener("click", () => {
    lb = i;
    show();
  });
});
//reset for mobile
images.forEach((img) => {
  img.addEventListener("click", () => {
    if (window.innerWidth > 768) {
      lb = zero;
      show();
      openLb();
    }
  });
});

lbClose.addEventListener("click", closeLb);
