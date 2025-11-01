/* config.js - cấu hình dễ chỉnh
   Nếu anh có iframe embed chính xác từ Google Maps (Share > Embed a map),
   paste src vào mapEmbed. Nếu không, mapEmbed để trống và script sẽ
   hiển thị một bản đồ tìm kiếm bằng mapUrl.
*/
const WEDDING_CONFIG = {
  groomName: "Việt Anh",
  brideName: " Ngọc Vân",

  weddingDate: "11/09/2025  15:30:00",
  location: " Thôn cầu bến xã đức giang huyện yên dũng tỉnh bắc giang (cũ)",

  // link mở ngoài (mở app Google Maps trên điện thoại)
  mapUrl: "https://www.google.com/maps/place/Nh%C3%A0+h%C3%A0ng+Chen+02/@20.4402043,106.1828078,386m/data=!3m1!1e3!4m6!3m5!1s0x3135e73f0ef65849:0x280daf29afa44b4f!8m2!3d20.4401921!4d106.1834602!16s%2Fg%2F11fz_6pwtf!5m1!1e1?hl=vi&entry=ttu&g_ep=EgoyMDI1MTAyOC4wIKXMDSoASAFQAw%3D%3D",

  // link embed hiển thị trực tiếp trong trang
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1679.6164611888655!2d106.1828078239748!3d20.440204343031667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135e73f0ef65849%3A0x280daf29afa44b4f!2zTmjDoCBow6BuZyBDaGVuIDAy!5e1!3m2!1svi!2s!4v1761893851337!5m2!1svi!2s",

  heroImage: "assets/hero-cover.jpg",
  doorLeft: "assets/A.png",
  doorRight: "assets/B.png",

  music: "assets/Music.mp3",

  effectImage: "assets/effect.png",
  effectEnabled: true,

  videoUrl: "https://www.youtube.com/embed/EABl-9kYUtA",

  gallery: [
    {src:"assets/g1.jpg"},
    {src:"assets/g2.jpg"},
    {src:"assets/g3.jpg"},
    {src:"assets/g4.jpg"},
    {src:"assets/g5.jpg"},
    {src:"assets/g6.jpg"},
    {src:"assets/g7.jpg"},
    {src:"assets/g8.jpg"},
    {src:"assets/g9.jpg"},
    {src:"assets/g10.jpg"},
	{src:"assets/g11.jpg"},
    {src:"assets/g12.jpg"},
    {src:"assets/g13.jpg"},
    {src:"assets/g14.jpg"},
	{src:"assets/g15.jpg"},
    {src:"assets/g16.jpg"}
  ],

  invitation: {
    groomSide: {
      avatar: "assets/g1.jpg",
      name: "Việt Anh",
      parents: "Bố: Nguyễn Văn Duy <br>Mẹ: Hà Uyên Huế",
      address: "Thôn Cầu Bến - Xã Đức Giang - huyện Yên Dũng  - tỉnh Bắc Giang (cũ)"
    },
    brideSide: {
      avatar: "assets/g2.jpg",
      name: "Ngọc Vân ",
      parents: "Bố: Bùi Thanh Hải<br>Mẹ: Trương Thị Hồng Thúy ",
      address: "3/64 Trần Nhật Duật - Phường Nam Định"
    }
  },

  qr: [
    {src: "assets/QR01.jpg", title: "Bùi Bích Ngọc Vân ", info: "Chân thành cảm ơn !"}
  ],
};
