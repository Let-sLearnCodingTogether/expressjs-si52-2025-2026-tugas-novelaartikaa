# Pelacak Kebiasaan (Habit Tracker)
Proyek ini adalah aplikasi berbasis **Node.js + Express + MongoDB** untuk membantu pengguna melacak kebiasaan harian.  
Dibuat sebagai tugas proyek mata kuliah pengembangan aplikasi web 2 oleh **Novela Artika Sari Devi/2327240110**.

## Fitur Utama
- Registrasi & login pengguna (**JWT Authentication**)
- Tambah, ubah, hapus kebiasaan (habit)
- Simpan data ke database **MongoDB**
- Struktur proyek modular (**MVC pattern**)
- Menggunakan **dotenv** untuk konfigurasi environment

### Uji API di Postman
**AUTENTIKASI (Login / Register / Profile)**
1. Register User
   POST http://localhost:3000/api/auth/register
  -> Header: Content-Type: application/json
  -> Body (raw):
  {
  "name": "user",
  "email": "user@example.com",
  "password": "123456"
}

2. Login User
   POST http://localhost:3000/api/auth/login
  -> Header: Content-Type: application/json
  -> Body (raw):
   {
  "email": "user@example.com",
  "password": "123456"
}
**📌respon nya akan mengeluarkan token dan harap catat token ini, karena nanti akan dipakai untuk semua CRUD Habit.**
  
3. Get Profile (User yang sedang login)
   GET http://localhost:3000/api/auth/profile
  -> Header: Authorization: Bearer <token_dari_login>

  
**CRUD HABIT (Pelacak Kebiasaan)**
*Semua endpoint CRUD ini WAJIB pakai token (login dulu dan salin token dari hasil login).*
1. Tambah Habit
   POST http://localhost:3000/api/habits
  -> Header: Content-Type: application/json
    -> Authorization: Bearer <token_dari_login>
  -> Body (raw):
   {
  "habitName": "Olahraga Pagi",
  "description": "Jogging selama 30 menit",
  "streak": 2
}

 2. Lihat Semua Habit
    GET http://localhost:3000/api/habits
    -> Header: Authorization: Bearer <token_dari_login>
    
3. Lihat 1 Habit (berdasarkan ID)
   GET http://localhost:3000/api/habits/<id_habit>
   -> Header: Authorization: Bearer <token_dari_login>

4. Update Habit
   PUT http://localhost:3000/api/habits/<id_habit>
   -> Header: Content-Type: application/json
     -> Authorization: Bearer <token_dari_login>
   -> Body (raw):
   {
  "habitName": "Olahraga Sore",
  "description": "Jogging sore 20 menit",
  "streak": 3
}

5. Hapus Habit
DELETE http://localhost:3000/api/habits/<id_habit>
-> Header: Authorization: Bearer <token_dari_login>


