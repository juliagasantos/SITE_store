$(document).ready(function () {

  //carregar os produtos da categoria
  $.ajax({
    url: urlBase + "/Produto",
    type: "GET",
    contentType: "application/json",

    success: function (dados) {
      const divProdutos = $('#products');
      divProdutos.empty();

      const divLancamento = `<!-- Sale badge-->
                  <div class="badge bg-dark text-white position-absolute" style="top: 0.5rem; right: 0.5rem">Lançamento</div>`



      dados.filter(x => x.ehLancamento == true).forEach(produto => {
        const card = `<div class="col mb-5">
                    <div class="card h-100">
                    ${produto.ehLancamento == true ? divLancamento : ''}
                        <!-- Product image-->
                        <img class="card-img-top" src="${produto.imagem}" width="450" alt="..." />
                        <!-- Product details-->
                        <div class="card-body p-4">
                            <div class="text-center">
                                <!-- Product name-->
                                <h5 class="fw-bolder">${produto.nome}</h5>
                                <!-- Product reviews-->
                                <div class="d-flex justify-content-center small text-warning mb-2">
                                    ${'<div class="bi-star-fill"></div>'.repeat(produto.nota)}
                                </div>
                                <!-- Product price-->
                                R$ ${produto.preco}
                            </div>
                        </div>
                        <!-- Product actions-->
                        <div class="card-footer p-4 pt-0 border-top-0 bg-transparent">
                            <div class="text-center"><a class="btn btn-outline-dark mt-auto"
                                    href="produto_detalhes.html?idProduto=${produto.id}">Ver Produto</a></div>
                        </div>
                    </div>
                </div>`;
        divProdutos.append(card);
      });
    },
    error: function (erro) {
      console.log('Erro ao carregar produtos');
    }
  });
});



