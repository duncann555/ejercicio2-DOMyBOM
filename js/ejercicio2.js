class Persona {
  constructor(nombre, edad, dni, sexo, peso, altura, anioNacimiento) {
    this.nombre = nombre;
    this.edad = edad;
    this.dni = dni;
    this.sexo = sexo;
    this.peso = peso;
    this.altura = altura;
    this.anioNacimiento = anioNacimiento;
  }

  mostrarGeneracion() {
    let generacion = '';
    let rasgo = '';

    if (this.anioNacimiento >= 1994 && this.anioNacimiento <= 2010) {
      generacion = 'Generación Z';
      rasgo = 'Irreverencia';
    } else if (this.anioNacimiento >= 1981 && this.anioNacimiento <= 1993) {
      generacion = 'Generación Y (Millennials)';
      rasgo = 'Frustración';
    } else if (this.anioNacimiento >= 1969 && this.anioNacimiento <= 1980) {
      generacion = 'Generación X';
      rasgo = 'Obsesión por el éxito';
    } else if (this.anioNacimiento >= 1949 && this.anioNacimiento <= 1968) {
      generacion = 'Baby Boom';
      rasgo = 'Ambición';
    } else if (this.anioNacimiento >= 1930 && this.anioNacimiento <= 1948) {
      generacion = 'Silent Generation';
      rasgo = 'Austeridad';
    } else {
      generacion = 'Generación desconocida';
      rasgo = 'No definido';
    }

    alert(`📌 ${this.nombre} pertenece a la ${generacion}\n🔹 Rasgo característico: ${rasgo}`);
  }

  esMayorDeEdad() {
    if (this.edad >= 18) {
      alert(`✅ ${this.nombre} es mayor de edad.`);
    } else {
      alert(`❌ ${this.nombre} es menor de edad.`);
    }
  }

  mostrarDatos() {
    alert(
      `📄 Datos de la persona:\n` +
      `Nombre: ${this.nombre}\n` +
      `Edad: ${this.edad}\n` +
      `DNI: ${this.dni}\n` +
      `Sexo: ${this.sexo}\n` +
      `Peso: ${this.peso} kg\n` +
      `Altura: ${this.altura} cm\n` +
      `Año de nacimiento: ${this.anioNacimiento}`
    );
  }
}

const form = document.getElementById("personaForm");
const btnGeneracion = document.getElementById("btnGeneracion");
const btnMayor = document.getElementById("btnMayor");
const btnDatos = document.getElementById("btnDatos");
let persona = null;

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value;
  const edad = parseInt(document.getElementById("edad").value);
  const dni = document.getElementById("dni").value;
  const sexo = document.getElementById("sexo").value;
  const peso = parseFloat(document.getElementById("peso").value);
  const altura = parseFloat(document.getElementById("altura").value);
  const anioNacimiento = parseInt(document.getElementById("anioNacimiento").value);

  persona = new Persona(nombre, edad, dni, sexo, peso, altura, anioNacimiento);

  btnGeneracion.disabled = false;
  btnMayor.disabled = false;
  btnDatos.disabled = false;

  alert("✅ Persona creada con éxito");
});

btnGeneracion.addEventListener("click", () => persona?.mostrarGeneracion());
btnMayor.addEventListener("click", () => persona?.esMayorDeEdad());
btnDatos.addEventListener("click", () => persona?.mostrarDatos());
