function home(){
    document.getElementById('selamat').innerHTML="Selamat Datang, Nama Mahasiswa<br>Kelas SI-3X";
}

function mahasiswa () {
    document.getElementById('selamat').innerHTML="Selamat Datang, Widi Nazraini";
}

function kelas() {
    document.getElementById('selamat').innerHTML="Selamat Datang, Widi Nazraini <br>Kelas SI-3D";
}

function signout(){
    document.getElementById('selamat').innerHTML="Selamat Datang, Nama Mahasiswa<br>Kelas SI-3X";
}

document.getElementById("home-reload").addEventListener("click", function () {
  location.reload();
});

document.getElementById("exit-reload").addEventListener("click", function () {
  location.reload();
});