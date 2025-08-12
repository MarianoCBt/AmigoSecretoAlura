# AmigoSecretoAlura
Desafio del curso de Lógica de programación de Alura

Este proyecto es un ejercicio de lógica de programación que permite al usuario agregar nombres de amigos a una lista y posteriormente sortear uno de ellos de manera aleatoria. Está pensado para fortalecer habilidades en manipulación de arrays, manejo del DOM y generación de números aleatorios en JavaScript.

Funcionalidades principales

1. *agregarAmigo()*
Descripción:
Agrega el nombre ingresado en el campo de texto a la lista de amigos (listaAmigos).

Validaciones:

Si el campo de entrada está vacío, muestra una alerta solicitando que se ingrese un nombre.

Acciones:

Actualiza la lista visible de amigos llamando a listadoAmigos().

Limpia el campo de entrada llamando a limpiarCaja().

2. *sortearAmigo()*
Descripción:
Selecciona de forma aleatoria un amigo de la lista y lo muestra en el elemento con id resultado.

Lógica:

Utiliza Math.random() y Math.floor() para obtener un índice aleatorio.

Si la lista está vacía, no realiza ninguna acción.

3. *limpiarCaja()*
Descripción:
Vacía el campo de texto de entrada (input) para permitir ingresar un nuevo nombre sin borrar manualmente.

4. *listadoAmigos()*
Descripción:
Muestra en la interfaz la lista actualizada de amigos almacenados en el array listaAmigos.

Acciones:

Limpia el contenido actual del elemento con id listaAmigos.

Recorre el array con forEach() y agrega cada nombre como un elemento <li>.
