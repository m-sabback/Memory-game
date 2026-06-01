// const rootElem = document.getElementById("root");
// const imgs = document.createElement("div");
// imgs.className = `board`;
//
// function getImg(num) {
//   const listOfImg = [];
//   for (let i = 1; i <= num; i++) {
//     const img = document.createElement("img");
//     img.src = `./image/image${i}.png`;
//     img.style.height = "200px";
//     img.style.width = "200px";
//     img.dataset.id = i;
//     img.classList.add("memory-card");
//
//     listOfImg.push(img);
//   }
//   console.log(listOfImg);
//   shuffleImage(listOfImg);
// }
//
// function checkMatch() {
//   const flippedCards = document.querySelectorAll(".flipped");
//   if (flippedCards.length === 2) {
//     console.log(flippedCards);
//   }
//   console.log("checkMatch: ", flippedCards);
// }
//
// function shuffleImage(images) {
//   const newListOfImages = [
//     ...images.map((img) => img.cloneNode(true)),
//     ...images.map((img) => img.cloneNode(true)),
//   ];
//   for (let i = newListOfImages.length - 1; i > 0; i--) {
//     let randomNumber = Math.floor(Math.random() * (i + 1));
//     [newListOfImages[i], newListOfImages[randomNumber]] = [
//       newListOfImages[randomNumber],
//       newListOfImages[i],
//     ];
//   }
//   createBoard(newListOfImages);
// }
//
// function createBoard(list) {
//   imgs.textContent = "";
//   list.forEach((elem, i) => {
//     const box = document.createElement("div");
//     box.className = "box";
//     elem.className = "img";
//     elem.addEventListener("click", () => {
//       elem.classList.toggle(".flipped");
//       console.log("flip card fun");
//       checkMatch();
//     });
//
//     box.append(elem);
//     imgs.append(box);
//   });
//   rootElem.append(imgs);
// }
//
// getImg(6);
// let first, second;
// let index = 0;
//
// imgs.addEventListener("click", (e) => {
//   if (e.target.classList.contains("img")) {
//     if (first === undefined) {
//       first = e.target.dataset.id;
//       e.target.style.opacity = "1";
//       return;
//     } else {
//       e.target.style.opacity = "1";
//       second = e.target.dataset.id;
//       if (first === second) {
//         console.log("yse", first, second);
//         first = undefined;
//         second = undefined;
//       } else {
//         e.target.style.opacity = "1";
//         setTimeout(() => {
//           e.target.style.opacity = "0";
//         }, 3000);
//         first = undefined;
//         second = undefined;
//       }
//     }
//   } else {
//     console.log("outside");
//   }
// });
