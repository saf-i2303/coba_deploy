document.querySelector("form").addEventListener("submit", function(event) {
  event.preventDefault(); // Mencegah reload otomatis form (opsional jika reload manual ingin diatur)
  
  setTimeout(() => {
      alert("Pesan telah terkirim!"); // Alert muncul setelah submit
      location.reload(); // Reload halaman setelah alert
  }, 500); // Delay 500ms sebelum reload
});

  
