let nameInput = prompt("ingresa tu nombre completo:");
let emailInput = prompt("ingresa tu email:");
let passwordInput = prompt("ingresa una contraseña:");
let userName = nameInput ?? "";
let userEmail = emailInput ?? "";
let userPassword = passwordInput ?? "";

function validarFormulario(name, email, password) {
  let validarNombre = name.trim() !== "" && name.length >= 3;
  let validarEmail =
    email.trim() !== "" && email.includes("@") && email.includes(".");
  let validarPasword =
    password.trim() !== "" && !password.includes(" ") && password.length >= 8;

  if (validarNombre && validarEmail && validarPasword) {
    console.log(`✅ Registro exitoso. ¡Bienvenido, ${name}!`);
  } else if (!validarNombre && validarEmail && validarPasword) {
    console.log(`Error: debes ingresar un nombre con un minimo 3 caracteres`);
  } else if (validarNombre && !validarEmail && validarPasword) {
    console.log(`Error: debes ingresar un email valido [ejemplo@email.com]`);
  } else if (validarNombre && validarEmail && !validarPasword) {
    console.log(
      `Error: debes ingresar una password con un minimo 8 caracteres y sin espacios`
    );
  } else {
    console.log(
      `Error: debes ingresar todos los campos correctamente para continuar`
    );
  }
}

validarFormulario(userName, userEmail, userPassword);
