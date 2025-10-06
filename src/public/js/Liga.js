// Clase Liga
export class Liga {
  constructor(name, country, emblem) {
    this.name = name;
    this.country = country;
    this.emblem = emblem;
  }

  // Método para renderizar la liga en HTML
  render() {
    const div = document.createElement('div');
    div.className = 'liga-card';
    div.innerHTML = `
      <img src="${this.emblem || 'https://via.placeholder.com/100'}" alt="${this.name}">
      <h3>${this.name}</h3>
      <p>${this.country}</p>
    `;
    return div;
  }
}