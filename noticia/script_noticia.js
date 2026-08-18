document.addEventListener("DOMContentLoaded", function() {
    
    const newsSection = document.createElement("section");
    newsSection.id = "news";

    // Titulo
    const newsHeader = document.createElement("h2");
    const headerText = document.createTextNode("Últimas Noticias,astronomos encuentran otro planeta en el cual sea posible vivir.");
    newsHeader.appendChild(headerText);

    // Noticia
    const newsParagraph = document.createElement("p");
    const paragraphText = document.createTextNode("Astrónomos han identificado un exoplaneta, Kepler-452c, que podría albergar vida. Se encuentra a 50 años luz y está en la zona habitable de su estrella. Los científicos continuarán investigando sus características para determinar su potencial habitabilidad.Los primeros análisis sugieren que el planeta tiene una atmósfera estable y temperaturas moderadas, condiciones que podrían favorecer la existencia de agua líquida y, posiblemente, formas de vida.");
    newsParagraph.appendChild(paragraphText);

    newsSection.appendChild(newsHeader);
    newsSection.appendChild(newsParagraph);

    document.body.appendChild(newsSection);
});
