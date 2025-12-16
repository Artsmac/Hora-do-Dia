function carregar() {
  var msg = window.document.getElementById('msg');
  var imagem = window.document.getElementById('img');
  var data = new Date();
  var hora = data.getHours();
  //var hora = 8;
  msg.innerHTML = `Agora são ${hora} horas.`;
  if (hora >= 0 && hora < 12) {
    //BOM DIA
    imagem.src = './media/manha.png';
    document.body.style.background = '#546a1e';
  } else if (hora >= 12 && hora < 18) {
    //BOA TARDE
    imagem.src = './media/tarde.png';
    document.body.style.background = '#956f41';
  } else {
    //BOA NOITE
    imagem.src = './media/noite.png';
    document.body.style.background = '#0050a8';
  }
}
