## Conceptos básicos de GIT para principiantes en desarrollo web👶


## Qué es `Git`?
      1. Git is a distributed version control system.
      2. The entire codebase and history is available on every developer’s computer, 
         which allows for easy branching and merging.
      3. It is used as Version Control System (VCS) for tracking changes in computer files.
      
* Control de versiones distribuido
* Coordina el trabajo entre varios desarrolladores  
* Quién hizo qué cambios y cuándo
* Volver a cualquier estado anterior en cualquier momento
* Repositorios locales y remotos

## CONCEPTOS DE GIT
* Registra el historial del código
* Toma «instantáneas» de tus archivos
* Tú decides cuándo tomar una instantánea creando una «confirmación»
* Puedes visitar cualquier instantánea en cualquier momento
* Puedes preparar archivos antes de confirmarlos

### Diferencias entre Git y GitHub

| Git | GitHub |
| ------- | ----------- |
| Git es un software | GitHub es un servicio en la nube |
| Git se instala localmente en el sistema | GitHub está alojado en la web |
| Es una herramienta de línea de comandos | Es una interfaz gráfica de usuario |
| Git es mantenido por Linux | GitHub es mantenido por Microsoft |
| Se centra en el control de versiones y en compartir código | Se centra en el alojamiento centralizado de código fuente |
| Git cuenta con una licencia de código abierto | GitHub incluye un nivel gratuito y otro de pago por uso |
| Git se publicó en 2005 | GitHub se publicó en 2008 |


## Instalación de GIT
* Linux(Debian)
    `$sudo apt-get install git`
* Linux(Fedora)
    `$sudo yum install git`
* [Descargar](http://git-scm.com/download/mac) para Mac
* [Descargar](http://git-scm.com/download/win) para Windows


### Pasos del proceso de instalación: 
1. <img width="500" height="400" alt="Git for Windows installer, step 1" src="https://user-images.githubusercontent.com/61585443/190359823-e421b976-515a-4565-990d-2f2e4e62977a.png"/>
2. <img width="500" height="400" alt="Git for Windows installer, step 2" src="https://user-images.githubusercontent.com/61585443/190360530-a7bfa681-47f4-4859-9b8a-4120e0cad348.png"/>
3. <img width="500" height="400" alt="Git for Windows installer, step 3" src="https://user-images.githubusercontent.com/61585443/190360760-30db7768-19e0-4848-a99d-a6c955e041e2.png"/>
4. <img width="500" height="400" alt="Git for Windows installer, step 4" src="https://user-images.githubusercontent.com/61585443/190360896-473e1e54-f083-4b5c-a5f0-539f70469142.png"/>
5. <img width="500" height="400" alt="Git for Windows installer, step 5" src="https://user-images.githubusercontent.com/61585443/190361144-bc670a2b-b776-4867-9785-7b509d416fbb.png"/>
6. Y luego, continuar con Siguiente > Siguiente > Siguiente > <b>Instalar</b>
7. <img width="500" height="400" alt="Git for Windows installer, step 7" src="https://user-images.githubusercontent.com/61585443/190361548-4b700d85-c7d5-4d26-90e7-e5cc3ce24311.png"/>







### Después de la instalación, configura Git con Git Bash
  1. `git config --global user.name 'YourName'`
  2. `git config --global user.email 'YourEmail'`
___



## Comandos de Git
___

### Obtener y crear proyectos

| Comando | Descripción |
| ------- | ----------- |
| `git init` | Inicializar un repositorio Git local |
| `git clone ssh://git@github.com/[username]/[repository-name].git` | Crear una copia local de un repositorio remoto |

### Creación de instantáneas básicas

| Comando | Descripción |
| ------- | ----------- |
| `git status` | Comprobar el estado |
| `git add [file-name.txt]` | Añadir un archivo al área de preparación |
| `git add -A` | Añadir todos los archivos nuevos y modificados al área de preparación |
| `git commit -m "[commit message]"` | Confirmar los cambios |
| `git rm -r [file-name.txt]` | Eliminar un archivo (o una carpeta) |
| `git push` | Enviar al repositorio remoto |
| `git pull` | Obtener los cambios más recientes del repositorio remoto |

### Ramas y fusiones

| Comando | Descripción |
| ------- | ----------- |
| `git branch` | Listar ramas (el asterisco indica la rama actual) |
| `git branch -a` | Listar todas las ramas (locales y remotas) |
| `git branch [branch name]` | Crear una rama nueva |
| `git branch -D [branch name]` | Eliminar una rama |
| `git push origin --delete [branch name]` | Eliminar una rama remota |
| `git checkout -b [branch name]` | Crear una rama nueva y cambiar a ella |
| `git checkout -b [branch name] origin/[branch name]` | Clonar una rama remota y cambiar a ella |
| `git branch -m [old branch name] [new branch name]` | Cambiar el nombre de una rama local |
| `git checkout [branch name]` | Cambiar a una rama |
| `git checkout -` | Cambiar a la última rama en la que se trabajó |
| `git checkout -- [file-name.txt]` | Descartar los cambios de un archivo |
| `git merge [branch name]` | Fusionar una rama con la rama activa |
| `git merge [source branch] [target branch]` | Fusionar una rama con una rama de destino |
| `git stash` | Guardar los cambios en un directorio de trabajo con modificaciones pendientes |
| `git stash clear` | Eliminar todas las entradas guardadas temporalmente |

### Compartir y actualizar proyectos

| Comando | Descripción |
| ------- | ----------- |
| `git push origin [branch name]` | Enviar una rama a tu repositorio remoto |
| `git push -u origin [branch name]` | Enviar cambios al repositorio remoto (y recordar la rama) |
| `git push` | Enviar cambios al repositorio remoto (rama recordada) |
| `git push origin --delete [branch name]` | Eliminar una rama remota |
| `git pull` | Actualizar el repositorio local hasta la confirmación más reciente |
| `git pull origin [branch name]` | Obtener cambios del repositorio remoto |
| `git remote add origin ssh://git@github.com/[username]/[repository-name].git` | Añadir un repositorio remoto |
| `git remote set-url origin ssh://git@github.com/[username]/[repository-name].git` | Establecer la rama de origen del repositorio para usar SSH |

### Inspección y comparación

| Comando | Descripción |
| ------- | ----------- |
| `git log` | Ver los cambios |
| `git log --summary` | Ver los cambios (detalladamente) |
| `git log --oneline` | Ver los cambios (brevemente) |
| `git diff [source branch] [target branch]` | Previsualizar los cambios antes de fusionar |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->