const browseBtn = document.querySelector('.file-selector');
const fileInput = document.querySelector('.file-selector-input');
const dropArea = document.querySelector('.drop-section');

const listSection = document.querySelector('.list-section');
const list = document.querySelector('.list');

// Browse Button file input
browseBtn.addEventListener('click', () => {
  fileInput.click();
});

// For File Selection
fileInput.addEventListener('change', (e) => {
  handleFile(e.target.files);
});

// When Drag Over
dropArea.addEventListener('dragover', (e) => {
  e.preventDefault();
  dropArea.classList.add('drag-over-effect');
});

// When Drag Leaves
dropArea.addEventListener('dragleave', (e) => {
  e.preventDefault();
  dropArea.classList.remove('drag-over-effect');
});

// When Drop
dropArea.addEventListener('drop', (e) => {
  e.preventDefault();
  handleFile(e.dataTransfer.files);
  dropArea.classList.remove('drag-over-effect');
});

// File Size Conversion
function fileSize(size) {
  let sizeMB = (size / 1000000).toFixed(2)
  if (sizeMB >= 1) {
    return sizeMB + " MB";
  } else {
    return sizeMB*100 + " KB"
  }
};

// File Handling
function handleFile(files) {
  if (files.length > 0) {
    listSection.style.display = "block";

    [...files].forEach((file) => {
      if (validateFile(file)) {
        console.log(file);
        uploadFile(file);
      } else {
        alert("Only JPG, PNG & GIF types are allowed");
      }
    });
  }
}

// Validating File Type
function validateFile (file) {
  const allowedTypes = ["image/jpeg", "image/png", "image/gif"];
  return allowedTypes.includes(file.type);
}

// Uploading File
let listHTML = "";

function uploadFile (file) {
  const imgURL = URL.createObjectURL(file);
  let fileHTML = `
    <li class="in-prog">
      <div class="col main-img">
        <img src="images/image.png" alt="">
      </div>
      <div class="col">
        <div class="file-name">
          <div class="name">${file.name}</div>
          <span>0%</span>
        </div>
        <div class="file-progress">
          <span></span>
        </div>
        <div class="file-size">${fileSize(file.size)}</div>
      </div>
      <div class="col">
        <div class="cross-wrapper">
          <i class="fa-solid fa-xmark cross"></i>
        </div>
        <div class="tick-wrapper">
          <i class="fa-solid fa-check tick"></i>
        </div>
      </div>
    </li>
  `;

  list.insertAdjacentHTML("beforeend", fileHTML);
  const listItem = list.lastElementChild;

  listItem.querySelector('.cross').addEventListener('click', () => {
    listItem.remove();  
  });

  const progressText = list.lastElementChild.querySelector('.file-name span');
  const progressBar = list.lastElementChild.querySelector('.file-progress span');
  let progress = 0;
  let fileSizeMB = file.size / (1024 * 1024);
  let progressPer = (100/(Math.ceil(fileSizeMB)));

  const interval = setInterval(() => {
    progress+= progressPer;
    progressText.innerHTML = Math.round(progress) + "%";
    progressBar.style.width = progress + "%";

    if (progress>= 100) {
      clearInterval(interval);
      listItem.classList.add('complete');
      listItem.classList.remove('in-prog');
      listItem.querySelector('.col img').src = imgURL;
    }
  }, 1000);
}

