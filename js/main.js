let btn = document.querySelector("#openFormBtn");
let root = document.querySelector("#root");

btn.addEventListener("click", function () {
  btn.style.display = "none"; 

  let formContainer = document.createElement("div");
  formContainer.classList.add("form-container");

  let form = document.createElement("form");

  let closeBtn = document.createElement("button");
  closeBtn.innerHTML = "&times";
  closeBtn.classList.add("close");
  form.insertAdjacentElement("beforeend", closeBtn);

 
  let nameLabel = document.createElement("label");
  nameLabel.innerText = "نام و نام خانوادگی:";
  form.insertAdjacentElement("beforeend", nameLabel);

  let nameInput = document.createElement("input");
  form.insertAdjacentElement("beforeend", nameInput);

 
  let degreeLabel = document.createElement("label");
  degreeLabel.innerText = "مدرک تحصیلی:";
  form.insertAdjacentElement("beforeend", degreeLabel);

  let degreeSelect = document.createElement("select");
  ["دیپلم", "لیسانس", "فوق لیسانس", "دکترا"].forEach(function(optValue){
    let opt = document.createElement("option");
    opt.value = optValue;
    opt.innerText = optValue;
    degreeSelect.insertAdjacentElement("beforeend", opt);
  });
  form.insertAdjacentElement("beforeend", degreeSelect);

  
  let hoursLabel = document.createElement("label");
  hoursLabel.innerText = "ساعت کاری:";
  form.insertAdjacentElement("beforeend", hoursLabel);

  let hoursInput = document.createElement("input");
  form.insertAdjacentElement("beforeend", hoursInput);

  
  let taxLabel = document.createElement("label");
  taxLabel.innerText = "درصد مالیات:";
  form.insertAdjacentElement("beforeend", taxLabel);

  let taxInput = document.createElement("input");
  form.insertAdjacentElement("beforeend", taxInput);

 
  let calcBtn = document.createElement("button");
  calcBtn.innerText = "محاسبه";
  calcBtn.classList.add("calculate");
  form.insertAdjacentElement("beforeend", calcBtn);

  
  formContainer.insertAdjacentElement("beforeend", form);
  
  root.insertAdjacentElement("beforeend", formContainer);

 
  let result = null;

 
  calcBtn.addEventListener("click", function (e) {
    e.preventDefault(); 

    if(result) return; 

    let name = nameInput.value;
    let hours = Number(hoursInput.value);
    let tax = Number(taxInput.value);
    let degree = degreeSelect.value;

    if(!name || isNaN(hours) || isNaN(tax)) {
      alert("لطفا تمام فیلدها را صحیح پر کنید.");
      return;
    }

    switch (degree) {
      case "دیپلم": {
        let salary = hours * 80000;
        let salaryCorrect = salary - (salary * tax / 100);
        result = document.createElement("h1");
        result.classList.add("result"); 
        result.innerText = `${name} عزیز، حقوق شما ${salaryCorrect} تومان است`;
        root.insertAdjacentElement("beforeend", result);
      }
      break;

      case "لیسانس": {
        let salary = hours * 100000;
        let salaryCorrect = salary - (salary * tax / 100);
        result = document.createElement("h1");
        result.classList.add("result"); 
        result.innerText = `${name} عزیز، حقوق شما ${salaryCorrect} تومان است`;
        root.insertAdjacentElement("beforeend", result);
      }
      break;

      case "فوق لیسانس": {
        let salary = hours * 120000;
        let salaryCorrect = salary - (salary * tax / 100);
        result = document.createElement("h1");
        result.classList.add("result"); 
        result.innerText = `${name} عزیز، حقوق شما ${salaryCorrect} تومان است`;
        root.insertAdjacentElement("beforeend", result);
      }
      break;

      case "دکترا": {
        let salary = hours * 150000;
        let salaryCorrect = salary - (salary * tax / 100);
        result = document.createElement("h1");
        result.classList.add("result"); 
        result.innerText = `${name} عزیز، حقوق شما ${salaryCorrect} تومان است`;
        root.insertAdjacentElement("beforeend", result);
      }
      break;

      default: {
        result = document.createElement("h1");
        result.classList.add("result"); 
        result.innerText = `${name} عزیز، مدرک تحصیلی شما شناسایی نشد`;
        root.insertAdjacentElement("beforeend", result);
      }
    }
  });

  closeBtn.addEventListener("click", function (e) {
    e.preventDefault();
    formContainer.remove();
    if (result) {
      result.remove();
      result = null;
    }
    btn.style.display = "inline-block";
  });
});