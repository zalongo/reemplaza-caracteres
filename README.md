
# reemplaza-caracteres

Extensión para Visual Studio Code que reemplaza automáticamente los caracteres especiales que suelen ser mal interpretados por el editor, facilitando la edición y visualización correcta de archivos de texto con acentos, eñes, símbolos y otros caracteres no estándar.



## Características

- Reemplazo automático de caracteres especiales mal interpretados (por ejemplo: á, é, í, ó, ú, ñ, ü, símbolos, etc.).
- Funciona al guardar el archivo o mediante comando manual.
- Compatible con archivos de texto, código fuente y otros formatos comunes.
- Mejora la compatibilidad y evita errores de codificación.

\![](images/feature-x.png)

> Tip: Puedes personalizar los caracteres a reemplazar desde la configuración de la extensión.


## Requisitos

No requiere dependencias adicionales. Funciona en cualquier sistema operativo compatible con VS Code.


## Configuración de la extensión

Esta extensión contribuye los siguientes ajustes:

- `reemplazaCaracteres.enable`: Habilita o deshabilita la extensión.
- `reemplazaCaracteres.customMap`: Permite definir un mapa personalizado de caracteres a reemplazar.


## Problemas conocidos

- Puede que algunos caracteres poco comunes no sean reemplazados correctamente. Si encuentras un caso, por favor abre un issue.


## Notas de la versión

### 1.0.0

Versión inicial: reemplazo básico de caracteres especiales.

### 1.1.0

Permite personalizar el mapa de reemplazo desde la configuración.

---


---

¿Tienes sugerencias o encontraste un error? ¡Contribuye o abre un issue en el repositorio!
