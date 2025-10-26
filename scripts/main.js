import { dataSeries } from './data.js';
var seriesTBody = document.getElementById("series");
var totalCreditsElement = document.getElementById("promedio-temporadas");
var mainRow = document.getElementById("main-row");
var listCol = document.getElementById("list-col");
renderSeriesInTable(dataSeries);
getAverageSeasons(dataSeries);
function renderSeriesInTable(series) {
    series.forEach(function (serie) {
        var trElement = document.createElement("tr");
        trElement.innerHTML = "<td>".concat(serie.id, "</td>\n                                <td><span class=\"serie-link\">").concat(serie.nombre, "</span></td>\n                                <td>").concat(serie.canal, "</td>\n                                <td>").concat(serie.temporadas, "</td>");
        var nombreSpan = trElement.querySelector(".serie-link");
        nombreSpan.addEventListener("click", function () { return mostrarSerieCard(serie); });
        seriesTBody.appendChild(trElement);
    });
}
function getAverageSeasons(series) {
    var temporadas = 0;
    series.forEach(function (serie) {
        temporadas = temporadas + serie.temporadas;
    });
    var promedio = temporadas / series.length;
    totalCreditsElement.innerHTML = "<strong>Seasons average:</strong> ".concat(promedio.toFixed(0));
}
function mostrarSerieCard(serie) {
    var cardCol = document.getElementById("card-col");
    if (!cardCol) {
        cardCol = document.createElement("div");
        cardCol.className = "col-md-6";
        cardCol.id = "card-col";
        listCol.className = "col-md-6";
        mainRow.appendChild(cardCol);
    }
    cardCol.innerHTML = "\n        <div class=\"card\">\n            <img class=\"card-img-top\" src=\"".concat(serie.imagen, "\" alt=\"").concat(serie.nombre, "\">\n            <div class=\"card-body\">\n                <h5 class=\"card-title\">").concat(serie.nombre, "</h5>\n                <p class=\"card-text\">").concat(serie.descripcion, "</p>\n                <a href=\"").concat(serie.url, "\" class=\"btn btn-primary\" target=\"_blank\">Ver m\u00E1s</a>\n            </div>\n        </div>\n    ");
}
