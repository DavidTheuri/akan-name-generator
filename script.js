function generateName() {
   
    const day = parseInt(document.getElementById("day").value);
    const month = parseInt(document.getElementById("month").value);
    const year = parseInt(document.getElementById("year").value);
    const genderElement = document.querySelector('input[name="gender"]:checked');

   
    if (!day || !month || !year || !genderElement) {
        alert("Please fill in all the boxes and choose a gender!");
        return;
    }

  if (day < 1 || day > 31 || month < 1 || month > 12) {
        alert("Please enter a valid Day and Month!");
        return;
    }
    const birthday = new Date(year, month - 1, day);

   
    if (birthday.getDate() !== day) {
        alert("That date doesn't exist in that month! Please check again.");
        return;
    }


    const dayOfWeek = birthday.getDay();


    const maleNames = ["Kwasi", "Kwadwo", "Kwabena", "Kwaku", "Yaw", "Kofi", "Kwame"];
    const femaleNames = ["Akosua", "Adwoa", "Abenaa", "Akua", "Yaa", "Afua", "Ama"];
    const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];


    let akanName = "";
    if (genderElement.value === "male") {
        akanName = maleNames[dayOfWeek];
    } else {
        akanName = femaleNames[dayOfWeek];
    }

  
    const resultBox = document.getElementById("result");
    resultBox.style.display = "block"; 
    resultBox.innerHTML = "You were born on a <b>" + dayNames[dayOfWeek] + "</b>. <br>" +
                         "Your Akan name is <b>" + akanName + "</b>!";
}