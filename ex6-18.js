function gazouChange() {

  // 画像を変更する
  document.getElementById("gazou").src = "./image/JOSAI1.JPG";

  // 3秒後に元に戻す
  setTimeout("mes()", 3000);

}

function mes() {

  // 元の画像に戻す
  document.getElementById("gazou").src = "./image/JOSAI4.jpg";
}
