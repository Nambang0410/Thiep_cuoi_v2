window.WEDDING_CONFIG = Object.freeze({
  coupleDisplayName: "Phương Nam & Hà Thu",
  bride: {
    fullName: "Nguyễn Thị Hà Thu",
    father: "Nguyễn Văn Thưởng",
    mother: "Lê Thị Vỵ",
    address: "Thôn Yêu Quý - Xã Yên Hòa - Tỉnh Hà Tĩnh"
  },
  groom: {
    fullName: "Nguyễn Phương Nam",
    father: "", // Chưa cung cấp — không tự ý sáng tạo tên
    mother: "Trần Thị Hồng",
    address: "Thôn Sơn Phú - Xã Thạch Lạc - Tỉnh Hà Tĩnh"
  },
  event: {
    dateDisplay: "11/01/2027",
    timeDisplay: "11:00",
    timezone: "Asia/Ho_Chi_Minh",
    isoStart: "2027-01-11T11:00:00+07:00",
    durationMinutes: 120,
    venueName: "Nhà Trai",
    venueAddress: "Thôn Sơn Phú - Xã Thạch Lạc - Tỉnh Hà Tĩnh",
    googleMapsUrl: "https://maps.app.goo.gl/iW42rLHanknTCxzg7"
  },
  rsvp: {
    webAppUrl: "https://script.google.com/macros/s/AKfycbzHkgc4E33cBVCYM4Xicf8gz8cS1KpPhSEakZ3p_tdH6BOYIYSg3mxPotjwApmNo6Wz/exec",
    requestTimeoutMs: 15000
  },
  gallery: [
    {
      src: "assets/images/hero.jpg",
      alt: "Ảnh cưới studio trắng của Hà Thu và Phương Nam",
      caption: ""
    },
    {
      src: "assets/images/gallery/1.jpg",
      alt: "Khoảnh khắc cưới 01 của Hà Thu và Phương Nam",
      caption: ""
    },
    {
      src: "assets/images/gallery/2.jpg",
      alt: "Khoảnh khắc cưới 02 của Hà Thu và Phương Nam",
      caption: ""
    },
    {
      src: "assets/images/gallery/3.jpg",
      alt: "Khoảnh khắc cưới 03 của Hà Thu và Phương Nam",
      caption: ""
    },
    {
      src: "assets/images/gallery/4.jpg",
      alt: "Khoảnh khắc cưới 04 của Hà Thu và Phương Nam",
      caption: ""
    },
    {
      src: "assets/images/gallery/5.jpg",
      alt: "Khoảnh khắc cưới 05 của Hà Thu và Phương Nam",
      caption: ""
    }
  ],
  // gift: {
  //   enabled: true,
  //   buttonLabel: "Mừng cưới",
  //   modalTitle: "Mừng cưới cô dâu",
  //   recipientName: "Nguyễn Thị Hà Thu",
  //   bankName: "Vietinbank",
  //   accountNumber: "1013512434",
  //   branch: "",
  //   note: "Hà Thu & Phương Nam mừng cưới",
  //   qrImageSrc: "assets/images/bride-qr.jpg"
  // },
  gifts: {
    enabled: true,
    sectionButtonLabel: "Gửi hộp quà mừng cưới",
    modalTitle: "Mừng cưới Phương Nam & Hà Thu",
    groom: {
      label: "QR Chú rể",
      recipientName: "Nguyễn Phương Nam",
      bankName: "BIDV",
      accountNumber: "5200430281",
      branch: "",
      note: "Phương Nam & Hà Thu mừng cưới",
      qrImageSrc: "assets/images/groom-qr.jpg"
    },
    bride: {
      label: "QR Cô dâu",
      recipientName: "Nguyễn Thị Hà Thu",
      bankName: "Vietcombank",
      accountNumber: "1013512434",
      branch: "",
      note: "Phương Nam & Hà Thu mừng cưới",
      qrImageSrc: "assets/images/bride-qr.jpg"
    }
  },

  audio: {
    enabled: true,
    src: "assets/audio/wedding-bgm.mp3",
    title: "Nhạc nền đám cưới",
    defaultOn: true,
    autoplayOnFirstInteraction: true
  },


  
});