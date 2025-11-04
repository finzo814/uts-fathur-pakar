function prosesDiagnosa() {
  const selected = Array.from(document.querySelectorAll('input[type=checkbox]:checked'))
    .map(cb => cb.value);

  if (selected.length === 0) {
    alert('Pilih minimal satu gejala.');
    return;
  }

  // Aturan backward chaining sederhana
  let hasil = '';
  if (selected.includes('tidak dingin') && selected.includes('bocor')) {
    hasil = 'Kemungkinan: Freon habis atau bocor.\nSolusi: Periksa kebocoran pipa dan isi ulang freon.';
  } else if (selected.includes('tidak nyala')) {
    hasil = 'Kemungkinan: Kapasitor atau modul listrik rusak.\nSolusi: Ganti kapasitor atau periksa kelistrikan.';
  } else if (selected.includes('berisik') && selected.includes('tidak dingin')) {
    hasil = 'Kemungkinan: Kompresor rusak atau motor fan macet.\nSolusi: Cek motor fan dan kondisi kompresor.';
  } else if (selected.includes('bau') && selected.includes('tidak dingin')) {
    hasil = 'Kemungkinan: Filter kotor.\nSolusi: Bersihkan atau ganti filter udara AC.';
  } else if (selected.includes('indikator')) {
    hasil = 'Kemungkinan: Error sensor atau sistem.\nSolusi: Reset AC atau panggil teknisi.';
  } else {
    hasil = 'Tidak dapat menentukan kerusakan pasti. Disarankan memanggil teknisi.';
  }

  // Simpan hasil di localStorage agar bisa dibaca di hasil.html
  localStorage.setItem('hasilDiagnosa', hasil);
  localStorage.setItem('gejalaTerpilih', selected.join(', '));

  window.location.href = 'hasil.html';
}
