let editRow = null;

document.querySelector("form").addEventListener("submit", function (e) {
    e.preventDefault();

    const nama = document.querySelector('input[type="text"]').value.trim();
    const tgl = document.querySelector('input[type="date"]').value;
    const posisi = document.querySelector("select").value;
    const umur = document.querySelector('input[type="number"]').value;
    const hp = document.querySelectorAll('input[type="text"]')[1].value.trim();
    const foto = document.querySelector('input[type="file"]').files[0];
    const jkInput = document.querySelector('input[name="jk"]:checked');

    // VALIDASI KOSONG
    if (!nama || !tgl || !posisi || !umur || !hp || !jkInput) {
        alert("⚠️ Semua data wajib diisi!");
        return;
    }

    // VALIDASI NAMA (TANPA SIMBOL)
    if (!/^[a-zA-Z\s]+$/.test(nama)) {
        alert("⚠️ Nama tidak boleh mengandung angka atau simbol!");
        return;
    }

    // VALIDASI NO HP
    if (!/^[0-9]+$/.test(hp)) {
        alert("⚠️ No HP hanya boleh angka!");
        return;
    }

    const jenisKelamin = jkInput.value;

    const tabel = document.querySelector("table");

    // FOTO
    let fotoHTML = "-";
    if (foto) {
        fotoHTML = `<img src="${URL.createObjectURL(foto)}" width="40">`;
    }

    if (editRow === null) {
        const row = tabel.insertRow();
        row.insertCell(0).innerHTML = nama;
        row.insertCell(1).innerHTML = tgl;
        row.insertCell(2).innerHTML = posisi;
        row.insertCell(3).innerHTML = umur;
        row.insertCell(4).innerHTML = hp;
        row.insertCell(5).innerHTML = fotoHTML;
        row.insertCell(6).innerHTML = jenisKelamin;
        row.insertCell(7).innerHTML = `
            <button onclick="editData(this)">Edit</button>
            <button onclick="hapusData(this)">Hapus</button>
        `;
    } else {
        editRow.cells[0].innerHTML = nama;
        editRow.cells[1].innerHTML = tgl;
        editRow.cells[2].innerHTML = posisi;
        editRow.cells[3].innerHTML = umur;
        editRow.cells[4].innerHTML = hp;
        editRow.cells[5].innerHTML = fotoHTML;
        editRow.cells[6].innerHTML = jenisKelamin;
        editRow = null;
    }

    document.querySelector("form").reset();
});

function hapusData(btn) {
    if (confirm("Yakin hapus data?")) {
        btn.parentElement.parentElement.remove();
    }
}

function editData(btn) {
    const row = btn.parentElement.parentElement;

    document.querySelector('input[type="text"]').value = row.cells[0].innerHTML;
    document.querySelector('input[type="date"]').value = row.cells[1].innerHTML;
    document.querySelector("select").value = row.cells[2].innerHTML;
    document.querySelector('input[type="number"]').value = row.cells[3].innerHTML;
    document.querySelectorAll('input[type="text"]')[1].value = row.cells[4].innerHTML;

    const jk = row.cells[6].innerHTML;
    document.querySelector(`input[name="jk"][value="${jk}"]`).checked = true;

    editRow = row;
}