 Per què ocorre l’error?
Porque estamos usando JSX y el navegador no lo entiende sin compilar.



 A quines línies del codi en vanilla JS substitueix el JSX <h1>Develop. Preview. Ship.</h1>?
Sustituye todo el código de createElement, createTextNode y appendChild.



 Donat el que hem vist fins ara, pensa per què es diu que (vanilla) JS és un llenguatge imperatiu mentre que JSX és un llenguatge declaratiu.
JS es imperativo porque dices paso a paso qué hacer. JSX es declarativo porque dices directamente qué quieres que aparezca.



 Posa altres exemples de llenguatge imperatiu i declaratiu, respectivament.
Imperativo: JS, Java.
Declarativo: HTML, SQL, JSX.



 Observa que un component de React és: una funció… que retorna un fragment… escrit en quin llenguatge?
Devuelve JSX.



 Per tant, quants components pot carregar el root.render?
Solo uno.



 De quina paraula és abreviatura prop?
De properties.



 Pot un component fill canviar el valor de les propietats que li passa el pare? (es diu que les props són immutables).
No, no se pueden modificar.



 L’anterior no impedeix que es puguin definir (en el fill) valors per defecte de les props. Investiga quina és la sintaxi per fer-ho.
Se hace con valores por defecto en los parámetros:
function Header({title = "Default"})



 Quina és la notació per incloure JS a dins de fragments JSX?
Se usan llaves {}.



 Què retorna el mètode map?
Devuelve un array nuevo.



 Quina diferència observes entre l’atribut que fem servir per passar el handler de l’event a JSX i el que fem servir en HTML?
En HTML se usa onclick y en JSX se usa onClick.



 Quin avantatge pot tenir declarar el handler a dins del propi component (en aquest cas, del component LikeButton).
Puede usar el estado y la lógica interna del componente.



 Com faries per passar-li al component LikeButton un handler que hem declarat fora del component?
Pasándolo como prop: <LikeButton onClick={funcion} />



 Si afegim a l’aplicació una altre instància del component LikeButton, el seu estat serà independent del del primer botó?
Sí, cada uno tiene su propio estado.



 Ara que el component LikeButton té estat, es veu més clarament per què el handler del clic s’ha declarat a dins del component?
Sí, porque usa el estado del componente.



 Pot el pare modificar directament el valor de l’estat d’un fill (mitjançant, en aquest cas, el setLikes)?
No, no puede directamente.



 Se t’acut alguna manera de modificar des del pare l’estat del fill?
Sí, pasando una función como prop.



 Si el pare tingués un estat, com el passaria al seus fills?
Pasándolo como props.
