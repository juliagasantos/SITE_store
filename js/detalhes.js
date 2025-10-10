$(document).ready(function () {


  let params = new URLSearchParams(document.location.search);
  let idProduto = params.get("idProduto");

  //carregar o produto selecionada
  $.ajax({
    url: urlBase + "/Produto/" + idProduto,
    type: "GET",
    contentType: "application/json",
    //se der sucesso (200) cai aqui nesse bloco
    success: function (dados) {
      const produto = dados;
      console.log(produto)

      const imgProduct = $("#productImage");
      imgProduct.attr("src", produto.imagem);

      const nameProduct = $("#productName");
      nameProduct.html(produto.nome);

      const descriptionProduct = $("#productDescription");
      descriptionProduct.html(produto.descricao);

      const priceProduct = $("#productPrice");
      priceProduct.html("R$ " + produto.preco);

      const btnComprar = $("#btnComprar");
      btnComprar.attr("href", `http://wa.me/55966082407?text=Quero saber mais sobre o produto ${produto.nome}`);
    },
    error: function (erro) {
      console.log('Erro ao carregar produto');
    }
  });
});