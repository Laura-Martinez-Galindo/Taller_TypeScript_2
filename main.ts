import {Serie} from './serie.js';
import {dataSeries} from './data.js';

const seriesTBody: HTMLElement = document.getElementById("series")!;
const totalCreditsElement: HTMLElement = document.getElementById("promedio-temporadas")!;
const mainRow: HTMLElement = document.getElementById("main-row")!;
const listCol: HTMLElement = document.getElementById("list-col")!;

renderSeriesInTable(dataSeries);
getAverageSeasons(dataSeries);

function renderSeriesInTable(series: Serie[]):void{
    series.forEach(serie =>{
        let trElement = document.createElement("tr");
        trElement.innerHTML = `<td>${serie.id}</td>
                                <td><span class="serie-link">${serie.nombre}</span></td>
                                <td>${serie.canal}</td>
                                <td>${serie.temporadas}</td>`;
        const nombreSpan = trElement.querySelector(".serie-link") as HTMLElement;
        nombreSpan.addEventListener("click", () => mostrarSerieCard(serie));
        seriesTBody.appendChild(trElement);
    });

}

function getAverageSeasons(series: Serie[]):void{
    let temporadas: number = 0;
    series.forEach(serie =>{
        temporadas = temporadas + serie.temporadas;
    })
    const promedio = temporadas/ series.length
    totalCreditsElement.innerHTML = `<strong>Seasons average:</strong> ${promedio.toFixed(0)}`;
}

function mostrarSerieCard(serie: Serie): void {
    let cardCol = document.getElementById("card-col") as HTMLElement;
    if (!cardCol) {
        cardCol = document.createElement("div");
        cardCol.className = "col-md-6";
        cardCol.id = "card-col";
        listCol.className = "col-md-6";
        mainRow.appendChild(cardCol);
    }
    cardCol.innerHTML = `
        <div class="card">
            <img class="card-img-top" src="${serie.imagen}" alt="${serie.nombre}">
            <div class="card-body">
                <h5 class="card-title">${serie.nombre}</h5>
                <p class="card-text">${serie.descripcion}</p>
                <a href="${serie.url}" class="btn btn-primary" target="_blank">Ver más</a>
            </div>
        </div>
    `;
}