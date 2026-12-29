let nama, nim, nilaiUTS, nilaiUAS, rataRata, grade, dataMhs;

document.getElementById("submit").addEventListener("click", function () {
    nama = document.getElementById("nama").value;
    nim = document.getElementById("nim").value;
    nilaiUTS = parseFloat(document.getElementById("nilaiUTS").value);
    nilaiUAS = parseFloat(document.getElementById("nilaiUAS").value);

    rataRata = (nilaiUTS + nilaiUAS) / 2;

    if (rataRata >= 80) {
        grade = "A";
    } else if (rataRata >= 70) {
        grade = "B";
    } else if (rataRata >= 60) {
        grade = "C";
    } else if (rataRata >= 50) {
        grade = "D";
    } else {
        grade = "E";
    }

    dataMhs = nama + " - " + nim + " | UTS: " + nilaiUTS + ", UAS: " + nilaiUAS +
              " | Rata-rata: " + rataRata + " | Grade: " + grade;
    console.log(dataMhs);
    document.getElementById("dataMhs").textContent = dataMhs;
});