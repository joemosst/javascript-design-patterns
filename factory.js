class Car {
  constructor(model) { this.model = model; }
}

function carFactory(model) {
  return new Car(model);
}
module.exports = { carFactory };
