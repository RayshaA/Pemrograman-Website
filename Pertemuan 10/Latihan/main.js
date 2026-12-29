// Array untuk menyimpan seluruh data
let dataList = [];

// Ambil elemen dari DOM
const inputData = document.getElementById("inputData");
const btnTambah = document.getElementById("btnTambah");
const daftar = document.getElementById("daftar");
const pesan = document.getElementById("pesan");

console.log("main.js berhasil dimuat");
console.log("Elemen DOM:", { inputData, btnTambah, daftar, pesan });

// Menampilkan seluruh isi array ke halaman
function tampilkanData() {
  daftar.innerHTML = "";

  if (dataList.length === 0) {
    const kosong = document.createElement("li");
    kosong.textContent = "Belum ada data.";
    kosong.className = "kosong";
    daftar.appendChild(kosong);
    console.log("Isi array dataList: [] (kosong)");
    return;
  }

  dataList.forEach(function (item, index) {
    const li = document.createElement("li");

    const teks = document.createElement("span");
    teks.textContent = item;

    const btnHapus = document.createElement("button");
    btnHapus.textContent = "Hapus";
    btnHapus.addEventListener("click", function () {
      hapusData(index);
    });

    li.appendChild(teks);
    li.appendChild(btnHapus);
    daftar.appendChild(li);
  });

  console.log("Isi array dataList:", dataList);
  console.table(dataList);
}

// Menambah data baru ke array
function tambahData() {
  const nilai = inputData.value.trim();

  if (nilai === "") {
    pesan.textContent = "Data tidak boleh kosong!";
    console.warn("Gagal menambah: input kosong");
    return;
  }

  pesan.textContent = "";
  dataList.push(nilai);
  console.log('Data ditambahkan: "' + nilai + '"');
  inputData.value = "";
  inputData.focus();
  tampilkanData();
}

// Menghapus data berdasarkan index
function hapusData(index) {
  const dihapus = dataList.splice(index, 1);
  console.log('Data dihapus: "' + dihapus[0] + '" (index ' + index + ")");
  tampilkanData();
}

// Event listener
btnTambah.addEventListener("click", tambahData);
inputData.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    tambahData();
  }
});

// Tampilan awal
tampilkanData();
