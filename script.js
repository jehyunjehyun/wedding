const images = [
  "images/gallery1.jpg",
  "images/gallery2.jpg",
  "images/gallery3.jpg",
  "images/gallery4.jpg"
];

let currentIndex = 0;

function showImage() {
  const galleryImage = document.getElementById("galleryImage");
  galleryImage.src = images[currentIndex];
}

function prevImage() {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  showImage();
}

function nextImage() {
  currentIndex = (currentIndex + 1) % images.length;
  showImage();
}

function copyAccount(elementId) {
  const text = document.getElementById(elementId).innerText;
  navigator.clipboard.writeText(text)
    .then(() => {
      alert("계좌번호가 복사되었습니다.");
    })
    .catch(() => {
      alert("복사에 실패했습니다.");
    });
}
